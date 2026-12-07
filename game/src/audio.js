// audio.js — every sound is synthesized with WebAudio, no audio files.
// The context only starts on the player's first click (browser policy),
// so nothing here can fail the load: every call is guarded.

let ctx = null;
let master = null;

export function ensureAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return;
  }
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.22;
    master.connect(ctx.destination);
  } catch {
    ctx = null;
  }
}

function tone(freq, dur, type, vol, when = 0, slideTo = 0) {
  if (!ctx || !master) return;
  const t0 = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noise(dur, vol, when = 0, low = 1200) {
  if (!ctx || !master) return;
  const t0 = ctx.currentTime + when;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = low;
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter);
  filter.connect(g);
  g.connect(master);
  src.start(t0);
}

// Named effects, one per story beat. Nothing here is a music loop: the
// room is quiet except for what Wren does, which is the point-and-click way.
export function sfx(name) {
  if (!ctx) return;
  switch (name) {
    case 'click': tone(660, 0.06, 'sine', 0.25); break;
    case 'pickup': tone(523, 0.09, 'triangle', 0.35); tone(784, 0.14, 'triangle', 0.3, 0.07); break;
    case 'page': noise(0.18, 0.3, 0, 2600); break;
    case 'unlock': tone(392, 0.08, 'square', 0.16); tone(587, 0.12, 'square', 0.16, 0.09); break;
    case 'wrong': tone(220, 0.16, 'sawtooth', 0.14, 0, 160); break;
    case 'spark': noise(0.08, 0.5, 0, 5200); tone(1800, 0.05, 'sine', 0.2, 0.02); break;
    case 'lamp': tone(262, 0.5, 'sine', 0.3, 0, 523); noise(0.4, 0.12, 0, 900); break;
    case 'horn': tone(196, 0.9, 'sawtooth', 0.16, 0, 185); tone(147, 1.1, 'sawtooth', 0.14, 0.15, 139); break;
    case 'win':
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 'triangle', 0.32, i * 0.13));
      break;
    default: tone(440, 0.06, 'sine', 0.2);
  }
}
