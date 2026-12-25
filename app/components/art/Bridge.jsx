// El Puente de las Américas sobre la entrada del Canal, con un carguero debajo.
const paint = ["#1546b8", "#cf1420", "#ffc81e", "#0b7a44"];
const stacks = [2, 3, 4, 3, 4, 2, 3];

export default function Bridge() {
  const arch = (x) => 262 - 176 * (1 - ((x - 800) / 330) ** 2);
  const posts = Array.from({ length: 15 }, (_, i) => 520 + i * 40);
  return (
    <svg viewBox="0 0 1600 460" preserveAspectRatio="xMidYMax slice" className="block h-[300px] w-full sm:h-[380px] lg:h-[460px]" aria-hidden="true">
      <circle cx="1080" cy="250" r="120" fill="var(--sun)" />
      <path d="M0 350 C140 250 260 260 380 300 S520 340 600 350 Z M1010 350 C1120 300 1240 230 1380 250 S1560 290 1600 280 V350 Z" fill="var(--far)" />
      <path d="M-10 360 C100 290 230 290 330 330 L420 360 Z M1190 360 C1300 310 1420 290 1610 320 V360 Z" fill="var(--hill)" />
      {/* Arco y tablero */}
      <g stroke="var(--steel)" fill="none">
        <path d={`M470 262 ${posts.map((x) => `L${x} ${arch(x)}`).join(" ")} L1130 262`} strokeWidth="11" strokeLinejoin="round" />
        <path d={`M520 ${arch(520) + 40} ${posts.map((x) => `L${x} ${arch(x) + 40}`).join(" ")}`} strokeWidth="6" />
        {posts.map((x, i) => (
          <path key={x} d={`M${x} ${arch(x)} V262 ${posts[i + 1] ? `M${x} ${arch(x)} L${posts[i + 1]} ${arch(posts[i + 1]) + 40}` : ""}`} strokeWidth="3.5" />
        ))}
        <path d="M-10 262 H1610" strokeWidth="15" />
        <path d="M-10 244 H1610" strokeWidth="2.500" />
      </g>
      <path d="M452 268 h36 l8 100 h-52 Z M1112 268 h36 l8 100 h-52 Z M190 268 h26 v96 h-26 Z M1380 268 h26 v96 h-26 Z" fill="var(--steel)" />
      {/* El diablo rojo cruzando */}
      <g transform="translate(690 218)">
        <path d="M0 6 Q0 0 7 0 H66 Q72 0 74 7 L77 19 H90 Q97 20 97 28 V34 H0 Z" fill="#e01b24" />
        <path d="M0 6 Q0 0 7 0 H66 Q71 0 73 4 H0 Z" fill="#ffc81e" />
        {[6, 18, 30, 42, 54].map((x) => <rect key={x} x={x} y="8" width="9" height="9" rx="2" fill="#1a1420" />)}
        <circle cx="18" cy="35" r="7" fill="#1a1420" /><circle cx="80" cy="35" r="7" fill="#1a1420" />
        <path className="lights" d="M96 26 L190 16 V42 Z" fill="#ffe9a3" opacity="0.6" />
      </g>
      <rect x="-10" y="354" width="1620" height="120" fill="var(--sea)" />
      {/* Carguero */}
      <g className="bob">
        <path d="M600 330 V292 h52 v38 Z M610 292 v-20 h16 v20 Z" fill="#fff" />
        <path d="M606 300 h40 v8 h-40 Z" fill="#1a1420" />
        <path d="M612 272 h12 v8 h-12 Z" fill="#cf1420" />
        {stacks.flatMap((n, c) =>
          Array.from({ length: n }, (_, r) => (
            <rect key={`${c}-${r}`} x={662 + c * 43} y={330 - (r + 1) * 14} width="41" height="13" fill={paint[(c * 3 + r * 5) % 4]} />
          ))
        )}
        <path d="M578 330 H1010 L986 374 H598 Z" fill="#1a1420" />
        <path d="M590 358 H995 L986 374 H598 Z" fill="#cf1420" />
      </g>
      <path d="M-10 368 C150 360 260 376 420 368 S700 362 860 370 S1180 362 1320 370 S1520 362 1610 368 V474 H-10 Z" fill="var(--sea)" />
      <path d="M120 398 h130 M420 420 h170 M1050 396 h150 M1290 424 h120 M760 402 h110" stroke="#fff" strokeWidth="4" opacity="0.35" strokeLinecap="round" />
    </svg>
  );
}
