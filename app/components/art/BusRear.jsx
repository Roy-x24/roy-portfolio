import Cat from "./Cat";

// La parte de atrás del bus. En la puerta de emergencia siempre va un retrato.
export default function BusRear({ alt }) {
  return (
    <svg viewBox="0 0 520 600" className="mx-auto block w-full max-w-[460px]" role="img" aria-label={alt}>
      <defs>
        <linearGradient id="rear-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9282d" /><stop offset="1" stopColor="#8b0d18" />
        </linearGradient>
        <radialGradient id="rear-sky" cy="0.55" r="0.75">
          <stop offset="0" stopColor="#fbe3a1" /><stop offset="0.5" stopColor="#eea05c" /><stop offset="1" stopColor="#b5503f" />
        </radialGradient>
        <linearGradient id="rear-chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" /><stop offset="0.45" stopColor="#b9cbd2" /><stop offset="0.5" stopColor="#62757e" /><stop offset="1" stopColor="#edf4f6" />
        </linearGradient>
        <clipPath id="rear-door"><rect x="142" y="104" width="236" height="330" rx="26" /></clipPath>
      </defs>
      <ellipse cx="260" cy="584" rx="240" ry="14" fill="#000" opacity="0.28" />
      <rect x="62" y="500" width="78" height="86" rx="16" fill="#15181c" />
      <rect x="380" y="500" width="78" height="86" rx="16" fill="#15181c" />
      <path d="M20 520 V120 Q24 18 130 12 H390 Q496 18 500 120 V520 Z" fill="url(#rear-red)" />
      <path d="M44 92 Q56 32 134 28 H386 Q464 32 476 92 Z" fill="#f4c542" />
      <text x="260" y="75" textAnchor="middle" fontSize="40" fill="#15181c" fontFamily="var(--font-shrikhand), Georgia, serif">Panamá</text>
      <path d="M34 500 V126 Q36 98 60 98 H124 V500 Z M486 500 V126 Q484 98 460 98 H396 V500 Z" fill="none" stroke="#f4c542" strokeWidth="3" />
      {[[48, 0], [398, 0]].map(([x]) => (
        <g key={x}>
          <rect x={x} y="116" width="74" height="120" rx="14" fill="#15181c" stroke="#e8eff1" strokeWidth="5" />
          <path d={`M${x + 10} 226 L${x + 44} 126 H${x + 62} L${x + 28} 226 Z`} fill="#fff" opacity="0.1" />
          <circle cx={x + 37} cy="288" r="27" fill="#d8332f" stroke="#e8eff1" strokeWidth="6" />
          <circle cx={x + 37} cy="288" r="13" fill="#ff8a80" />
          <circle cx={x + 37} cy="356" r="24" fill="#f4c542" stroke="#e8eff1" strokeWidth="6" />
          <circle cx={x + 37} cy="418" r="24" fill="#fff" stroke="#e8eff1" strokeWidth="6" />
        </g>
      ))}
      {/* Mural aerografiado */}
      <g clipPath="url(#rear-door)">
        <rect x="142" y="104" width="236" height="330" fill="url(#rear-sky)" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M260 268 L236 -40 H284 Z" fill="#fff" opacity="0.2" transform={`rotate(${i * 30} 260 268)`} />
        ))}
        <path d="M130 440 C140 330 190 300 260 300 C330 300 380 330 390 440 Z" fill="#fff" />
        <path d="M300 306 C352 320 384 350 390 440 H318 C332 390 326 346 300 306 Z" fill="#d5dfe6" />
        <path d="M352 262 C372 330 350 380 366 440" fill="none" stroke="#15181c" strokeWidth="6" />
        <Cat x={260} y={232} scale={1.62} />
        <path d="M130 412 H390 V440 H130 Z" fill="#2b7480" />
        <path d="M194 436 V384 a24 24 0 0 1 48 0 V436 Z M278 436 V384 a24 24 0 0 1 48 0 V436 Z" fill="#fff" stroke="#d5dfe6" strokeWidth="4" />
        <path d="M210 434 v-14 M226 434 v-14 M294 434 v-14 M310 434 v-14" stroke="#d5dfe6" strokeWidth="4" strokeLinecap="round" />
      </g>
      <rect x="142" y="104" width="236" height="330" rx="26" fill="none" stroke="#e8eff1" strokeWidth="7" />
      <rect x="142" y="104" width="236" height="330" rx="26" fill="none" stroke="#15181c" strokeWidth="2" />
      <rect x="196" y="452" width="128" height="46" rx="7" fill="#fff" stroke="#1c4587" strokeWidth="4" />
      <text x="260" y="486" textAnchor="middle" fontSize="33" className="stencil" fill="#1c4587">Roy-x24</text>
      <rect x="6" y="508" width="508" height="38" rx="14" fill="url(#rear-chrome)" stroke="#15181c" strokeWidth="2.5" />
    </svg>
  );
}
