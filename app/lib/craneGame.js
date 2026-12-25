// Apilar contenedores: una grúa mueve cada uno y hay que soltarlo a tiempo.
// Sin dependencias; dibuja sobre un canvas de 360x480 unidades.
const W = 360;
const H = 480;
const BOX = 34;
const DECK = 400;
const START_WIDTH = 150;
const PERFECT = 5;
const PAINT = ["#1546b8", "#cf1420", "#ffc81e", "#0b7a44"];

export function startCrane(canvas, { names, onScore, onOver }) {
  const ctx = canvas.getContext("2d");
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * ratio;
  canvas.height = H * ratio;
  ctx.scale(ratio, ratio);

  const css = getComputedStyle(document.documentElement);
  const color = (name) => css.getPropertyValue(name).trim();
  const theme = { sky: color("--sky-top"), haze: color("--sky-low"), sea: color("--sea"), hull: color("--hull"), keel: color("--keel"), ink: color("--ink") };
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, theme.sky);
  sky.addColorStop(1, theme.haze);
  const family = getComputedStyle(canvas).fontFamily;

  const stack = [];
  const falling = [];
  let camera = 0;
  let over = false;
  let last = null;
  let frame;
  const base = { x: (W - START_WIDTH) / 2, w: START_WIDTH };
  const spawn = () => {
    const w = (stack.at(-1) ?? base).w;
    const n = stack.length;
    return { x: n % 2 ? W - w : 0, w, dir: n % 2 ? -1 : 1, speed: 120 + Math.min(n * 9, 200), n };
  };
  let hanging = spawn();

  const topOf = (n) => DECK - (n + 1) * BOX;

  function box(b, y) {
    ctx.fillStyle = PAINT[b.n % 4];
    ctx.fillRect(b.x, y, b.w, BOX - 2);
    ctx.fillStyle = "rgb(0 0 0 / 0.16)";
    for (let x = 4; x < b.w - 2; x += 8) ctx.fillRect(b.x + x, y, 2, BOX - 2);
    const label = names[b.n % names.length];
    ctx.font = `800 17px ${family}`;
    if (ctx.measureText(label).width < b.w - 8) {
      ctx.fillStyle = b.n % 4 === 2 ? "#1a1420" : "#fff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, b.x + b.w / 2, y + BOX / 2);
    }
  }

  function draw() {
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(0, camera);
    stack.forEach((b) => box(b, topOf(b.n)));
    falling.forEach((f) => box(f, f.y));
    if (!over) {
      const y = topOf(stack.length) - 70;
      const cx = hanging.x + hanging.w / 2;
      ctx.strokeStyle = theme.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, y - 400);
      ctx.lineTo(cx, y - 14);
      ctx.moveTo(hanging.x + 4, y);
      ctx.lineTo(cx, y - 14);
      ctx.lineTo(hanging.x + hanging.w - 4, y);
      ctx.stroke();
      box(hanging, y);
    }
    ctx.fillStyle = theme.hull;
    ctx.beginPath();
    ctx.moveTo(30, DECK);
    ctx.lineTo(W - 30, DECK);
    ctx.lineTo(W - 55, DECK + 55);
    ctx.lineTo(50, DECK + 55);
    ctx.fill();
    ctx.fillStyle = theme.sea;
    ctx.fillRect(0, DECK + 38, W, H);
    ctx.restore();
  }

  function tick(now) {
    const dt = Math.min((now - (last ?? now)) / 1000, 0.05);
    last = now;
    if (!over) {
      hanging.x += hanging.dir * hanging.speed * dt;
      if (hanging.x <= 0 || hanging.x + hanging.w >= W) {
        hanging.x = Math.max(0, Math.min(W - hanging.w, hanging.x));
        hanging.dir *= -1;
      }
    }
    for (const f of falling) {
      f.v += 900 * dt;
      f.y += f.v * dt;
    }
    while (falling.length && falling[0].y > DECK + 100) falling.shift();
    const target = Math.max(0, stack.length * BOX - 190);
    camera += (target - camera) * Math.min(1, dt * 6);
    draw();
    // Al terminar sigue hasta que cae lo último
    if (!over || falling.length) frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);

  function drop() {
    if (over) return;
    const below = stack.at(-1) ?? base;
    const { n } = hanging;
    const y = topOf(n);
    let left = Math.max(hanging.x, below.x);
    let right = Math.min(hanging.x + hanging.w, below.x + below.w);
    if (right - left <= 6) {
      falling.push({ ...hanging, y: y - 70, v: 0 });
      over = true;
      onOver(stack.length);
      return;
    }
    if (Math.abs(hanging.x - below.x) <= PERFECT) {
      left = below.x;
      right = below.x + below.w;
    } else if (hanging.x < below.x) {
      falling.push({ n, x: hanging.x, w: below.x - hanging.x, y, v: 0 });
    } else {
      falling.push({ n, x: right, w: hanging.x + hanging.w - right, y, v: 0 });
    }
    stack.push({ n, x: left, w: right - left });
    onScore(stack.length);
    hanging = spawn();
  }

  return { drop, stop: () => cancelAnimationFrame(frame) };
}
