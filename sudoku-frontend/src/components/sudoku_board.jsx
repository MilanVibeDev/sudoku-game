function getCellClassName({
  isInitial,
  isLastPlaced,
  isRelated,
  isSelected,
  value,
}) {
  return [
    'sudoku-cell',
    isInitial ? 'sudoku-cell--given' : 'sudoku-cell--playable',
    value !== 0 && !isInitial ? 'sudoku-cell--entered' : '',
    isRelated ? 'sudoku-cell--related' : '',
    isSelected ? 'sudoku-cell--selected' : '',
    isLastPlaced ? 'sudoku-cell--placed' : '',
  ]
    .filter(Boolean)
    .join(' ');
}

export default function SudokuBoard({
  board,
  disabled,
  initialBoard,
  lastPlacedCell,
  selectedCell,
  onSelectCell,
}) {
  function isCellRelated(row, col) {
    if (selectedCell === null) return false;

    const sharesRowOrColumn =
      selectedCell.row === row || selectedCell.col === col;
    const sharesBox =
      Math.floor(selectedCell.row / 3) === Math.floor(row / 3) &&
      Math.floor(selectedCell.col / 3) === Math.floor(col / 3);

    return sharesRowOrColumn || sharesBox;
  }

  return (
    <table className="sudoku-board" aria-label="Sudoku puzzle">
      <tbody>
        {board.map((boardRow, rowIndex) => (
          <tr key={rowIndex}>
            {boardRow.map((value, colIndex) => {
              const isInitial = initialBoard[rowIndex]?.[colIndex] !== 0;
              const isSelected =
                selectedCell?.row === rowIndex &&
                selectedCell?.col === colIndex;
              const isLastPlaced =
                lastPlacedCell?.row === rowIndex &&
                lastPlacedCell?.col === colIndex;
              const cellClassName = getCellClassName({
                isInitial,
                isLastPlaced,
                isRelated: isCellRelated(rowIndex, colIndex),
                isSelected,
                value,
              });

              return (
                <td className={cellClassName} key={`${rowIndex}-${colIndex}`}>
                  <button
                    type="button"
                    onClick={() => onSelectCell({ row: rowIndex, col: colIndex })}
                    disabled={disabled || value !== 0}
                    aria-label={
                      value === 0
                        ? `Row ${rowIndex + 1}, column ${colIndex + 1}, empty`
                        : `Row ${rowIndex + 1}, column ${colIndex + 1}, number ${value}`
                    }
                    aria-pressed={isSelected}
                  >
                    {value === 0 ? '' : value}
                  </button>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
