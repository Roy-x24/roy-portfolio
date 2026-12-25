"use client";
import { useLanguage } from "../i18n/LanguageProvider";
import { cvPaths } from "../data/routes";

export default function Footer() {
  const { lang, t } = useLanguage();
  const { profile, ui } = t;
  return (
    <footer className="bg-sea px-5 py-8 text-white sm:px-8">
      <div className="mx-auto flex max-w-[1176px] flex-wrap justify-between gap-x-8 gap-y-2">
        <p>© {new Date().getFullYear()} {profile.name}, {profile.location}</p>
        <p>{ui.footer}</p>
        <a href={cvPaths[lang]} className="underline underline-offset-4">{ui.palette.viewCv}</a>
      </div>
    </footer>
  );
}
