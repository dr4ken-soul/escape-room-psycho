export const state = {
  inventory: [],
  flags: {
    lanternSolved: false,
    keypadSolved: false,
    safeSolved: false,
    exitSolved: false,
    fusePlaced: false,
    uvCornerVisible: false,
    lanternLit: false,
    uvRevealActive: false,
    doorOpen: false,
  },
  player: { x: 320, y: 340, w: 40, h: 96 },
  selectedItem: null,
  message: "",
  messageTimer: 0,
  time: 0,
  started: false, // true after the start screen keypress
  hideUI: false, // set true before screenshots to hide inventory/message
};

export const ITEMS = {
  lantern: { id: "lantern", name: "Lantern", desc: "Reveals UV writing on walls for 3 seconds" },
  note: { id: "note", name: "Note", desc: "A crumpled note with the first clue" },
  fileLabel: { id: "fileLabel", name: "File Label", desc: "A worn label with digits" },
  fuse: { id: "fuse", name: "Fuse", desc: "A burned-out fuse" },
  key: { id: "key", name: "Key", desc: "A brass key" },
};

export function addItem(id) {
  if (state.inventory.includes(id)) return false;
  state.inventory.push(id);
  return true;
}

export function removeItem(id) {
  const idx = state.inventory.indexOf(id);
  if (idx >= 0) {
    state.inventory.splice(idx, 1);
    return true;
  }
  return false;
}

export function hasItem(id) {
  return state.inventory.includes(id);
}

export function setMessage(text) {
  state.message = text;
  state.messageTimer = 3;
}

export function tick(dt) {
  if (state.messageTimer > 0) state.messageTimer -= dt;
  if (state.flags.uvRevealActive) {
    state.flags.lanternLit = false;
    state.flags.uvRevealActive = false;
  }
}
