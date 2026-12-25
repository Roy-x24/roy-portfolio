"use client";
import { useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import { getLabs } from "../data/labs";
import Bridge from "./art/Bridge";
import PanamaClock from "./PanamaClock";
import Section from "./Section";

const CALL = 2; // posición de "Agendar una llamada" en los motivos

export default function Contact() {
  const { lang, t } = useLanguage();
  const { profile, ui } = t;
  const text = ui.contact;
  const [topic, setTopic] = useState(0);
  const [copied, setCopied] = useState(false);

  // Sin servidor: el mensaje se redacta aquí y sale desde el correo o WhatsApp del visitante
  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const when = data.get("when");
    const body = [
      data.get("message"),
      when && `${text.when}: ${new Date(when).toLocaleString(lang, { dateStyle: "full", timeStyle: "short" })}`,
      `${text.from}: ${data.get("name")}`,
    ]
      .filter(Boolean)
      .join("\n\n");
    const subject = text.topics[topic];

    if (e.nativeEvent.submitter?.value === "whatsapp") {
      window.open(`${profile.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`, "_blank", "noopener");
    } else {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sin permiso de portapapeles: el enlace de email sigue disponible */
    }
  };

  return (
    <Section id="contacto" title={text.title} subtitle={text.text} band="sky" className="sky relative overflow-x-clip !pb-0">
      <PanamaClock />
      <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
          <label className="font-semibold">
            {text.name}
            <input name="name" required maxLength={80} autoComplete="name" className="field mt-1.5 font-normal" />
          </label>
          <label className="font-semibold">
            {text.topic}
            <select value={topic} onChange={(e) => setTopic(Number(e.target.value))} className="field mt-1.5 font-normal">
              {text.topics.map((name, i) => <option key={name} value={i}>{name}</option>)}
            </select>
          </label>
          {topic === CALL && (
            <label className="font-semibold sm:col-span-2">
              {text.when}
              <input name="when" type="datetime-local" required className="field mt-1.5 font-normal" />
            </label>
          )}
          <label className="font-semibold sm:col-span-2">
            {text.message}
            <textarea name="message" required rows={5} maxLength={1200} className="field mt-1.5 font-normal" />
          </label>
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <button value="email" className="btn btn-solid">{text.email}</button>
            <button value="whatsapp" className="btn">{text.whatsapp}</button>
          </div>
          <p className="text-sm text-muted sm:col-span-2">{text.note}</p>
        </form>

        <dl className="space-y-5 self-start">
          <div>
            <dt className="text-muted">Email</dt>
            <dd>
              <a className="link break-all" href={`mailto:${profile.email}`}>{profile.email}</a>
              <button onClick={copyEmail} aria-live="polite" className="mt-2 block min-h-9 rounded-xl border-2 border-muted px-3 text-sm text-muted hover:text-ink">
                {copied ? text.copied : text.copy}
              </button>
            </dd>
          </div>
          <div>
            <dt className="text-muted">WhatsApp</dt>
            <dd><a className="link" href={profile.whatsapp} target="_blank" rel="noreferrer">{profile.phone}</a></dd>
          </div>
          <div>
            <dt className="text-muted">LinkedIn</dt>
            <dd><a className="link" href={profile.linkedin} target="_blank" rel="noreferrer">roy-barrera</a></dd>
          </div>
          <div>
            <dt className="text-muted">GitHub</dt>
            <dd><a className="link" href={profile.github} target="_blank" rel="noreferrer">Roy-x24</a></dd>
          </div>
        </dl>
      </div>
      <div className="relative -mx-5 mt-4 sm:-mx-8 lg:mx-[calc(50%-50vw)] lg:mt-0">
        <Bridge />
        <button
          onClick={() => window.dispatchEvent(new Event("open-crane"))}
          className="absolute bottom-0 left-1/2 min-h-11 sm:bottom-4 -translate-x-1/2 whitespace-nowrap rounded-xl bg-[#ffc81e] px-5 font-bold text-[#1a1420] hover:bg-white"
        >
          {getLabs(lang).crane.open}
        </button>
      </div>
    </Section>
  );
}
