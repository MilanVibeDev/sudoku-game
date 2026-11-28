# Sudoku — Python + React

A playable full-stack Sudoku game built with Python, FastAPI, React, and JavaScript.

This learning project began as a command-line Python game and gradually evolved into a web application. I built it to practise Python fundamentals, recursive algorithms, API development, and connecting a backend to a React frontend.

## Features

- Generate Sudoku puzzles in Easy, Medium, and Hard modes
- Play on an interactive 9×9 board
- Select cells and enter numbers with on-screen controls
- Validate moves through a Python API
- Reject incorrect moves and keep correct answers in place
- Track mistakes with a three-heart limit
- Prevent changes to pre-filled cells
- Detect when the puzzle has been completed

## Tech stack

| Part | Technology | Purpose |
| --- | --- | --- |
| Core game logic | Python | Puzzle generation, solving, and validation |
| Backend | FastAPI + Pydantic | REST endpoints and request validation |
| Frontend | React + JavaScript | Interactive game interface |
| Styling | CSS | Sudoku grid, layout, and controls |
| API communication | Fetch API | Communication between React and Python |

## How I built it

### 1. Learning Python fundamentals

I started with variables, conditions, loops, lists, functions, and two-dimensional lists, then applied those ideas to Sudoku.

### 2. Building the Sudoku logic

I wrote functions to inspect rows, columns, and 3×3 boxes; find empty cells; validate placements; and solve a board using recursion and backtracking. I then worked on generating complete boards, removing numbers to create puzzles, and checking that puzzles had unique solutions.

### 3. Creating a terminal game

Before making the website, I built a command-line version with a displayed board, player input, move validation, and completion detection.

### 4. Creating a FastAPI backend

I learned basic REST API concepts and created endpoints that return Sudoku puzzles as JSON and validate submitted moves. The backend stores the solution for each active game and compares the player's move with the correct value.

### 5. Building the React frontend

I created the 9×9 board, cell selection, number controls, and difficulty selection. React state and the Fetch API connect the interface to the Python backend.

### 6. Finishing the playable game

The finished version accepts correct numbers, rejects incorrect ones, protects filled cells, and shows a completion message.

## How AI helped

I built this project while using ChatGPT as a coding tutor. Early on, it explained programming concepts, reviewed my code, helped identify bugs, and offered hints while I implemented the logic myself.

As the project expanded to FastAPI and React, the integration became more difficult to follow. I used AI and online resources more often and eventually requested complete code to finish the move-validation feature.

This was a mixed but useful learning experience: I gained hands-on experience with many foundational concepts, while also identifying parts of the finished application that I still want to understand more deeply.

## What I learned

- Python fundamentals: loops, functions, lists, dictionaries, and 2D grids
- Sudoku rules, recursion, and backtracking
- Puzzle generation and solution checking
- Designing REST endpoints with FastAPI
- Sending GET and POST requests and working with JSON
- Pydantic request models and validation
- React components, props, state, and immutable updates
- Connecting a React frontend to a Python backend
- Debugging errors across multiple parts of an application
- Recognizing when a project's complexity has exceeded my current understanding

## Running locally

### Requirements

- Python 3.10 or newer
- Node.js and npm

### Backend

From the repository root:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install fastapi uvicorn pydantic
.\.venv\Scripts\python.exe -m uvicorn main:app --reload
```

The API runs at [http://127.0.0.1:8000](http://127.0.0.1:8000).

### Frontend

Open another terminal from the repository root:

```powershell
cd sudoku-frontend
npm install
npm run dev
```

Open the local address shown by Vite, usually [http://localhost:5173](http://localhost:5173).

## Possible improvements

The project is complete within its current scope. Possible future experiments include:

- A game timer and expanded play statistics
- Stronger visual highlighting for the selected row, column, and 3×3 box
- Improved mobile responsiveness
- Keyboard controls
- Persistent game sessions
- Automated solver, generator, and API tests
- Online deployment
- Persistent backend storage and automatic cleanup of old game sessions

## Project status

**Complete — learning-project MVP.**

I may experiment with additional AI-assisted features, but I consider the original learning project complete.

## Author

Built by [MilanVibeDev](https://github.com/MilanVibeDev) with coding guidance and debugging assistance from ChatGPT.
