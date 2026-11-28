
import copy
import random


def count_total(board):
    total_cells = 0
    for row in board:
        for col in row:
            total_cells += 1
    return total_cells
def count_empty(board):
    empty_cells = 0
    for row in board:
        for col in row:
            if col == 0:
                empty_cells += 1
    return empty_cells

def count_filled(board):
    filled = 0

    for row in board:
        for number in row:
            if number != 0:
                filled += 1

    return filled

def remove_numbers_unique(board, n):
    puzzle = copy.deepcopy(board)

    positions = []

    for row in range(9):
        for col in range(9):
            positions.append((row, col))

    random.shuffle(positions)

    removed = 0

    for row, col in positions:
        if removed >= n:
            break

        original = puzzle[row][col]
        puzzle[row][col] = 0

        if count_solutions(puzzle) == 1:
            removed += 1
        else:
            puzzle[row][col] = original

    return puzzle


def find_empty(board, row=0, col=0):
    if row == 9:
        return None

    if col == 9:
        return find_empty(board, row + 1, 0)

    if board[row][col] == 0:
        return row, col

    return find_empty(board, row, col + 1)


def can_place(board, row, col, number):
    if not (1 <= number <= 9):
        return False

    if board[row][col] != 0:
        return False

    for i in range(9):
        if number == board[row][i]:
            return False

        if number == board[i][col]:
            return False

    start_row = (row // 3) * 3
    start_col = (col // 3) * 3

    for x in range(start_row, start_row + 3):
        for y in range(start_col, start_col + 3):
            if number == board[x][y]:
                return False

    return True


def try_numbers(board, row, col):
    for number in range(1, 10):
        if can_place(board, row, col, number):
            board[row][col] = number

            if solve(board):
                return True

            board[row][col] = 0

    return False


def solve(board):
    empty = find_empty(board)

    if empty is None:
        return True

    row, col = empty
    return try_numbers(board, row, col)


def count_solutions(board):
    empty = find_empty(board)

    if empty is None:
        return 1

    row, col = empty
    total = 0

    for number in range(1, 10):
        if can_place(board, row, col, number):
            board[row][col] = number

            total += count_solutions(board)

            board[row][col] = 0

            if total >= 2:
                return 2

    return total


def solve_random(board):
    empty = find_empty(board)

    if empty is None:
        return True

    row, col = empty

    numbers = list(range(1, 10))
    random.shuffle(numbers)

    for number in numbers:
        if can_place(board, row, col, number):
            board[row][col] = number

            if solve_random(board):
                return True

            board[row][col] = 0

    return False


def generate_full_board():
    board = [[0] * 9 for _ in range(9)]

    solve_random(board)

    return board


def generate_puzzle(n):
    solved_board = generate_full_board()

    puzzle = remove_numbers_unique(solved_board, n)

    return puzzle

def choose_difficulty():
    difficulties = {
        "easy": 30,
        "medium": 40,
        "hard": 50
    }
    print("Choose difficulty Easy/Medium/Hard")
    difficulty = input("Enter a difficulty: ")
    difficulty = difficulty.lower()
    if difficulty in difficulties:
        return difficulties[difficulty]
    else:
        print("Try Again")
        return choose_difficulty()


if __name__ == "__main__":
    num_of_empty_cells = choose_difficulty()
    puzzle = generate_puzzle(num_of_empty_cells)

    for row in puzzle:
        print(row)

    print("Solutions:", count_solutions(puzzle))
