// Una ilustración por proyecto sin captura. Todas en 400x230, sobre el color del panel.
const INK = "#1a1420";

function Compliance() {
  return (
    <>
      <path d="M0 230 V190 C80 168 140 200 220 186 S340 170 400 188 V230 Z" fill="#e59b00" />
      <path d="M52 214 V62 L112 40 V214 Z" fill="#1546b8" />
      <path d="M112 40 L168 62 V214 H112 Z" fill="#0c2f86" />
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r} fill="#ffe9a3">
          <path d={`M64 ${80 + r * 25} l14 -4 v14 l-14 4 Z M88 ${73 + r * 25} l14 -4 v14 l-14 4 Z`} />
          <path d={`M124 ${70 + r * 25} l12 4 v14 l-12 -4 Z M145 ${77 + r * 25} l12 4 v14 l-12 -4 Z`} opacity="0.55" />
        </g>
      ))}
      <g transform="rotate(5 285 122)">
        <rect x="203" y="70" width="170" height="108" rx="12" fill={INK} opacity="0.25" transform="translate(6 7)" />
        <rect x="203" y="70" width="170" height="108" rx="12" fill="#fff" />
        <path d="M203 82 a12 12 0 0 1 12 -12 h146 a12 12 0 0 1 12 12 v12 h-170 Z" fill="#cf1420" />
        <rect x="216" y="106" width="46" height="56" rx="5" fill="#bfe9ea" />
        <circle cx="239" cy="127" r="11" fill={INK} />
        <path d="M219 162 c0 -26 40 -26 40 0 Z" fill={INK} />
        <path d="M276 114 h80 M276 130 h62 M276 146 h42" stroke="#9aa7ad" strokeWidth="7" strokeLinecap="round" />
      </g>
      <circle cx="350" cy="172" r="33" fill="#0b7a44" />
      <path d="M335 172 l11 12 l20 -23" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Law() {
  return (
    <>
      <path d="M0 230 L400 150 V230 Z" fill="#8f0a16" />
      <g transform="rotate(-7 170 120)">
        <path d="M84 40 h70 l14 18 h108 v150 H84 Z" fill="#e8a100" />
        <rect x="100" y="28" width="146" height="160" rx="4" fill="#fff" />
        <path d="M118 54 h84 M118 74 h110 M118 94 h110 M118 114 h72" stroke="#b9c4c9" strokeWidth="7" strokeLinecap="round" />
        <path d="M84 82 h192 l-12 126 H84 Z" fill="#ffc81e" />
        <path d="M84 82 h192" stroke="#fff" strokeWidth="3" />
      </g>
      <g transform="translate(296 116)">
        <path d="M0 -78 L58 -56 V-8 C58 34 28 58 0 72 C-28 58 -58 34 -58 -8 V-56 Z" fill={INK} opacity="0.3" transform="translate(6 7)" />
        <path d="M0 -78 L58 -56 V-8 C58 34 28 58 0 72 C-28 58 -58 34 -58 -8 V-56 Z" fill="#1546b8" />
        <path d="M0 -78 L58 -56 V-8 C58 34 28 58 0 72 Z" fill="#0c2f86" />
        <circle cy="-14" r="16" fill="#ffc81e" />
        <path d="M-8 -6 h16 l7 38 h-30 Z" fill="#ffc81e" />
      </g>
    </>
  );
}

function Battle() {
  return (
    <>
      <path d="M0 0 H220 L180 230 H0 Z" fill="#ff5c9a" />
      <path d="M0 200 H400 V230 H0 Z" fill={INK} opacity="0.25" />
      {/* Bicho de fuego */}
      <g transform="translate(92 128)">
        <path d="M-52 70 C-72 10 -50 -36 -20 -30 C-26 -62 0 -84 16 -92 C10 -66 38 -58 38 -30 C64 -12 62 44 46 70 Z" fill="#ff7a1f" />
        <path d="M-22 70 C-30 34 -8 20 4 24 C24 22 32 48 26 70 Z" fill="#ffd83f" />
        <path d="M-18 -4 l20 8 M46 -6 l-18 10" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <circle cx="-6" cy="12" r="6" fill={INK} /><circle cx="36" cy="12" r="6" fill={INK} />
      </g>
      {/* Bicho de agua */}
      <g transform="translate(310 130)">
        <path d="M0 -84 C32 -46 60 -14 60 24 C60 54 34 70 0 70 C-34 70 -60 54 -60 24 C-60 -14 -32 -46 0 -84 Z" fill="#35c4f0" />
        <path d="M0 -84 C32 -46 60 -14 60 24 C60 54 34 70 0 70 C30 40 30 -30 0 -84 Z" fill="#1287c4" />
        <path d="M-44 0 l20 6 M22 -2 l-18 8" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <circle cx="-32" cy="18" r="6" fill={INK} /><circle cx="10" cy="18" r="6" fill={INK} />
        <path d="M-24 40 q12 -10 26 0" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
      <path d="M226 6 L168 110 H200 L172 214 L244 88 H208 Z" fill="#ffc81e" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    </>
  );
}

