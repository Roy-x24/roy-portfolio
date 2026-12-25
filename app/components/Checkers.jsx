"use client";
import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import { applyMove, createInitialBoard, generateMoves, isTerminal } from "../lib/checkersEngine";

// El visitante juega con las negras del motor ("b"), pintadas de rojo; la IA, con las blancas
const HUMAN = "black";
const AI = "white";
const newGame = () => ({ board: createInitialBoard(), turn: HUMAN, over: null, quiet: 0, seen: {}, last: null });

// Mismas reglas de final que el proyecto: sin jugadas, triple repetición o 100 turnos sin capturas
function advance(game, move) {
  const board = applyMove(game.board, move);
  const turn = game.turn === HUMAN ? AI : HUMAN;
  const key = turn + JSON.stringify(board);
  const seen = { ...game.seen, [key]: (game.seen[key] ?? 0) + 1 };
  const quiet = move.captures.length ? 0 : game.quiet + 1;
  let over = null;
  if (isTerminal(board, turn)) over = turn === HUMAN ? "lost" : "won";
  else if (seen[key] >= 3 || quiet >= 100) over = "draw";
  return { board, turn, over, quiet, seen, last: move };
}

const same = (a, r, c) => a && a.row === r && a.col === c;

export default function Checkers() {
  const text = useLanguage().t.ui.checkers;
  const [game, setGame] = useState(newGame);
  const [level, setLevel] = useState("medium");
  const [from, setFrom] = useState(null);

  // Turno de la IA: se calcula en un worker y se cancela si cambia la partida
  useEffect(() => {
    if (game.turn !== AI || game.over) return;
    const w = new Worker(new URL("../lib/checkersWorker.js", import.meta.url), { type: "module" });
    let timer;
    const start = performance.now();
    w.onmessage = ({ data }) => {
      // Un mínimo de medio segundo para que se vea la jugada
      timer = setTimeout(() => setGame((g) => advance(g, data)), Math.max(0, 500 - (performance.now() - start)));
    };
    w.postMessage({ board: game.board, level });
    return () => {
      clearTimeout(timer);
      w.terminate();
    };
  }, [game, level]);

  const moves = game.turn === HUMAN && !game.over ? generateMoves(game.board, HUMAN, "mandatory") : [];
  const targets = from ? moves.filter((m) => same(m.from, from.row, from.col)) : [];

  const click = (row, col) => {
    const move = targets
      .filter((m) => same(m.to, row, col))
      .sort((a, b) => b.captures.length - a.captures.length)[0];
    if (move) {
      setFrom(null);
      setGame(advance(game, move));
    } else {
      setFrom(moves.some((m) => same(m.from, row, col)) ? { row, col } : null);
    }
  };

  const restart = () => {
    setFrom(null);
    setGame(newGame());
  };

  const status = game.over ? text[game.over] : game.turn === HUMAN ? text.yourTurn : text.thinking;

  return (
    <section id="demo" className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <h2 className="title text-4xl md:text-5xl">{text.title}</h2>
        <p className="mt-4 text-lg text-muted">{text.intro}</p>
        <label className="mt-6 block max-w-xs font-semibold">
          {text.level}
          <select
            value={level}
            onChange={(e) => {
              setLevel(e.target.value);
              restart();
            }}
            className="field mt-1.5 font-normal"
          >
            {Object.entries(text.levels).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
        <p aria-live="polite" className="title mt-6 text-3xl">{status}</p>
        <button onClick={restart} className="btn mt-5">{text.restart}</button>
      </div>

      <div role="group" aria-label={text.board} className="grid aspect-square w-full max-w-[600px] grid-cols-8 grid-rows-8 overflow-hidden rounded-2xl border-4 border-[#15181c]">
        {game.board.map((line, r) =>
          line.map((cell, c) => {
            if ((r + c) % 2 === 0) return <div key={`${r}-${c}`} className="bg-[#d9f1ee]" />;
            const movable = moves.some((m) => same(m.from, r, c));
            const target = targets.some((m) => same(m.to, r, c));
            const mine = cell.toLowerCase() === "b";
            const recent = same(game.last?.to, r, c) || same(game.last?.from, r, c);
            return (
              <button
                key={`${r}-${c}`}
                onClick={() => click(r, c)}
                aria-label={`${text.square.replace("{r}", r + 1).replace("{c}", c + 1)}, ${text.pieces[cell]}`}
                aria-pressed={same(from, r, c)}
                tabIndex={movable || target ? 0 : -1}
                className={`grid min-h-0 place-items-center p-[10%] focus-visible:z-10 ${recent ? "bg-[#0e8a96]" : "bg-[#0a4a54]"} ${movable || target ? "" : "cursor-default"}`}
              >
                {cell !== " " && (
                  <span
                    className={`grid h-full w-full place-items-center rounded-full border-[3px] text-[clamp(0.8rem,3vw,1.5rem)]/none ${
                      mine ? "border-[#8f0a16] bg-[#c9202a] text-white" : "border-[#aebdc3] bg-white text-[#15181c]"
                    } ${same(from, r, c) ? "ring-4 ring-[#efc040]" : movable ? "ring-2 ring-[#efc040]" : ""}`}
                  >
                    {cell === cell.toUpperCase() ? "♛" : ""}
                  </span>
                )}
                {target && <span className="h-1/2 w-1/2 rounded-full bg-[#efc040]" />}
              </button>
            );
          })
        )}
      </div>
    </section>
  );
}
