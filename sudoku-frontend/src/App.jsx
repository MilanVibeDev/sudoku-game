import { useRef, useState } from 'react';
import './App.css';
import SudokuBoard from './components/sudoku_board.jsx';

const API_URL = 'http://127.0.0.1:8000';
const MAX_MISTAKES = 3;
const NUMBER_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const DIFFICULTIES = [
  { value: 'easy', label: 'Easy', detail: '30 empty cells' },
  { value: 'medium', label: 'Medium', detail: '40 empty cells' },
  { value: 'hard', label: 'Hard', detail: '50 empty cells' },
];

function PuzzleMark() {
  return (
    <span className="puzzle-mark" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s-8-4.7-8-11a4.8 4.8 0 0 1 8-3.5A4.8 4.8 0 0 1 20 10c0 6.3-8 11-8 11Z" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v10h14V10M9 20v-6h6v6" />
    </svg>
  );
}

function HomeScreen({ difficulty, feedback, loading, onDifficultyChange, onStart }) {
  return (
    <section className="home-screen screen-enter">
      <header className="brand">
        <PuzzleMark />
        <span>Sudoku</span>
      </header>

      <div className="home-hero">
        <p className="eyebrow">A quiet challenge for a sharp mind</p>
        <h1>Find your focus,<br />one square at a time.</h1>
        <p className="hero-copy">
          A clean, modern Sudoku experience with three lives. Choose your
          challenge and settle into the grid.
        </p>

        <div className="difficulty-picker" aria-labelledby="difficulty-label">
          <p id="difficulty-label">Choose difficulty</p>
          <div className="difficulty-options">
            {DIFFICULTIES.map((option) => (
              <button
                className="difficulty-option"
                data-selected={difficulty === option.value}
                key={option.value}
                type="button"
                aria-pressed={difficulty === option.value}
                onClick={() => onDifficultyChange(option.value)}
              >
                <span>{option.label}</span>
                <small>{option.detail}</small>
              </button>
            ))}
          </div>
        </div>

        <button
          className="primary-button"
          type="button"
          onClick={onStart}
          disabled={loading}
        >
          <span>{loading ? 'Creating your puzzle…' : 'Start new game'}</span>
          {!loading && <span className="button-arrow" aria-hidden="true">→</span>}
          {loading && <span className="button-spinner" aria-hidden="true" />}
        </button>

        {feedback && (
          <p className="home-error" role="alert">
            {feedback.text}
          </p>
        )}
      </div>

      <div className="home-preview" aria-hidden="true">
        <div className="preview-card preview-card--back">
          <span>7</span><span>2</span><span>9</span>
        </div>
        <div className="preview-card preview-card--front">
          <div className="mini-grid">
            {[5, '', 8, '', 4, '', 9, '', 2].map((number, index) => (
              <span key={index}>{number}</span>
            ))}
          </div>
          <div className="preview-lives">
            <HeartIcon /><HeartIcon /><HeartIcon />
          </div>
        </div>
      </div>

      <footer className="home-footer">
        <span>9 × 9 classic</span>
        <span aria-hidden="true">•</span>
        <span>3 lives</span>
        <span aria-hidden="true">•</span>
        <span>Endless puzzles</span>
      </footer>
    </section>
  );
}

function MistakeCounter({ mistakes }) {
  const heartsRemaining = MAX_MISTAKES - mistakes;

  return (
    <div
      className="mistake-counter"
      role="status"
      aria-live="polite"
      aria-label={`${heartsRemaining} ${heartsRemaining === 1 ? 'heart' : 'hearts'} remaining`}
    >
      <span className="mistake-label">Mistakes left</span>
      <span className="heart-list" aria-hidden="true">
        {Array.from({ length: MAX_MISTAKES }, (_, index) => {
          const isLost = index >= heartsRemaining;
          const wasJustLost = mistakes > 0 && index === heartsRemaining;

          return (
            <span
              className={`heart ${isLost ? 'heart--lost' : ''} ${wasJustLost ? 'heart--just-lost' : ''}`}
              key={index}
            >
              <HeartIcon />
            </span>
          );
        })}
      </span>
    </div>
  );
}