function Board() {
  const at = (r, c) => [200 + (c - r) * 38, 24 + (c + r) * 19];
  const piece = (r, c, top, side, king) => {
    const [x, y] = at(r, c);
    return (
      <g key={`${r}${c}`} transform={`translate(${x} ${y + 19})`}>
        <path d="M-24 -8 V4 a24 12 0 0 0 48 0 V-8 Z" fill={side} />
        <ellipse cy="-8" rx="24" ry="12" fill={top} />
        <ellipse cy="-8" rx="15" ry="7" fill="none" stroke={side} strokeWidth="2.5" />
        {king && <path d="M-15 -14 L-19 -40 L-8 -28 L0 -46 L8 -28 L19 -40 L15 -14 Z" fill="#ffc81e" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />}
      </g>
    );
  };
  return (
    <>
      <path d="M200 38 L372 124 L200 214 L28 124 Z" fill={INK} opacity="0.35" transform="translate(0 14)" />
      {Array.from({ length: 25 }, (_, i) => {
        const r = Math.floor(i / 5);
        const [x, y] = at(r, i % 5);
        return <path key={i} d={`M${x} ${y} l38 19 l-38 19 l-38 -19 Z`} fill={i % 2 ? "#0a3f47" : "#d9f1ee"} />;
      })}
      {piece(0, 1, "#fff", "#aebdc3")}
      {piece(1, 2, "#fff", "#aebdc3")}
      {piece(2, 1, "#f0322f", "#8f0a16")}
      {piece(3, 2, "#f0322f", "#8f0a16", true)}
      {piece(2, 3, "#fff", "#aebdc3")}
      {piece(4, 3, "#f0322f", "#8f0a16")}
    </>
  );
}

function Hands() {
  const hands = [[40, 96, "#8d5524"], [112, 40, "#f1c27d"], [184, 122, "#c68642"], [256, 18, "#5c3a21"], [328, 78, "#e0ac69"]];
  const sleeves = ["#ffc81e", "#ff5c9a", "#0c9aa3", "#cf1420", "#fff"];
  return (
    <>
      <path d="M20 60 H380 M20 110 H380 M20 160 H380" stroke="#fff" strokeWidth="2" opacity="0.35" strokeDasharray="4 8" />
      {hands.map(([x, y, skin], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-3 74 H37 V230 H-3 Z" fill={sleeves[i]} />
          <path d="M19 74 H37 V230 H19 Z" fill={INK} opacity="0.14" />
          <path d="M3 80 V50 C-8 40 -14 30 -12 24 C-9 18 -2 24 3 32 V8 a5 5 0 0 1 10 0 V-2 a5 5 0 0 1 10 0 V4 a5 5 0 0 1 9 2 V14 a4.500 4.500 0 0 1 8 2 V46 C40 58 34 62 32 66 V80 Z" fill={skin} />
          <path d="M13 8 V30 M23 4 V30 M32 10 V32" stroke={INK} strokeWidth="2" opacity="0.35" />
        </g>
      ))}
    </>
  );
}

const ART = { "sistema-ddc-inmobiliario": Compliance, "ddc-kyc-sistema": Law, PokePelea: Battle, checkers: Board, pollclass: Hands };

export default function ProjectArt({ slug, className }) {
  const Art = ART[slug];
  if (!Art) return null;
  return (
    <svg viewBox="0 0 400 230" className={className} preserveAspectRatio="xMidYMax slice" aria-hidden="true"><Art /></svg>
  );
}
