// Corneta de aire de diablo rojo hecha con osciladores: tres toques, el último largo.
let ctx;
export function honk() {
  const Audio = window.AudioContext ?? window.webkitAudioContext;
  if (!Audio) return;
  ctx ??= new Audio();
  ctx.resume();
  const out = ctx.createGain();
  const soft = ctx.createBiquadFilter();
  soft.type = "lowpass";
  soft.frequency.value = 2200;
  out.gain.value = 0.07;
  out.connect(soft).connect(ctx.destination);
  const toots = [[0, 0.13, 1], [0.19, 0.13, 1], [0.38, 0.62, 1.19]];
  for (const [at, length, pitch] of toots) {
    for (const hz of [311, 392, 466]) {
      const start = ctx.currentTime + at;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(hz * pitch * 0.94, start);
      osc.frequency.linearRampToValueAtTime(hz * pitch, start + 0.05);
      env.gain.setValueAtTime(0, start);
      env.gain.linearRampToValueAtTime(1, start + 0.02);
      env.gain.setValueAtTime(1, start + length - 0.05);
      env.gain.linearRampToValueAtTime(0, start + length);
      osc.connect(env).connect(out);
      osc.start(start);
      osc.stop(start + length);
    }
  }
}