function NumberPad({ disabled, onNumberSelect }) {
  return (
    <div className="number-pad" aria-label="Number pad">
      {NUMBER_OPTIONS.map((number) => (
        <button
          className="number-button"
          key={number}
          type="button"
          onClick={() => onNumberSelect(number)}
          disabled={disabled}
          aria-label={`Place number ${number}`}
        >
          {number}
        </button>
      ))}
    </div>
  );
}

function GameScreen({
  board,
  completed,
  difficulty,
  failed,
  feedback,
  initialBoard,
  lastPlacedCell,
  loading,
  mistakeAnimationKey,
  mistakes,
  movePending,
  selectedCell,
  onGoHome,
  onNumberSelect,
  onRestart,
  onSelectCell,
}) {
  const difficultyLabel = DIFFICULTIES.find(
    (option) => option.value === difficulty,
  )?.label;
  const boardDisabled = completed || failed || loading || movePending;
  const numberPadDisabled = boardDisabled || selectedCell === null;

  return (
    <section className="game-screen screen-enter">
      <header className="game-header">
        <button
          className="icon-button"
          type="button"
          onClick={onGoHome}
          aria-label="Return to home screen"
        >
          <HomeIcon />
        </button>

        <div className="game-brand">
          <PuzzleMark />
          <span>Sudoku</span>
        </div>

        <button
          className="text-button"
          type="button"
          onClick={onRestart}
          disabled={loading}
        >
          {loading ? 'Loading…' : 'New puzzle'}
        </button>
      </header>

      <main className="game-content">
        <div className="game-heading">
          <div>
            <p className="eyebrow">{difficultyLabel} level</p>
            <h1>Take your time.</h1>
          </div>
          <span className="difficulty-badge">{difficultyLabel}</span>
        </div>

        <MistakeCounter mistakes={mistakes} />

        <div
          className={`board-frame ${failed ? 'board-frame--failed' : ''}`}
          key={`board-${mistakeAnimationKey}`}
        >
          <SudokuBoard
            board={board}
            disabled={boardDisabled}
            initialBoard={initialBoard}
            lastPlacedCell={lastPlacedCell}
            selectedCell={selectedCell}
            onSelectCell={onSelectCell}
          />
          {movePending && <span className="move-indicator" aria-label="Checking move" />}
        </div>

        <NumberPad
          disabled={numberPadDisabled}
          onNumberSelect={onNumberSelect}
        />

        <p className="game-hint">
          {selectedCell === null && !completed && !failed
            ? 'Select an empty square, then choose a number.'
            : '\u00a0'}
        </p>

        {feedback && (
          <div
            className={`status-banner status-banner--${feedback.type}`}
            role={feedback.type === 'error' ? 'alert' : 'status'}
            aria-live="polite"
          >
            <span className="status-icon" aria-hidden="true">
              {feedback.type === 'success' ? '✓' : feedback.type === 'error' ? '!' : '·'}
            </span>
            <span>{feedback.text}</span>
          </div>
        )}

        {(completed || failed) && (
          <div className="result-actions">
            <button className="primary-button primary-button--compact" type="button" onClick={onRestart}>
              Play another puzzle
              <span className="button-arrow" aria-hidden="true">→</span>
            </button>
            <button className="secondary-button" type="button" onClick={onGoHome}>
              Back home
            </button>
          </div>
        )}
      </main>
    </section>
  );
}

