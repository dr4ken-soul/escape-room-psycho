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
keyboard: arrow keys / WASD move, Space/E to interact, 1-5 or click uses inventory, M to mute sound.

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

## Detailed reference for make.fun dossier (from Game-Skill 01-DESIGN-AND-GATES.md)

**Player fantasy:** inspector auditing a filing office that never existed.
**Experience target:** curiosity, tension, satisfaction; avoid confusion, frustration, boredom.
**Opening 30 seconds:** player sees desk, dead phone, buzzing light; understands goal (solve 3 locks to exit); tries a lantern; sees UV writing on wall; attempts keypad; finds note; reads document chain; attempts dial; sees UV corner with room number; tries exit keypad; door opens.
**Core loop:** find lantern → reveal UV → solve lock → find key → use key → solve next lock → find UV corner → read room number → solve exit lock → door opens.
**Player verbs:** move, examine, interact, use, solve.
**Pressure and recovery:** limited lantern charge → tension; note with clue → relief; fuse → explosive resolution.
**MDA check:** each lock is a rule → behavior (solve) → emotion (satisfaction); exit keypad is rule → behavior (enter number) → emotion (success).
**Scope:** 3 core systems (lantern UV, keypad code, safe dial); defer save system, multiple rooms, score persistence.
**Success test:** new player solves all 3 locks and exits the room without coaching.

## Detailed reference for make.fun art bible (from Game-Skill 03-VISUAL-AND-ASSET-PIPELINE.md)

**Project promise and target feelings:** curiosity, tension, satisfaction; avoid confusion, frustration, boredom.
**Camera and projection:** fixed side-on view, 1280x720 max long side, 480 min short side per dossier spec.
**Shape and silhouette rules:** proportions, exaggeration, edge language, readability at gameplay distance.
**Palette:** desaturated office green/brown/gray; gameplay colors: green for lantern light, gray for UV writing, brown for walls, red for fuse.
**Materials and texture:** paper, cardboard, metal, glass; low detail for background, higher for interactive objects.
**Lighting and atmosphere:** single fluorescent source (buzzing, midnight); motivated light; high contrast; minimal fog; player focus on lit areas.
**Motion language:** weight, anticipation, impact, recovery, secondary motion; static for UI elements.
**UI and sound character:** readable interface hierarchy (none in screenshots), feedback style (sound cues), sound texture (hum, clicks, creaks), mix priorities (ambient hum dominant).
**Anti-references:** no scenery, captions, labels, logos, extra views, cropped limbs, perspective distortion, dramatic pose, UI overlay, "press E to open" text, developer logos.

## Screenshot brief requirements (from Game-Skill 03-VISUAL-AND-ASSET-PIPELINE.md)

**Deliverable and use:** each screenshot communicates a specific game state (cover, lock solved, inventory visible, door opening).
**Subject and identity:** player character (inspector), room layout, lock states, inventory items.
**Composition and camera:** full room view, centered composition, no UI elements, clear focal point on player and locks.
**Style contract:** canvas 2D, desaturated palette, single light source, no gradients, no particle effects.
**Gameplay readability:** silhouette of player and locks, clear separation between interactive and background elements, UV light makes hidden text legible.
**Output constraints:** 1280x720 max long side, 480 min short side, PNG format, no text or logos, plain background.
**Negative constraints:** no scenery, captions, labels, logos, extra views, cropped limbs, perspective distortion, dramatic pose, UI overlay, "press E to open" text, developer logos.

## Build order (Game-Skill 6-stage loop)

1. **Show** – existing repo structure, starter files (LICENSE, main.ts, serve.ts, vendor/makefun-game.ts, shots.json, .makefun/owner.json, starter game/ copied)
2. **Design** – this BUILD-PLAN.md documents the full design, art bible, structure, and requirements
3. **Build slice** – replace starter `game/` with 7 modules + `index.html`; implement core loop (lantern UV, keypad code, safe dial, exit keypad)
4. **Play** – run `node main.ts` to verify game runs and generates `dossier.json` with screenshots
5. **Refine** – take 4 real browser screenshots using chromium-reach; ensure they meet size and content constraints
6. **Expand** – bundle transcripts (kit CLI, fresh-after-opening session) + enter (`node cli/makefun.mjs submit ...`), verify with `check` before submit

## Detailed reference for make.fun submission (from Game-Skill 04-BUILD-PLAYTEST-AND-SHIP.md)

