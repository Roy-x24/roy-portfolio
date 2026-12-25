"use client";
import { useLanguage } from "../i18n/LanguageProvider";

const rowY = (i) => 45 + i * 55;
const box = { fill: "var(--bg)", stroke: "var(--ink)", strokeWidth: 1.5 };

function Label({ x, y, children, ...rest }) {
  return (
    <text x={x} y={y} textAnchor="middle" fill="var(--ink)" fontSize="13" fontWeight="600" {...rest}>
      {children}
    </text>
  );
}

// Arquitectura de la plataforma de reservas turísticas
export default function Architecture() {
  const text = useLanguage().t.ui.architecture;
  return (
    <section className="mt-16">
      <h2 className="title text-4xl md:text-5xl">{text.title}</h2>
      <p className="mt-3 text-sm text-muted md:hidden">{text.swipe}</p>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-surface p-3 md:p-8" tabIndex={0} role="group" aria-label={text.title}>
        <svg viewBox="0 0 730 425" className="mx-auto w-full min-w-[600px]" role="img" aria-label={text.alt}>
          <line x1="120" y1="210" x2="190" y2="210" stroke="var(--accent)" strokeWidth="2" className="flow" />
          {text.services.map((s, i) => (
            <g key={s}>
              <path d={`M 290 210 C 340 210, 340 ${rowY(i)}, 385 ${rowY(i)}`} fill="none" stroke="var(--accent)" strokeWidth="1.5" className="flow" />
              <line x1="495" y1={rowY(i) + 13} x2="660" y2={rowY(i) + 13} stroke="var(--keel)" strokeWidth="1.5" strokeDasharray="3 4" />
              <line x1="495" y1={rowY(i) - 6} x2="550" y2={rowY(i) - 6} stroke="var(--muted)" strokeWidth="1.5" />
              <rect x="385" y={rowY(i) - 18} width="110" height="36" rx="8" {...box} />
              <Label x="440" y={rowY(i) + 5}>{s}</Label>
              <path d={`M 550 ${rowY(i) - 13} v 13 a 20 6 0 0 0 40 0 v -13`} {...box} />
              <ellipse cx="570" cy={rowY(i) - 13} rx="20" ry="6" {...box} />
            </g>
          ))}
          <rect x="20" y="185" width="100" height="50" rx="8" {...box} />
          <Label x="70" y="207">{text.client}</Label>
          <Label x="70" y="224" fontWeight="400">React</Label>
          <rect x="190" y="180" width="100" height="60" rx="8" fill="#1c4587" />
          <Label x="240" y="207" fill="#fff">API</Label>
          <Label x="240" y="224" fill="#fff">Gateway</Label>
          <rect x="660" y="15" width="50" height="385" rx="8" fill="#b8141f" />
          <Label x="685" y="215" fill="#fff" transform="rotate(-90 685 215)">{text.events}</Label>
          <Label x="570" y="418" fontWeight="400">{text.database}</Label>
        </svg>
      </div>
    </section>
  );
}
