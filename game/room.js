export const ROOM = {
  width: 1280,
  height: 720,
  wallHeight: 480,
  floorY: 480,
};

export const HOTSPOTS = [
  { id: "desk", x: 80, y: 380, w: 220, h: 90, type: "desk", label: "Desk" },
  { id: "lantern", x: 330, y: 400, w: 60, h: 50, type: "item", label: "Lantern" },
  { id: "keypad", x: 580, y: 420, w: 80, h: 70, type: "lock", label: "Keypad" },
  { id: "safe", x: 730, y: 400, w: 90, h: 90, type: "lock", label: "Safe" },
  { id: "door", x: 1120, y: 280, w: 110, h: 200, type: "door", label: "Exit Door" },
  { id: "note", x: 120, y: 420, w: 60, h: 30, type: "item", label: "Note" },
  { id: "fileLabel", x: 480, y: 460, w: 80, h: 30, type: "item", label: "File Label" },
  { id: "uvCorner", x: 60, y: 140, w: 180, h: 140, type: "uv-corner", label: "UV Corner" },
  { id: "post", x: 860, y: 180, w: 120, h: 90, type: "poster", label: "Poster" },
  { id: "clock", x: 1010, y: 190, w: 60, h: 60, type: "clock", label: "Clock" },
  { id: "fuse", x: 890, y: 430, w: 80, h: 40, type: "item", label: "Fuse" },
];

export const PLAYER_START = { x: 320, y: 420 };

// Room number hidden in UV corner. Locked puzzle values:
export const CLUES = {
  posterDigits: "7",        // poster shows a digit
  clockDigits: "3",         // clock shows a digit
  fileLabelDigits: "2",     // file label shows a digit
  safeDialDigits: "421",     // document chain: fuse = 421
  roomNumber: "82",         // UV written in corner (revealed by lantern)
};

export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function canStand(x, y, w, h) {
  // wall bounds
  if (x < 20 || x + w > ROOM.width - 20) return false;
  // floor bounds (above floor line)
  if (y < ROOM.wallHeight - 60 || y + h > ROOM.height - 20) return false;
  // solid objects (desk, safe body)
  const solid = ["desk", "safe", "door"];
  for (const id of solid) {
    const hSpot = HOTSPOTS.find((s) => s.id === id);
    if (!hSpot) continue;
    if (x < hSpot.x + hSpot.w && x + w > hSpot.x && y < hSpot.y + hSpot.h && y + h > hSpot.y) {
      // allow standing in front of locks (below their base)
      if (id === "door") return false;
      if (y + h <= hSpot.y + hSpot.h && y >= hSpot.y) return false;
    }
  }
  return true;
}
