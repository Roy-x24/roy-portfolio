"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import Section from "./Section";

export default function Skills() {
  const { ui, skillGroups, softSkills } = useLanguage().t;
  const rows = [...skillGroups, { title: ui.skills.soft, items: softSkills }];
  return (
    <Section id="habilidades" title={ui.skills.title} subtitle={ui.skills.subtitle}>
      <dl className="divide-y divide-line border-y border-line">
        {rows.map((g) => (
          <div key={g.title} className="grid gap-x-12 gap-y-1 py-5 md:grid-cols-[1fr_2.6fr] md:items-baseline">
            <dt className="text-muted">{g.title}</dt>
            <dd className="text-xl font-semibold md:text-2xl md:leading-snug">{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
