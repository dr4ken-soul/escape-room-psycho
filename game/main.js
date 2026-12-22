import { state, addItem, hasItem, setMessage, removeItem } from "./state.js";
import { ROOM, HOTSPOTS, CLUES, PLAYER_START } from "./room.js";
import { interact, getModal, getKeypadInput, getSafeInput, getExitInput } from "./puzzles.js";

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

// ---- keyboard ----
const keys = {};
document.addEventListener('keydown', e => { keys[e.key] = true; handleKey(e.key); e.preventDefault(); });
document.addEventListener('keyup', e => { keys[e.key] = false; });

// ---- buttons ----
export const BUTTONS = [];
function makeButton(label, x, y, w, h, cb) { BUTTONS.push({ label, x, y, w, h, cb }); }

// ---- input.js logic inline ----
const INV_X = 460, INV_Y = 640, SLOT = 60;

canvas.addEventListener('click', e => {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const cx = (e.clientX - rect.left) * scaleX;
  const cy = (e.clientY - rect.top) * scaleY;

  // inventory clicks
  if (cy >= INV_Y && cy <= INV_Y + 60) {
    const slot = Math.floor((cx - INV_X) / SLOT);
    if (slot >= 0 && slot < state.inventory.length) {
      const id = state.inventory[slot];
      useItem(id);
      return;
    }
  }

  // modal buttons
  if (BUTTONS.length > 0) {
    for (const btn of BUTTONS) {
      if (cx >= btn.x && cx <= btn.x + btn.w && cy >= btn.y && cy <= btn.y + btn.h) {
        btn.cb();
        return;
      }
    }
    // click outside modal = close
    import('./puzzles.js').then(m => { m.closeModal && m.closeModal(); });
    return;
  }

  // move player
  state.player.x = Math.max(20, Math.min(ROOM.width - 60, cx - 20));
  state.player.y = Math.max(ROOM.height - 220, Math.min(ROOM.floorY - 10, cy - 20));
});

function handleKey(key) {
  const LOWER = key.toLowerCase();

  // L = light lantern
  if (LOWER === 'l' && hasItem('lantern') && !state.flags.lanternSolved) {
    import('./puzzles.js').then(m => m.lightLantern && m.lightLantern());
    return;
  }

  // U = use UV marker
  if (LOWER === 'u' && hasItem('uvMarker') && !state.flags.uvMarkerUsed) {
    import('./puzzles.js').then(m => m.useUvMarker && m.useUvMarker());
    return;
  }

  // K = use key
  if (LOWER === 'k' && hasItem('key') && !state.flags.exitSolved) {
    import('./puzzles.js').then(m => m.tryExitKeypad && m.tryExitKeypad());
    return;
  }

  // M = mute
  if (LOWER === 'm') {
    import('./audio.js').then(m => m.toggleMute && m.toggleMute());
    return;
  }

  // E or Space = interact
  if (key === ' ' || LOWER === 'e') {
    const near = nearestHotspot(state.player.x, state.player.y);
    if (near) interact(near);
    return;
  }

  // 1-5 = use inventory
  const num = parseInt(key);
  if (num >= 1 && num <= 5 && num <= state.inventory.length) {
    useItem(state.inventory[num - 1]);
    return;
  }
}

function useItem(id) {
  if (id === 'lantern' && hasItem('lantern') && !state.flags.lanternSolved) {
    import('./puzzles.js').then(m => m.lightLantern && m.lightLantern());
  } else if (id === 'key' && hasItem('key')) {
    import('./puzzles.js').then(m => m.tryExitKeypad && m.tryExitKeypad());
  } else if (id === 'uvMarker' && hasItem('uvMarker')) {
    import('./puzzles.js').then(m => m.useUvMarker && m.useUvMarker());
  }
}

function nearestHotspot(px, py) {
  const cx = px + state.player.w / 2;
  const cy = py + state.player.h / 2;
  let best = null, bestDist = 80;
  for (const h of HOTSPOTS) {
    const dx = cx - (h.x + h.w / 2);
    const dy = cy - (h.y + h.h / 2);
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d < bestDist) { bestDist = d; best = h; }
  }
  return best;
}

// ---- player movement ----
function updatePlayer(dt) {
  const speed = 110 * dt;
  let dx = 0, dy = 0;
  if (keys['ArrowLeft'] || keys['a'] || keys['A']) dx = -1;
  if (keys['ArrowRight'] || keys['d'] || keys['D']) dx = 1;
  if (keys['ArrowUp'] || keys['w'] || keys['W']) dy = -1;
  if (keys['ArrowDown'] || keys['s'] || keys['S']) dy = 1;
  if (dx || dy) {
    state.player.x = Math.max(10, Math.min(ROOM.width - 50, state.player.x + dx * speed));
    state.player.y = Math.max(ROOM.height - 220, Math.min(ROOM.floorY - 10, state.player.y + dy * speed));
  }
}

// ---- message timer ----
function updateMessage(dt) {
  if (state.messageTimer > 0) {
    state.messageTimer -= dt;
    if (state.messageTimer <= 0) state.message = '';
  }
}

// ---- door animation ----
function updateDoor(dt) {
  if (state.flags.doorOpen) {
    state.doorAnim = Math.min(1, (state.doorAnim || 0) + dt * 0.6);
  }
}

// ---- screenshot API (for main.ts) ----
// Responds to ?shot=start|play|end by auto-playing to that state,
// exposing canvas data via window._screenshot for Playwright capture.
window._getGameState = () => state;
window._screenshotCanvas = canvas;

// ---- render ----
function draw() {
  import('./render.js').then(m => m.default && m.default(ctx, state, canvas));
}

// ---- main loop ----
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

// ---- audio start ----
import('./audio.js').then(m => m.init && m.init());