function App() {
  const [view, setView] = useState('home');
  const [board, setBoard] = useState([]);
  const [initialBoard, setInitialBoard] = useState([]);
  const [difficulty, setDifficulty] = useState('easy');
  const [selectedCell, setSelectedCell] = useState(null);
  const [lastPlacedCell, setLastPlacedCell] = useState(null);
  const [gameId, setGameId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [mistakeAnimationKey, setMistakeAnimationKey] = useState(0);
  const [loading, setLoading] = useState(false);
  const [movePending, setMovePending] = useState(false);

  const requestInProgress = useRef(false);

  async function startNewGame() {
    if (requestInProgress.current) return;

    requestInProgress.current = true;
    setLoading(true);
    setFeedback(null);

    try {
      const response = await fetch(`${API_URL}/sudoku/new/${difficulty}`);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();

      setBoard(data.puzzle);
      setInitialBoard(data.puzzle.map((row) => [...row]));
      setGameId(data.game_id);
      setSelectedCell(null);
      setLastPlacedCell(null);
      setMistakes(0);
      setMistakeAnimationKey(0);
      setCompleted(false);
      setFailed(false);
      setFeedback(null);
      setView('game');
    } catch (error) {
      console.error(error);
      setFeedback({
        type: 'error',
        text: 'Could not create a puzzle. Make sure the Sudoku API is running.',
      });
    } finally {
      requestInProgress.current = false;
      setLoading(false);
    }
  }

  async function handleNumber(number) {
    if (
      selectedCell === null ||
      gameId === null ||
      completed ||
      failed ||
      requestInProgress.current
    ) {
      return;
    }

    const { row, col } = selectedCell;

    if (board[row]?.[col] !== 0) return;

    requestInProgress.current = true;
    setMovePending(true);
    setFeedback(null);

    try {
      const response = await fetch(`${API_URL}/sudoku/check`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          game_id: gameId,
          row,
          col,
          number,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();

      if (data.correct) {
        setBoard((previousBoard) => {
          const updatedBoard = previousBoard.map((currentRow) => [...currentRow]);
          updatedBoard[row][col] = number;
          return updatedBoard;
        });
        setLastPlacedCell({ row, col });
        setSelectedCell(null);

        if (data.completed) {
          setCompleted(true);
          setFeedback({
            type: 'success',
            text: 'Beautiful work — you completed the puzzle!',
          });
        } else {
          setFeedback({ type: 'info', text: 'That fits perfectly.' });
        }

        return;
      }

      const nextMistakeCount = mistakes + 1;
      const hasFailed = nextMistakeCount >= MAX_MISTAKES;

      setMistakes(nextMistakeCount);
      setMistakeAnimationKey((currentKey) => currentKey + 1);
      setFailed(hasFailed);
      setFeedback({
        type: 'error',
        text: hasFailed
          ? 'No hearts left. This level is over — try a fresh puzzle.'
          : `Not quite. ${MAX_MISTAKES - nextMistakeCount} ${MAX_MISTAKES - nextMistakeCount === 1 ? 'heart' : 'hearts'} remaining.`,
      });
    } catch (error) {
      console.error(error);
      setFeedback({
        type: 'error',
        text: 'Connection lost. Please check the API and try again.',
      });
    } finally {
      requestInProgress.current = false;
      setMovePending(false);
    }
  }

  function goHome() {
    setView('home');
    setSelectedCell(null);
    setFeedback(null);
  }

  if (view === 'home') {
    return (
      <div className="app-shell">
        <div className="background-orb background-orb--one" aria-hidden="true" />
        <div className="background-orb background-orb--two" aria-hidden="true" />
        <HomeScreen
          difficulty={difficulty}
          feedback={feedback}
          loading={loading}
          onDifficultyChange={setDifficulty}
          onStart={startNewGame}
        />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="background-orb background-orb--one" aria-hidden="true" />
      <div className="background-orb background-orb--two" aria-hidden="true" />
      <GameScreen
        board={board}
        completed={completed}
        difficulty={difficulty}
        failed={failed}
        feedback={feedback}
        initialBoard={initialBoard}
        lastPlacedCell={lastPlacedCell}
        loading={loading}
        mistakeAnimationKey={mistakeAnimationKey}
        mistakes={mistakes}
        movePending={movePending}
        selectedCell={selectedCell}
        onGoHome={goHome}
        onNumberSelect={handleNumber}
        onRestart={startNewGame}
        onSelectCell={setSelectedCell}
      />
    </div>
  );
}

export default App;
