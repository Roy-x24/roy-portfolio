"use client";
import { track } from "@vercel/analytics";
import { useLanguage } from "../i18n/LanguageProvider";

export default function CvLink({ className, onClick }) {
  const { lang, t } = useLanguage();
  return (
    <a
      href={t.profile.cv}
      download
      className={className}
      onClick={() => {
        track("cv_download", { lang });
        onClick?.();
      }}
    >
      {t.ui.nav.cv}
    </a>
  );
}
