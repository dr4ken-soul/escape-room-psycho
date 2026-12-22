# escape-room-psycho — game pitch

Project: escape-room-psycho
Competition: make.fun `best-escape-room-game-20261221-1600` ($100, 50 paid places)
Platform: desktop Chrome (no build step, static files, vanilla canvas 2D)
Stack: `vanilla ES modules + canvas 2D + WebAudio` (no frameworks)
Author: Agbede Oluwatobiloba Paul (@xoxo_psychoo)
Date: 2026-12-21

## Player fantasy

You are an inspector sent to audit a filing office that never existed. Midnight, one buzzing fluorescent light, one dead phone on the desk. Every clue you find is in this room. No collectors, no tutorials, no way out until the locks yield.

## Experience target (emotions)

Curiosity → tension → satisfaction.

- **Curiosity**: the room refuses to explain itself. Objects are interesting before they are understood.
- **Tension**: at most one light source; the lantern charge is limited; the UV writing and room number are hidden in plain sight.
- **Satisfaction**: each lock solved is a small, concrete victory; the final door opening is the payoff.

Emotions to avoid: confusion (every object should be readable, no invisible mechanics), frustration (no dead ends that have no in-room path), boredom (three locks converging on one exit).

## Opening 30 seconds

1. The player sees a dark office: desk, phone, one fluorescent light, a marked exit door on the right.
2. The player's inspector sprite is standing near the desk.
3. The player moves with arrows/WASD, interacts with `Space`/`E`, and picks up the first item (a note).
4. The first lock (lantern UV lane) opens immediately: the player finds the lantern, lights it, and UV writing appears on a wall.
5. The player understands the goal without a tutorial: the exit door wants three locks solved in sequence.

## Core loop

```
find lantern -> light it -> see UV writing -> solve the lantern lock
-> find the keypad -> read the poster, clock, and file label for digits
-> enter 4 digits -> keypad lock opens
-> find the safe -> read the document chain for dial number
-> enter dial number -> safe opens (gives fuse + key)
-> find the UV corner -> read the room number -> type it at the exit keypad
-> door opens -> win screen
```

## Player verbs

- move (arrows / WASD)
- examine (`Space`/`E`)
- use inventory (`1`-`5` or click)
- mute sound (`M`)

## MDA check

| Mechanic | Rule | Behavior | Emotion |
|---|---|---|---|
| Lantern | limited charge, UV reveal | light it, look at walls | curiosity, tension |
| Keypad | 4 digits in plain sight | read poster, clock, file label | satisfaction |
| Safe dial | number from document chain | read note, sequence | satisfaction |
| Exit keypad | room number in UV corner | find corner, type it | success |

## Scope

Three core systems (three locks + one exit keypad). Everything else is deferred:
- no multiple rooms
- no save/load
- no score persistence
- no NPC/enemies/combat
- no character turnaround or external assets (all art drawn in code)

## Success test

A new player can solve all three locks and open the exit door without coaching, in a normal single sitting, reading the room's own in-room clues.

## Judging map (make.fun 5 criteria)

- **Complete escape room**: one room, 3 locks, 1 exit, solvable without external resources, full loop reachable.
- **Fun and depth**: puzzle chain (lantern -> UV -> keypad -> safe -> exit keypad) with layered dependencies (all three lanes must converge on the exit).
- **Polish**: readable interactions, consistent feedback, simple UI, no dead ends, clean state.
- **Look and originality**: no copied art, canvas-drawn, no textures or franchise elements, midnight office mood.
- **Structure**: named modules each with one job (room, state, puzzles, render, audio, input, main), clear separation of concerns.
