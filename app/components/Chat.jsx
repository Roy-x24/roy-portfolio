"use client";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";

export default function Chat() {
  const { lang, t } = useLanguage();
  const text = t.ui.chat;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [value, setValue] = useState("");
  const [state, setState] = useState("idle"); // idle | waiting | error | limit
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, state]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const send = async (e) => {
    e.preventDefault();
    const question = value.trim();
    if (!question || state === "waiting") return;
    const next = [...messages, { role: "user", content: question }];
    setMessages(next);
    setValue("");
    setState("waiting");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, messages: next }),
      });
      if (!res.ok) throw new Error(res.status === 429 ? "limit" : "error");
      const { reply } = await res.json();
      setMessages([...next, { role: "assistant", content: reply }]);
      setState("idle");
    } catch (err) {
      // La pregunta vuelve al campo para poder reintentar
      setMessages(messages);
      setValue(question);
      setState(err.message === "limit" ? "limit" : "error");
    }
  };

  if (!open)
    return (
      <button onClick={() => setOpen(true)} className="btn btn-solid fixed bottom-4 right-4 z-40 shadow-lg print:hidden">
        {text.open}
      </button>
    );

  return (
    <div
      role="dialog"
      aria-label={text.title}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      className="fixed inset-x-3 bottom-3 z-40 flex h-[min(32rem,75svh)] flex-col overflow-hidden rounded-2xl border-2 border-ink bg-bg shadow-2xl sm:left-auto sm:right-4 sm:w-96 print:hidden"
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <h2 className="font-bold">{text.title}</h2>
        <button onClick={() => setOpen(false)} className="link">{text.close}</button>
      </div>
      <div ref={bodyRef} aria-live="polite" tabIndex={0} className="flex-1 space-y-3 overflow-y-auto p-4">
        <p className="text-sm text-muted">{text.hello}</p>
        {messages.map((m, i) => (
          <p key={i} className={`whitespace-pre-wrap break-words rounded-xl px-3 py-2 ${m.role === "user" ? "ml-8 bg-ink text-bg" : "mr-4 bg-surface"}`}>
            {m.content}
          </p>
        ))}
        {state === "waiting" && <p className="text-muted">{text.waiting}…</p>}
        {(state === "error" || state === "limit") && <p className="font-semibold">{text[state]}</p>}
      </div>
      <form onSubmit={send} className="flex gap-2 border-t border-line p-3">
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          maxLength={400}
          placeholder={text.placeholder}
          aria-label={text.title}
          className="field"
        />
        <button disabled={state === "waiting"} className="btn btn-solid disabled:opacity-60">{text.send}</button>
      </form>
    </div>
  );
}
