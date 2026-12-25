"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import Section from "./Section";

export default function Experience() {
  const { ui, experience, education } = useLanguage().t;
  return (
    <Section id="experiencia" title={ui.experience.title} band="soft">
      <div className="space-y-12">
        {experience.map((job) => (
          <article key={job.org}>
            <h3 className="title text-2xl md:text-[1.75rem]">{job.org}</h3>
            <p className="mt-1.5 font-semibold text-accent">{job.role}</p>
            <p className="mt-4 max-w-prose text-lg leading-relaxed">{job.summary}</p>
            <ul className="mt-4 grid list-disc gap-x-10 gap-y-1.5 pl-5 text-muted marker:text-accent sm:grid-cols-2">
              {job.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
            <p className="mt-4 text-[15px] text-muted">{job.tags.join(", ")}</p>
          </article>
        ))}
      </div>

      <h3 className="title mt-16 text-2xl">{ui.experience.education}</h3>
      <ul className="mt-5 divide-y divide-line border-y border-line">
        {education.filter((e) => !e.cvOnly).map((e) => (
          <li key={e.title} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-4">
            <span>
              <span className="font-semibold">{e.title}</span>
              <span className="block text-muted">{e.org}</span>
            </span>
            <span className="text-muted">{e.period ?? e.status}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
