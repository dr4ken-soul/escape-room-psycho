import { HOTSPOTS } from "./room.js";
import { getModal, getKeypadInput, getSafeInput, getExitInput } from "./puzzles.js";

const COLORS = {
  wall: '#232a3a',
  wallDark: '#161b26',
  wainscot: '#3a2e22',
  floor: '#2a1f16',
  plank: '#3a2a1c',
  desk: '#5a4630',
  deskEdge: '#2a2018',
  lamp: '#e8e4d4',
  yellow: '#f5d26b',
  red: '#d94f3d',
  gray: '#8a8f92',
  paper: '#c8c3b0',
  uv: '#b080d0',
  lanternOn: '#fff8d8',
  shadow: 'rgba(0,0,0,0.35)',
};

const SPOT_COLORS = {
  lantern: '#f5d26b',
  keypad: '#6b7280',
  safe: '#4a5560',
  door: '#d94f3d',
  note: '#c8c3b0',
  fileLabel: '#c8c3b0',
  uvCorner: '#161b26',
  post: '#8a7a5a',
  clock: '#8a8f92',
  fuse: '#8a7a5a',
};

export function drawStartScreen(ctx, canvas) {
  ctx.fillStyle = '#0a0c10';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // wall "room" backdrop
  ctx.fillStyle = COLORS.wall;
  ctx.fillRect(0, 0, canvas.width, 480);
  ctx.fillStyle = COLORS.wallDark;
  ctx.fillRect(0, 440, canvas.width, 40);

  // poster
  ctx.fillStyle = COLORS.post;
  ctx.fillRect(860, 130, 160, 110);
  ctx.fillStyle = '#3a3428';
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('LOST FILES', 940, 160);
  ctx.fillText('WE NEVER', 940, 185);
  ctx.fillText('HAD THEM', 940, 210);

  // desk silhouette
  ctx.fillStyle = COLORS.desk;
  ctx.fillRect(60, 380, 260, 90);
  ctx.strokeStyle = COLORS.deskEdge;
  ctx.lineWidth = 2;
  ctx.strokeRect(60, 380, 260, 90);

  // darkness over room
  ctx.fillStyle = 'rgba(0,0,0,0.62)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // title block
  ctx.fillStyle = '#f5d26b';
  ctx.font = 'bold 38px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('THE BUREAU OF LOST ROOMS', canvas.width / 2, 120);

  ctx.fillStyle = '#c8c3b0';
  ctx.font = '20px monospace';
  ctx.fillText('an escape room — three locks, one door', canvas.width / 2, 160);

  ctx.fillStyle = '#e8e4d4';
  ctx.font = '18px monospace';
  const lines = [
    'ARROWS / WASD   move around the room',
    'E or SPACE      interact with the nearest object',
    'L               light the lantern (reveals UV writing)',
    'K               use the key on the exit keypad',
    'M               mute',
  ];
  lines.forEach((t, i) => ctx.fillText(t, canvas.width / 2, 250 + i * 32));

  ctx.fillStyle = '#8a8f92';
  ctx.font = '15px monospace';
  const story = [
    'You wake in the Counterfeit Bureau of Lost Rooms. The door is locked.',
    'Find the lantern. Read what the UV light reveals. Crack the keypad and the safe.',
    'Then tell the door which room you are in.',
  ];
  story.forEach((t, i) => ctx.fillText(t, canvas.width / 2, 460 + i * 28));

  ctx.fillStyle = '#f5d26b';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('— press any key to start —', canvas.width / 2, 620);
  ctx.textAlign = 'start';
}

