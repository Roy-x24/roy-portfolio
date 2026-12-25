"use client";
import { useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import { honk } from "../lib/horn";
import Bus, { BUSES, busFrame } from "./art/Bus";
import City from "./art/City";
import CvLink from "./CvLink";

// Una tecnología por ventana. Los nombres coinciden con el `stack` de los
// proyectos para poder filtrarlos.
const windows = [
  ["React", "#7dffd0"],
  ["Python", "#ffe45c"],
  ["Docker", "#7fd8ff"],
  ["FastAPI", "#ff8fc0"],
  ["PostgreSQL", "#ffb35c"],
  ["TypeScript", "#c9ff6b"],
  ["MCP", "#ffffff"],
];

function PaintedBus({ kind, onPick, onHonk, text, name, className }) {
  const frame = busFrame(kind);
  return (
    <div className={`relative ${className}`}>
      <Bus kind={kind} name={name} route={kind === "long" ? text.route : text.route.split(" – ").slice(0, 3).join(" – ")} />
      {windows.slice(0, BUSES[kind].windows).map(([tech, color], i) => (
        <button
          key={tech}
          onClick={() => onPick(tech)}
          aria-label={`${text.filterBy} ${tech}`}
          style={{ ...frame.paneStyle(i), color }}
          className="stencil absolute grid place-items-center rounded-xl pt-[1%] text-[clamp(0.8rem,3.4vw,1.05rem)] transition-colors hover:bg-white/20 md:text-[clamp(0.65rem,1.5vw,1.28rem)]"
        >
          {tech}
        </button>
      ))}
      <button onClick={onHonk} aria-label={text.honk} title={text.honk} style={frame.catStyle} className="absolute rounded-2xl" />
    </div>
  );
}

export default function Hero({ onPick }) {
  const { profile, ui } = useLanguage().t;
  const text = ui.hero;
  const [honks, setHonks] = useState(0);
  const onHonk = () => {
    honk();
    setHonks((n) => n + 1);
  };
  const bus = { onPick, onHonk, text, name: profile.name };

  return (
    <section id="inicio" className="hero band-sky sky relative flex flex-col overflow-x-clip lg:min-h-[calc(100svh-4rem)]">
      <div className="relative z-10 mx-auto grid w-full max-w-[1240px] items-start gap-x-16 gap-y-6 px-5 pb-6 pt-8 sm:px-8 md:grid-cols-[1.5fr_1fr] md:pt-10">
        <div>
          <h1>
            <span className="sr-only">{profile.name}, </span>
            <span className="sign block text-[clamp(2.1rem,3.9vw,3.2rem)] lg:whitespace-nowrap">{profile.title}</span>
          </h1>
          <p className="mt-3 max-w-[38rem] text-lg font-medium leading-snug md:text-xl">{text.intro}</p>
        </div>
        <div className="md:justify-self-end">
          <div className="flex flex-wrap gap-3">
            <a href="#proyectos" className="btn btn-solid">{text.projects}</a>
            <CvLink className="btn" />
          </div>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
            <a className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="link" href={`mailto:${profile.email}`}>Email</a>
          </p>
        </div>
      </div>

      <div className="relative mt-auto">
        <div className="absolute inset-x-0 bottom-[7.5rem] top-[-7rem] md:bottom-32"><City /></div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32 border-t-[10px] border-[var(--kerb)] bg-[var(--road)] md:h-[8.5rem]" />
        {/* Al tocar la corneta se remonta para repetir la animación */}
        <div className="bus-leave relative">
          <div className="bus-arrive">
            <div key={honks} className={`bus mx-auto ${honks ? "honk" : ""}`}>
              <PaintedBus kind="long" className="hidden md:block" {...bus} />
              <PaintedBus kind="short" className="-ml-[5%] w-[107%] md:hidden" {...bus} />
            </div>
          </div>
        </div>
        <div className="relative flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 pb-4 pt-3 text-center text-[15px] font-medium text-white">
          <p>{text.windows}</p>
          <button onClick={onHonk} className="min-h-11 rounded-xl bg-[#ffc81e] px-5 font-bold text-[#1a1420] hover:bg-white">{text.honk}</button>
        </div>
      </div>
    </section>
  );
}
