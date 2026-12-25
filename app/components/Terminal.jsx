"use client";
import { useRef, useState, useEffect } from "react";
import Section from "./Section";
import { useLanguage } from "../i18n/LanguageProvider";
import { getContent } from "../data/portfolio";

function buildCommands({ profile, skillGroups, projects, experience, education, ui }) {
  const text = ui.terminal;
  return {
    help: text.help,
    whoami: text.whoami,
    skills: skillGroups.map((g) => `${g.title.padEnd(20)} ${g.items.join(", ")}`),
    projects: projects.map((p) => `▸ ${p.title} — ${p.tagline}${p.repo ? `\n    ${p.repo}` : ""}`),
    experience: experience.map((e) => `▸ ${e.org}\n    ${e.role}`),
    education: education.map((e) => `▸ ${e.title} (${e.org}) [${e.status}]`),
    contact: [
      `email     ${profile.email}`,
      `linkedin  ${profile.linkedin}`,
      `github    ${profile.github}`,
    ],
    "sudo hire roy": text.hire,
    play: ["🏗"],
  };
}

export default function Terminal() {
  const { t, setLang } = useLanguage();
  const text = t.ui.terminal;
  const commands = buildCommands(t);
  const [lines, setLines] = useState([{ type: "welcome" }]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [hIndex, setHIndex] = useState(-1);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    // Solo desplaza el contenedor interno, nunca la página
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setLines([]);
      return;
    }
    if (cmd === "play") window.dispatchEvent(new Event("open-crane"));
    const newLang = cmd.match(/^lang (es|en)$/)?.[1];
    let out;
    if (newLang) {
      setLang(newLang);
      out = [getContent(newLang).ui.terminal.langSet];
    } else if (Object.hasOwn(commands, cmd)) out = commands[cmd];
    else out = [text.notFound.replace("{cmd}", () => cmd)];
    setLines((l) => [
      ...l,
      { type: "in", text: raw },
      ...out.map((text) => ({ type: "out", text })),
    ]);
    setHistory((h) => [raw, ...h]);
    setHIndex(-1);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      run(value);
      setValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const i = Math.min(hIndex + 1, history.length - 1);
      if (history[i] !== undefined) {
        setHIndex(i);
        setValue(history[i]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const i = hIndex - 1;
      setHIndex(i);
      setValue(i >= 0 ? history[i] : "");
    }
  };

  return (
    <Section id="terminal" title={text.title} subtitle={text.subtitle} band="ink">
      <div
        className="cursor-text overflow-hidden rounded-2xl border-2 border-line bg-surface"
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
      >
        <div ref={bodyRef} tabIndex={0} role="log" aria-label={text.title} className="h-80 overflow-y-auto p-4 font-mono text-[13px] leading-6 sm:p-6 sm:text-sm">
          {lines.map((l, i) =>
            l.type === "in" ? (
              <div key={i}>
                <span className="text-[#ffcb3d]">roy@panama:~$ </span>
                {l.text}
              </div>
            ) : (
              <div key={i} className="whitespace-pre-wrap break-words">
                {l.type === "welcome" ? text.welcome : l.text}
              </div>
            )
          )}
          <div className="flex">
            <span className="text-[#ffcb3d]">roy@panama:~$&nbsp;</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label={text.input}
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent outline-none"
            />
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {["help", "whoami", "projects", "skills", "play", "sudo hire roy"].map((c) => (
          <button key={c} onClick={() => run(c)} className="min-h-9 rounded-xl border-2 border-muted px-3 font-mono text-sm text-muted hover:text-ink">
            {c}
          </button>
        ))}
      </div>
    </Section>
  );
}
