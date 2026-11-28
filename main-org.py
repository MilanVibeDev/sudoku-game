# Run command:
#.\.venv\Scripts\python.exe -m uvicorn main:app --reload

from fastapi import FastAPI, HTTPException
from backend.sudoku import count_filled, generate_puzzle, count_total, count_empty

app = FastAPI()

@app.get("/")
def home():
    return {
        "message": "Welcome to my Sudoku API"
        }

@app.get("/sudoku/filled")
def get_sudoku_stats():
    board = [
        [5, 3, 0],
        [6, 0, 2],
        [1, 9, 8]
    ]


    
    dictionary = {
        "filled_cells": count_filled(board)
    }
    
    return dictionary

@app.get("/sudoku/new/{difficulty}")
def get_new_sudoku(difficulty: str):
    if difficulty not in ["easy", "medium", "hard"]:
        raise HTTPException(
            status_code = 400,
            detail="Invalid difficulty"
        )

    difficulties = {
        "easy": 30,
        "medium": 40,
        "hard": 50
    }

    empty_cells = difficulties[difficulty]

    puzzle = generate_puzzle(empty_cells)

    return {
        "difficulty": difficulty,
        "board": puzzle,
        "empty_cells": count_empty(puzzle),
        "total_cells": count_total(puzzle)
    }
