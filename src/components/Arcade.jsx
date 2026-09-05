import { useState } from "react";
import Reveal from "./Reveal";

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xTurn, setXTurn] = useState(true);
  const winner = getWinner(board);
  const draw = !winner && board.every(Boolean);
  const play = (index) => { if (board[index] || winner) return; const next = [...board]; next[index] = xTurn ? "X" : "O"; setBoard(next); setXTurn(!xTurn); };
  return <div className="game-card"><div className="game-head"><div><span className="eyebrow">Game 01</span><h3>Tic-Tac-Toe</h3></div><button className="mini-btn" onClick={() => { setBoard(Array(9).fill(null)); setXTurn(true); }}>Reset</button></div><div className="ttt-grid">{board.map((cell, i) => <button key={i} onClick={() => play(i)} className="ttt-cell">{cell}</button>)}</div><p className="game-status">{winner ? `${winner} wins!` : draw ? "Draw game." : `${xTurn ? "X" : "O"} to move`}</p></div>;
}
function getWinner(b) { const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]; for (const [a,c,d] of lines) if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a]; return null; }

function NumberGuess() {
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 50) + 1);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("Pick a number from 1 to 50.");
  const [attempts, setAttempts] = useState(0);
  function submit(e) { e.preventDefault(); const n = Number(guess); if (!n || n < 1 || n > 50) return setMessage("Enter a number between 1 and 50."); const next = attempts + 1; setAttempts(next); if (n === target) setMessage(`Correct! You got it in ${next} ${next === 1 ? "try" : "tries"}.`); else setMessage(n < target ? "Too low — try again." : "Too high — try again."); setGuess(""); }
  function reset() { setTarget(Math.floor(Math.random() * 50) + 1); setGuess(""); setAttempts(0); setMessage("New number generated. Good luck!"); }
  return <div className="game-card"><div className="game-head"><div><span className="eyebrow">Game 02</span><h3>Number Hunt</h3></div><button className="mini-btn" onClick={reset}>New game</button></div><p className="game-copy">Guess the hidden number between 1 and 50.</p><form className="guess-form" onSubmit={submit}><input inputMode="numeric" value={guess} onChange={(e) => setGuess(e.target.value)} placeholder="Your guess" /><button className="soft-btn primary">Guess</button></form><p className="game-status">{message}</p><span className="attempts">Attempts: {attempts}</span></div>;
}

export default function Arcade() {
  return <section id="games" className="section-shell"><div className="container-wide"><Reveal><div className="section-kicker">11 · Arcade</div><div className="section-heading-row"><div><h2 className="section-title">A little play between builds.</h2><p className="section-lead">Small games, fully playable in the browser — because a portfolio should have a pulse.</p></div><span className="lab-badge">2 MINI GAMES</span></div></Reveal><div className="games-grid"><Reveal delay={0.04}><TicTacToe /></Reveal><Reveal delay={0.09}><NumberGuess /></Reveal></div></div></section>;
}
