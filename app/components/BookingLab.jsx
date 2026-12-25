"use client";
import { useEffect, useReducer, useRef } from "react";
import { getLabs } from "../data/labs";
import { useLanguage } from "../i18n/LanguageProvider";
import { CAPACITY, initial, reducer } from "../lib/bookingSim";

export default function BookingLab() {
  const { lang } = useLanguage();
  const text = getLabs(lang).bookings;
  const [s, act] = useReducer(reducer, initial);
  const logRef = useRef(null);

  useEffect(() => {
    logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [s.log]);

  const stats = [
    [text.seats, `${s.sold}/${CAPACITY}`],
    [text.charged, `USD ${s.charged}`],
    [text.pending, s.pending],
    [text.notices, s.notices],
  ];

  return (
    <section id="demo" className="mt-16">
      <h2 className="title text-4xl md:text-5xl">{text.title}</h2>
      <p className="mt-4 max-w-3xl text-lg text-muted">{text.intro}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button className="btn btn-solid" onClick={() => act("buy")}>{text.buy}</button>
        <button className="btn disabled:cursor-not-allowed disabled:opacity-50" disabled={!s.booked} onClick={() => act("pay")}>
          {s.charged ? text.payAgain : text.pay}
        </button>
        <button className="btn" onClick={() => act("toggle")}>{s.broker ? text.turnOff : text.turnOn}</button>
        <button className="link px-2" onClick={() => act("reset")}>{text.reset}</button>
      </div>

      <div className="mt-8 grid gap-3 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <div className={`box ${s.broker ? "paint-green" : "paint-red"} px-6 py-5`}>
            <span className="title text-3xl">RabbitMQ {s.broker ? "ON" : "OFF"}</span>
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-3">
            {stats.map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse justify-end rounded-2xl bg-surface p-4">
                <dt className="text-muted">{label}</dt>
                <dd className="title text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-2xl bg-surface p-5">
          <h3 className="font-bold">{text.log}</h3>
          <div ref={logRef} role="log" tabIndex={0} aria-label={text.log} className="mt-3 h-64 overflow-y-auto lg:h-52">
            {s.log.length === 0 && <p className="text-muted">{text.empty}</p>}
            <ol className="list-decimal space-y-2 pl-7">
              {s.log.map((key, i) => <li key={i}>{text.events[key]}</li>)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
