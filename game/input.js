import { state, hasItem, setMessage } from "./state.js";
import { HOTSPOTS } from "./room.js";
import { interact, getModal } from "./puzzles.js";

const keys = {};
let moveDir = { x: 0, y: 0 };
const SPEED = 110;

const BUTTONS = [];

function makeButton(label, x, y, w, h, cb) {
  BUTTONS.push({ label, x, y, w, h, cb });
}

export function init(canvas) {
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const cx = (e.clientX - rect.left) * scaleX;
    const cy = (e.clientY - rect.top) * scaleY;

    // inventory clicks
    const INV_X = 460, INV_Y = 640, SLOT = 60;
    if (cy >= INV_Y && cy <= INV_Y + 60) {
      const slot = Math.floor((cx - INV_X) / SLOT);
      if (slot >= 0 && slot < state.inventory.length) {
        const id = state.inventory[slot];
        useItem(id);
        return;
      }
    }

    // modal clicks
    const modal = getModal();
    if (modal) {
      for (const b of BUTTONS) {
        if (cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h) {
          b.cb();
          return;
        }
      }
      return;
    }

    // move-to-click
    const target = { x: cx - 20, y: cy - 48 };
    state.player.x = Math.max(20, Math.min(ROOM.width - 60, target.x));
    state.player.y = Math.max(ROOM.wallHeight - 20, Math.min(ROOM.height - 116, target.y));
  });

  window.addEventListener("keydown", (e) => {
    keys[e.code] = true;

    // L = light lantern
    if (e.code === "KeyL" && hasItem("lantern") && !state.flags.lanternSolved) {
      state.flags.lanternLit = true;
      state.flags.uvRevealActive = true;
      state.flags.lanternSolved = true;
      setMessage("The lantern glows. UV writing appears on the wall: Room 82.");
    }
    // M = mute
    if (e.code === "KeyM") {
      import("./audio.js").then((m) => m.toggleMute());
    }
    // I = inventory info
    if (e.code === "KeyI" && state.inventory.length > 0) {
      const names = state.inventory.map((id) => id).join(", ");
      setMessage("Inventory: " + names);
    }
  });

  window.addEventListener("keyup", (e) => {
    keys[e.code] = false;
  });
}

export function useItem(id) {
  if (id === "lantern") {
    state.flags.lanternLit = true;
    state.flags.uvRevealActive = true;
    state.flags.lanternSolved = true;
    setMessage("The lantern glows. UV writing on the wall: Room 82.");
  } else if (id === "note") {
    setMessage("Note: The first digit is the one missing from the clock face.");
  } else if (id === "fileLabel") {
    setMessage("File label reads: 7 3 2 — the keypad needs these.");
  } else if (id === "fuse") {
    setMessage("Fuse stamped: 421 — the safe combination.");
  } else if (id === "key") {
    setMessage("A brass key. The exit door needs this last.");
  }
}

import { ROOM } from "./room.js";

export function update(dt) {
  if (getModal()) return;

  moveDir.x = 0;
  moveDir.y = 0;
  if (keys["ArrowLeft"] || keys["KeyA"]) moveDir.x = -1;
  if (keys["ArrowRight"] || keys["KeyD"]) moveDir.x = 1;
  if (keys["ArrowUp"] || keys["KeyW"]) moveDir.y = -1;
  if (keys["ArrowDown"] || keys["KeyS"]) moveDir.y = 1;

  if (moveDir.x !== 0 || moveDir.y !== 0) {
    const nx = state.player.x + moveDir.x * SPEED * dt;
    const ny = state.player.y + moveDir.y * SPEED * dt;
    // simple bounds
    const clampedX = Math.max(20, Math.min(ROOM.width - 60, nx));
    const clampedY = Math.max(ROOM.wallHeight - 20, Math.min(ROOM.height - 116, ny));
    state.player.x = clampedX;
    state.player.y = clampedY;
  }
}