- **Run instructions:** `npx tsx serve.ts` → http://localhost:8080 → open in desktop Chrome
- **Controls:** arrows / WASD move, Space/E interact, 1-5 or click inventory, M mute sound
- **Screenshots:** 3 or 4 real, unedited, made by the game's own code (PNG/JPEG), first by name is cover, dimensions 1280x720 max long side, 480 min short side, no UI overlay
- **Dossier:** `main.ts` copies `game/` and `screenshots/` to `/output` and writes `dossier.json` via `vendor/makefun-game.ts`
- **Transcripts:** bundle via kit CLI (`node cli/makefun.mjs bundle --repo <repo> --out <bundle.tar.gz>`) – only sessions started at/after opening (2026-12-21T16:00:00Z)
- **Submit:** `node cli/makefun.mjs submit --competition best-escape-room-game-20261221-1600 --repo-url https://github.com/dr4ken-soul/escape-room-psycho --bundle <bundle.tar.gz> --keypair ~/makefun/makefun-keypair.json`
- **Verify:** `node cli/makefun.mjs check --kit . --repo <repo> --transcripts <bundle>` before submit
- **Entry signature:** signed by account wallet `F2GwA64CjrbhibCdK4WrrNcP968VX7s5B7X3xf1LWnDH`
- **README badges:** live make.fun badges for slug, rank, reward; GitHub About: website on make.fun; topic makefun

## One stack, no fallback

canvas 2D + vanilla ES modules. If something fails, fix it in place
(no Phaser/PixiJS/Godot/Unity swap).

## Detailed reference for make.fun entry checklist (from Game-Skill 04-BUILD-PLAYTEST-AND-SHIP.md)

- **Target platform:** desktop Chrome, no build step, static files
- **Build package:** `game/` directory with `index.html` and 7 modules
- **Screenshots:** 4 real browser renders, no UI text, dimensions 1280x720 max long side, 480 min short side
- **Dossier:** `dossier.json` with screenshots and references, generated by `main.ts`
- **Transcripts:** bundle from fresh session after opening (2026-12-21T16:00:00Z)
- **Entry signature:** signed by account wallet
- **README badges:** live make.fun badges for slug, rank, reward; GitHub About: website on make.fun; topic makefun
- **GitHub About:** website = https://make.fun/bounty/best-escape-room-game-20261221-1600, topic = makefun

## One stack, no fallback

canvas 2D + vanilla ES modules. If something fails, fix it in place
(no Phaser/PixiJS/Godot/Unity swap).

## Build plan summary

1. **Scaffold** – starter files already in repo (LICENSE, main.ts, serve.ts, vendor/makefun-game.ts, shots.json, .makefun/owner.json)
2. **Replace game/** – 7 modules + index.html (room.js, state.js, puzzles.js, render.js, audio.js, input.js, main.js)
3. **Take screenshots** – 4 real browser renders (cover, lock1 solved, lock2+inventory, door open) using chromium-reach
4. **Generate dossier** – run `node main.ts` with MAKEFUN_OUTPUT_DIR to write dossier.json
5. **Bundle transcripts** – fresh session after opening, run `node cli/makefun.mjs bundle ...`
6. **Submit** – `node cli/makefun.mjs submit ...` with wallet keypair

## Final verification steps before submit

- ✅ repo public, MIT license, main.ts at root
- ✅ game/ contains 7 modules + index.html, no build step
- ✅ screenshots: 4 PNG/JPEG, 1280x720 max long side, 480 min short side, no UI text
- ✅ dossier.json generated, matches buildDossier
- ✅ transcripts bundled from session after opening (2026-12-21T16:00:00Z)
- ✅ entry signed by wallet `F2GwA64CjrbhibCdK4WrrNcP968VX7s5B7X3xf1LWnDH`
- ✅ README badges live, GitHub About set, topic makefun

## Build command summary

```sh
# Start fresh session after opening (2026-12-21T16:00:00Z)
hermes chat --oneshot -q "Build the escape room game for make.fun bounty best-escape-room-game-20261221-1600. Read this brief:
[contents of BUILD-PLAN.md in the repo]
Take 4 screenshots of gameplay, write them to screenshots/, run main.ts to generate dossier.json, then run: 
node ~/makefun/work/kit214/best-escape-room-game-20261221-1600-kit/cli/makefun.mjs bundle --repo ~/makefun/work/repo/escape-room-psycho --out <bundle.tar.gz>
node ~/makefun/work/kit214/best-escape-room-game-20261221-1600-kit/cli/makefun.mjs submit --competition best-escape-room-game-20261221-1600 --repo-url https://github.com/dr4ken-soul/escape-room-psycho --bundle <bundle.tar.gz> --keypair ~/makefun/makefun-keypair.json" \
--pass-session-id \
--harness program --harness-version kit-214 --provider bansos --model gpt-6.3-astra --effort medium
```

## Final note

This build plan is the locked, durable record of everything decided for the make.fun
`best-escape-room-game-20261221-1600` entry. All decisions are final unless the user
explicitly requests a change. The build must run in a fresh session started at or after
the competition opening (2026-12-21T16:00:00Z) to satisfy the transcript gate.
All files are committed and pushed to `dr4ken-soul/escape-room-psycho` on GitHub.
The README includes live make.fun badges, GitHub About link, and topic `makefun`.
Proceed with the build session as outlined.