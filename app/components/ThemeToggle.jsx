"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import { toggleTheme } from "../lib/theme";

export default function ThemeToggle() {
  const { t } = useLanguage();
  return (
    <button
      onClick={toggleTheme}
      aria-label={t.ui.nav.theme}
      title={t.ui.nav.theme}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-muted hover:border-ink hover:text-ink"
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
    </button>
  );
}
