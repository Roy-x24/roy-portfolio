"use client";
import Image from "next/image";
import { useLanguage } from "../i18n/LanguageProvider";
import { getCase } from "../data/cases";
import { projectPaths } from "../data/routes";
import Architecture from "./Architecture";
import Checkers from "./Checkers";

function Part({ title, children }) {
  return (
    <section className="grid gap-x-12 gap-y-3 border-t border-line py-8 md:grid-cols-[1fr_2fr]">
      <h2 className="stencil text-3xl">{title}</h2>
      <div className="max-w-prose text-lg leading-relaxed">{children}</div>
    </section>
  );
}

export default function CaseStudy({ slug }) {
  const { lang, t, section } = useLanguage();
  const { projects, profile, ui } = t;
  const text = ui.caseStudy;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const study = getCase(lang, slug);

  return (
    <article>
      <header className={`box paint-${project.color} px-5 py-12 sm:px-8 md:py-20`}>
        <div className="mx-auto max-w-6xl">
          <a href={section("proyectos")} className="font-semibold underline underline-offset-4">{text.back}</a>
          <h1 className="stencil mt-6 text-5xl sm:text-7xl md:text-8xl">{project.title}</h1>
          <p className="mt-5 max-w-2xl text-xl font-semibold">{project.tagline}</p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 xl:px-0">
        {project.image && (
          <Image
            src={project.image}
            alt={`${ui.projects.screenshot} ${project.title}`}
            width={1200}
            height={750}
            priority
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="mb-12 w-full border border-line"
          />
        )}

        <p className="mb-10 max-w-3xl text-xl leading-relaxed md:text-2xl">{project.description}</p>

        <Part title={text.problem}><p>{study.problem}</p></Part>
        <Part title={text.decisions}>
          <ul className="list-disc space-y-3 pl-5 marker:text-accent">
            {study.decisions.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </Part>
        <Part title={text.result}><p>{study.result}</p></Part>
        <Part title={text.stack}>
          <p className="font-semibold">{project.stack.join(", ")}</p>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-base">
            {project.repo ? (
              <a href={project.repo} target="_blank" rel="noreferrer" className="btn">{ui.projects.code}</a>
            ) : (
              <>
                <span className="text-muted">{text.privateCode}</span>
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(`${ui.projects.demoSubject}: ${project.title}`)}`}
                  className="link"
                >
                  {ui.projects.demo}
                </a>
              </>
            )}
          </p>
        </Part>

        {study.demo && <Checkers />}
        {study.architecture && <Architecture />}
        {study.gallery && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {study.gallery.map((g) => (
              <figure key={g.src}>
                <Image src={g.src} alt="" width={1200} height={750} sizes="(min-width: 768px) 560px, 100vw" className="w-full border border-line" />
                <figcaption className="mt-2 text-muted">{g.alt}</figcaption>
              </figure>
            ))}
          </div>
        )}

        <p className="mt-16 border-t-4 border-ink pt-6">
          <span className="text-muted">{text.next}</span>
          <a href={projectPaths(next.slug)[lang]} className="stencil block text-4xl hover:underline md:text-5xl">{next.title}</a>
        </p>
      </div>
    </article>
  );
}
