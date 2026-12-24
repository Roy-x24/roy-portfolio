"use client";
import Image from "next/image";
import { useLanguage } from "../i18n/LanguageProvider";
import Section from "./Section";

export default function About() {
  const { ui, principles } = useLanguage().t;
  return (
    <Section id="sobre-mi" title={ui.about.title} className="bg-surface">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-lg md:text-xl md:leading-relaxed">
          {ui.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <Image src="/Roy.jpg" alt={ui.about.photo} width={112} height={112} className="h-28 w-28 rounded object-cover" />
        </div>
        <ul className="space-y-6 self-start border-l-4 border-accent pl-6">
          {principles.map((p) => (
            <li key={p.title}>
              <h3 className="font-bold">{p.title}</h3>
              <p className="text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
