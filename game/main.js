import { state, hasItem } from "./state.js";
import { ROOM, HOTSPOTS } from "./room.js";
import {
  interact, getModal, closeModal,
  submitKeypadDigit, submitKeypad,
  submitSafeDigit, submitSafe,
  submitExitDigit, submitExit,
} from "./puzzles.js";

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

// vertical range the player can walk in
const MIN_Y = ROOM.wallHeight - 140; // 340
const MAX_Y = ROOM.floorY - 20;      // 460
const MIN_X = 20;
const MAX_X = ROOM.width - 60;

const keys = {};

document.addEventListener('keydown', e => {
  if (state.started === false) {
    state.started = true;
    e.preventDefault();
    return;
  }
  keys[e.key] = true;
  handleKey(e);
  e.preventDefault();
});
document.addEventListener('keyup', e => { keys[e.key] = false; });

canvas.addEventListener('click', e => {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const cx = (e.clientX - rect.left) * scaleX;
  const cy = (e.clientY - rect.top) * scaleY;

  if (getModal()) return; // modal takes keyboard input only

  state.player.x = Math.max(MIN_X, Math.min(MAX_X, cx - 20));
  state.player.y = Math.max(MIN_Y, Math.min(MAX_Y, cy - 48));
});

function handleKey(e) {
  const key = e.key;
  const modal = getModal();

  if (modal) {
    if (/^[0-9]$/.test(key)) {
      if (modal === 'keypad') submitKeypadDigit(key);
      else if (modal === 'safe') submitSafeDigit(key);
      else if (modal === 'exit') submitExitDigit(key);
      return;
    }
    if (key === 'Enter') {
      if (modal === 'keypad') submitKeypad();
      else if (modal === 'safe') submitSafe();
      else if (modal === 'exit') submitExit();
      return;
    }
    if (key === 'Escape') { closeModal(); return; }
    return;
  }

  const lower = key.toLowerCase();

  if (lower === 'l' && hasItem('lantern') && !state.flags.lanternSolved) {
    import('./puzzles.js').then(m => m.lightLantern && m.lightLantern());
    return;
  }

  if (lower === 'm') {
    import('./audio.js').then(m => m.toggleMute && m.toggleMute());
    return;
  }

  if (key === ' ' || lower === 'e') {
    const near = nearestHotspot();
    if (near) interact(near);
    return;
  }
}

function nearestHotspot() {
  const cx = state.player.x + state.player.w / 2;
  const cy = state.player.y + state.player.h / 2;
  let best = null;
  let bestDist = 120;
  for (const h of HOTSPOTS) {
    const nx = Math.max(h.x, Math.min(cx, h.x + h.w));
    const ny = Math.max(h.y, Math.min(cy, h.y + h.h));
    const d = Math.hypot(cx - nx, cy - ny);
    if (d < bestDist) { bestDist = d; best = h; }
  }
  return best;
}

function updatePlayer(dt) {
  const speed = 240 * dt;
  let dx = 0, dy = 0;
  if (keys['ArrowLeft'] || keys['a'] || keys['A']) dx = -1;
  if (keys['ArrowRight'] || keys['d'] || keys['D']) dx = 1;
  if (keys['ArrowUp'] || keys['w'] || keys['W']) dy = -1;
  if (keys['ArrowDown'] || keys['s'] || keys['S']) dy = 1;
  if (dx || dy) {
    state.player.x = Math.max(MIN_X, Math.min(MAX_X, state.player.x + dx * speed));
    state.player.y = Math.max(MIN_Y, Math.min(MAX_Y, state.player.y + dy * speed));
  }
}

function updateMessage(dt) {
  if (state.messageTimer > 0) {
    state.messageTimer -= dt;
    if (state.messageTimer <= 0) state.message = '';
  }
}

function updateDoor(dt) {
  if (state.flags.doorOpen) {
    state.doorAnim = Math.min(1, (state.doorAnim || 0) + dt * 0.6);
  }
}

// screenshot API: main.ts / Playwright read this
window._getGameState = () => state;
window._screenshotCanvas = canvas;

function draw() {
  import('./render.js').then(m => m.default && m.default(ctx, state, canvas));
}

let last = 0;
function loop(ts) {
  const dt = Math.min((ts - last) / 1000, 0.05);
  last = ts;
  updatePlayer(dt);
  updateMessage(dt);
  updateDoor(dt);
  state.time += dt;
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(ts => { last = ts; requestAnimationFrame(loop); });

import('./audio.js').then(m => m.init && m.init());
