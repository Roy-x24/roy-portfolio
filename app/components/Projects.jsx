"use client";
import Image from "next/image";
import { useLanguage } from "../i18n/LanguageProvider";
import { projectPaths } from "../data/routes";
import ProjectArt from "./art/ProjectArt";

function Links({ project, href, text }) {
  const link = "font-bold underline decoration-2 underline-offset-4 hover:decoration-4";
  return (
    <p className="relative z-10 mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-5">
      <a href={href} className={link}>
        {text.details}
        <span className="sr-only">: {project.title}</span>
      </a>
      {(project.demo || project.lab) && (
        <a href={`${href}#demo`} className={link}>
          {project.demo ? text.play : text.try}
          <span className="sr-only">: {project.title}</span>
        </a>
      )}
      {project.repo && (
        <a href={project.repo} target="_blank" rel="noreferrer" className={link}>
          {text.code}
          <span className="sr-only">: {project.title}</span>
        </a>
      )}
    </p>
  );
}

// Los proyectos con captura ocupan una franja de lado a lado
function Feature({ project, href, text, flip }) {
  return (
    <article className={`paint-${project.color} overflow-hidden bg-[var(--paint)] px-5 py-12 text-[var(--on-paint,#fff)] sm:px-8 md:py-16`}>
      <div className="mx-auto grid max-w-[1176px] items-center gap-x-14 gap-y-8 lg:grid-cols-[1fr_1.25fr]">
        <div className={`flex flex-col ${flip ? "lg:order-2" : ""}`}>
          <h3 className="sign sign-3d text-[clamp(2.6rem,5.4vw,4.4rem)]">{project.title}</h3>
          <p className="mt-4 text-xl font-bold leading-snug">{project.tagline}</p>
          <p className="mt-3 text-[17px] leading-relaxed">{project.description}</p>
          <p className="stencil mt-5 text-xl !leading-snug text-[var(--trim,#ffc81e)]">{project.stack.join(" – ")}</p>
          <Links project={project} href={href} text={text} />
        </div>
        <a href={href} tabIndex={-1} aria-hidden="true" className={`bus-window m-1 block ${flip ? "lg:-ml-24" : "lg:-mr-24"}`}>
          <Image src={project.image} alt="" width={1200} height={750} sizes="(min-width: 1024px) 720px, 100vw" className="w-full" />
        </a>
      </div>
    </article>
  );
}

function Panel({ project, href, text, wide }) {
  return (
    <article className={`box paint-${project.color} flex flex-col overflow-hidden ${wide}`}>
      <a href={href} tabIndex={-1} aria-hidden="true" className="block aspect-[400/222] max-h-80 w-full">
        <ProjectArt slug={project.slug} className="block h-full w-full" />
      </a>
      <div className="flex flex-1 flex-col px-6 pb-7 pt-5">
        <h3 className="sign text-[2rem]">{project.title}</h3>
        <p className="mt-2 text-lg font-bold leading-snug">{project.tagline}</p>
        <p className="mt-2">{project.description}</p>
        <p className="stencil mt-4 text-lg !leading-snug">{project.stack.join(" – ")}</p>
        <Links project={project} href={href} text={text} />
      </div>
    </article>
  );
}

// Reparte los paneles en filas completas de dos o tres
function span(i, total) {
  if (total === 1) return "md:col-span-6 md:grid md:grid-cols-2 md:items-center";
  const pairs = total % 3 === 0 ? 0 : total % 3 === 2 ? 2 : 4;
  return i < pairs ? "md:col-span-3" : "md:col-span-3 lg:col-span-2";
}

// `filter` es { category } o { tech }; lo comparte con las ventanas del bus
export default function Projects({ filter, setFilter }) {
  const { lang, t } = useLanguage();
  const { projects, profile, ui } = t;
  const text = ui.projects;
  const visible = projects.filter((p) =>
    filter.tech ? p.stack.includes(filter.tech) : filter.category === "all" || p.category === filter.category
  );
  const features = visible.filter((p) => p.image);
  const panels = visible.filter((p) => !p.image);
  const hrefOf = (p) => projectPaths(p.slug)[lang];
  const tab = (on) => `h-11 rounded-xl border-2 px-4 font-bold ${on ? "border-ink bg-ink text-bg" : "border-line text-muted hover:border-ink hover:text-ink"}`;

  return (
    <section id="proyectos" aria-labelledby="proyectos-t" className="pb-16 pt-16 md:pb-24 md:pt-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <h2 id="proyectos-t" className="sign text-[clamp(2.9rem,8vw,6rem)]">{text.title}</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted md:text-xl">{text.subtitle}</p>
        <div className="my-9 flex flex-wrap gap-2">
          {text.filters.map(({ id, name }) => {
            const on = !filter.tech && filter.category === id;
            return <button key={id} onClick={() => setFilter({ category: id })} aria-pressed={on} className={tab(on)}>{name}</button>;
          })}
          {filter.tech && (
            <button onClick={() => setFilter({ category: "all" })} aria-label={`${text.clear}: ${filter.tech}`} className={tab(true)}>
              {filter.tech} ✕
            </button>
          )}
        </div>
      </div>

      {features.map((p, i) => <Feature key={p.slug} project={p} href={hrefOf(p)} text={text} flip={i % 2 === 1} />)}

      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {panels.length > 0 && (
          <div className={`grid gap-5 md:grid-cols-6 ${features.length ? "mt-5 md:mt-8" : ""}`}>
            {panels.map((p, i) => <Panel key={p.slug} project={p} href={hrefOf(p)} text={text} wide={span(i, panels.length)} />)}
          </div>
        )}
        <p className="mt-10">
          <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer" className="btn">{text.more}</a>
        </p>
      </div>
    </section>
  );
}
