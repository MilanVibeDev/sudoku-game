const GRID_SIZE = 9;
const DIFFICULTY_BLANKS = {
  easy: 30,
  medium: 40,
  hard: 50,
};

const BASE_SOLUTION = [
  [5, 3, 4, 6, 7, 8, 9, 1, 2],
  [6, 7, 2, 1, 9, 5, 3, 4, 8],
  [1, 9, 8, 3, 4, 2, 5, 6, 7],
  [8, 5, 9, 7, 6, 1, 4, 2, 3],
  [4, 2, 6, 8, 5, 3, 7, 9, 1],
  [7, 1, 3, 9, 2, 4, 8, 5, 6],
  [9, 6, 1, 5, 3, 7, 2, 8, 4],
  [2, 8, 7, 4, 1, 9, 6, 3, 5],
  [3, 4, 5, 2, 8, 6, 1, 7, 9],
];

// This 31-clue puzzle has one solution. Easier levels reveal more of it.
const BASE_HARD_PUZZLE = [
  [5, 3, 4, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9],
];

function shuffled(values) {
  const result = [...values];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }

  return result;
}

function createGroupedOrder() {
  return shuffled([0, 1, 2]).flatMap((group) =>
    shuffled([0, 1, 2]).map((position) => group * 3 + position),
  );
}

function revealClues(puzzle, solution, blankCount) {
  const result = puzzle.map((row) => [...row]);
  const emptyCells = [];

  for (let row = 0; row < GRID_SIZE; row += 1) {
    for (let col = 0; col < GRID_SIZE; col += 1) {
      if (result[row][col] === 0) emptyCells.push({ row, col });
    }
  }

  const cluesToReveal = emptyCells.length - blankCount;
  shuffled(emptyCells)
    .slice(0, cluesToReveal)
    .forEach(({ row, col }) => {
      result[row][col] = solution[row][col];
    });

  return result;
}

function transformBoard(board, rowOrder, colOrder, digitMap, transpose) {
  return rowOrder.map((row) =>
    colOrder.map((col) => {
      const value = transpose ? board[col][row] : board[row][col];
      return value === 0 ? 0 : digitMap[value];
    }),
  );
}

export function createGame(difficulty) {
  const blankCount = DIFFICULTY_BLANKS[difficulty];

  if (blankCount === undefined) {
    throw new Error(`Unsupported Sudoku difficulty: ${difficulty}`);
  }

  const puzzleWithClues = revealClues(
    BASE_HARD_PUZZLE,
    BASE_SOLUTION,
    blankCount,
  );
  const shuffledDigits = shuffled([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const digitMap = Object.fromEntries(
    shuffledDigits.map((digit, index) => [index + 1, digit]),
  );
  const rowOrder = createGroupedOrder();
  const colOrder = createGroupedOrder();
  const transpose = Math.random() < 0.5;

  return {
    puzzle: transformBoard(
      puzzleWithClues,
      rowOrder,
      colOrder,
      digitMap,
      transpose,
    ),
    solution: transformBoard(
      BASE_SOLUTION,
      rowOrder,
      colOrder,
      digitMap,
      transpose,
    ),
  };
}

export function evaluateMove({ board, solution, row, col, number }) {
  const correct = solution[row]?.[col] === number;

  if (!correct) {
    return { correct: false, completed: false };
  }

  const completed = board.every((boardRow, rowIndex) =>
    boardRow.every((value, colIndex) => {
      const nextValue = rowIndex === row && colIndex === col ? number : value;
      return nextValue === solution[rowIndex][colIndex];
    }),
  );

  return { correct: true, completed };
}
