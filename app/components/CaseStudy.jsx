"use client";
import Image from "next/image";
import { useLanguage } from "../i18n/LanguageProvider";
import { getCase } from "../data/cases";
import { projectPaths } from "../data/routes";
import Architecture from "./Architecture";
import AttackLab from "./AttackLab";
import BookingLab from "./BookingLab";
import Checkers from "./Checkers";
import ProjectArt from "./art/ProjectArt";

function Part({ title, children }) {
  return (
    <section className="grid gap-x-12 gap-y-3 border-t border-line py-9 md:grid-cols-[1fr_2fr]">
      <h2 className="title text-3xl">{title}</h2>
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
      <header className={`paint-${project.color} bg-[var(--paint)] px-5 pt-10 text-[var(--on-paint,#fff)] sm:px-8 md:pt-14 ${project.image ? "pb-28 md:pb-52" : ""}`}>
        <div className={`mx-auto max-w-[1176px] ${project.image ? "" : "grid items-end gap-x-12 gap-y-8 lg:grid-cols-[1.2fr_1fr]"}`}>
          <div className={project.image ? "" : "lg:pb-20"}>
            <a href={section("proyectos")} className="font-semibold underline underline-offset-4">{text.back}</a>
            <h1 className="title mt-7 text-[clamp(2.6rem,7.4vw,6rem)]">{project.title}</h1>
            <p className="mt-6 max-w-2xl text-xl font-medium md:text-2xl">{project.tagline}</p>
          </div>
          <ProjectArt slug={slug} className="block w-full" />
        </div>
      </header>

      <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-12 sm:px-8">
        {project.image && (
          <div className="shot relative -mt-32 mb-14 md:-mt-56">
          <Image
            src={project.image}
            alt={`${ui.projects.screenshot} ${project.title}`}
            width={1200}
            height={750}
            priority
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="w-full"
          />
          </div>
        )}

        <div className="mb-14 grid gap-x-16 gap-y-8 lg:grid-cols-[1.8fr_1fr]">
          <p className="text-xl leading-relaxed">{project.description}</p>
          <ul className="divide-y divide-line self-start border-y border-line font-semibold">
            {project.highlights.map((h) => <li key={h} className="py-2.5">{h}</li>)}
          </ul>
        </div>

        <Part title={text.problem}><p>{study.problem}</p></Part>
        <Part title={text.decisions}>
          <ul className="list-disc space-y-3 pl-5 marker:text-accent">
            {study.decisions.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </Part>
        <Part title={text.result}><p>{study.result}</p></Part>
        <Part title={text.stack}>
          <p className="text-lg">{project.stack.join(", ")}</p>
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
        {study.lab === "attack" && <AttackLab />}
        {study.lab === "bookings" && <BookingLab />}
        {study.gallery && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {study.gallery.map((g) => (
              <figure key={g.src}>
                <Image src={g.src} alt="" width={1200} height={750} sizes="(min-width: 768px) 560px, 100vw" className="w-full rounded-xl border border-line" />
                <figcaption className="mt-2 text-muted">{g.alt}</figcaption>
              </figure>
            ))}
          </div>
        )}

        <p className="mt-16 border-t border-line pt-8">
          <span className="text-muted">{text.next}</span>
          <a href={projectPaths(next.slug)[lang]} className="title block text-4xl hover:underline md:text-5xl">{next.title}</a>
        </p>
      </div>
    </article>
  );
}
