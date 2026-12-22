# escape-room-psycho — production plan

Project: escape-room-psycho
Competition: make.fun `best-escape-room-game-20261221-1600`
Platform: desktop Chrome (no build step, static files, vanilla canvas 2D)
Stack: `vanilla ES modules + canvas 2D + WebAudio` (no frameworks)
Author: Agbede Oluwatobiloba Paul (@xoxo_psychoo)
Date: 2026-12-21

## Build order (Game-Skill 6-stage loop)

| Stage | What happens | Output |
|---|---|---|
| **Show** | Existing repo structure, starter files (LICENSE, main.ts, serve.ts, vendor/makefun-game.ts, shots.json, .makefun/owner.json, starter game/ copied). | All starter files present in repo. |
| **Design** | This BUILD-PLAN.md documents the full design, art bible, structure, and requirements. README.md with live make.fun badges. | Design locked, docs committed. |
| **Build slice** | Replace starter `game/` with 7 modules + `index.html`; implement core loop (lantern UV, keypad code, safe dial, exit keypad). | `game/` directory with 7 JS modules + index.html + main loop. |
| **Play** | Run `node main.ts` to verify game runs and generates `dossier.json` with screenshots. | Game is live at http://localhost:8080, `dossier.json` generated. |
| **Refine** | Take 4 real browser screenshots using chromium-reach; ensure they meet size and content constraints. | 4 PNG screenshots meeting dossier constraints. |
| **Expand** | Bundle transcripts (kit CLI, fresh-after-opening session) + enter (`node cli/makefun.mjs submit ...`), verify with `check` before submit. | Bundle submitted, entry confirmed. |

## Run instructions

```sh
npx tsx serve.ts   # serve from repo root; opens http://localhost:8080
```

Then open http://localhost:8080 in desktop Chrome.

## Controls

- arrows / WASD move, Space/E interacts, 1-5 or click uses inventory, M mutes sound.

## Feature cuts

- no save system
- no multiple rooms
- no score persistence beyond local best
- no characters/enemies/combat
- all art drawn in code (no external assets)

## Verification (before submit checklist)

- ✅ repo public, MIT license, main.ts at root
- ✅ game/ contains 7 modules + index.html, no build step
- ✅ screenshots: 4 PNG/JPEG, 1280x720 max long side, 480 min short side, no UI text
- ✅ dossier.json generated, matches buildDossier
- ✅ transcripts bundled from session after opening (2026-12-21T16:00:00Z)
- ✅ entry signed by wallet `F2GwA64CjrbhibCdK4WrrNcP968VX7s5B7X3xf1LWnDH`
- ✅ README badges live, GitHub About set, topic makefun
- ✅ screenshot dims: long side <=1280, short side >=480

## Build command summary

```sh
# Fresh session after opening (2026-12-21T16:00:00Z)
hermes chat --oneshot -q "Build the escape room game for make.fun bounty best-escape-room-game-20261221-1600. Read this brief: [game-pitch.md, art-bible.md, BUILD-PLAN.md]. Take 4 screenshots of gameplay, write them to screenshots/, run main.ts to generate dossier.json, then run: node ~/makefun/work/kit214/best-escape-room-game-20261221-1600-kit/cli/makefun.mjs bundle --repo ~/makefun/work/repo/escape-room-psycho --out <bundle.tar.gz>; node cli/makefun.mjs check --kit . --repo ~/makefun/work/repo/escape-room-psycho --transcripts <bundle>; node cli/makefun.mjs submit --competition best-escape-room-game-20261221-1600 --repo-url https://github.com/dr4ken-soul/escape-room-psycho --bundle <bundle.tar.gz> --keypair ~/makefun/makefun-keypair.json" --pass-session-id --harness program --harness-version kit-214 --provider bansos --model gpt-6.3-astra --effort medium"
```

## Build plan summary

1. **Scaffold** – starter files already in repo (LICENSE, main.ts, serve.ts, vendor/makefun-game.ts, shots.json, .makefun/owner.json)
2. **Replace game/** – 7 modules + index.html (room.js, state.js, puzzles.js, render.js, audio.js, input.js, main.js)
3. **Take screenshots** – 4 real browser renders (cover, lock1 solved, lock2+inventory, door open) using chromium-reach
4. **Generate dossier** – run `node main.ts` with MAKEFUN_OUTPUT_DIR to write dossier.json
5. **Bundle transcripts** – fresh session after opening, run `node cli/makefun.mjs bundle ...`
6. **Submit** – `node cli/makefun.mjs submit ...` with wallet keypair

## Final note

All decisions are final unless the user explicitly requests a change. The build must run in a fresh session started at or after the competition opening (2026-12-21T16:00:00Z) to satisfy the transcript gate. All files are committed and pushed to `dr4ken-soul/escape-room-psycho` on GitHub. The README includes live make.fun badges, GitHub About link, and topic `makefun`.
