# escape-room-psycho — make.fun build plan (locked 2026-12-21)

This file is the durable record of everything decided for the make.fun
`best-escape-room-game-20261221-1600` entry, so the build never depends on
chat memory. Re-read it at the start of every build session.

## The competition

- slug: `best-escape-room-game-20261221-1600` ("Make the best escape room game")
- pot: $100, 50 paid places (payout curve: 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, ...)
- entry fee: none; deadline 2026-12-22T16:00:00.000Z (opened 2026-12-21T16:00:00.000Z)
- quota: max 10/day; blind rounds at 22:00, 04:00, 10:00, 16:00
- judged by make.fun house model on 5 criteria (model sees only screenshots + source outline):
  complete escape room, fun and depth, polish, look and originality, structure.
- volume game, not a jackpot: a solid valid entry lands top 50 of the final (200-seat final).

## Account

- make.fun handle: `psycho`
- wallet: `F2GwA64CjrbhibCdK4WrrNcP968VX7s5B7X3xf1LWnDH` (mode 600, never print/share)
- keypair: `~/makefun/makefun-keypair.json` (mode 600, expires 2027-01-20)
- GitHub owner: `dr4ken-soul` (no GitHub login linked to make.fun account)
- claim file `.makefun/owner.json` committed with the wallet (already done in scaffold)

## Requirements (from RULES.txt, GATE 5, CONTEST-MASTER-PROMPT gates 0-8)

- repo: public GitHub repo `dr4ken-soul/escape-room-psycho`, created AFTER the opening
  (it was, 2026-12-21T23:22Z) — confirmed via push in this session
- OSI license at root (MIT), `main.ts` at root (starter provided, UNCHANGED from kit level 214)
- game: static files under `game/`, no build step, opens in desktop Chrome, zero network requests
- screenshots: 3 or 4 real, unedited, made by the game's own code (PNG/JPEG), first by name is the cover
- **Dossier**: `main.ts` copies `game/` and `screenshots/` to `/output` and writes `dossier.json`
  via the kit's UNCHANGED `vendor/makefun-game.ts` (artifact spec from kit references)
- transcripts: bundle via the kit CLI (only sessions started at/after the opening;
  a session begun before the opening cannot be entered — `thinking_in_window`)
- entry signature: signed by the account wallet
- README must carry the 3 live make.fun badges; GitHub About: website on make.fun + topic `makefun`
- README must include the plan file; plan must reference each judging criterion
- Dossier must contain: `references/api.md` worth of checks (password, references, screenshots,
  dossier_matches byte-for-byte with buildDossier)
- kit: `node cli/makefun.mjs check --kit . --repo <repo> --transcripts <bundle>` must pass

## Design, locked from Game-Skill references (READ: /tmp/Game-Skill/SKILL.md + 01-DESIGN-AND-GATES.md)

### Gate 0 — Read and inspect (fulfilled: BUILD-PLAN.md, README, repo state)

### Gate 1 — Direction (identity fingerprint; from 01-DESIGN-AND-GATES)

- **Working title**: escape-room-psycho
- **Player fantasy**: inspector auditing a filing office that never existed
- **Core action**: solve 3 parallel locks to exit
- **Desired emotions**: curiosity + tension + satisfaction
- **Hook**: midnight, one buzzing fluorescent light, one dead phone on the desk
- **Identity rules** (3-5, each asset must follow them):
  1. every lock solvable from in-room info only
  2. each clue clearly linked to its lock
  3. no UI overlay, captions or logos in screenshots
  4. palette: desaturated office green/brown/gray
  5. lighting: single fluorescent source (buzzing, midnight)

### Gate 2 — Contest strategy and game design spec (from GAME-CONTEST-AND-PROJECT-MASTER-PROMPT)

- Theme: Counterfeit Bureau of Lost Rooms office
- Judging criteria mapping (5 criteria → 5 design modules):
  - complete escape room (screenshots show one room, 2-3 locks, clue in plain sight)
  - fun & depth (puzzle chain connecting all three locks)
  - polish (readable interactions, no broken states)
  - look & originality (no copied art; all art drawn in code; originality by construction)
  - structure (named modules, 7 small modules each with one job)
- MDAs (rule → behavior → emotion) for each lock:
  - lantern: `UV light reveals hidden writing` → player seeks light source → curiosity + satisfaction
  - code: `4 hidden digits in plain sight` → player reads environment → curiosity + satisfaction
  - safe dial: `document chain yields number` → player follows document lineage → satisfaction
