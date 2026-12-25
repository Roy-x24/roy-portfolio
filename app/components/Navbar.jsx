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
    <header className="band-sky sticky top-0 z-50 border-b-2 border-[var(--line)] print:hidden">
      <nav className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-2 px-5 sm:gap-4 sm:px-8">
        <a href={section("inicio")} className="sign whitespace-nowrap text-base min-[390px]:text-xl sm:text-2xl">
          {t.profile.name}
        </a>

        <ul className="hidden items-center gap-5 whitespace-nowrap text-[15px] font-medium lg:flex">
          {text.items.map((item) => (
            <li key={item.id}>
              <a href={section(item.id)} className="py-2 font-semibold decoration-2 underline-offset-8 hover:underline">
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => window.dispatchEvent(new Event("open-palette"))}
            aria-label={text.palette}
            title={`${text.palette} (Ctrl K)`}
            className="hidden h-9 w-9 place-items-center rounded-xl border-2 border-ink hover:bg-ink hover:text-bg sm:grid"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <circle cx="10" cy="10" r="6" />
              <path d="m15 15 6 6" />
            </svg>
          </button>
          <ThemeToggle />
          <LanguageSwitch />
          <button
            className="h-9 rounded-xl border-2 border-ink px-3 text-sm font-bold lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu-movil"
          >
            {text.menu}
          </button>
        </div>
      </nav>
      {/* Un bus en miniatura marca cuánto llevas recorrido */}
      <svg aria-hidden="true" viewBox="0 0 98 42" width="44" className="trip pointer-events-none absolute -bottom-[3px] z-10">
        <path d="M0 6 Q0 0 7 0 H66 Q72 0 74 7 L77 19 H90 Q97 20 97 28 V34 H0 Z" fill="#cf1420" />
        <path d="M0 6 Q0 0 7 0 H66 Q71 0 73 4 H0 Z" fill="#ffc81e" />
        <path d="M6 8 h11 v10 h-11 Z M21 8 h11 v10 h-11 Z M36 8 h11 v10 h-11 Z M51 8 h11 v10 h-11 Z" fill="#fff" />
        <circle cx="18" cy="34" r="8" fill="#1a1420" /><circle cx="80" cy="34" r="8" fill="#1a1420" />
      </svg>

      {open && (
        <ul id="menu-movil" className="border-t border-line px-5 pb-5 pt-2 sm:px-8 lg:hidden">
          {text.items.map((item) => (
            <li key={item.id}>
              <a href={section(item.id)} className="sign block py-2.5 text-3xl" onClick={() => setOpen(false)}>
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
