"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import Section from "./Section";

// Cada elemento es una parada sobre la línea. `open`: todavía en camino.
function Stop({ open, children }) {
  return (
    <li className="relative pb-10 pl-14 last:pb-0 md:pl-16">
      <span aria-hidden="true" className="absolute -bottom-2 left-[13px] top-2 w-2.5 bg-[var(--route)] [li:last-child>&]:hidden" />
      <span aria-hidden="true" className={`absolute left-0 top-0 h-9 w-9 rounded-full border-[7px] border-[var(--route)] ${open ? "bg-bg" : "bg-[#fff]"}`} />
      {children}
    </li>
  );
}

export default function Experience() {
  const { ui, experience, education } = useLanguage().t;
  const text = ui.experience;
  return (
    <Section id="experiencia" title={text.title} band="yellow">
      <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[1.45fr_1fr]">
        <ol className="[--route:var(--line-a)]">
          <Stop open>
            <p className="text-lg text-muted">{text.next}</p>
            <a href="#contacto" className="sign text-3xl underline decoration-[3px] underline-offset-[6px] hover:decoration-[6px] md:text-4xl">{text.nextStop}</a>
          </Stop>
          {experience.map((job) => (
            <Stop key={job.org}>
              <h3 className="text-2xl font-extrabold leading-tight md:text-[1.75rem]">{job.org}</h3>
              <p className="mt-1 text-lg text-muted">{job.role}</p>
              <p className="mt-4 max-w-prose text-lg">{job.summary}</p>
              <ul className="mt-3 grid max-w-prose list-disc gap-x-8 gap-y-1 pl-5 marker:text-accent sm:grid-cols-2">
                {job.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <p className="stencil mt-4 text-xl !leading-snug text-accent">{job.tags.join(" – ")}</p>
            </Stop>
          ))}
        </ol>

        <div>
          <h3 className="sign text-3xl">{text.education}</h3>
          <ol className="mt-8 [--route:var(--line-b)]">
            {education.filter((e) => !e.cvOnly).map((e) => (
              <Stop key={e.title} open={e.state !== "done"}>
                <p className="text-lg font-extrabold leading-snug">{e.title}</p>
                <p className="text-muted">{e.org}</p>
                <p className="text-muted">{e.period ?? e.status}</p>
              </Stop>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
