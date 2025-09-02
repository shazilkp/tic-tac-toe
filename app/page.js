"use client"

import React, { useState, useEffect } from "react";

export default function TicTacToePage() {
  const emptyBoard = Array(9).fill(null);
  const [board, setBoard] = useState(emptyBoard);
  const [xIsNext, setXIsNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [message, setMessage] = useState("Your move — X");

  useEffect(() => {
    const w = calculateWinner(board);
    if (w) {
      setWinner(w);
      setMessage(w === "Draw" ? "Draw" : `${w} wins`);
    } else {
      setMessage(`Your move — ${xIsNext ? "X" : "O"}`);
    }
  }, [board, xIsNext]);

  function handleClick(i) {
    if (board[i] || winner) return;
    const newBoard = board.slice();
    newBoard[i] = xIsNext ? "X" : "O";
    setBoard(newBoard);
    setXIsNext(!xIsNext);
  }

  function reset() {
    setBoard(emptyBoard);
    setXIsNext(true);
    setWinner(null);
    setMessage("Your move — X");
  }

  function renderSquare(i) {
    return (
      <button
        onClick={() => handleClick(i)}
        className={`w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center text-3xl sm:text-4xl font-semibold rounded-lg shadow-sm transform transition-all duration-150 hover:scale-105 focus:outline-none 
          ${board[i] === "X" ? "text-indigo-600" : board[i] === "O" ? "text-rose-600" : "text-gray-700"}`}
        aria-label={`square-${i}`}
      >
        {board[i]}
      </button>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-200 to-emerald-100 flex items-center justify-center p-6">
      <section className="w-full max-w-md">
        <div className="bg-white/80 backdrop-blur-md border border-gray-100 rounded-2xl p-6 shadow-lg relative">
          <header className="flex items-center justify-between mb-4">
            <h1 className="text-xl sm:text-2xl font-medium tracking-tight text-gray-800">Tic • Tac • Toe</h1>
          </header>

          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-gray-600">{message}</div>
            <div className="flex gap-2">
              <button
                onClick={reset}
                className="px-3 py-1 text-sm rounded-md bg-gray-100 hover:bg-gray-200 border border-gray-200 shadow-sm"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 justify-center mb-4">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="flex items-center justify-center">
                {renderSquare(i)}
              </div>
            ))}
          </div>

          <footer className="text-xs text-gray-400 text-center">
            Tip: try to make a line of three — horizontally, vertically or diagonally.
          </footer>

          {winner && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-2xl">
              <div className="bg-white rounded-xl shadow-xl p-6 text-center max-w-sm">
                <h2 className="text-lg font-semibold mb-2">
                  {winner === "Draw" ? "It's a Draw!" : `${winner} Wins!`}
                </h2>
                <button
                  onClick={reset}
                  className="mt-3 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md shadow hover:bg-indigo-700"
                >
                  Play Again
                </button>
              </div>
            </div>
          )}
        </div>

        {/* <div className="mt-5 text-center text-sm text-gray-500">
          <div className="inline-block px-3 py-2 bg-white rounded-lg shadow-sm border border-gray-100">
            <strong>Design</strong>
            <span className="block text-xs text-gray-400">clean · minimal · distinct colors</span>
          </div>
        </div> */}
      </section>
    </main>
  );
}

// ---------- helpers ----------
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  // draw check
  if (squares.every(Boolean)) return "Draw";
  return null;
}
