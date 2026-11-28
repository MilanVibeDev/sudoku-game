
import copy
import uuid

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sudoku import generate_puzzle

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Temporary storage for active games
games = {}


class SudokuMove(BaseModel):
    game_id: str
    row: int
    col: int
    number: int


def solve_board(board):
    for row in range(9):
        for col in range(9):
            if board[row][col] == 0:
                used = set(board[row])

                used.update(board[r][col] for r in range(9))

                start_row = (row // 3) * 3
                start_col = (col // 3) * 3

                for r in range(start_row, start_row + 3):
                    for c in range(start_col, start_col + 3):
                        used.add(board[r][c])

                for number in range(1, 10):
                    if number not in used:
                        board[row][col] = number

                        if solve_board(board):
                            return True

                        board[row][col] = 0

                return False

    return True


@app.get("/")
def home():
    return {"message": "Sudoku API is running"}


@app.get("/sudoku/new/{difficulty}")
def get_new_sudoku(difficulty: str):
    difficulties = {
        "easy": 30,
        "medium": 40,
        "hard": 50
    }

    if difficulty not in difficulties:
        raise HTTPException(
            status_code=400,
            detail="Invalid difficulty"
        )

    puzzle = generate_puzzle(difficulties[difficulty])

    if (
        not isinstance(puzzle, list)
        or len(puzzle) != 9
        or any(not isinstance(row, list) or len(row) != 9 for row in puzzle)
    ):
        raise HTTPException(
            status_code=500,
            detail="Puzzle generation failed"
        )

    solution = copy.deepcopy(puzzle)

    if not solve_board(solution):
        raise HTTPException(
            status_code=500,
            detail="Could not solve generated puzzle"
        )

    game_id = str(uuid.uuid4())

    games[game_id] = {
        "puzzle": copy.deepcopy(puzzle),
        "board": copy.deepcopy(puzzle),
        "solution": solution
    }

    return {
        "game_id": game_id,
        "puzzle": puzzle,
        "difficulty": difficulty
    }


@app.post("/sudoku/check")
def check_move(move: SudokuMove):
    if move.game_id not in games:
        raise HTTPException(
            status_code=404,
            detail="Game not found. Start a new game."
        )

    if not (0 <= move.row < 9 and 0 <= move.col < 9):
        raise HTTPException(
            status_code=400,
            detail="Invalid cell position"
        )

    if not 1 <= move.number <= 9:
        raise HTTPException(
            status_code=400,
            detail="Invalid number"
        )

    game = games[move.game_id]

    row = move.row
    col = move.col

    # Do not allow changes to existing numbers
    if game["board"][row][col] != 0:
        return {
            "correct": False,
            "completed": False
        }

    correct = game["solution"][row][col] == move.number

    if correct:
        game["board"][row][col] = move.number

    completed = game["board"] == game["solution"]

    return {
        "correct": correct,
        "completed": completed
    }
