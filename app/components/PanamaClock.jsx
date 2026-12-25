"use client";
import { useSyncExternalStore } from "react";
import { getLabs } from "../data/labs";
import { useLanguage } from "../i18n/LanguageProvider";

const PANAMA_OFFSET = -5 * 60; // Panamá no cambia de hora en verano
const subscribe = (update) => {
  const id = setInterval(update, 5000);
  return () => clearInterval(id);
};
const minute = () => Math.floor(Date.now() / 60000);

export default function PanamaClock() {
  const { lang } = useLanguage();
  const text = getLabs(lang).clock;
  const now = useSyncExternalStore(subscribe, minute, () => null);
  if (now === null) return null;

  const date = new Date(now * 60000);
  const time = date.toLocaleTimeString(lang === "es" ? "es-PA" : "en-US", { timeZone: "America/Panama", hour: "numeric", minute: "2-digit" });
  const hours = (PANAMA_OFFSET + date.getTimezoneOffset()) / 60;
  const diff = hours === 0 ? text.same : (hours > 0 ? text.ahead : text.behind).replace("{n}", Math.abs(hours).toLocaleString(lang));
  return (
    <p className="mb-8 text-lg font-semibold">
      {text.now} {time} <span className="font-normal text-muted">({diff})</span>
    </p>
  );
}
