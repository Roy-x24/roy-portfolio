// Ciudad de Panamá al fondo de la portada: cerro Ancón, la torre en espiral y la vela.
const far = [[40, 90, 120], [150, 60, 190], [300, 70, 160], [470, 56, 210], [610, 84, 150], [900, 60, 230], [1010, 80, 170], [1180, 60, 215], [1300, 92, 140], [1470, 58, 200]];
const near = [[210, 74, 150], [390, 64, 205], [560, 58, 128], [770, 66, 236], [1085, 78, 190], [1240, 60, 142], [1385, 72, 188]];
const BASE = 420;
const side = (dir) => Array.from({ length: 45 }, (_, i) => `${(985 + dir * (28 - i * 0.22 + 2.5 * Math.sin(i * 0.8))).toFixed(1)} ${BASE - i * 7.6}`);
const TOWER = `M${side(-1).join(" L")} L985 64 L${side(1).reverse().join(" L")} Z`;

function Tower({ x, w, h, fill }) {
  return (
    <g>
      <path d={`M${x} ${BASE} V${BASE - h + 16} L${x + w * 0.5} ${BASE - h} L${x + w} ${BASE - h + 16} V${BASE} Z`} fill={fill} />
      <path d={Array.from({ length: Math.floor((w - 14) / 11) }, (_, i) => `M${x + 11 + i * 11} ${BASE - h + 26} V${BASE}`).join(" ")} stroke="#fff" strokeWidth="1.5" opacity="0.16" />
      <g className="lights" fill="#ffdf8a">
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={x + 10 + ((i * 17 + x) % (w - 24))} y={BASE - h + 30 + ((i * 37 + x) % (h - 44))} width="4" height="6" />
        ))}
      </g>
    </g>
  );
}

function Palm({ x, y, s = 1, flip }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill="var(--leaf)">
      <path d="M-7 0 C-4 -90 6 -150 26 -205 L36 -201 C20 -146 12 -90 11 0 Z" />
      <path d="M30 -204 C-4 -244 -56 -232 -84 -186 C-46 -206 -8 -208 30 -200 Z M30 -204 C-18 -212 -52 -178 -54 -134 C-32 -170 -2 -186 30 -198 Z M30 -204 C38 -256 92 -262 124 -230 C90 -234 58 -222 32 -198 Z M30 -204 C76 -222 116 -194 122 -150 C96 -180 64 -192 30 -198 Z M30 -204 C54 -192 70 -160 60 -118 C54 -152 44 -178 28 -198 Z" />
    </g>
  );
}

export default function City() {
  return (
    <svg viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[58%] w-full md:h-full" aria-hidden="true">
      <circle cx="1130" cy="250" r="112" fill="var(--sun)" />
      {far.map(([x, w, h]) => <Tower key={x} x={x} w={w} h={h} fill="var(--far)" />)}
      {near.map(([x, w, h]) => <Tower key={x} x={x} w={w} h={h} fill="var(--near)" />)}
      {/* La vela */}
      <path d="M680 420 V180 C712 196 742 270 746 420 Z" fill="var(--near)" />
      {/* La torre en espiral: un prisma que gira al subir */}
      <g transform="translate(0 78)">
      <clipPath id="torre"><path d={TOWER} /></clipPath>
      <path d={TOWER} fill="var(--near)" />
      <g clipPath="url(#torre)" fill="var(--hill)" opacity="0.7">
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M930 ${BASE - i * 44} L1040 ${BASE - 78 - i * 44} v-20 L930 ${BASE - 20 - i * 44} Z`} />)}
      </g>
      <path d="M985 66 V30" stroke="var(--near)" strokeWidth="4" />
      </g>
      <path d="M-20 420 C60 300 150 262 250 300 C330 330 380 392 470 420 Z" fill="var(--hill)" />
      <path d="M-20 420 H1620 V396 C1500 372 1420 402 1300 392 S1080 408 960 396 S640 404 520 394 S240 380 -20 396 Z" fill="var(--hill)" />
      <Palm x={92} y={420} s={1.25} />
      <Palm x={196} y={420} s={0.85} flip />
      <Palm x={1520} y={420} s={1.3} flip />
      <Palm x={1404} y={420} s={0.9} />
    </svg>
  );
}
