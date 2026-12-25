import Cat from "./Cat";

// Un diablo rojo visto de lado. `long` es el de escritorio; `short`, el de móvil.
// L: dónde acaba la carrocería y empieza el capó. B: borde inferior.
export const BUSES = {
  long: { L: 1140, B: 430, rear: 285, windows: 7, lines: [[78, 358]], size: 162, glass: 100 },
  short: { L: 580, B: 520, rear: 158, windows: 3, lines: [[78, 344], [70, 446]], size: 126, glass: 122 },
};
const TOP = -70;
const GLASS_Y = 108;

export function busFrame(kind) {
  const { L, B, windows, glass } = BUSES[kind];
  const w = L + 260;
  const h = B + 92 - TOP;
  const pitch = (L - 165 - 84) / windows;
  const pct = (x, y, width, height) => ({
    left: `${(x / w) * 100}%`,
    top: `${((y - TOP) / h) * 100}%`,
    width: `${(width / w) * 100}%`,
    height: `${(height / h) * 100}%`,
  });
  return {
    w,
    h,
    panes: Array.from({ length: windows }, (_, i) => ({ x: 84 + i * pitch, w: pitch - 9 })),
    paneStyle: (i) => pct(84 + i * pitch, GLASS_Y, pitch - 9, glass),
    catStyle: pct(L - 150, GLASS_Y - 10, 142, glass + 26),
  };
}

function Wheel({ x, y }) {
  return (
    <g className="wheel">
      <circle cx={x} cy={y} r="64" fill="#1a1420" />
      <circle cx={x} cy={y} r="55" fill="none" stroke="#3b3344" strokeWidth="3" />
      <circle cx={x} cy={y} r="39" fill="#e8eff1" />
      <circle cx={x} cy={y} r="31" fill="#cf1420" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx={x} cy={y - 21} r="5.5" fill="#ffc81e" transform={`rotate(${a} ${x} ${y})`} />
      ))}
      <circle cx={x} cy={y} r="12" fill="#e8eff1" />
      <path d={`M${x - 6} ${y - 4} a8 8 0 0 1 8 -4`} stroke="#fff" strokeWidth="3" fill="none" />
    </g>
  );
}

function Flag({ x, y }) {
  const star = (cx, cy, fill) => (
    <path transform={`translate(${cx} ${cy})`} fill={fill} d="M0 -9 L2.6 -2.8 L9 -2.8 L3.8 1.2 L5.8 7.8 L0 3.8 L-5.8 7.8 L-3.8 1.2 L-9 -2.8 L-2.6 -2.8 Z" />
  );
  return (
    <g>
      <path d={`M${x} ${y} V66`} stroke="#5d6f78" strokeWidth="5" />
      <g transform={`translate(${x - 84} ${y})`}>
        <path d="M0 0 h42 v28 h-42 z M42 28 h42 v28 h-42 z" fill="#fff" />
        <path d="M42 0 h42 v28 h-42 z" fill="#d21034" />
        <path d="M0 28 h42 v28 h-42 z" fill="#1546b8" />
        {star(21, 14, "#1546b8")}
        {star(63, 42, "#d21034")}
      </g>
    </g>
  );
}

