"use client";
import Image from "next/image";
import { useLanguage } from "../i18n/LanguageProvider";
import { projectPaths } from "../data/routes";
import Section from "./Section";

function ProjectCard({ project, wide }) {
  const { lang, t } = useLanguage();
  const text = t.ui.projects;
  const href = projectPaths(project.slug)[lang];
  return (
    <article className={`flex flex-col bg-surface ${wide ? "md:col-span-2 md:grid md:grid-cols-2" : ""}`}>
      <a href={href} tabIndex={-1} aria-hidden="true" className={`box paint-${project.color} flex min-h-52 flex-col overflow-hidden p-5 sm:p-6 ${project.image ? "pb-0 sm:pb-0" : "flex-1 justify-end"}`}>
        <span className="stencil text-4xl sm:text-5xl">{project.title}</span>
        {project.image && (
          <Image
            src={project.image}
            alt=""
            width={1200}
            height={750}
            sizes="(min-width: 768px) 560px, 100vw"
            className="mt-5 aspect-[16/9] w-full object-cover object-top"
          />
        )}
      </a>
      <div className={`flex flex-col p-5 sm:p-6 ${project.image ? "flex-1" : ""}`}>
        <h3 className="text-xl font-bold leading-snug">
          <a href={href} className="hover:underline">
            <span className="sr-only">{project.title}: </span>
            {project.tagline}
          </a>
        </h3>
        <p className="mt-3 text-muted">{project.description}</p>
        <p className="mt-4 text-sm font-semibold">{project.stack.join(", ")}</p>
        <p className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-5">
          <a href={href} className="link">
            {project.demo ? text.play : text.details}
            <span className="sr-only">: {project.title}</span>
          </a>
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="link">
              {text.code}
              <span className="sr-only">: {project.title}</span>
            </a>
          )}
        </p>
      </div>
    </article>
  );
}

// `filter` es { category } o { tech }; lo comparte con el barco de la portada
export default function Projects({ filter, setFilter }) {
  const { projects, profile, ui } = useLanguage().t;
  const text = ui.projects;
  const visible = projects.filter((p) =>
    filter.tech ? p.stack.includes(filter.tech) : filter.category === "all" || p.category === filter.category
  );

  return (
    <Section id="proyectos" title={text.title} subtitle={text.subtitle}>
      <div className="mb-8 flex flex-wrap gap-2">
        {text.filters.map(({ id, name }) => {
          const on = !filter.tech && filter.category === id;
          return (
            <button
              key={id}
              onClick={() => setFilter({ category: id })}
              aria-pressed={on}
              className={`h-11 rounded border-2 px-4 font-semibold ${on ? "border-ink bg-ink text-bg" : "border-line text-muted hover:border-ink hover:text-ink"}`}
            >
              {name}
            </button>
          );
        })}
        {filter.tech && (
          <button
            onClick={() => setFilter({ category: "all" })}
            aria-label={`${text.clear}: ${filter.tech}`}
            className="h-11 rounded border-2 border-ink bg-ink px-4 font-semibold text-bg"
          >
            {filter.tech} ✕
          </button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((p, i) => (
          <ProjectCard key={p.slug} project={p} wide={visible.length % 2 === 1 && i === 0} />
        ))}
      </div>

      <p className="mt-10">
        <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer" className="btn">
          {text.more}
        </a>
      </p>
    </Section>
  );
}
