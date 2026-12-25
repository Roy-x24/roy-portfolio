import Cat from "./Cat";

// Un diablo rojo visto de lado. `long` es el de escritorio; `short`, el de móvil.
// L: dónde acaba la carrocería y empieza el capó. B: borde inferior.
export const BUSES = {
  long: { L: 1140, B: 430, rear: 208, windows: 7, lines: [[80, 346]], size: 142, glass: 100 },
  short: { L: 580, B: 520, rear: 158, windows: 3, lines: [[80, 340], [74, 440]], size: 118, glass: 122 },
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
    catStyle: pct(L - 150, GLASS_Y, 116, glass + 8),
  };
}

function Wheel({ x, y }) {
  return (
    <g className="wheel">
      <circle cx={x} cy={y} r="64" fill="#15181c" />
      <circle cx={x} cy={y} r="55" fill="none" stroke="#3b3344" strokeWidth="3" />
      <circle cx={x} cy={y} r="39" fill="#e8eff1" />
      <circle cx={x} cy={y} r="31" fill="#b8141f" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx={x} cy={y - 21} r="4.5" fill="#15181c" transform={`rotate(${a} ${x} ${y})`} />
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
          <stop offset="0" stopColor="#d9282d" />
          <stop offset="0.55" stopColor="#bf1822" />
          <stop offset="1" stopColor="#8b0d18" />
        </linearGradient>
        <linearGradient id={id("gold")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.3" stopColor="#ffffff" />
          <stop offset="0.8" stopColor="#ffdc7a" />
        </linearGradient>
        <linearGradient id={id("fire")} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#ffd257" />
          <stop offset="0.55" stopColor="#f39a2b" />
          <stop offset="1" stopColor="#d9482a" />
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
          <stop offset="0" stopColor="#ff5a4a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ff5a4a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("glass")} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#5d7682" />
          <stop offset="0.45" stopColor="#2c3a43" />
          <stop offset="1" stopColor="#1a2329" />
        </linearGradient>
        <clipPath id={id("cab")}><rect x={L - 150} y={GLASS_Y} width="116" height={glass + 8} rx="10" /></clipPath>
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
          <path key={i} transform={`translate(${L - 330 + i * 62} 0)`} d="M0 50 H50 L82 34 V74 L50 60 H0 Z" fill={url("chrome")} stroke="#15181c" strokeWidth="2.5" />
        ))}

        <path d={body} fill={url("red")} />

        <g clipPath={url("body")}>
          {/* Techo y letrero de ruta */}
          <path d={`M40 50 H${L} V98 H40 Z`} fill="#f4c542" />
          <path d={`M40 58 H${L} V70 H40 Z`} fill="#fff" opacity="0.35" />
          <path d={`M40 98 H${L}`} stroke="#15181c" strokeWidth="4" />
          {/* Faldón y filete */}
          <path d={`M40 ${B - 40} C ${L * 0.3} ${B - 78}, ${L * 0.5} ${B - 14}, ${L * 0.78} ${B - 46} S ${L} ${B - 70}, ${L + 60} ${B - 52} V${B} H40 Z`} fill="#6d0a14" />
          <path d={`M40 ${B - 40} C ${L * 0.3} ${B - 78}, ${L * 0.5} ${B - 14}, ${L * 0.78} ${B - 46} S ${L} ${B - 70}, ${L + 60} ${B - 52}`} fill="none" stroke="#f4c542" strokeWidth="4" />
          {/* Juntas de la chapa */}
          {[0.27, 0.52, 0.76].map((n) => <path key={n} d={`M${L * n} ${glassEnd + 26} V${B - 14}`} stroke="#000" strokeWidth="1.5" opacity="0.18" />)}
          {/* Llamas desde la trompa */}
          <path
            d={`M${L + 214} ${hood + 22} C${L + 150} ${hood + 8} ${L + 90} ${hood + 10} ${L + 34} ${hood + 24} C${L + 66} ${hood + 28} ${L + 74} ${hood + 38} ${L + 62} ${hood + 46} C${L + 20} ${hood + 36} ${L - 26} ${hood + 48} ${L - 64} ${hood + 40} C${L - 34} ${hood + 66} ${L + 6} ${hood + 64} ${L + 26} ${hood + 78} C${L + 4} ${hood + 84} ${L - 20} ${hood + 96} ${L - 52} ${hood + 90} C${L - 20} ${hood + 120} ${L + 20} ${hood + 104} ${L + 40} ${hood + 116} L${L + 214} ${hood + 128} Z`}
            fill={url("fire")}
            stroke="#fff"
            strokeWidth="3"
          />
          <path d={`M40 ${glassEnd + 14} H${L + 4}`} stroke="#f4c542" strokeWidth="4" />
          <path d={`M40 ${glassEnd + 23} H${L + 4}`} stroke="#fff" strokeWidth="2" />
          <path d={`M40 ${B - 5} H${L + 220}`} stroke={url("chrome")} strokeWidth="1" />
          <rect x="40" y={B - 12} width={L + 200} height="14" fill={url("chrome")} />
        </g>

        <text x={(L - 70) / 2 + 40} y="87" className="stencil" fontSize="23" letterSpacing="1.2" textAnchor="middle" fill="#15181c">{route}</text>

        {/* Ventanas de guillotina */}
        {panes.map((p) => (
          <g key={p.x}>
            <rect x={p.x} y={GLASS_Y} width={p.w} height={glass} rx="10" fill={url("glass")} stroke="#e8eff1" strokeWidth="4" />
            <path d={`M${p.x + 14} ${GLASS_Y + 32} L${p.x + 40} ${GLASS_Y + 6} H${p.x + 62} L${p.x + 36} ${GLASS_Y + 32} Z`} fill="#fff" opacity="0.16" />
            <path d={`M${p.x + 2} ${GLASS_Y + 36} H${p.x + p.w - 2}`} stroke="#c3d0d5" strokeWidth="3.5" />
          </g>
        ))}

        {/* Puerta, y el gato en su ventana */}
        {kind === "long" && <path d={`M${L - 162} ${B - 14} V112 q0 -8 8 -8 h122 q8 0 8 8 V${B - 14}`} fill="none" stroke="#5e0811" strokeWidth="2.5" />}
        <rect x={L - 150} y={GLASS_Y} width="116" height={glass + 8} rx="10" fill="#bfe0e4" />
        <g clipPath={url("cab")}><Cat x={L - 92} y={GLASS_Y + glass * 0.62} scale={kind === "long" ? 0.8 : 0.84} /></g>
        <rect x={L - 150} y={GLASS_Y} width="116" height={glass + 8} rx="10" fill="none" stroke="#e8eff1" strokeWidth="4" />
        <path d={`M${L - 18} ${GLASS_Y + 6} L${L + 6} ${glassEnd + 6} H${L - 18} Z`} fill={url("glass")} stroke="#e8eff1" strokeWidth="3.5" strokeLinejoin="round" />
        {/* Espejo */}
        <path d={`M${L - 2} ${GLASS_Y + 32} H${L + 40}`} stroke="#5d6f78" strokeWidth="5" />
        <rect x={L + 32} y={GLASS_Y + 16} width="17" height="52" rx="6" fill={url("chrome")} stroke="#15181c" strokeWidth="2" />

        {/* El nombre */}
        {words.map((word, n) => {
          const [x, y] = lines[n];
          return (
            <g key={word} {...text} strokeLinejoin="round">
              {[7, 5, 3].map((d) => (
                <text key={d} x={x + d} y={y + d} fill="#15181c" stroke="#15181c" strokeWidth="9">{word}</text>
              ))}
              <text x={x} y={y} fill="#15181c" stroke="#15181c" strokeWidth="9">{word}</text>
              <text x={x} y={y} fill={url("gold")}>{word}</text>
            </g>
          );
        })}

        {/* Pasarruedas, faro, parrilla y defensa */}
        {[rear, front].map((x) => (
          <path key={x} d={`M${x - 80} ${B + 2} a80 80 0 0 1 160 0 Z`} fill="#15181c" stroke="#f4c542" strokeWidth="4" />
        ))}
        <path d={`M${L + 204} ${hood + 52} h16 v${B - hood - 70} h-16 Z`} fill={url("pipe")} stroke="#15181c" strokeWidth="2" />
        <circle cx={L + 188} cy={hood + 76} r="21" fill={url("chrome")} stroke="#15181c" strokeWidth="2.5" />
        <circle cx={L + 191} cy={hood + 76} r="14" fill="#fff3c2" />
        <rect x={L + 160} y={B - 18} width="82" height="26" rx="9" fill={url("chrome")} stroke="#15181c" strokeWidth="2.5" />
        <rect x="26" y={B - 18} width="54" height="24" rx="8" fill={url("chrome")} stroke="#15181c" strokeWidth="2.5" />
        <circle cx="64" cy={B - 52} r="11" fill="#f4c542" stroke="#15181c" strokeWidth="2.5" />
        <path d={`M120 68 H${L - 90}`} stroke="#fff" strokeWidth="3" opacity="0.7" strokeLinecap="round" />
        <g className="lights">
          {Array.from({ length: Math.round(L / 62) }, (_, i) => (
            <circle key={i} cx={74 + i * 60} cy={B - 5} r="5" fill={"#ffe3a0"} />
          ))}
        </g>
      </g>

      <Wheel x={rear} y={axle} />
      <Wheel x={front} y={axle} />
    </svg>
  );
}
