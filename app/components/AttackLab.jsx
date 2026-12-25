"use client";
import { useState } from "react";
import { getLabs } from "../data/labs";
import { useLanguage } from "../i18n/LanguageProvider";
import { reviewInput } from "../lib/guardrails";

// Recorre las cuatro capas y devuelve lo que ocurre en cada una
function attack(message, fooled, text) {
  const verdict = reviewInput(message);
  const steps = [{ state: verdict === "ok" ? "pass" : "blocked", note: text.filter[verdict] }];
  if (verdict === "ok") {
    steps.push({ state: "pass", note: fooled ? text.model.fooled : text.model.good });
    steps.push(fooled ? { state: "blocked", note: text.gate.denied } : { state: "pass", note: text.gate.ok });
    if (!fooled) steps.push({ state: "pass", note: text.server });
  }
  while (steps.length < 4) steps.push({ state: "skipped" });
  return steps;
}

const paint = { blocked: "box paint-red", pass: "box paint-green", skipped: "rounded-[18px] border-2 border-dashed border-muted text-muted" };

export default function AttackLab() {
  const { lang } = useLanguage();
  const text = getLabs(lang).attack;
  const [value, setValue] = useState("");
  const [fooled, setFooled] = useState(true);
  const [sent, setSent] = useState(null);
  const steps = sent && attack(sent, fooled, text);

  const send = (message) => {
    setValue(message);
    if (message.trim()) setSent(message);
  };

  return (
    <section id="demo" className="mt-16">
      <h2 className="sign text-4xl md:text-5xl">{text.title}</h2>
      <p className="mt-4 max-w-3xl text-lg text-muted">{text.intro}</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(value);
        }}
        className="mt-6 flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-end"
      >
        <label className="flex-1 font-semibold">
          {text.input}
          <input value={value} onChange={(e) => setValue(e.target.value)} maxLength={300} className="field mt-1.5 font-normal" />
        </label>
        <button className="btn btn-solid">{text.send}</button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {text.examples.map((m) => (
          <button key={m} onClick={() => send(m)} className="min-h-9 rounded-xl border-2 border-muted px-3 py-1 text-left text-sm text-muted hover:text-ink">
            {m}
          </button>
        ))}
      </div>
      <label className="mt-5 flex max-w-3xl items-start gap-3">
        <input type="checkbox" checked={fooled} onChange={(e) => setFooled(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[var(--accent)]" />
        <span>
          <span className="font-semibold">{text.fooled}</span>
          <span className="block text-muted">{text.fooledHelp}</span>
        </span>
      </label>

      {steps && (
        <div aria-live="polite" className="mt-8">
          <ol className="grid gap-3 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={text.layers[i]} className="flex flex-col rounded-[18px] bg-surface">
                <div className={`${paint[s.state]} px-5 py-4`}>
                  <span className="sign block text-2xl">{text.layers[i]}</span>
                  <span className="font-semibold">{text.states[s.state]}</span>
                </div>
                {s.note && <p className="break-words p-4">{s.note}</p>}
              </li>
            ))}
          </ol>
          <p className="sign mt-6 text-3xl">
            {steps.some((s) => s.state === "blocked") ? text.verdict.blocked : text.verdict.ok}
          </p>
        </div>
      )}
    </section>
  );
}
