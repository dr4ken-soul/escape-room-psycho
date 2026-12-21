# escape-room-psycho — make.fun build plan (locked 2026-12-21)

This file is the durable record of everything decided for the make.fun
`best-escape-room-game-20261221-1600` entry, so the build never depends on
chat memory. Re-read it at the start of every build session.

## The competition

- slug: `best-escape-room-game-20261221-1600` ("Make the best escape room game")
- pot: $100, 50 paid places (payout curve: 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, ...)
- entry fee: none; deadline 2026-12-22T16:00:00.000Z (opened 2026-12-21T16:00:00.000Z)
- quota: max 10/day; blind rounds at 22:00, 04:00, 10:00, 16:00
- judged by make.fun house model on 5 criteria:
  complete escape room, fun and depth, polish, look and originality, structure.
  The model mostly sees the screenshots + source outline, so the screenshots ARE the game to it.
- volume game, not a jackpot: a solid valid entry lands top 50 of the final (200-seat final).

## Account

- make.fun handle: `psycho`
- wallet: `F2GwA64CjrbhibCdK4WrrNcP968VX7s5B7X3xf1LWnDH`
- keypair: `~/makefun/makefun-keypair.json` (mode 600, never print/share)
- API key: `~/.makefun/credentials` (mode 600, expires 2027-01-20)
- GitHub owner: `dr4ken-soul` (no GitHub login linked to make.fun account)
- claim file `.makefun/owner.json` committed with the wallet (already done in scaffold)

## Requirements (from RULES.txt, not memory)

- repo: public GitHub repo `dr4ken-soul/escape-room-psycho`, created AFTER the opening (it was, 2026-12-21T23:22Z)
- OSI license at root (MIT), `main.ts` at root (starter provided)
- game: static files under `game/`, no build step, opens in desktop Chrome, zero network requests
- screenshots: 3 or 4 real, unedited, made by the game's own code (PNG/JPEG), first by name is the cover
- dossier: `main.ts` copies `game/` and `screenshots/` to `/output` and writes `dossier.json`
  via the kit's UNCHANGED `vendor/makefun-game.ts`
- transcripts: bundle via the kit CLI (only sessions started at/after the opening;
  a session begun before the opening cannot be entered — `thinking_in_window`)
- entry signature: signed by the account wallet
- README must carry the 3 live make.fun badges; GitHub About: website on make.fun + topic `makefun`

## Transcript gate (critical)

The build session MUST start at or after the opening (2026-12-21T16:00:00.000Z)
and be recorded. A session that began before the opening is rejected even if the
build continued after it. This is why the actual build runs in a fresh session
launched via `hermes chat --oneshot -q ... --source cli ... --pass-session-id`
(created_source cli, recorded at start), after this planning session
(20261125_001714_efbba19f) which began 2026-11-25.

## The game (locked design)

### Theme
Counterfeit Bureau of Lost Rooms office. You are an inspector sent to audit a
filing office that never existed. Midnight, one buzzing fluorescent light, one
dead phone on the desk.

### Identity rules (art bible)
1. every lock solvable from in-room info only
2. each clue clearly linked to its lock
3. no UI overlay, captions or logos in screenshots
4. palette: desaturated office green/brown/gray
5. lighting: single fluorescent source (buzzing, midnight)

### Three locks, three lanes converging at the exit door
- lantern lane: find a lantern, its light reveals UV writing hidden on walls
- code lane: a keypad whose 4 digits are hidden in plain sight (a poster, a clock, a file label)
- dial lane: a safe dial whose number comes from a document chain
- twist: the exit keypad wants the room number, only visible in the UV-lit corner,
  so all three lanes must be done to leave

### Inventory (5 items)
matches, a key, a note, a UV marker, a fuse — each with an obvious future use

### Art
Pure canvas drawing, no external assets (originality by construction).
Sound: synthesized WebAudio (hum, clicks, creaks) with a toggle.

### Structure (7 modules, each one job)
- `room.js` — layout and hotspots
- `state.js` — inventory and flags
- `puzzles.js` — each lock
- `render.js` — drawing
- `audio.js` — synthesized sound
- `input.js` — keyboard/mouse
- `main.js` — loop, wiring
Plus `index.html` opening `main.js`. Modules named for what they do
(the judge reads the outline).

### Screenshots (4 real browser renders, no UI text)
1. cover — room entrance
2. first lock solved + inventory visible
3. second lock + inventory
4. final door opening

## Build order (Game-Skill 6-stage loop)
Show (done) -> Design (done, this doc) -> Build slice -> Play -> Refine -> Expand
1. scaffold from starter (done: LICENSE, main.ts, serve.ts, vendor/makefun-game.ts,
   shots.json, .makefun/owner.json, starter game/ copied)
2. replace `game/` with the 7 modules + `index.html`
3. take 4 real browser screenshots (chromium at ~/.hermes/tools, or `chromium-reach`)
4. run `node main.ts` (with MAKEFUN_OUTPUT_DIR) to write dossier.json
5. bundle transcripts (kit CLI, fresh-after-opening session) + enter
   (`node cli/makefun.mjs submit ...`), verify with `check` before submit

## Controls
keyboard: arrow keys / WASD to move, Space/E to interact, 1-5 or click inventory,
M to mute sound.

## Feature cuts
No save system, no multiple rooms, no score persistence beyond local best,
no characters/enemies/combat.

## Verification
- dossier checks pass: game_files, references, screenshots, dossier_matches
  (byte-for-byte with buildDossier)
- kit: `node cli/makefun.mjs check --kit . --repo <repo> --transcripts <bundle>`
- README badges live, GitHub About set, topic makefun
- screenshot dims: long side <=1280, short side >=480

## One stack, no fallback
canvas 2D + vanilla ES modules. If something fails, fix it in place
(no Phaser/PixiJS/Godot/Unity swap).
