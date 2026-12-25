"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { useLanguage } from "../i18n/LanguageProvider";
import { getLabs } from "../data/labs";
import { cvPaths, projectPaths } from "../data/routes";
import { toggleTheme } from "../lib/theme";

function buildItems({ profile, projects, ui }, { lang, setLang, section }) {
  const text = ui.palette;
  const sections = [...ui.nav.items, { id: "github", name: text.github }, { id: "terminal", name: "Terminal" }];
  return [
    ...sections.map((s) => ({ label: `${text.goTo} ${s.name}`, hint: text.section, href: section(s.id) })),
    ...projects.map((p) => ({ label: p.title, hint: ui.projects.title, href: projectPaths(p.slug)[lang] })),
    { label: text.switchLang, hint: text.action, run: () => setLang(lang === "es" ? "en" : "es") },
    { label: text.theme, hint: text.action, run: toggleTheme },
    { label: getLabs(lang).crane.title, hint: text.action, run: () => window.dispatchEvent(new Event("open-crane")) },
    { label: ui.nav.cv, hint: text.action, href: profile.cv, download: true },
    { label: text.viewCv, hint: text.action, href: cvPaths[lang], external: true },
    { label: `${text.open} GitHub`, hint: text.external, href: profile.github, external: true },
    { label: `${text.open} LinkedIn`, hint: text.external, href: profile.linkedin, external: true },
    { label: text.email, hint: text.action, href: `mailto:${profile.email}` },
  ];
}

// Paleta de comandos estilo VS Code: Ctrl/Cmd + K
export default function CommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  // Se monta solo al abrir, así su estado siempre empieza limpio
  return open ? <Palette close={() => setOpen(false)} /> : null;
}

function Palette({ close }) {
  const { lang, t, setLang, section } = useLanguage();
  const text = t.ui.palette;
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);

  const results = useMemo(
    () =>
      buildItems(t, { lang, setLang, section }).filter((i) =>
        i.label.toLowerCase().includes(query.toLowerCase())
      ),
    [query, t, lang, setLang, section]
  );

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const go = (item) => {
    close();
    if (item.run) item.run();
    else if (item.external) window.open(item.href, "_blank", "noopener");
    else {
      const a = document.createElement("a");
      a.href = item.href;
      if (item.download) {
        a.download = "";
        track("cv_download", { lang });
      }
      a.click();
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter" && results[sel]) go(results[sel]);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-[15vh]"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label={text.name}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border-2 border-line bg-bg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSel(0);
          }}
          onKeyDown={onKeyDown}
          aria-label={text.name}
          placeholder={text.placeholder}
          className="w-full border-b border-line bg-transparent px-5 py-4 outline-none placeholder:text-muted"
        />
        <ul className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-4 py-6 text-center text-sm text-muted">{text.empty}</li>
          )}
          {results.map((r, i) => (
            <li key={r.label}>
              <button
                onMouseEnter={() => setSel(i)}
                onClick={() => go(r)}
                className={`flex w-full items-center justify-between gap-4 rounded-xl px-4 py-2.5 text-left ${
                  i === sel ? "bg-ink text-bg" : ""
                }`}
              >
                {r.label}
                <span className="shrink-0 text-xs opacity-75">{r.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
