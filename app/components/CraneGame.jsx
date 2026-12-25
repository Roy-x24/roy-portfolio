"use client";
import { useEffect, useRef, useState } from "react";
import { getLabs } from "../data/labs";
import { useLanguage } from "../i18n/LanguageProvider";
import { startCrane } from "../lib/craneGame";

const readBest = () => {
  try {
    return Number(localStorage.getItem("crane-best")) || 0;
  } catch {
    return 0;
  }
};

// Se abre con el evento "open-crane" (portada, terminal o buscador)
export default function CraneGame() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("open-crane", show);
    return () => window.removeEventListener("open-crane", show);
  }, []);
  return open ? <Game close={() => setOpen(false)} /> : null;
}

function Game({ close }) {
  const { lang, t } = useLanguage();
  const text = getLabs(lang).crane;
  const [names] = useState(() => t.skillGroups.flatMap((g) => g.items).filter((n) => n.length < 11));
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);
  const [best, setBest] = useState(readBest);
  const dialog = useRef(null);
  const canvas = useRef(null);
  const button = useRef(null);
  const game = useRef(null);

  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    button.current.focus(); // si no, el foco inicial cae en "Cerrar"
    return () => el.close();
  }, []);

  useEffect(() => {
    const g = startCrane(canvas.current, {
      names,
      onScore: setScore,
      onOver: (final) => {
        setOver(true);
        const top = Math.max(final, readBest());
        setBest(top);
        try {
          localStorage.setItem("crane-best", top);
        } catch {
          /* sin almacenamiento: el récord dura lo que dure la partida */
        }
      },
    });
    game.current = g;
    return () => g.stop();
  }, [round, names]);

  const act = () => {
    if (!over) return game.current.drop();
    setOver(false);
    setScore(0);
    setRound((r) => r + 1);
  };

  return (
    <dialog
      ref={dialog}
      aria-label={text.title}
      onCancel={close}
      className="m-auto w-[min(24rem,calc(100vw-1.5rem))] max-h-[calc(100dvh-1rem)] rounded-3xl border-2 border-ink bg-surface p-4 text-ink backdrop:bg-black/60"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="sign text-3xl">{text.title}</h2>
        <button onClick={close} className="link">{text.close}</button>
      </div>
      <p className="mt-2 text-sm text-muted">{text.help}</p>
      <p aria-live="polite" className="mt-3 flex justify-between font-semibold">
        <span>{over ? `${text.over} ` : ""}{text.score}: {score}</span>
        <span>{text.best}: {best}</span>
      </p>
      <canvas
        ref={canvas}
        role="img"
        aria-label={text.canvas}
        onPointerDown={() => !over && game.current.drop()}
        className="stencil mx-auto mt-2 block rounded-xl aspect-[3/4] max-h-[58dvh] max-w-full cursor-pointer touch-none"
      />
      <button ref={button} onClick={act} className="btn btn-solid mt-3 w-full">{over ? text.again : text.drop}</button>
    </dialog>
  );
}