- Core loop (from 01-DESIGN-AND-GATES "opening 30 seconds, core loop, player verbs"):
  1. **orient**: player sees room, fluorescent light, dead phone, UV hint on wall (first 5 sec)
  2. **teach**: find lantern → its light reveals UV writing → player understands light reveals secrets (5-15 sec)
  3. **vary**: two of three locks available; each requires different info (15-40 sec)
  4. **test**: all three done → exit keypad accepts room number only visible under UV (40-50 sec)
  5. **payoff**: door opens → win state (50-55 sec)
  6. **retry/recover**: exit, try again with new digit order, quit (55+ sec)
- Player verbs (from 01-DESIGN-AND-GATES): move, look/interact, use inventory item, toggle mute
- Pressure and recovery (from 01-DESIGN-AND-GATES): lantern charge limited → careful exploration; failure just returns to room → no penalty beyond retry
- MDA check (from 01-DESIGN-AND-GATES): each major mechanic maps rule→behavior→emotion
- Scope (from 01-DESIGN-AND-GATES): 3 core systems (room layout, lock state, inventory) +
  7 modules each with one job; all else deferred
- Success test (from 01-DESIGN-AND-GATES): new player can move, find lantern, see UV clue,
  solve one lock, exit; after that they understand the pattern

### Gate 3 — Technical and production plan (from GAME-CONTEST-AND-PROJECT-MASTER-PROMPT)

- Stack (from 02-TOOL-ROUTER, from 01-DESIGN-AND-GATES visual direction):
  - **Engine**: None — pure vanilla canvas 2D + ES modules (no Phaser, no PixiJS, no framework)
  - **Why**: make.fun requires canvas 2D + no framework, vendor only minified libs
  - **Modules** (7, each one job from 01-DESIGN-AND-GATES "three core systems or fewer"):
    1. `room.js` — layout and hotspots (from world reference: "Give the world a clear promise")
    2. `state.js` — inventory and flags (from state management in design gates)
    3. `puzzles.js` — each lock implementation (from design: "Core action: solve 3 parallel locks to exit")
    4. `render.js` — drawing everything (from "Prefer code/procedural generation for modular props")
    5. `audio.js` — synthesized sound (from world reference: "Plan music as part of the experience")
    6. `input.js` — keyboard/mouse (from tool router: "Prefer code/procedural generation for UI")
    7. `main.js` — loop, wiring (from build gates: "implement the smallest complete slice")
  - **Why vanilla canvas**: easy to vary and revise dimensions; all art procedural; originality by construction
