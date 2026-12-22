# Game pitch: the Bureau of Lost Rooms

## One-sentence fantasy

You are an inspector from the Counterfeit Bureau of Lost Rooms, sent at midnight
to audit a filing office that never existed, and the office wants you to prove
you belong there before it lets you leave.

## Player and play target

- You play as an unnamed field inspector, alone in the office.
- First target: desktop Chrome, keyboard, 16:9 canvas, no build step, static files.
- Renderer: canvas 2D via vanilla ES modules. No frameworks, no engines, no runtime
  dependencies beyond the browser.
- Play length: 5 to 10 minutes for a competent first clear, 20 plus for slow
  exploration. One room, three locks, one exit.

## Experience target

Desired emotions:

- **Curiosity:** the room looks ordinary but every prop is slightly wrong, which
  invites inspection.
- **Tension:** one wet-hum fluorescent light, a dead phone, a silence that hums.
- **Satisfaction:** each lock clicks open with a clear mechanical reward, and the
  exit door finally groans open.

Feelings to avoid:

- Frustration from hidden-but-unfindable clues. Every clue is physically present
  in the room before its lock becomes solvable.
- Dullness from pixel-hunting. Hotspots announce themselves with a subtle hover cue
  consistent across the whole game, and interaction is generous (no pixel-perfect clicks).

## The opening thirty seconds

The player enters the cover of the room: the door clicked shut behind them, a
flickering fluorescent bar overhead, a desk with a dead phone, a file cabinet,
a wall clock stopped at 12:03, a safe, a keypad beside the exit door, and a
lantern on a shelf. The screen shows nothing but the room and a one-line objective
in diegetic form (an inspection stamp on the air). The player's first instinct
(move, then interact with the most obvious prop, the desk) immediately yields a
result: the dead phone's handset lifts and a note falls out. That teaches the
game's one interaction verb in ten seconds.

## Core loop

1. **Orient:** the player reads the room and spots an obvious hotspot.
2. **Interact:** Space/E or click on a hotspot produces feedback (a drawer opens, a
   light comes on, a label slides out).
3. **Collect or read:** an inventory item or a clue appears, tied to a specific lock.
4. **Reason:** the player connects clue to lock, either immediately or after another
   discovery.
5. **Solve:** the lock mechanism responds, opens, and the room changes once.
6. **Repeat:** the next obstacle is in a different lane, so discovery stays fresh.

The loop closes when all three lock lanes converge: the final exit keypad needs a
room number that only the combination of all three lanes reveals.

## Player verbs

- **Move:** WASD / arrows, 8-directional, collisions with furniture.
- **Inspect:** hover shows a faint interaction cue on hotspots.
- **Interact:** Space / E / click. Opens drawers, turns keys, pushes buttons.
- **Carry:** inventory of five items.
- **Use:** 1-5 or click to use the selected item on a hotspot.
- **Mute:** M toggles all sound.

## Pressure and recovery

There is no timer, no fail state, no death. The tension is atmospheric, not
punitive. Wrong guesses on the keypad or dial cost nothing except a soft buzz.
The only real pressure is the door: locked, humming, and always in view. Recovery
is total: the player can inspect the whole room as long as they need, and every
clue is re-discoverable.

## MDA check

| Rule                                    | Behavior                                  | Emotion                |
|-----------------------------------------|-------------------------------------------|------------------------|
| UV writing only visible under lantern   | Player sweeps the room with light         | Curiosity, discovery   |
| Digits hidden in plain sight            | Player reads posters, clock, labels       | Ironic comprehension   |
| Dial number from a document chain       | Player cross-references papers            | Methodical satisfaction|
| Inventory items each made for one use   | Player hoards and anticipates             | Agency, anticipation   |
| Click-down feedback on locks            | Player feels the mechanism answer         | Satisfaction           |

## Scope

Three systems or fewer for the slice, and we keep exactly that:

- one room with 8-directional movement and collision
- three independent lock puzzles plus the converging exit lock
- inventory of five one-use items

Explicitly deferred (do not build yet):

- save system, pause with menu, multiple rooms, NPCs, enemies, health, animation
  beyond simple flashes, external art or audio assets, mobile/touch controls,
  online leaderboards.

## Success test

A fresh player can, within two minutes and without instructions, identify the
desk as the first interactable, collect the note, and understand that the exit
door is the goal. Within ten minutes they can clear the game. The judge should
see four screenshots that independently tell this story: entrance, first lock
solved, second lock plus inventory, exit opening.

## Playable promise

The stupidest version of the game that still delivers the fantasy: one office,
a desk you can open, a lamp you can light, writing that appears where the lamp
points, and a door that opens when three small mechanisms are satisfied. Nothing
more and nothing less.
