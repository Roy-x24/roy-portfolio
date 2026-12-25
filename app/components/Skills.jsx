"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import Section from "./Section";

export default function Skills() {
  const { ui, skillGroups, softSkills } = useLanguage().t;
  const rows = [...skillGroups, { title: ui.skills.soft, items: softSkills }];
  return (
    <Section id="habilidades" title={ui.skills.title} subtitle={ui.skills.subtitle} band="ink">
      <dl className="divide-y divide-line border-y border-line">
        {rows.map((g) => (
          <div key={g.title} className="grid gap-x-8 gap-y-2 py-5 sm:grid-cols-[11rem_1fr] sm:items-baseline">
            <dt className="font-semibold text-accent">{g.title}</dt>
            <dd className="text-xl font-medium leading-snug">{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
