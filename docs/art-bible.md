# escape-room-psycho — art bible

Project: escape-room-psycho
Competition: make.fun `best-escape-room-game-20261221-1600`
Platform: desktop Chrome (no build step, static files, vanilla canvas 2D)
Stack: `vanilla ES modules + canvas 2D + WebAudio` (no frameworks)
Author: Agbede Oluwatobiloba Paul (@xoxo_psychoo)
Date: 2026-12-21

## Project promise and target feeling

Curiosity → tension → satisfaction. Avoid confusion, boredom, frustration.

## Camera and projection

- **Projection:** fixed side-on view (2D), no camera movement in the slice.
- **Distance:** full room visible at 1280x720 (max long side), 480 min short side per dossier spec.
- **Framing:** centered on the inspector; exit door on the right; desk on the left.

## Shape and silhouette rules

- Proportions: inspector height ~96px at 1280x720 (1/7.5 of screen height), 2x scale for readability.
- Silhouette: inspector is a dark silhouette against a lit desk; locks are colored shapes with distinct outlines.
- Edge language: no gradients, no vignette, no dithering; flat shapes with a 1-2px dark outline.
- Readability: at 720p, every interactable must be legible against the dark background; UV writing only readable in UV light.

## Palette (gameplay-purposed)

- **Midnight blue** (#1a1f2b): background walls, ceiling.
- **Office green-gray** (#3d4a3a): desk, drawer, scattered papers.
- **Fluorescent white** (#e8e4d4): light bulb, fluorescent light glow.
- **Warm yellow** (#f5d26b): lantern light, UV lamp glow (hidden text reads in this light).
- **Red** (#d94f3d): fuse, exit door outline, danger.
- **Gray** (#8a8f92): keypad, safe dial, dead phone, file label.
- **Desaturated paper** (#c8c3b0): note, document chain.
- **UV purple** (#b080d0): hidden UV writing (only visible in UV light).
- **Inspector silhouette** (#0a0c10): near-black, always dark against the lit background.

Gameplay colors: green for lantern light, purple for UV writing, red for fuse and door, gray for keypad.

## Materials and texture

- Paper: off-white, slightly textured with horizontal crease lines; no shadows.
- Metal: dull gray with flat shading; no reflections.
- Glass: semi-transparent, flat; no refraction.
- Wood: desaturated brown, flat; no grain texture.
- Desk: dark green-gray, flat, no grain.
- Inspector: solid dark silhouette, no detail.

## Lighting and atmosphere

- **Light source 1 (primary):** one buzzing fluorescent light, 128px wide, low intensity, mid-room ceiling.
- **Light source 2 (lantern):** warm yellow, 180px wide, short-lived, reveals UV writing on walls.
- **Light source 3 (UV):** purple, 120px wide, short-lived, reveals hidden text only in UV-lit areas.
- **Time of day:** midnight, single light source. No time-of-day cycles.
- **Contrast:** high; walls are dark, light sources are bright.
- **Fog:** none.
- **Contrast:** flat shapes, high contrast against dark background.

## Motion language

- **Inspector:** slow, deliberate movement; no sprite animation beyond a simple walk cycle (two frames); no physics.
- **Lantern:** brief flicker, fades out after 3 seconds; reveals UV text on nearby walls.
- **UV marker:** brief flicker, reveals hidden text on walls in radius.
- **Exit door:** static; opens with a 2-second animation (door slides open, light spills out).
- **UI elements:** none in screenshots.

## UI and sound character

- **UI:** none in screenshots (per dossier spec); UI elements exist only in-game (inventory bar, interaction prompt) but not visible in screenshots.
- **Feedback style:** sound cues (hum, clicks, creaks), no text feedback in screenshots.
- **Sound texture:** ambient hum (fluorescent tube), clicks (locks, dials), creaks (door, safe), footsteps (light), lantern flicker.
- **Mix priorities:** ambient hum dominant, lock sounds clear but non-fatiguing, door opens with a deep creak.

## Anti-references (explicit avoid)

- No scenery, captions, labels, logos in screenshots.
- No "press E to open" text, developer logos, or watermark.
- No extra views, cropped limbs, perspective distortion, dramatic pose.
- No UI overlay in screenshots.
- No particle effects, gradients, vignette, or dithering.
- No franchise elements, no copying another game's characters, name, map, or signature layout.
- No photorealism, no high-poly, no cinematic lighting.

## The 7 modules (each one job)

- **room.js** — room layout, hotspot definitions, lighting triggers, exit door.
- **state.js** — player inventory (5 items), flags (lantern lit, locks solved, door open).
- **puzzles.js** — lantern UV reveal, keypad code, safe dial, exit keypad.
- **render.js** — all canvas drawing: walls, desk, inspector, locks, inventory, door.
- **audio.js** — WebAudio: hum, clicks, creaks, footsteps, lantern flicker.
- **input.js** — keyboard/mouse: arrows, Space/E, 1-5, click, M.
- **main.js** — game loop, wiring, state updates, door opening.

## Screenshot brief requirements

- **Deliverable and use:** each screenshot communicates a specific game state (cover, lock solved, inventory visible, door opening).
- **Subject and identity:** player character (inspector), room layout, lock states, inventory items.
- **Composition and camera:** full room view, centered composition, no UI elements, clear focal point on player and locks.
- **Style contract:** canvas 2D, flat shapes, desaturated palette, single light source, no gradients.
- **Gameplay readability:** silhouette of player and locks, clear separation between interactive and background elements, UV light makes hidden text legible.
- **Output constraints:** 1280x720 max long side, 480 min short side, PNG format, no text or logos, plain background.
- **Negative constraints:** no scenery, captions, labels, logos, extra views, cropped limbs, perspective distortion, dramatic pose, UI overlay, "press E to open" text, developer logos.
