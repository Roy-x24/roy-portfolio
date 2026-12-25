"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import BusRear from "./art/BusRear";
import Section from "./Section";

export default function About() {
  const { ui, principles } = useLanguage().t;
  return (
    <Section id="sobre-mi" title={ui.about.title} full>
      <div className="grid items-center gap-x-20 gap-y-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="max-w-prose space-y-5 text-lg leading-relaxed">
            {ui.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-t border-line pt-4">
                <dt className="font-semibold">{p.title}</dt>
                <dd className="mt-1 text-muted">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mx-auto w-full max-w-[380px]"><BusRear alt={ui.about.photo} /></div>
      </div>
    </Section>
  );
}
