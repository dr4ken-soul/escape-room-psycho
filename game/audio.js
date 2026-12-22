let ctx;
let muted = false;

export function init() {
  if (!ctx) {
    try {
      ctx = new AudioContext();
    } catch (e) {
      console.warn('Audio not supported', e);
    }
  }
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function setMuted(m) { muted = m; }

export function isMuted() { return muted; }

function tone(freq, dur, type = 'sine', vol = 0.3) {
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(vol, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + dur);
}

export function hum() {
  tone(60, 2.5, 'sawtooth', 0.05);
  tone(120, 2.5, 'sine', 0.03);
}

export function click() { tone(800, 0.05, 'square', 0.2); }
export function creak() { tone(80, 0.4, 'sawtooth', 0.2); tone(40, 0.5, 'sine', 0.1); }
export function step() { tone(200, 0.08, 'square', 0.08); }
export function lantern() { tone(1000, 0.1, 'sine', 0.2); tone(1400, 0.08, 'sine', 0.15); }
export function doorOpen() { tone(60, 1.2, 'sawtooth', 0.15); tone(40, 1.5, 'sine', 0.08); }
export function win() {
  tone(523, 0.2, 'sine', 0.2);
  setTimeout(() => tone(659, 0.2, 'sine', 0.2), 150);
  setTimeout(() => tone(784, 0.4, 'sine', 0.2), 300);
}

export function play(name) {
  const map = { hum, click, creak, step, lantern, doorOpen, win };
  if (map[name]) map[name]();
}
