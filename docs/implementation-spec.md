# Implementation spec

This is a blueprint for whoever writes the code. The plan is: 7 ES modules, a
1280×720 canvas, 8-directional movement, five inventory items, three locks plus
one convergent exit lock. All art is drawn in code.

## Modules

| Module | Job | Key exports |
|---|---|---|
| `index.html` | Boot, canvas, loop | `main()` |
| `src/main.js` | Game loop, wire modules, input dispatch, state | `update(dt)`, `draw(ctx)` |
| `src/room.js` | Room layout, hotspot list, collision | `room`, `hotspots`, `isWalkable(x,y)` |
| `src/state.js` | Inventory, flags (locks solved, lantern lit) | `inventory`, `flags`, `pickup(id)`, `use(id)` |
| `src/puzzles.js` | Each lock's logic, feedback | `solveLane1()`, `solveLane2()`, `solveLane3()`, `exitCode`, `checkExit(digits)` |
| `src/render.js` | Draw everything: room, objects, UV, overlay, inventory bar | `drawRoom(ctx)`, `drawUV(ctx)`, `drawInventory(ctx)` |
| `src/audio.js` | WebAudio synth: hum, clicks, lock-open, door | `start()`, `play(name)`, `setMuted(v)`, `setVolume(v)` |
| `src/input.js` | Keyboard + mouse → game actions | `getInput()` |

No shared mutable global state. `state.js` is the single source of truth;
`puzzles.js` and `render.js` read and set flags through `state.js` functions.

## Canvas and boot

- `index.html` sets `<canvas id="game" width="1280" height="720">`. CSS sets the
  canvas to 100vw/100vh with object-fit: contain, so it scales without distortion.
- In `main.js`: `const ctx = canvas.getContext('2d')`, `requestAnimationFrame` loop
  with `dt` clamp to 0.05s (avoid spiral of death after tab switch).
- Fixed 60 steps/sec simulation; render interpolation not needed for this genre.
- No `Image` assets: all sprites are `ctx.path`/`fill` primitives.

## Room layout (room.js)

Room interior 1040×560 of playable. Objects:

1. **Desk** at (120, 100), 300×140. Openable drawer (bottom 40px). One inventory
   item "+ID note" inside. Drawer open is a clickable hotspot.
2. **Dead phone** on desk, 60×60. Hook toggles the handset; when the handset is
   up, a "no dial tone" buzz plays (1s), and a paper slips out of the phone base
   (inventory "+phone note").
3. **File cabinet** against left wall, 220×320, 3 drawers. Top drawer: "+lantern".
   Middle: keypad digit hint (a file folder "F-12" pointing to clock). Bottom:
   "+spare fuse" (used at the wall socket).
4. **Keypad** beside the exit door, 140×220, "0-9,*,#". Requires 4 digits. Wrong
   code soft-buzz x3.
5. **Exit door** at right wall, 220×360, two panels. Open state triggers "door
   slide".
6. **Wall clock** at (700, 60), 120×120. Stopped at 12:03. Hands and minutes
   position form a hidden digit (see puzzles).
7. **Safe** on floor at (600, 420), 180×160 with a dial. Needs 3-digit combo.
8. **Lantern** on shelf at (380, 40) until picked.
9. **Wall socket** at (780, 520), 60×60. Inserting the fuse + matches makes a
   second light source next to the safe, revealing the paper under the safe's base.

Sound toggle, mute, and the inventory bar work as specified in art-bible.

## Lock definitions (puzzles.js)

### Lock 1 — lantern + UV (lane 1)

- Lantern picked from cabinet. Walking near the lantern hotspot with it in
  inventory and pressing Space/E lights it.
- Once lit, the lantern renders a soft cyan circle around itself and any wall
  surface within 300px shows UV writing: yellow "#AFFE13" (a cuneiform-like
  symbol) on the wall behind the safe, at (740, 480).
- The UV symbol decodes to the..." I'm cutting this off: the UV symbol decodes via
  a fixed mapping in `puzzles.js` to the room number used by the exit.

### Lock 2 — keypad digits (lane 2)

- Digits hidden in plain sight: on the clock (12:03 → digits 1,2,0,3), on a
  poster across the wall ("12:03"), and on the drawer label ("F-12").
- The poster is a subtle one: it shows a row of times; one time is "12:03".
  The drawer label "F-12" gives a volume clue (see below).
- Correct 4-digit code: `1203`. Wrong buzz 3× soft.

### Lock 3 — safe dial (lane 3)

