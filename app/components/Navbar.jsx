"use client";
import { useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import CvLink from "./CvLink";
import LanguageSwitch from "./LanguageSwitch";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { t, section } = useLanguage();
  const text = t.ui.nav;
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg print:hidden">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-5 sm:gap-4 sm:px-8 xl:px-0">
        <a href={section("inicio")} className="stencil whitespace-nowrap text-2xl max-[359px]:text-lg">
          {t.profile.name}
        </a>

        <ul className="hidden items-center gap-5 whitespace-nowrap text-[15px] font-medium lg:flex">
          {text.items.map((item) => (
            <li key={item.id}>
              <a href={section(item.id)} className="py-2 text-muted underline-offset-8 hover:text-ink hover:underline">
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.dispatchEvent(new Event("open-palette"))}
            aria-label={text.palette}
            title={`${text.palette} (Ctrl K)`}
            className="hidden h-9 w-9 place-items-center rounded border border-muted text-muted hover:text-ink sm:grid"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <circle cx="10" cy="10" r="6" />
              <path d="m15 15 6 6" />
            </svg>
          </button>
          <ThemeToggle />
          <LanguageSwitch />
          <button
            className="h-9 rounded border border-ink px-3 text-sm font-semibold lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu-movil"
          >
            {text.menu}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="menu-movil" className="border-t border-line px-5 pb-5 pt-2 sm:px-8 lg:hidden">
          {text.items.map((item) => (
            <li key={item.id}>
              <a href={section(item.id)} className="stencil block py-2.5 text-3xl" onClick={() => setOpen(false)}>
                {item.name}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <CvLink className="btn btn-solid w-full" onClick={() => setOpen(false)} />
          </li>
        </ul>
      )}
    </header>
  );
}
