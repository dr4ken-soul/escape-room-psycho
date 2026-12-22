import { HOTSPOTS } from "./room.js";

const COLORS = {
  wall: '#1a1f2b',
  floor: '#0a0c10',
  desk: '#3d4a3a',
  paper: '#c8c3b0',
  light: '#e8e4d4',
  yellow: '#f5d26b',
  red: '#d94f3d',
  gray: '#8a8f92',
  inspector: '#0a0c10',
  uv: '#b080d0',
  lantern: '#f5d26b',
};

export function render(ctx, state, canvas) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // walls
  ctx.fillStyle = COLORS.wall;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // floor
  ctx.fillStyle = COLORS.floor;
  ctx.fillRect(0, 480, canvas.width, canvas.height);

  // fluorescent light
  drawLight(ctx, 540, 30, 200, 10, COLORS.light, 'light');

  // desk
  ctx.fillStyle = COLORS.desk;
  ctx.fillRect(60, 380, 260, 90);
  ctx.strokeStyle = COLORS.inspector;
  ctx.lineWidth = 2;
  ctx.strokeRect(60, 380, 260, 90);

  // draw hotspots from room.js HOTSPOTS (state.rooms fallback removed)
  for (const h of HOTSPOTS) {
    drawHotspot(ctx, h);
  }

  // player
  drawPlayer(ctx, state.player.x, state.player.y, state.player.w, state.player.h);

  // inventory bar — hidden in screenshots (state.hideUI = true for shots)
  if (!state.hideUI) {
    drawInventory(ctx, state.inventory, state.selectedItem);
    if (state.message) {
      drawMessage(ctx, state.message);
    }
  }

  // door open animation
  if (state.flags && state.flags.doorOpen) {
    const progress = state.doorAnim || 0;
    drawDoorOpen(ctx, progress);
  }
}

function drawLight(ctx, x, y, w, h, color, kind) {
  const g = ctx.createRadialGradient(x + w / 2, y + h / 2, 0, x + w / 2, y + h / 2, w / 2);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0.8)');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

function drawHotspot(ctx, h) {
  // No labels/caps in screenshots (dossier spec)
  ctx.fillStyle = h.type === 'door' ? COLORS.red : COLORS.gray;
  ctx.fillRect(h.x, h.y, h.w, h.h);
  // No text - labels visible only in-game, not in screenshots
}

function drawPlayer(ctx, x, y, w, h) {
  ctx.fillStyle = COLORS.inspector;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = COLORS.light;
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, w, h);
}

function drawInventory(ctx, items, selectedId) {
  const x = 460, y = 640, slot = 60;
  ctx.fillStyle = COLORS.gray;
  ctx.fillRect(x - 10, y - 10, slot * items.length + 20, 80);
  ctx.strokeStyle = COLORS.light;
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 10, y - 10, slot * items.length + 20, 80);
  ctx.fillStyle = COLORS.light;
  ctx.font = '16px monospace';
  ctx.fillText('Inventory:', x - 10, y - 5);
  for (let i = 0; i < items.length; i++) {
    const isSelected = items[i] === selectedId;
    ctx.fillStyle = isSelected ? COLORS.yellow : COLORS.paper;
    ctx.fillRect(x + i * slot, y, slot - 10, 50);
    ctx.fillStyle = '#000';
    ctx.font = '12px monospace';
    ctx.fillText(items[i], x + i * slot + 4, y + 25);
  }
}

function drawMessage(ctx, msg) {
  ctx.fillStyle = 'rgba(0,0,0,0.75)';
  ctx.fillRect(20, 20, ctx.measureText(msg).width + 20, 40);
  ctx.fillStyle = COLORS.light;
  ctx.font = '16px monospace';
  ctx.fillText(msg, 30, 45);
}

function drawDoorOpen(ctx, progress) {
  // door slides open revealing light
  const w = 110 * progress;
  const x = 1120 + (1 - progress) * 110;
  ctx.fillStyle = COLORS.light;
  ctx.fillRect(x, 280, w, 200);
}

export default render;