export function render(ctx, state, canvas) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const showLabels = !state.hideUI;

  if (state.started === false && !state.hideUI) {
    drawStartScreen(ctx, canvas);
    return;
  }

  drawRoom(ctx, state, canvas);

  for (const h of HOTSPOTS) {
    drawHotspot(ctx, h, state, showLabels);
  }

  drawPlayer(ctx, state.player.x, state.player.y, state.player.w, state.player.h, state);

  if (!state.hideUI) {
    drawInventory(ctx, state.inventory, state.selectedItem);
    if (state.message) drawMessage(ctx, state.message);
    drawHint(ctx, canvas);
    const near = nearest(state);
    if (near && !getModal()) drawPrompt(ctx, near, canvas);
    const modal = getModal();
    if (modal) drawModal(ctx, canvas, modal);
  }
}

// ---------- room ----------
function drawRoom(ctx, state, canvas) {
  // wall
  ctx.fillStyle = COLORS.wall;
  ctx.fillRect(0, 0, canvas.width, 480);

  // wall panels (vertical seams)
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let x = 100; x < canvas.width; x += 160) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 460);
    ctx.stroke();
  }

  // wainscot strip
  ctx.fillStyle = COLORS.wainscot;
  ctx.fillRect(0, 440, canvas.width, 40);
  ctx.fillStyle = '#241a10';
  ctx.fillRect(0, 476, canvas.width, 4);

  // baseboard
  ctx.fillStyle = '#241a10';
  ctx.fillRect(0, 470, canvas.width, 10);

  // floor with planks
  ctx.fillStyle = COLORS.floor;
  ctx.fillRect(0, 480, canvas.width, canvas.height - 480);
  for (let x = 0; x < canvas.width; x += 110) {
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.fillRect(x, 480, 4, canvas.height - 480);
  }
  for (let y = 500; y < canvas.height; y += 40) {
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.fillRect(0, y, canvas.width, 2);
  }

  // fluorescent light glow
  drawLight(ctx, 540, 10, 220, 24);

  // desk
  drawDesk(ctx, state);

  // door glow (exit)
  if (state.flags.doorOpen) {
    const g = ctx.createRadialGradient(1175, 380, 0, 1175, 380, 200);
    g.addColorStop(0, 'rgba(232,228,212,0.55)');
    g.addColorStop(1, 'rgba(232,228,212,0)');
    ctx.fillStyle = g;
    ctx.fillRect(1080, 280, 200, 200);
  }
}

