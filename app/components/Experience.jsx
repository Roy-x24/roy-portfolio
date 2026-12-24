"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import Section from "./Section";

export default function Experience() {
  const { ui, experience, education } = useLanguage().t;
  return (
    <Section id="experiencia" title={ui.experience.title} className="bg-surface">
      <div className="divide-y divide-line border-y border-line">
        {experience.map((job) => (
          <article key={job.org} className="grid gap-x-12 gap-y-3 py-8 md:grid-cols-[1fr_1.6fr]">
            <div>
              <h3 className="text-2xl font-bold leading-tight">{job.org}</h3>
              <p className="mt-2 text-muted">{job.role}</p>
            </div>
            <div>
              <p className="text-lg">{job.summary}</p>
              <ul className="mt-4 grid list-disc gap-x-8 gap-y-1 pl-5 text-muted marker:text-accent sm:grid-cols-2">
                {job.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <p className="mt-4 text-sm font-semibold">{job.tags.join(", ")}</p>
            </div>
          </article>
        ))}
      </div>

      <h3 className="stencil mt-16 text-3xl md:text-4xl">{ui.experience.education}</h3>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {education.filter((e) => !e.cvOnly).map((e) => (
          <li key={e.title} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-4">
            <span>
              <strong className="font-bold">{e.title}</strong>
              <span className="block text-muted">{e.org}</span>
            </span>
            <span className="text-muted">{e.period ?? e.status}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
