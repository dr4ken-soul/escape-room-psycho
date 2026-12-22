# Art bible: UV-lit Bureau of Lost Rooms

## Visual promise

A single office under one buzzing fluorescent light at midnight. The lighting
is flat overhead light (0° elevation), no shadows from objects. Everything is
drawn in simple shapes and solid fills, with clear contrasts so puzzle clues read
at any browser zoom.

## Camera

- **Fixed orthographic, 1:1 scale.** The camera never moves. It shows exactly what
  fits on a 1280×720 canvas with 120px margins each side, giving 1040×560 of
  room.
- **No depth-of-field, no perspective.** All sprites are flat shapes with a
  consistent 1:1 pixel ratio.
- **Z-order:** backdrop → floor → objects → character cursor → UI. The cursor
  (a simple white arrow) is always on top but does not overlay objects.

## Shape and silhouette rules

- **Proportions:** objects are blocky, not realistic. A desk is a 6×3 grid of 48px
  squares. A lamp shade is a circle with a straight neck. Everything reads
  clearly at 200px wide.
- **Edge language:** solid stroke 2px #333 around all objects, fill #eee or #aaf.
- **Silhouette first:** any object that can be interacted with has a visual
  anchor: a faint white outline when hovered, a darker hover when moused over.

## Palette

Base: office green-brown-gray.

| Purpose | Color | Hex | Usage |
|---|---|---|---|
| Base floor | muted teal | #2a3b3a | walls, floor panels |
| Desk/cabinet | warm brown | #8a735d | furniture, file boxes |
| Light | flat fluorescent | #c0c0c8 | lamp, clock face |
| Hotspot | faint #fff | #ffffff44 | hover cue, outlines |
| Clue text | bright yellow | #ffea00 | UV writing, keypad numbers |
| Interactive | solid #fff | #ffffff | note, lantern, phone |

No bright secondary colors. If something needs to be distinct, it is achieved
through shape, not saturation.

## Lighting and atmosphere

- One light source: overhead fluorescent bar spanning the room. No ambient light.
- UV writing is invisible until the lantern is lit: the lantern emits a faint
  cyan glow (#a0e0ff) that reveals yellow-green text (#aaff88) on the wall.
- A single hum from the fan is represented by a low sine wave at 60Hz, volume
  0.15 when the lamp is on, muted otherwise.

## Motion language

- **Interaction:** when a hotspot is used, its shape pulses 100ms (fill changes to
  #aaff88) and a soft click plays.
- **Lock success:** each lock shows three rapid flashes, then settles to an
  open state.
- **Door open:** the exit door slides 160px to the left over 800ms with an
  easing curve.
- **No idle animation** on static props.

## UI and sound character

- **No UI** beyond the five-slot inventory bar at bottom-center, 56px high,
  semi-transparent #0008.
- **Inventory items** are 48×48px sprites. Hovering shows the item name in tiny
  12px sans-serif #fff.
- **Sound character:** WebAudio, four samples:
  1. hum.mp3 (4s sine loop, -18dB)
  2. click.wav (30ms, -12dB)
  3. lock-open.wav (300ms, low-pass, -10dB)
  4. door-slide.wav (800ms, riser fade, -14dB)
- All volume sliders work, mute is a single key press (M).

## Anti-references

- No neon, cyberpunk, or cybernetic aesthetic.
- No retro pixel art, no 16-bit style.
- No sci-fi interfaces, no holograms, no UI text that floats in space.
- No “press E to open” or other instructional text on screen.
- No developer console visible in screenshots.
- No other rooms visible through windows or doors.
- No recognizable brand logos or copyrighted fonts.
- No characters, NPCs, or enemies.

## Identity rules (always)

1. Every asset must read its intended use at 480px minimum size on a 720p screen.
2. No text appears in screenshots except the in-game clue UV writing (intentional).
3. UV writing is always two colors: base text #aaff88 (visible only under lantern)
   and revealed text #ffea00 (visible under lantern).
4. The inventory bar never overlaps a lock display. It is at the bottom edge,
   locked to the canvas bottom, 120px from the lower edge.
5. The exit door is 20% of the right wall width; when closed it blocks the exit
   line completely; when open it reveals a dark stairwell.