- Combo from a document chain: the office ledger in the bottom drawer lists
  debtor files; the phone note (from lane 1) names file "C-104"; cabinet top
  drawer folder "C-104" contains a contract with the number "410".
- 3-digit combo `410`. Dial allows clockwise and counterclockwise; turning
  requires holding a button or using arrow keys. Any turn logs to a small
  display line (no UI overlay, the display is the safe's own label window).

### Exit lock — converged

- The exit keypad asks for the ROOM NUMBER. The room number is only revealed as
  UV writing in the corridor of the desk, visible only while the lantern is lit
  and the safe is open (the safe's swing door reflects the lamp).
- Room number = `204`.
- Only after lanes 1, 2, 3 solved and the room number seen, the keypad accepts
  `204` and the door slides open.

## Interaction spec

- Mode: pointer or keyboard both work. Pointer hover sets `input.hover`; click
  on a hotspot triggers `interact`.
- Keyboard: WASD/arrows move. Space/E on a hotspot interacts. 1-5 selects an
  inventory item. M toggles mute.
- Interact cases:
  - desk drawer closed → open (hotspot itself opens; no animation, just state
    change). Open drawer reveals the note.
  - phone → lift handset, then paper.
  - cabinet draw 1/2/3 → open/close, each opening once reveals the item/flag.
  - keypad → key click sound, digits append, redraw display, Enter to submit,
    chosen digits visually mark.
  - keypad wrong → buzzer ×3, display resets.
  - safe → dial display shows current number, arrow turns by 6° steps, hold 50ms
    per step, Enter locks; check combo → lock.
  - exit keypad → same as keypad with the room number check.
  - lantern → if in inventory (toggled by using item 1 on the floor hotspot),
    lights; else buzz.
  - wall socket → if fuse in inventory, snaps in, second light on; else nothing.
- No drag-drop. Items are used by selecting then clicking a compatible hotspot or
  pressing Space on it.

## Input abstraction (input.js)

Returns each frame:

```js
{ x, y, up, down, left, right, interact, useItem, select1..5, mute, enter, key }
```

From keyboard/mouse, where `interact` is a single edge-triggered boolean (Space/E
down-edge or click down-edge), so a lock cannot be toggled twice in one press.

## State and flags

```js
flags = {
  lanternPicked: false, lanternLit: false,
  drawerOpen: false, phoneHandsetUp: false, safeOpen: false,
  fuseInserted: false, lock1: false, lock2: false, lock3: false,
  exitOpen: false, sawRoomNumber: false
}
inventory = [] // max 5
```

Inventory max 5 enforces the five items: ID note, phone note, lantern, fuse, key
(the key comes from the cabinet bottom drawer and opens the safe's lock; the
safe also is lock 3, so the key is the "spare" path, but to keep scope tight the
key only exists as a visual collectible that gives a flavor line in the ledger:
"spare key, no use.")

## Audio (audio.js)

Every sample synthesized; no files.

- `hum`: 60Hz sine at gain 0.06, LFO 0.1Hz for the flicker.
- `click`: 30ms square at 220Hz, gain 0.2.
- `buzz`: 90ms triangle at 120Hz ×3 with 60ms gaps.
- `lock`: 300ms sawtooth sweep 400→200Hz, low-pass, gain 0.15.
- `slide`: 800ms white noise through a rising bandpass, gain ramp 0→0.1→0.
- `tick`: 20ms blip at 1000Hz for clock ambiance when a lock is solved.

All through one `AudioContext` created on first `start()`. `setMuted` stops all
nodes; `setVolume` scales master gain. M toggles.

## Performance budget

- Target: sustained 60fps on a mid laptop in desktop Chrome, 1280×720.
- Draw cost: ~40 primitive paths per frame, all solid fills.
- The heavy pass (UV writing text) renders only while the lantern is lit; else
  the wall is a plain rect. No gradient fills (they are slow); use flat colors.
- No per-frame allocations in the hot loop; reuse a small scratch buffer for the
  keypad display string.

## Build and verification

- Serve statically (`npx tsx serve.ts`) and verify in desktop Chrome via the
  browser wrench (chromium at ~/.hermes/tools).
- Automated checks: load page, confirm no console errors, no failed requests,
  canvas draws. Playwright drives a full solve through all four locks.
- Screenshots at 1280×720, four states, saved under `screenshots/` with exact
  filenames `cover.png`, `lock1.png`, `lock2.png`, `exit.png`.
- Dossier via `main.ts` build; bundle and check via kit CLI; submit via wallet.
- Manual human pass over the four screenshots for art-bible adherence (no UI
  text, no logos, UV writing only under lantern, path reads left-to-right).