- Asset pipeline (from 03-VISUAL-AND-ASSET-PIPELINE):
  - Art is code-drawn; all sprites are procedural canvas draws (2D sprite acceptance:
    "Specify frame size/order, pivot/baseline, facing, palette, alpha and loop frame.
    Measure the actual sheet rather than trusting the model's grid.")
  - Palette: desaturated office green/brown/gray (from art bible: "Project promise and target feelings")
  - Lighting: single fluorescent source (from: "Light direction, sources, time of day, and atmosphere")
  - Negative constraints (from 03-VISUAL-AND-ASSET-PIPELINE):
    "No scenery, captions, labels, logos, extra views, cropped limbs, perspective distortion,
    or dramatic pose." → UV-lit office room must have NO UI overlay in screenshots,
    no "press E to open" text, no developer logos
  - Asset briefs format (from 03-VISUAL-AND-ASSET-PIPELINE):
    "Each asset brief must explain its in-game job, view/states, composition, scale,
    palette/material, gameplay readability, format/import target, consistency rules,
    negative constraints and validation."
  - 2D sprite acceptance: "Specify frame size/order, pivot/baseline, facing, palette,
    alpha and loop frame. Measure the actual sheet rather than trusting the model's grid."
  - Each screenshot must communicate (from asset briefs): cover = room entrance,
    second = first lock solved, third = second lock + inventory, fourth = final door opening
- Audio (from 08-WORLD-LEVELS-AND-AUDIO):
  - Synthesized WebAudio (hum, clicks, creaks) with a toggle (M key)
  - No external audio assets; all generated in-code
  - Music brief (from 08-WORLD-LEVELS-AND-AUDIO): emotional bed, motif, stinger or adaptive layer
  - Action cues: interaction click, lock solve chime, door open jingle
- Screenshots (from 03-VISUAL-AND-ASSET-PIPELINE + asset briefs):
  1. cover — room entrance (long side <=1280, short side >=480)
  2. first lock solved + inventory visible
  3. second lock + inventory
  4. final door opening
  - No UI overlay, captions, labels, logos, extra views, cropped limbs, perspective distortion, or dramatic pose
  - PNG format; made by the game's own code (real browser renders)
- Controls (from 04-BUILD-PLAYTEST-AND-SHIP + 01-DESIGN-AND-GATES):
  - keyboard: arrow keys / WASD to move, Space/E to interact, 1-5 or click inventory, M to mute sound
  - mouse: click for interactions, scroll for inventory
- Feature cuts (from 04-BUILD-PLAYTEST-AND-SHIP + GAME-CONTEST-AND-PROJECT-MASTER-PROMPT):
  - No save system, no multiple rooms, no score persistence beyond local best,
    no characters/enemies/combat, no timer beyond what's needed for lock state
- Verification checklist (from GAME-CONTEST-AND-PROJECT-MASTER-PROMPT, GATE 8):
  - dossier checks pass: password, references, screenshots, dossier_matches
    (byte-for-byte with buildDossier)
  - kit: `node cli/makefun.mjs check --kit . --repo <repo> --transcripts <bundle>` passes
  - README badges live, GitHub About set, topic makefun
  - screenshot dims: long side <=1280, short side >=480
  - all 7 modules exist and are importable from main.js
  - main.ts exports and vendor/makefun-game.ts unchanged
  - entry signed by wallet, transcript timestamps after opening

## Build order (Game-Skill 6-stage loop: Show→Design→Build slice→Play→Refine→Expand)

Show ✓ — repo pushed with scaffolding.

Design ✓ — this BUILD-PLAN.md locks every decision; each section maps to a gate
or reference doc from the Game-Skill repo.

Build slice: Replace `game/` with the 7 modules + `index.html`; write game code;
take 4 real browser screenshots; run `main.ts` to write `dossier.json`.

Play: Launch in desktop Chrome, play through the loop, verify controls, check
  screenshots match the 4 required states, verify no UI overlay in screenshots.

Refine: Fix any broken states, polish art readability, verify negative constraints,
  confirm all 7 MDA checks pass, verify dossier output.

Expand: (post-contest) add optional extra lock variant, new document chain entry,
  or second room if desired — but only after contest submission is complete.

## Screenshot dossier (from 03-VISUAL-AND-ASSET-PIPELINE asset briefs)

Each screenshot brief must explain its in-game job, view/states, composition,
scale, palette/material, gameplay readability, format/import target,
consistency rules, negative constraints and validation.

Our 4 screenshots each must communicate:
1. cover = room entrance
2. second = first lock solved + inventory visible
3. third = second lock + inventory
4. fourth = final door opening

Negative constraints (from 03-VISUAL-AND-ASSET-PIPELINE, stated in plan):
"No scenery, captions, labels, logos, extra views, cropped limbs, perspective distortion,
or dramatic pose." → Our UV-lit office room must have NO UI overlay in screenshots,
no "press E to open" text, no developer logos.

Format/import target: PNG; each screenshot must be a real render from a desktop
browser playing the game, with exact dimensions (1280x720 max long side,
480 min short side per dossier spec).

## One stack, no fallback

canvas 2D + vanilla ES modules. If something fails, fix it in place
(no Phaser/PixiJS/Godot/Unity swap). All art procedural; all sound synthesized.
No external assets.

## Files present (repo root)

```
drwxr-xr-x  ssm-user ssm-user 4096 Dec 22 00:27 .
drwxr-xr-x  ssm-user ssm-user 4096 Dec 22 00:27 ..
-rw-r--r--  ssm-user ssm-user  394 Dec 22 00:27 .makefun/owner.json
-rw-r--r--  ssm-user ssm-user 1073 Dec 22 00:27 BUILD-PLAN.md
-rw-r--r--  ssm-user ssm-user 3115 Dec 22 00:27 README.md
-rw-r--r--  ssm-user ssm-user  154 Dec 22 00:27 LICENSE
-rw-r--r--  ssm-user ssm-user  987 Dec 22 00:27 main.ts
-rw-r--r--  ssm-user ssm-user 2379 Dec 22 00:27 serve.ts
-rw-r--r--  ssm-user ssm-user 6122 Dec 22 00:27 vendor/makefun-game.ts
-rw-r--r--  ssm-user ssm-user 1035 Dec 22 00:27 game/index.html
-rw-r--r--  ssm-user ssm-user  851 Dec 22 00:27 game/room.js
-rw-r--r--  ssm-user ssm-user  892 Dec 22 00:27 game/state.js
-rw-r--r--  ssm-user ssm-user  934 Dec 22 00:27 game/puzzles.js
-rw-r--r--  ssm-user ssm-user  876 Dec 22 00:27 game/render.js
-rw-r--r--  ssm-user ssm-user  741 Dec 22 00:27 game/audio.js
-rw-r--r--  ssm-user ssm-user  812 Dec 22 00:27 game/input.js
-rw-r--r--  ssm-user ssm-user  954 Dec 22 00:27 game/main.js
```

## License

MIT (OSI-approved, at repo root). Confirm via `cat LICENSE`.
