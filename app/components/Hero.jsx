"use client";
import { useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import { honk } from "../lib/horn";
import Bus, { BUSES, busFrame } from "./art/Bus";
import City from "./art/City";
import CvLink from "./CvLink";

// Una tecnología por ventana. Los nombres coinciden con el `stack` de los
// proyectos para poder filtrarlos.
const windows = ["React", "Python", "Docker", "FastAPI", "PostgreSQL", "TypeScript", "MCP"];

function PaintedBus({ kind, onPick, onHonk, text, name, className }) {
  const frame = busFrame(kind);
  return (
    <div className={`relative ${className}`}>
      <Bus kind={kind} name={name} route={kind === "long" ? text.route : text.route.split(" – ").slice(0, 3).join(" – ")} />
      {windows.slice(0, BUSES[kind].windows).map((tech, i) => (
        <button
          key={tech}
          onClick={() => onPick(tech)}
          aria-label={`${text.filterBy} ${tech}`}
          style={frame.paneStyle(i)}
          className="stencil absolute grid place-items-center rounded-lg pt-[2.6%] text-[clamp(0.8rem,3.4vw,1.05rem)] text-white decoration-2 underline-offset-4 hover:bg-white/15 hover:underline md:text-[clamp(0.65rem,1.45vw,1.22rem)]"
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
      <div className="relative z-10 mx-auto grid w-full max-w-[1240px] gap-x-16 gap-y-5 px-5 pb-8 pt-10 sm:px-8 md:grid-cols-[1.35fr_1fr] md:items-end md:pt-14">
        <h1 className="title text-[clamp(2.9rem,6.6vw,5.4rem)] !leading-[0.96]">
          <span className="sr-only">{profile.name}, </span>
          {profile.title}
        </h1>
        <div>
          <p className="max-w-[34rem] text-lg leading-snug">{text.intro}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#proyectos" className="btn btn-solid">{text.projects}</a>
            <a className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="link hidden xl:inline" href={`mailto:${profile.email}`}>Email</a>
            <CvLink className="link xl:hidden" />
          </div>
        </div>
      </div>

      <div className="relative mt-auto">
        <div className="absolute inset-x-0 bottom-[7.5rem] top-[-7rem] md:bottom-[7.6rem]"><City /></div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32 border-t-[6px] border-[var(--kerb)] bg-[var(--road)] md:h-32" />
        {/* Al tocar la corneta se remonta para repetir la animación */}
        <div className="bus-leave relative">
          <div className="bus-arrive">
            <div key={honks} className={`bus mx-auto ${honks ? "honk" : ""}`}>
              <PaintedBus kind="long" className="hidden md:block" {...bus} />
              <PaintedBus kind="short" className="-ml-[5%] w-[107%] md:hidden" {...bus} />
            </div>
          </div>
        </div>
        <div className="relative mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 pb-3 pt-2 text-[15px] text-white/90 sm:px-8">
          <p>{text.windows}</p>
          <button onClick={onHonk} className="min-h-11 font-semibold underline decoration-white/50 underline-offset-4 hover:decoration-white">{text.honk}</button>
        </div>
      </div>
    </section>
  );
}
