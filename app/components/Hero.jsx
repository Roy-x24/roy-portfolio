"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import CvLink from "./CvLink";

// Cada columna es una pila de contenedores, de arriba hacia abajo.
// Los nombres coinciden con el `stack` de los proyectos para poder filtrarlos.
const cargo = [
  [["Stripe", "yellow"], ["RabbitMQ", "red"]],
  [["MCP", "blue"], ["FastAPI", "green"], ["Python", "yellow"]],
  [["Bun", "red"], ["TypeScript", "blue"], ["React", "green"]],
  [["n8n", "green"], ["MongoDB", "yellow"], ["PostgreSQL", "blue"]],
  [["Hono", "blue"], ["Docker", "red"]],
];

function Ship({ onPick, text }) {
  return (
    <div className="relative">
      <div className="mx-auto w-full max-w-6xl px-3 sm:px-8 xl:px-0">
        <div className="flex items-end gap-1 pl-[3%] pr-[5%] sm:gap-1.5 sm:pl-[5%] sm:pr-[8%]">
          {/* Puente de mando */}
          <div aria-hidden="true" className="flex w-[9%] sm:mr-1 sm:w-[11%] flex-col items-center self-stretch justify-end">
            <div className="h-5 w-1 bg-ink sm:h-8" />
            <div className="w-full rounded-t-sm border-2 border-b-0 border-ink bg-surface p-1 sm:p-2">
              <div className="h-3 bg-ink sm:h-5" />
              <div className="mt-6 h-1 bg-line sm:mt-10" />
              <div className="mt-3 h-1 bg-line sm:mt-5" />
              <div className="mt-3 h-1 bg-line sm:mt-5" />
            </div>
          </div>
          {cargo.map((stack, c) => (
            <ul key={c} className="flex flex-auto flex-col gap-0.5 sm:min-w-0 sm:flex-1">
              {stack.map(([name, color], r) => (
                <li key={name} className="load" style={{ animationDelay: `${(c * 3 + (stack.length - r)) * 70}ms` }}>
                  <button
                    onClick={() => onPick(name)}
                    aria-label={`${text.filterBy} ${name}`}
                    className={`box paint-${color} stencil h-10 w-full whitespace-nowrap px-1 text-[clamp(0.7rem,3.3vw,0.85rem)] sm:text-[clamp(1rem,2.3vw,1.6rem)] transition-transform hover:-translate-y-1 sm:h-14 lg:h-16`}
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <div aria-hidden="true" className="hull h-14 sm:h-20" />
      </div>
      <div className="sea relative -mt-4 px-5 py-4 text-center text-sm font-medium text-white sm:text-base">
        {text.ship}
      </div>
    </div>
  );
}

export default function Hero({ onPick }) {
  const { profile, ui } = useLanguage().t;
  const text = ui.hero;
  return (
    <section id="inicio" className="flex flex-col justify-between overflow-x-clip lg:min-h-[calc(100svh-4rem)]">
      <div className="mx-auto grid w-full max-w-6xl items-end gap-x-12 gap-y-6 px-5 pb-10 pt-10 sm:px-8 lg:grid-cols-[1.5fr_1fr] xl:px-0">
        <div>
          <h1 className="stencil text-[clamp(4.5rem,21vw,11rem)] lg:text-[clamp(8rem,14vw,11.5rem)]" style={{ lineHeight: 0.82 }}>
            {profile.name.split(" ").map((w) => (
              <span key={w} className="block">{w}</span>
            ))}
          </h1>
        </div>
        <div>
          <p className="stencil text-3xl">{profile.title}</p>
          <p className="mt-3 text-lg text-muted">{text.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#proyectos" className="btn btn-solid">{text.projects}</a>
            <CvLink className="btn" />
          </div>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
            <a className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="link" href={`mailto:${profile.email}`}>Email</a>
          </p>
        </div>
      </div>
      <Ship onPick={onPick} text={text} />
    </section>
  );
}
