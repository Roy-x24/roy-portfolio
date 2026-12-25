"use client";
import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import Section from "./Section";

const COLORS = {
  TypeScript: "#1546b8",
  JavaScript: "#ffc81e",
  Python: "#0b7a44",
  HTML: "#cf1420",
  PHP: "#c2185f",
  CSS: "#0c9aa3",
  Java: "#ff8a1f",
};
const colorOf = (name) => COLORS[name] ?? "#7b8f98";

// "hoy", "hace 3 días" / "today", "3 days ago"
function ago(iso, lang) {
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" });
  const days = Math.floor((Date.now() - new Date(iso)) / 86400000);
  if (days < 30) return rtf.format(-days, "day");
  if (days < 365) return rtf.format(-Math.floor(days / 30), "month");
  return rtf.format(-Math.floor(days / 365), "year");
}

// Datos reales desde la API pública de GitHub
export default function GithubLive() {
  const { lang, t } = useLanguage();
  const text = t.ui.github;
  const [data, setData] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("https://api.github.com/users/Roy-x24/repos?per_page=100&sort=pushed");
        const repos = await res.json();
        if (cancelled || !Array.isArray(repos)) return;
        const own = repos.filter((x) => !x.fork);
        if (!own.length) return;
        const langs = {};
        own.forEach((x) => x.language && (langs[x.language] = (langs[x.language] || 0) + 1));
        const total = Object.values(langs).reduce((a, b) => a + b, 0);
        setData({
          langs: Object.entries(langs)
            .sort((a, b) => b[1] - a[1])
            .map(([name, n]) => ({ name, pct: (n / total) * 100 })),
          recent: own.slice(0, 5),
        });
      } catch {
        /* sin conexión o límite de la API: la sección no se muestra */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!data) return null;

  return (
    <Section id="github" title={text.title} subtitle={text.subtitle}>
      <div className="grid gap-12 md:grid-cols-[1fr_1.6fr]">
        <div>
          <h3 className="text-xl font-extrabold">{text.used}</h3>
          <div className="mt-4 flex h-14 gap-1 overflow-hidden rounded-2xl" aria-hidden="true">
            {data.langs.map((l) => (
              <div key={l.name} style={{ width: `${l.pct}%`, background: colorOf(l.name) }} />
            ))}
          </div>
          <ul className="mt-4 space-y-1">
            {data.langs.slice(0, 6).map((l) => (
              <li key={l.name} className="flex items-center gap-3">
                <span className="h-4 w-4 rounded-full" style={{ background: colorOf(l.name) }} />
                {l.name}
                <span className="text-muted">{l.pct.toFixed(0)}%</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-extrabold">{text.recent}</h3>
          <ul className="mt-3 divide-y-2 divide-line border-y-2 border-line text-lg">
            {data.recent.map((r) => (
              <li key={r.id}>
                <a href={r.html_url} target="_blank" rel="noreferrer" className="flex items-baseline justify-between gap-4 py-3 hover:text-accent">
                  <span className="min-w-0 font-semibold break-words">{r.name}</span>
                  <span className="shrink-0 text-muted">{ago(r.pushed_at, lang)}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5">
            <a href={t.profile.github} target="_blank" rel="noreferrer" className="link">{text.profile}</a>
          </p>
        </div>
      </div>
    </Section>
  );
}