function drawLight(ctx, x, y, w, h) {
  const g = ctx.createRadialGradient(x + w / 2, y + h / 2, 0, x + w / 2, y + h / 2, w * 1.4);
  g.addColorStop(0, 'rgba(232,228,212,0.45)');
  g.addColorStop(1, 'rgba(232,228,212,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - w / 2, y - h, w * 2, h * 5);

  ctx.fillStyle = '#d8d4c4';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#2a2a24';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#8a8f92';
  ctx.fillRect(x + w / 2 - 30, y - 6, 60, 6);
}

function drawDesk(ctx, state) {
  ctx.fillStyle = COLORS.desk;
  ctx.fillRect(60, 380, 260, 90);
  ctx.strokeStyle = COLORS.deskEdge;
  ctx.lineWidth = 3;
  ctx.strokeRect(60, 380, 260, 90);
  // desk legs
  ctx.fillStyle = COLORS.deskEdge;
  ctx.fillRect(74, 460, 16, 30);
  ctx.fillRect(280, 460, 16, 30);
  // edge highlight
  ctx.fillStyle = 'rgba(232,228,212,0.15)';
  ctx.fillRect(60, 380, 260, 4);
}

// ---------- hotspots ----------
function drawHotspot(ctx, h, state, showLabels) {
  const base = SPOT_COLORS[h.id] || COLORS.gray;

  if (h.id === 'uvCorner') {
    ctx.fillStyle = base;
    ctx.fillRect(h.x, h.y, h.w, h.h);
    ctx.strokeStyle = 'rgba(0,0,0,0.5)';
    ctx.lineWidth = 3;
    ctx.strokeRect(h.x, h.y, h.w, h.h);
    // corner shadow
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(h.x, h.y, h.w, 18);

    if (state.flags.lanternLit || state.flags.uvCornerVisible) {
      // glowing UV writing
      const g = ctx.createRadialGradient(h.x + h.w / 2, h.y + h.h / 2, 0, h.x + h.w / 2, h.y + h.h / 2, h.w * 0.6);
      g.addColorStop(0, 'rgba(176,128,208,0.45)');
      g.addColorStop(1, 'rgba(176,128,208,0)');
      ctx.fillStyle = g;
      ctx.fillRect(h.x, h.y, h.w, h.h);

      ctx.strokeStyle = COLORS.uv;
      ctx.lineWidth = 3;
      ctx.strokeRect(h.x + 18, h.y + 24, h.w - 36, h.h - 48);

      ctx.fillStyle = COLORS.uv;
      ctx.font = 'bold 34px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('82', h.x + h.w / 2, h.y + h.h / 2 + 12);
      ctx.textAlign = 'start';
    }
  } else if (h.id === 'keypad') {
    // wall-mounted keypad panel
    ctx.fillStyle = '#20242c';
    ctx.fillRect(h.x - 6, h.y - 6, h.w + 12, h.h + 12);
    ctx.strokeStyle = '#3a3f47';
    ctx.lineWidth = 2;
    ctx.strokeRect(h.x - 6, h.y - 6, h.w + 12, h.h + 12);

    ctx.fillStyle = state.flags.keypadSolved ? '#14532d' : '#1a1f2b';
    ctx.fillRect(h.x + 12, h.y + 10, 26, 14);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        ctx.fillStyle = state.flags.keypadSolved ? '#a8c5a8' : '#d1d5db';
        ctx.fillRect(h.x + 10 + c * 22, h.y + 30 + r * 14, 16, 9);
      }
    }
  } else if (h.id === 'safe') {
    ctx.fillStyle = '#22262e';
    ctx.fillRect(h.x - 4, h.y - 4, h.w + 8, h.h + 8);
    ctx.fillStyle = '#4a5560';
    ctx.fillRect(h.x, h.y, h.w, h.h);
    ctx.strokeStyle = state.flags.safeSolved ? '#4ade80' : '#2a303a';
    ctx.lineWidth = 3;
    ctx.strokeRect(h.x + 8, h.y + 8, h.w - 16, h.h - 16);

    // dial
    ctx.beginPath();
    ctx.arc(h.x + h.w / 2, h.y + h.h / 2, 18, 0, Math.PI * 2);
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = state.flags.safeSolved ? '#4ade80' : '#f5d26b';
    ctx.beginPath();
    ctx.moveTo(h.x + h.w / 2, h.y + h.h / 2);
    ctx.lineTo(h.x + h.w / 2, h.y + h.h / 2 - 14);
    ctx.lineWidth = 2;
    ctx.strokeStyle = state.flags.safeSolved ? '#4ade80' : '#f5d26b';
    ctx.stroke();
  } else if (h.id === 'door') {
    // frame
    ctx.fillStyle = '#2a2018';
    ctx.fillRect(h.x - 10, h.y - 10, h.w + 20, h.h + 10);
    // door
    ctx.fillStyle = state.flags.doorOpen ? '#a8552e' : COLORS.red;
    ctx.fillRect(h.x, h.y, h.w, h.h);
    ctx.strokeStyle = '#5a1a14';
    ctx.lineWidth = 3;
    ctx.strokeRect(h.x, h.y, h.w, h.h);
    // panels
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(h.x + 14, h.y + 24, h.w - 28, 60);
    ctx.fillRect(h.x + 14, h.y + 104, h.w - 28, 60);
    // knob
    ctx.fillStyle = '#f5d26b';
    ctx.beginPath();
    ctx.arc(h.x + h.w - 20, h.y + h.h / 2, 6, 0, Math.PI * 2);
    ctx.fill();
    // EXIT sign
    ctx.fillStyle = state.flags.doorOpen ? '#4ade80' : '#f5d26b';
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('EXIT', h.x + h.w / 2, h.y - 16);
    ctx.textAlign = 'start';
  } else if (h.id === 'clock') {
    // wall-mounted clock
    ctx.fillStyle = '#1a1f2b';
    ctx.beginPath();
    ctx.arc(h.x + h.w / 2, h.y + h.h / 2, h.w / 2 + 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8e4d4';
    ctx.beginPath();
    ctx.arc(h.x + h.w / 2, h.y + h.h / 2, h.w / 2 - 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1a1f2b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(h.x + h.w / 2, h.y + h.h / 2);
    ctx.lineTo(h.x + h.w / 2, h.y + 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(h.x + h.w / 2, h.y + h.h / 2);
    ctx.lineTo(h.x + h.w - 12, h.y + h.h / 2);
    ctx.stroke();
    ctx.fillStyle = '#3a3428';
    ctx.font = 'bold 20px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('3', h.x + h.w / 2, h.y + h.h - 8);
    ctx.textAlign = 'start';
  } else if (h.id === 'post') {
    // pinned poster
    ctx.fillStyle = '#d8c8a0';
    ctx.fillRect(h.x, h.y, h.w, h.h);
    ctx.strokeStyle = '#3a3428';
    ctx.lineWidth = 1;
    ctx.strokeRect(h.x, h.y, h.w, h.h);
    // pin
    ctx.fillStyle = '#d94f3d';
    ctx.beginPath();
    ctx.arc(h.x + h.w / 2, h.y + 3, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3a3428';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('LOST FILES', h.x + h.w / 2, h.y + 30);
    ctx.fillText('WE NEVER', h.x + h.w / 2, h.y + 48);
    ctx.fillText('HAD THEM', h.x + h.w / 2, h.y + 66);
    ctx.fillStyle = '#8a2a1a';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('7', h.x + h.w / 2, h.y + 90);
    ctx.textAlign = 'start';
  } else if (h.id === 'lantern') {
    // lantern with handle
    ctx.fillStyle = '#3a3428';
    ctx.fillRect(h.x + 18, h.y - 14, 24, 8); // top handle
    ctx.strokeStyle = '#3a3428';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(h.x + 24, h.y - 14);
    ctx.quadraticCurveTo(h.x + 30, h.y - 26, h.x + 36, h.y - 14);
    ctx.stroke();
    ctx.fillStyle = '#f5d26b';
    ctx.fillRect(h.x + 12, h.y, 36, 42);
    ctx.fillStyle = state.flags.lanternLit ? '#fff8d8' : '#8a7a4a';
    ctx.fillRect(h.x + 18, h.y + 10, 24, 22);
    ctx.strokeStyle = '#3a3428';
    ctx.lineWidth = 2;
    ctx.strokeRect(h.x + 12, h.y, 36, 42);
    // glow when lit
    if (state.flags.lanternLit) {
      const g = ctx.createRadialGradient(h.x + 30, h.y + 22, 0, h.x + 30, h.y + 22, 70);
      g.addColorStop(0, 'rgba(255,248,216,0.5)');
      g.addColorStop(1, 'rgba(255,248,216,0)');
      ctx.fillStyle = g;
      ctx.fillRect(h.x - 40, h.y - 50, 140, 140);
    }
  } else if (h.id === 'note' || h.id === 'fileLabel') {
    ctx.fillStyle = base;
    ctx.fillRect(h.x, h.y, h.w, h.h);
    ctx.strokeStyle = '#5a5540';
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(h.x + 6, h.y + 8 + i * 7);
      ctx.lineTo(h.x + h.w - 6, h.y + 8 + i * 7);
      ctx.stroke();
    }
    if (h.id === 'fileLabel' && !state.flags.fileLabelRead) {
      ctx.fillStyle = '#3a3428';
      ctx.font = 'bold 16px monospace';
      ctx.fillText('2', h.x + h.w / 2 - 5, h.y + 22);
    }
  } else if (h.id === 'fuse') {
    ctx.fillStyle = '#3a3428';
    ctx.fillRect(h.x, h.y, h.w, h.h);
    ctx.fillStyle = '#c8c3b0';
    ctx.fillRect(h.x + 6, h.y + 8, h.w - 12, 12);
    ctx.fillStyle = '#3a3428';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('421', h.x + h.w / 2, h.y + 18);
    ctx.textAlign = 'start';
  } else {
    ctx.fillStyle = base;
    ctx.fillRect(h.x, h.y, h.w, h.h);
  }

  if (showLabels) {
    ctx.fillStyle = 'rgba(232,228,212,0.45)';
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(h.label, h.x + h.w / 2, h.y + h.h + 16);
    ctx.textAlign = 'start';
  }
}

// ---------- player ----------
function drawPlayer(ctx, x, y, w, h, state) {
  const cx = x + w / 2;
  const cy = y + h / 2;

  // shadow
  ctx.fillStyle = COLORS.shadow;
  ctx.beginPath();
  ctx.ellipse(cx, y + h - 4, w * 0.45, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // legs
  ctx.fillStyle = '#1a1f2b';
  ctx.fillRect(x + 8, y + 66, 12, 28);
  ctx.fillRect(x + 20, y + 66, 12, 28);
  // shoes
  ctx.fillStyle = '#11141c';
  ctx.fillRect(x + 6, y + 88, 16, 6);
  ctx.fillRect(x + 18, y + 88, 16, 6);

  // jacket body
  ctx.fillStyle = '#e6e0cc';
  ctx.fillRect(x + 2, y + 34, w - 4, 36);
  ctx.strokeStyle = '#3a3428';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 2, y + 34, w - 4, 36);
  // collar
  ctx.fillStyle = '#141822';
  ctx.fillRect(x + 4, y + 34, w - 8, 8);
  // outline for contrast against the dark wall
  ctx.strokeStyle = '#0a0c10';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y + 4, w, h - 4);

  // arms
  ctx.fillStyle = '#e6e0cc';
  ctx.fillRect(x - 3, y + 40, 9, 30);
  ctx.fillRect(x + w - 6, y + 40, 9, 30);

  // head
  ctx.fillStyle = '#e0b87c';
  ctx.beginPath();
  ctx.arc(cx, y + 18, 13, 0, Math.PI * 2);
  ctx.fill();
  // face shading
  ctx.fillStyle = '#c99a5c';
  ctx.fillRect(cx - 13, y + 20, 26, 6);

  // hair
  ctx.fillStyle = '#2a2018';
  ctx.beginPath();
  ctx.arc(cx, y + 14, 13, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(cx - 13, y + 10, 26, 6);

  // lantern in hand when lit
  if (state.flags.lanternLit) {
    ctx.fillStyle = '#f5d26b';
    ctx.fillRect(x + w - 4, y + 48, 10, 14);
    ctx.fillStyle = '#fff8d8';
    ctx.fillRect(x + w - 1, y + 52, 4, 6);
    // hand lantern glow
    const g = ctx.createRadialGradient(x + w + 10, y + 55, 0, x + w + 10, y + 55, 60);
    g.addColorStop(0, 'rgba(255,248,216,0.5)');
    g.addColorStop(1, 'rgba(255,248,216,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x + w - 50, y + 0, 120, 130);
  }
}

// ---------- UI ----------
function drawInventory(ctx, items, selectedId) {
  const x = 40, y = 640, slot = 90;
  const w = Math.max(220, items.length * slot + 20);
  ctx.fillStyle = 'rgba(10,12,16,0.9)';
  ctx.fillRect(x - 10, y - 14, w, 84);
  ctx.strokeStyle = '#8a8f92';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 10, y - 14, w, 84);
  ctx.fillStyle = '#e8e4d4';
  ctx.font = '14px monospace';
  ctx.fillText('INVENTORY', x, y + 2);
  for (let i = 0; i < items.length; i++) {
    const isSelected = items[i] === selectedId;
    ctx.fillStyle = isSelected ? '#f5d26b' : '#c8c3b0';
    ctx.fillRect(x + i * slot, y + 14, slot - 16, 44);
    ctx.fillStyle = '#0a0c10';
    ctx.font = '12px monospace';
    ctx.fillText(items[i].slice(0, 10), x + i * slot + 4, y + 40);
  }
}

function drawMessage(ctx, msg) {
  ctx.font = '16px monospace';
  const w = ctx.measureText(msg).width + 30;
  ctx.fillStyle = 'rgba(0,0,0,0.85)';
  ctx.fillRect(20, 20, w, 40);
  ctx.strokeStyle = '#f5d26b';
  ctx.lineWidth = 1;
  ctx.strokeRect(20, 20, w, 40);
  ctx.fillStyle = '#e8e4d4';
  ctx.fillText(msg, 32, 46);
}

function drawPrompt(ctx, h, canvas) {
  const text = `E — ${h.label.toLowerCase()}`;
  ctx.font = 'bold 16px monospace';
  const w = ctx.measureText(text).width + 24;
  const x = canvas.width / 2 - w / 2;
  ctx.fillStyle = 'rgba(0,0,0,0.85)';
  ctx.fillRect(x, 600, w, 34);
  ctx.strokeStyle = '#f5d26b';
  ctx.lineWidth = 1;
  ctx.strokeRect(x, 600, w, 34);
  ctx.fillStyle = '#f5d26b';
  ctx.textAlign = 'center';
  ctx.fillText(text, canvas.width / 2, 624);
  ctx.textAlign = 'start';
}

function drawHint(ctx, canvas) {
  ctx.fillStyle = 'rgba(138,143,146,0.8)';
  ctx.font = '13px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('arrows/WASD move  ·  E interact  ·  L lantern  ·  K key', canvas.width - 20, 700);
  ctx.textAlign = 'start';
}

function drawModal(ctx, canvas, modal) {
  const w = 380, h = 300;
  const x = (canvas.width - w) / 2;
  const y = (canvas.height - h) / 2;

  ctx.fillStyle = 'rgba(0,0,0,0.85)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#f5d26b';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);

  const labels = {
    keypad: ['KEYPAD — 3 digits', getKeypadInput()],
    safe: ['SAFE — 3 digits', getSafeInput()],
    exit: ['EXIT — room number', getExitInput()],
  };
  const [title, input] = labels[modal] || ['', ''];

  ctx.fillStyle = '#f5d26b';
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(title, canvas.width / 2, y + 40);

  ctx.fillStyle = '#1a1f2b';
  ctx.fillRect(x + 60, y + 70, w - 120, 60);
  ctx.strokeStyle = '#8a8f92';
  ctx.strokeRect(x + 60, y + 70, w - 120, 60);

  ctx.fillStyle = '#e8e4d4';
  ctx.font = 'bold 32px monospace';
  ctx.fillText(input.replace(/./g, '•') || '···', canvas.width / 2, y + 112);

  ctx.font = '13px monospace';
  ctx.fillStyle = '#8a8f92';
  ctx.fillText('type digits, ENTER to submit, ESC to close', canvas.width / 2, y + 165);
  ctx.textAlign = 'start';
}

function nearest(state) {
  const cx = state.player.x + state.player.w / 2;
  const cy = state.player.y + state.player.h / 2;
  let best = null;
  let bestD = 120;
  for (const h of HOTSPOTS) {
    const nx = Math.max(h.x, Math.min(cx, h.x + h.w));
    const ny = Math.max(h.y, Math.min(cy, h.y + h.h));
    const d = Math.hypot(cx - nx, cy - ny);
    if (d < bestD) { bestD = d; best = h; }
  }
  return best;
}

export default render;
