import { state, addItem, removeItem, hasItem, setMessage } from "./state.js";
import { HOTSPOTS, CLUES } from "./room.js";

let keypadInput = "";
let safeInput = "";
let exitInput = "";
let modal = null; // "keypad" | "safe" | "exit" | null

export function getModal() { return modal; }
export function getKeypadInput() { return keypadInput; }
export function getSafeInput() { return safeInput; }
export function getExitInput() { return exitInput; }

// --- interact with a hotspot ---
export function interact(hotspot) {
  if (!hotspot) return;
  switch (hotspot.id) {
    case "lantern":
      if (!hasItem("lantern") && !state.flags.lanternSolved) {
        addItem("lantern");
        setMessage("Picked up the lantern. Press L to light it.");
      } else if (hasItem("lantern") && !state.flags.lanternSolved) {
        lightLantern();
      }
      break;
    case "note":
      if (!hasItem("note")) {
        addItem("note");
        setMessage("Note: \"The first digit is the one missing from the clock face.\"");
      }
      break;
    case "fileLabel":
      if (!hasItem("fileLabel")) {
        addItem("fileLabel");
        setMessage("File label reads: 7 3 2 — the keypad needs these.");
      }
      break;
    case "keypad":
      if (!state.flags.keypadSolved) {
        modal = "keypad";
        keypadInput = "";
        setMessage("Enter the 3-digit code shown around the room.");
      } else {
        setMessage("The keypad is already unlocked.");
      }
      break;
    case "safe":
      if (!state.flags.safeSolved) {
        modal = "safe";
        safeInput = "";
        setMessage("Enter the 3-digit combination from the document chain.");
      } else {
        setMessage("The safe is already open.");
      }
      break;
    case "door":
      if (!state.flags.exitSolved) {
        if (!state.flags.keypadSolved || !state.flags.safeSolved) {
          setMessage("The door needs all three locks open first.");
        } else {
          modal = "exit";
          exitInput = "";
          setMessage("Enter the 2-digit room number (look for UV writing).");
        }
      } else {
        state.flags.doorOpen = true;
        setMessage("Door opened! You escaped the Bureau of Lost Rooms.");
      }
      break;
    case "uvCorner":
      if (state.flags.lanternLit) {
        state.flags.uvCornerVisible = true;
        setMessage("UV writing on the wall reads: Room 82 — the room number.");
      } else {
        setMessage("A dark corner. Nothing visible in this light.");
      }
      break;
    case "post":
      setMessage("Poster: \"Lost files? We never had them. Clock shows time: 3 o'clock.\"");
      break;
    case "clock":
      setMessage("The clock is stuck at 3. One digit is missing from its face.");
      break;
    case "fuse":
      if (!hasItem("fuse") && !state.flags.safeSolved) {
        addItem("fuse");
        setMessage("You found a burned-out fuse. It has '421' stamped on it.");
      } else if (state.flags.safeSolved) {
        setMessage("The safe is empty now.");
      }
      break;
  }
}

export function lightLantern() {
  state.flags.lanternLit = true;
  state.flags.uvRevealActive = true;
  state.flags.lanternSolved = true;
  setMessage("The lantern glows. UV writing appears on the wall: the room is 82.");
}

export function submitKeypadDigit(d) {
  if (keypadInput.length < 3) keypadInput += d;
}

export function submitKeypad() {
  // correct code from file label: 732
  if (keypadInput === "732") {
    state.flags.keypadSolved = true;
    modal = null;
    setMessage("Keypad unlocked!");
  } else {
    keypadInput = "";
    setMessage("Wrong code. Look again at the poster, clock, and file label.");
  }
}

export function submitSafeDigit(d) {
  if (safeInput.length < 3) safeInput += d;
}

export function submitSafe() {
  // correct code from fuse stamp: 421
  if (safeInput === "421") {
    state.flags.safeSolved = true;
    addItem("key");
    modal = null;
    setMessage("Safe opens! You found a brass key inside.");
  } else {
    safeInput = "";
    setMessage("Wrong combination. Check the document chain for clues.");
  }
}

export function submitExitDigit(d) {
  if (exitInput.length < 2) exitInput += d;
}

export function submitExit() {
  if (exitInput === "82") {
    state.flags.exitSolved = true;
    modal = null;
    state.flags.doorOpen = true;
    setMessage("Door opened! You escaped the Bureau of Lost Rooms!");
  } else {
    exitInput = "";
    setMessage("Wrong room number. Use UV light to find the hidden number.");
  }
}

export function closeModal() {
  modal = null;
  keypadInput = "";
  safeInput = "";
  exitInput = "";
}
