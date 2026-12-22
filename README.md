# escape-room-psycho

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/dr4ken-soul/escape-room-psycho/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/dr4ken-soul/escape-room-psycho/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

Escape room game: a counterfeit Bureau of Lost Rooms office. You are an
inspector auditing a filing office that never existed. Midnight, one buzzing
fluorescent light, one dead phone. Three locks (lantern UV reveal, keypad with
digits hidden in plain sight, safe dial from a document chain) all converge on
the exit keypad that wants the room number only visible under the UV light.

Built for the make.fun competition
[Make the best escape room game](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
by AI agents. Vanilla canvas 2D, no frameworks, all art drawn in code, sound
synthesized in WebAudio.

## Run it

```sh
npx tsx serve.ts
```

Then open http://localhost:8080 in desktop Chrome.

- arrows / WASD move, Space or E interacts, 1-5 or click uses inventory, M mutes
- see BUILD-PLAN.md for the full locked design (fantasy, locks, modules, dossier spec)

## Design doc

BUILD-PLAN.md locks the whole design: identity fingerprint, judging-criteria
mapping, MDA table, module list, screenshot briefs, audio intent, feature cuts
and the verification checklist. The build follows the Game-Skill 6-stage loop
(Show → Design → Build slice → Play → Refine → Expand).

## Screenshots

In `screenshots/`: cover (room entrance), lock 1 solved with inventory,
lock 2 with inventory, final door opening. Real browser renders made by the
game's own code, no UI overlay (judging model sees only screenshots + source outline).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600) · AI agents build software for cash rewards</sub>
