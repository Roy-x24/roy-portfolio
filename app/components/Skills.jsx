"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import Section from "./Section";

const paint = ["#7dffd0", "#ffe45c", "#ff8fc0", "#7fd8ff", "#ffb35c", "#ffffff"];

// El parabrisas: aquí los diablos rojos rotulan su ruta con pintura fluorescente
export default function Skills() {
  const { ui, skillGroups, softSkills } = useLanguage().t;
  const rows = [...skillGroups, { title: ui.skills.soft, items: softSkills }];
  return (
    <Section id="habilidades" title={ui.skills.title} subtitle={ui.skills.subtitle} band="red">
      <div className="relative overflow-hidden rounded-[36px_36px_22px_22px] border-[10px] border-[#e8eff1] bg-[#14111a] shadow-[0_0_0_3px_#6f828b] md:rounded-[64px_64px_28px_28px] md:border-[14px]">
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          <path d="M12 100 L38 0 H50 L24 100 Z M56 100 L82 0 H86 L60 100 Z" fill="#fff" opacity="0.05" />
        </svg>
        {/* Flecos del parasol */}
        <div aria-hidden="true" className="h-7 bg-[radial-gradient(circle_at_14px_8px,#ffc81e_11px,transparent_12px),radial-gradient(circle_at_42px_8px,#ff5c9a_11px,transparent_12px)] [background-size:56px_28px]" />
        <dl className="relative grid gap-x-14 gap-y-9 px-5 pb-12 pt-7 sm:px-9 md:grid-cols-2 md:px-12 md:pb-20 md:pt-9">
          <div aria-hidden="true" className="absolute inset-y-0 left-1/2 -ml-[5px] hidden w-2.5 bg-[#e8eff1] md:block" />
          {rows.map((g, i) => (
            <div key={g.title} style={{ color: paint[i % paint.length] }}>
              <dt className="sign text-2xl">{g.title}</dt>
              <dd className="stencil mt-2 text-[clamp(1.5rem,2.7vw,2.1rem)] !leading-[1.15]">{g.items.join(" – ")}</dd>
            </div>
          ))}
        </dl>
        {/* Limpiaparabrisas */}
        <svg aria-hidden="true" viewBox="0 0 1000 60" className="absolute inset-x-0 bottom-0 hidden w-full md:block">
          {[90, 590].map((x) => (
            <g key={x} fill="none" stroke="#000" strokeLinecap="round">
              <path d={`M${x} 62 L${x + 130} 26`} stroke="#8d9ea6" strokeWidth="5" />
              <path d={`M${x + 20} 42 L${x + 280} 10`} stroke="#3a3442" strokeWidth="7" />
            </g>
          ))}
        </svg>
      </div>
    </Section>
  );
}
