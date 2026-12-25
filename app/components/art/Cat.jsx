// El gato de Roy: blanco, gafas redondas y audífonos. Centrado en 0,0 y de unos 120 de ancho.
export default function Cat({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="cat-head">
        <path d="M-45 -14 L-43 -62 Q-26 -55 -13 -40 Z M45 -14 L43 -62 Q26 -55 13 -40 Z" fill="#fff" />
        <path d="M-37 -30 L-37 -51 L-23 -39 Z M37 -30 L37 -51 L23 -39 Z" fill="#f4a3b4" />
        <path d="M-50 4 C-52 -28 -27 -45 0 -45 C27 -45 52 -28 50 4 L56 14 L48 18 L52 28 L42 30 C32 44 16 48 0 48 C-16 48 -32 44 -42 30 L-52 28 L-48 18 L-56 14 Z" fill="#fff" />
        <path d="M50 4 L56 14 L48 18 L52 28 L42 30 C32 44 16 48 0 48 C24 40 36 24 38 -28 C46 -20 51 -9 50 4 Z" fill="#d5dfe6" />
        <path d="M-53 0 C-56 -70 56 -70 53 0" fill="none" stroke="#1a1420" strokeWidth="9" />
        <rect x="-68" y="-20" width="24" height="46" rx="11" fill="#1a1420" />
        <rect x="44" y="-20" width="24" height="46" rx="11" fill="#1a1420" />
        <path d="M-62 -10 v24 M62 -10 v24" stroke="#cf1420" strokeWidth="5" strokeLinecap="round" />
        <path d="M-46 -7 H46" stroke="#1a1420" strokeWidth="5" />
        <ellipse cx="-20" cy="-3" rx="20" ry="17" fill="#1a1420" />
        <ellipse cx="20" cy="-3" rx="20" ry="17" fill="#1a1420" />
        <path d="M-32 -7 Q-28 -14 -20 -14 M8 -7 Q12 -14 20 -14" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M-6 17 H6 L0 24 Z" fill="#ee7f96" />
        <path d="M0 24 Q-2 32 -10 30 M0 24 Q2 32 10 30" fill="none" stroke="#1a1420" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </g>
  );
}
