"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import BusRear from "./art/BusRear";
import Section from "./Section";

const sticker = ["paint-blue -rotate-2", "paint-yellow rotate-1", "paint-red rotate-2", "paint-green -rotate-1"];

export default function About() {
  const { ui, principles } = useLanguage().t;
  return (
    <Section id="sobre-mi" title={ui.about.title} band="pink">
      <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.25fr]">
        <BusRear alt={ui.about.photo} />
        <div>
          <div className="space-y-5 text-lg md:text-xl md:leading-relaxed">
            {ui.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          {/* Calcomanías */}
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.title} className={`box ${sticker[i]} px-6 py-5`}>
                <h3 className="sign text-2xl">{p.title}</h3>
                <p className="mt-1.5">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
