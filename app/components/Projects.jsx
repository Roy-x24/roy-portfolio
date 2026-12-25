"use client";
import Image from "next/image";
import { useLanguage } from "../i18n/LanguageProvider";
import { projectPaths } from "../data/routes";
import ProjectArt from "./art/ProjectArt";
import Section from "./Section";

function Links({ project, href, text }) {
  return (
    <p className="flex flex-wrap gap-x-6 gap-y-2">
      <a href={href} className="link">
        {text.details}
        <span className="sr-only">: {project.title}</span>
      </a>
      {(project.demo || project.lab) && (
        <a href={`${href}#demo`} className="link">
          {project.demo ? text.play : text.try}
          <span className="sr-only">: {project.title}</span>
        </a>
      )}
      {project.repo && (
        <a href={project.repo} target="_blank" rel="noreferrer" className="link">
          {text.code}
          <span className="sr-only">: {project.title}</span>
        </a>
      )}
    </p>
  );
}

// Los proyectos con captura van primero y en grande
function Feature({ project, href, text }) {
  return (
    <article className="grid items-center gap-x-14 gap-y-8 border-t border-line py-10 md:py-14 lg:grid-cols-[1.5fr_1fr]">
      <a href={href} tabIndex={-1} aria-hidden="true" className={`paint-${project.color} block overflow-hidden rounded-xl bg-[var(--paint)] px-5 pt-5 sm:px-10 sm:pt-10`}>
        <Image src={project.image} alt="" width={1200} height={750} sizes="(min-width: 1024px) 640px, 100vw" className="shot aspect-[16/10] w-full !rounded-b-none object-cover object-top" />
      </a>
      <div>
        <h3 className="title text-[clamp(1.9rem,3vw,2.6rem)]">{project.title}</h3>
        <p className="mt-3 text-lg font-semibold leading-snug">{project.tagline}</p>
        <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-5 divide-y divide-line border-y border-line font-semibold">
          {project.highlights.map((h) => <li key={h} className="py-2">{h}</li>)}
        </ul>
        <p className="mb-6 mt-4 text-[15px] text-muted">{project.stack.join(", ")}</p>
        <Links project={project} href={href} text={text} />
      </div>
    </article>
  );
}

function Row({ project, href, text }) {
  return (
    <article className="grid gap-x-10 gap-y-5 border-t border-line py-8 md:grid-cols-[13rem_1fr] lg:grid-cols-[15rem_1fr_1.25fr]">
      <a href={href} tabIndex={-1} aria-hidden="true" className={`paint-${project.color} block aspect-[400/230] w-full self-start overflow-hidden rounded-xl bg-[var(--paint)]`}>
        <ProjectArt slug={project.slug} className="block h-full w-full" />
      </a>
      <div>
        <h3 className="title text-2xl">{project.title}</h3>
        <p className="mt-2 font-semibold leading-snug">{project.tagline}</p>
        <p className="mt-2 text-[15px] text-muted">{project.stack.join(", ")}</p>
      </div>
      <div className="md:col-start-2 lg:col-start-3">
        <p className="mb-4 leading-relaxed text-muted">{project.description}</p>
        <Links project={project} href={href} text={text} />
      </div>
    </article>
  );
}

// `filter` es { category } o { tech }; lo comparte con las ventanas del bus
export default function Projects({ filter, setFilter }) {
  const { lang, t } = useLanguage();
  const { projects, profile, ui } = t;
  const text = ui.projects;
  const visible = projects.filter((p) =>
    filter.tech ? p.stack.includes(filter.tech) : filter.category === "all" || p.category === filter.category
  );
  const hrefOf = (p) => projectPaths(p.slug)[lang];
  const tab = (on) => `h-10 rounded-lg border px-4 text-[15px] font-semibold ${on ? "border-ink bg-ink text-bg" : "border-line text-muted hover:border-ink hover:text-ink"}`;

  return (
    <Section id="proyectos" title={text.title} subtitle={text.subtitle} full>
      <div className="mb-10 flex flex-wrap gap-2">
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

      {visible.map((p) => {
        const Item = p.image ? Feature : Row;
        return <Item key={p.slug} project={p} href={hrefOf(p)} text={text} />;
      })}

      <p className="border-t border-line pt-8">
        <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer" className="btn">{text.more}</a>
      </p>
    </Section>
  );
}
