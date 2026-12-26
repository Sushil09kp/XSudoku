import { useState } from "react";
import "./App.css";

const emptyBoard = () => Array.from({ length: 9 }, () => Array(9).fill(""));
const NINE = [0, 1, 2, 3, 4, 5, 6, 7, 8];

const GROUPS = [
  ...NINE.map((r) => NINE.map((c) => [r, c])),
  ...NINE.map((c) => NINE.map((r) => [r, c])),
  ...NINE.map((b) =>
    NINE.map((i) => [
      Math.floor(b / 3) * 3 + Math.floor(i / 3),
      (b % 3) * 3 + (i % 3),
    ])
  ),
];

function findConflicts(board) {
  const conflicts = new Set();

  GROUPS.forEach((group) => {
    const seen = new Map(); 
    group.forEach(([r, c]) => {
      const value = board[r][c];
      if (!value) return;
      const key = `${r}-${c}`;
      if (seen.has(value)) {
        conflicts.add(seen.get(value));
        conflicts.add(key);
      } else {
        seen.set(value, key);
      }
    });
  });

  return conflicts;
}

function App() {
  const [board, setBoard] = useState(emptyBoard);
  const [conflicts, setConflicts] = useState(new Set());
  const [message, setMessage] = useState("");

  const resetResult = () => {
    setConflicts(new Set());
    setMessage("");
  };

  const handleChange = (row, col, input) => {
    const value = input.slice(-1); 
    if (value !== "" && !/^[1-9]$/.test(value)) return;

    setBoard((prev) =>
      prev.map((line, r) =>
        line.map((cell, c) => (r === row && c === col ? value : cell))
      )
    );
    resetResult();
  };

  const validate = () => {
    const found = findConflicts(board);
    setConflicts(found);
    setMessage(
      found.size
        ? "❌ Invalid Sudoku! Conflicts found."
        : "✅ Sudoku is valid so far!"
    );
  };

  const clear = () => {
    setBoard(emptyBoard());
    resetResult();
  };

  return (
    <main className="card">
      <h1>Sudoku Validator</h1>
      <p className="subtitle">Enter numbers 1–9 and validate the board.</p>

      <div className="board">
        {board.map((line, r) =>
          line.map((value, c) => (
            <input
              key={`${r}-${c}`}
              type="text"
              inputMode="numeric"
              className={conflicts.has(`${r}-${c}`) ? "cell invalid" : "cell"}
              aria-label={`Row ${r + 1} column ${c + 1}`}
              value={value}
              onChange={(e) => handleChange(r, c, e.target.value)}
            />
          ))
        )}
      </div>

      <div className="actions">
        <button type="button" className="validate" onClick={validate}>
          Validate
        </button>
        <button type="button" className="clear" onClick={clear}>
          Clear
        </button>
      </div>

      {message && <p className="message">{message}</p>}
    </main>
  );
}

export default App;