// `name` es el rótulo del costado; `route`, lo que se lee sobre las ventanas
export default function Bus({ kind = "long", name, route }) {
  const { L, B, rear, lines, size, glass } = BUSES[kind];
  const { w, h, panes } = busFrame(kind);
  const hood = B - 180;
  const axle = B + 18;
  const front = L + 78;
  const id = (n) => `bus-${kind}-${n}`;
  const url = (n) => `url(#${id(n)})`;
  const words = lines.length === 1 ? [name] : name.split(" ");
  const glassEnd = GLASS_Y + glass;
  const body = `M50 132 Q50 62 120 62 H${L - 72} Q${L - 30} 62 ${L - 18} 100 L${L + 12} ${hood} H${L + 140} Q${L + 206} ${hood + 2} ${L + 212} ${hood + 70} V${B} H50 Z`;
  const text = { fontFamily: "var(--font-shrikhand), Georgia, serif", fontSize: size };

  return (
    <svg viewBox={`0 ${TOP} ${w} ${h}`} className="block w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={id("red")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0322f" />
          <stop offset="0.55" stopColor="#dc1822" />
          <stop offset="1" stopColor="#a30b1a" />
        </linearGradient>
        <linearGradient id={id("gold")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.25" stopColor="#ffffff" />
          <stop offset="0.8" stopColor="#ffd23f" />
        </linearGradient>
        <linearGradient id={id("fire")} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#ffd83f" />
          <stop offset="0.55" stopColor="#ff9a1f" />
          <stop offset="1" stopColor="#ff5a1f" />
        </linearGradient>
        <linearGradient id={id("chrome")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#b9cbd2" />
          <stop offset="0.5" stopColor="#62757e" />
          <stop offset="1" stopColor="#edf4f6" />
        </linearGradient>
        <linearGradient id={id("pipe")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8da0a9" />
          <stop offset="0.35" stopColor="#ffffff" />
          <stop offset="1" stopColor="#5d6f78" />
        </linearGradient>
        <linearGradient id={id("beam")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffe9a3" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffe9a3" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("glow")}>
          <stop offset="0" stopColor="#ff4f9a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff4f9a" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id("body")}><path d={body} /></clipPath>
      </defs>

      <ellipse cx={w / 2 - 20} cy={B + 80} rx={w / 2 - 40} ry="13" fill="#000" opacity="0.32" />
      <ellipse className="lights" cx={w / 2 - 20} cy={B + 72} rx={w / 2 - 30} ry="42" fill={url("glow")} />
      <path className="lights" d={`M${L + 200} ${hood + 62} L${L + 760} ${hood + 20} V${B + 90} L${L + 200} ${hood + 92} Z`} fill={url("beam")} />

      <g className="bus-body">
        {/* Escapes cromados */}
        {[10, 30].map((x, i) => (
          <g key={x}>
            <path d={`M${x} ${B - 40} V${-22 + i * 18} L${x + 15} ${-36 + i * 18} V${B - 40} Z`} fill={url("pipe")} />
            {[0, 1, 2].map((n) => (
              <circle key={n} className="puff" cx={x + 6} cy={-40 + i * 18} r="19" fill="#8b8494" style={{ animationDelay: `${(n * 2 + i) * 130}ms`, transformBox: "fill-box" }} />
            ))}
          </g>
        ))}

        <Flag x={190} y={-56} />

        {/* Cornetas de aire */}
        {[0, 1, 2].map((i) => (
          <path key={i} transform={`translate(${L - 330 + i * 62} 0)`} d="M0 50 H50 L82 34 V74 L50 60 H0 Z" fill={url("chrome")} stroke="#1a1420" strokeWidth="2.5" />
        ))}

        <path d={body} fill={url("red")} />

        <g clipPath={url("body")}>
          {/* Techo y letrero de ruta */}
          <path d={`M40 50 H${L} V98 H40 Z`} fill="#ffc81e" />
          <path d={`M40 98 H${L}`} stroke="#1a1420" strokeWidth="4" />
          {/* Cintas aerografiadas */}
          <path d={`M40 ${B - 24} C ${L * 0.28} ${B - 150}, ${L * 0.45} ${B + 26}, ${L * 0.72} ${B - 62} S ${L} ${B - 120}, ${L + 40} ${B - 70} V${B} H40 Z`} fill="#0c9aa3" />
          <path d={`M40 ${B - 8} C ${L * 0.28} ${B - 124}, ${L * 0.45} ${B + 48}, ${L * 0.72} ${B - 40} S ${L} ${B - 98}, ${L + 40} ${B - 48} V${B} H40 Z`} fill="#1546b8" />
          <path d={`M40 ${B - 24} C ${L * 0.28} ${B - 150}, ${L * 0.45} ${B + 26}, ${L * 0.72} ${B - 62} S ${L} ${B - 120}, ${L + 40} ${B - 70}`} fill="none" stroke="#fff" strokeWidth="4" />
          {/* Llamas desde la trompa */}
          <path
            d={`M${L + 214} ${hood + 22} C${L + 150} ${hood + 8} ${L + 90} ${hood + 10} ${L + 34} ${hood + 24} C${L + 66} ${hood + 28} ${L + 74} ${hood + 38} ${L + 62} ${hood + 46} C${L + 20} ${hood + 36} ${L - 26} ${hood + 48} ${L - 64} ${hood + 40} C${L - 34} ${hood + 66} ${L + 6} ${hood + 64} ${L + 26} ${hood + 78} C${L + 4} ${hood + 84} ${L - 20} ${hood + 96} ${L - 52} ${hood + 90} C${L - 20} ${hood + 120} ${L + 20} ${hood + 104} ${L + 40} ${hood + 116} L${L + 214} ${hood + 128} Z`}
            fill={url("fire")}
            stroke="#fff"
            strokeWidth="3"
          />
          <path d={`M40 ${glassEnd + 14} H${L + 4}`} stroke="#ffc81e" strokeWidth="5" />
          <path d={`M40 ${glassEnd + 23} H${L + 4}`} stroke="#fff" strokeWidth="2" />
          <path d={`M40 ${B - 5} H${L + 220}`} stroke={url("chrome")} strokeWidth="1" />
          <rect x="40" y={B - 12} width={L + 200} height="14" fill={url("chrome")} />
        </g>

        <text x="104" y="87" className="stencil" fontSize="25" fill="#1a1420" textLength={L - 210} lengthAdjust="spacing">{route}</text>

        {/* Ventanas con flecos */}
        {panes.map((p) => (
          <g key={p.x}>
            <rect x={p.x} y={GLASS_Y} width={p.w} height={glass} rx="14" fill="#1a1420" stroke="#e8eff1" strokeWidth="4" />
            <path d={`M${p.x + 8} ${GLASS_Y + glass - 10} L${p.x + p.w * 0.45} ${GLASS_Y + 22} H${p.x + p.w * 0.62} L${p.x + p.w * 0.24} ${GLASS_Y + glass - 6} Z`} fill="#fff" opacity="0.08" />
            {Array.from({ length: 8 }, (_, i) => (
              <circle key={i} cx={p.x + 9 + (i * (p.w - 18)) / 7} cy={GLASS_Y + 7} r="6.5" fill={i % 2 ? "#ff5c9a" : "#ffc81e"} />
            ))}
          </g>
        ))}

        {/* Ventana delantera: ahí va el gato */}
        <path id={id("cab")} d={`M${L - 152} ${GLASS_Y + 14} q0 -14 14 -14 h92 q12 0 15 14 l${glass * 0.22} ${glass - 14} q0 14 -14 14 h-112 q-14 0 -14 -14 Z`} transform="translate(0 2)" fill="#7fdfe4" stroke="#e8eff1" strokeWidth="4" />
        <Cat x={L - 82} y={GLASS_Y + glass * 0.56} scale={kind === "long" ? 0.93 : 1.05} />
        <path d={`M${L - 154} ${glassEnd - 2} h144 v12 h-144 Z`} fill="#dc1822" />
        <path d={`M${L - 118} ${glassEnd - 4} a11 11 0 0 1 22 0 v8 h-22 Z M${L - 72} ${glassEnd - 4} a11 11 0 0 1 22 0 v8 h-22 Z`} fill="#fff" />

        {/* El nombre */}
        {words.map((word, n) => {
          const [x, y] = lines[n];
          return (
            <g key={word} {...text} strokeLinejoin="round">
              {[10, 8, 6, 4, 2].map((d) => (
                <text key={d} x={x + d} y={y + d} fill="#1a1420" stroke="#1a1420" strokeWidth="13">{word}</text>
              ))}
              <text x={x} y={y} fill="#1a1420" stroke="#1a1420" strokeWidth="13">{word}</text>
              <text x={x} y={y} fill={url("gold")}>{word}</text>
            </g>
          );
        })}

        {/* Pasarruedas, faro, parrilla y defensa */}
        {[rear, front].map((x) => (
          <path key={x} d={`M${x - 80} ${B + 2} a80 80 0 0 1 160 0 Z`} fill="#1a1420" stroke="#ffc81e" strokeWidth="5" />
        ))}
        <path d={`M${L + 204} ${hood + 52} h16 v${B - hood - 70} h-16 Z`} fill={url("pipe")} stroke="#1a1420" strokeWidth="2" />
        <circle cx={L + 188} cy={hood + 76} r="21" fill={url("chrome")} stroke="#1a1420" strokeWidth="2.5" />
        <circle cx={L + 191} cy={hood + 76} r="14" fill="#fff3c2" />
        <rect x={L + 160} y={B - 18} width="82" height="26" rx="9" fill={url("chrome")} stroke="#1a1420" strokeWidth="2.5" />
        <rect x="26" y={B - 18} width="54" height="24" rx="8" fill={url("chrome")} stroke="#1a1420" strokeWidth="2.5" />
        <circle cx="64" cy={B - 52} r="11" fill="#ffc81e" stroke="#1a1420" strokeWidth="3" />
        <path d={`M120 68 H${L - 90}`} stroke="#fff" strokeWidth="3" opacity="0.7" strokeLinecap="round" />
        <g className="lights">
          {Array.from({ length: Math.round(L / 62) }, (_, i) => (
            <circle key={i} cx={74 + i * 60} cy={B - 5} r="5" fill={["#7dffd0", "#ffe45c", "#ff6fb0"][i % 3]} />
          ))}
        </g>
      </g>

      <Wheel x={rear} y={axle} />
      <Wheel x={front} y={axle} />
    </svg>
  );
}
