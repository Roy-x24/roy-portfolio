"use client";
import { useLanguage } from "../i18n/LanguageProvider";

export default function SkipLink() {
  const { t } = useLanguage();
  return (
    <a
      href="#contenido"
      className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-xl bg-ink px-4 py-2 font-semibold text-bg focus:translate-y-0"
    >
      {t.ui.nav.skip}
    </a>
  );
}
