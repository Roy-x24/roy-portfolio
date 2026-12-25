"use client";
import { LANGS } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageProvider";

const names = { es: "Español", en: "English" };

export default function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div role="group" aria-label={t.ui.nav.language} className="flex overflow-hidden rounded-xl border-2 border-ink text-sm">
      {LANGS.map((l) => (
        <button
          key={l}
          lang={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          aria-label={names[l]}
          className={`h-8 px-2.5 font-semibold uppercase ${lang === l ? "bg-ink text-bg" : "hover:underline"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
