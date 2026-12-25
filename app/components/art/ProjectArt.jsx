// Una ilustración por proyecto sin captura. Todas en 400x230, sobre el color del panel.
const INK = "#15181c";

function Compliance() {
  return (
    <>
      <path d="M0 230 V190 C80 168 140 200 220 186 S340 170 400 188 V230 Z" fill="#dba51f" />
      <path d="M52 214 V62 L112 40 V214 Z" fill="#1c4587" />
      <path d="M112 40 L168 62 V214 H112 Z" fill="#122f5f" />
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r} fill="#ffe9a3">
          <path d={`M64 ${80 + r * 25} l14 -4 v14 l-14 4 Z M88 ${73 + r * 25} l14 -4 v14 l-14 4 Z`} />
          <path d={`M124 ${70 + r * 25} l12 4 v14 l-12 -4 Z M145 ${77 + r * 25} l12 4 v14 l-12 -4 Z`} opacity="0.55" />
        </g>
      ))}
      <g transform="rotate(5 285 122)">
        <rect x="203" y="70" width="170" height="108" rx="12" fill={INK} opacity="0.25" transform="translate(6 7)" />
        <rect x="203" y="70" width="170" height="108" rx="12" fill="#fff" />
        <path d="M203 82 a12 12 0 0 1 12 -12 h146 a12 12 0 0 1 12 12 v12 h-170 Z" fill="#b8141f" />
        <rect x="216" y="106" width="46" height="56" rx="5" fill="#bfe9ea" />
        <circle cx="239" cy="127" r="11" fill={INK} />
        <path d="M219 162 c0 -26 40 -26 40 0 Z" fill={INK} />
        <path d="M276 114 h80 M276 130 h62 M276 146 h42" stroke="#9aa7ad" strokeWidth="7" strokeLinecap="round" />
      </g>
      <circle cx="350" cy="172" r="33" fill="#17603f" />
      <path d="M335 172 l11 12 l20 -23" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Law() {
  return (
    <>
      <path d="M0 230 L400 150 V230 Z" fill="#7a0d17" />
      <g transform="rotate(-7 170 120)">
        <path d="M84 40 h70 l14 18 h108 v150 H84 Z" fill="#d29c22" />
        <rect x="100" y="28" width="146" height="160" rx="4" fill="#fff" />
        <path d="M118 54 h84 M118 74 h110 M118 94 h110 M118 114 h72" stroke="#b9c4c9" strokeWidth="7" strokeLinecap="round" />
        <path d="M84 82 h192 l-12 126 H84 Z" fill="#efc040" />
        <path d="M84 82 h192" stroke="#fff" strokeWidth="3" />
      </g>
      <g transform="translate(296 116)">
        <path d="M0 -78 L58 -56 V-8 C58 34 28 58 0 72 C-28 58 -58 34 -58 -8 V-56 Z" fill={INK} opacity="0.3" transform="translate(6 7)" />
        <path d="M0 -78 L58 -56 V-8 C58 34 28 58 0 72 C-28 58 -58 34 -58 -8 V-56 Z" fill="#1c4587" />
        <path d="M0 -78 L58 -56 V-8 C58 34 28 58 0 72 Z" fill="#122f5f" />
        <circle cy="-14" r="16" fill="#efc040" />
        <path d="M-8 -6 h16 l7 38 h-30 Z" fill="#efc040" />
      </g>
    </>
  );
}

// Dos equipos de seis y la sala que los une
function Battle() {
  const team = (x, color) =>
    Array.from({ length: 6 }, (_, i) => (
      <circle key={i} cx={x + (i % 2) * 42} cy={62 + Math.floor(i / 2) * 48} r="16" fill={i === 5 ? "none" : color} stroke={color} strokeWidth="4" opacity={i === 5 ? 0.6 : 1} />
    ));
  return (
    <>
      <path d="M0 0 H232 L168 230 H0 Z" fill="#000" opacity="0.2" />
      {team(52, "#f3a0b8")}
      {team(306, "#8fd0dc")}
      <rect x="146" y="82" width="108" height="66" rx="10" fill="#fff" />
      <text x="200" y="126" textAnchor="middle" className="stencil" fontSize="34" letterSpacing="2" fill={INK}>K7Q2</text>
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
        {king && <path d="M-15 -14 L-19 -40 L-8 -28 L0 -46 L8 -28 L19 -40 L15 -14 Z" fill="#efc040" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />}
      </g>
    );
  };
  return (
    <>
      <path d="M200 38 L372 124 L200 214 L28 124 Z" fill={INK} opacity="0.35" transform="translate(0 14)" />
      {Array.from({ length: 25 }, (_, i) => {
        const r = Math.floor(i / 5);
        const [x, y] = at(r, i % 5);
        return <path key={i} d={`M${x} ${y} l38 19 l-38 19 l-38 -19 Z`} fill={i % 2 ? "#0a3a42" : "#d9f1ee"} />;
      })}
      {piece(0, 1, "#fff", "#aebdc3")}
      {piece(1, 2, "#fff", "#aebdc3")}
      {piece(2, 1, "#d9282d", "#7a0d17")}
      {piece(3, 2, "#d9282d", "#7a0d17", true)}
      {piece(2, 3, "#fff", "#aebdc3")}
      {piece(4, 3, "#d9282d", "#7a0d17")}
    </>
  );
}

// Resultados de una encuesta
function Poll() {
  return (
    <>
      {[[50, 268, "#fff"], [92, 176, "#8fb4e6"], [134, 212, "#8fb4e6"], [176, 74, "#8fb4e6"]].map(([y, w, fill]) => (
        <g key={y}>
          <circle cx="52" cy={y + 11} r="9" fill="none" stroke={fill} strokeWidth="4" />
          <rect x="78" y={y} width="280" height="22" rx="5" fill="#000" opacity="0.2" />
          <rect x="78" y={y} width={w} height="22" rx="5" fill={fill} />
        </g>
      ))}
      <circle cx="52" cy="61" r="4" fill="#fff" />
    </>
  );
}

const ART = { "sistema-ddc-inmobiliario": Compliance, "ddc-kyc-sistema": Law, PokePelea: Battle, checkers: Board, pollclass: Poll };

export default function ProjectArt({ slug, className }) {
  const Art = ART[slug];
  if (!Art) return null;
  return (
    <svg viewBox="0 0 400 230" className={className} preserveAspectRatio="xMidYMax slice" aria-hidden="true"><Art /></svg>
  );
}
