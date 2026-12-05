# Infinite draggable grid

> A gallery grid you grab and throw in any direction; it keeps momentum and wraps around forever.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | pointer events with momentum (or GSAP Draggable + Inertia), modulo positioning | galleries, product walls, archives, moodboards | annnimate.com |

Ready code: [`effects/fx/infinite-grid`](../fx/infinite-grid/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A fixed-height viewport with tiles in columns; each tile's position is computed with modulo so tiles leaving one side reappear on the other. Alternate columns are offset for a staggered look.

## Motion

- Pointer drag moves the grid 1:1; on release velocity decays (×0.94 per frame).
- Sideways wheel and trackpads pan; vertical wheel keeps scrolling the page (no scroll trap).
- Arrow keys push the grid; focusing a tile centres it.
- A drag never triggers the tile link.

## Options

- columns, gap, friction, stagger offset

## Accessibility and reduced motion

- Tiles are links with alt text in DOM order; the grid has a label explaining drag and keys.
- Reduced motion: no momentum.

## Mobile

Smaller tiles (170 × 210); touch drag with `touch-action: none` only inside the grid.

## Performance

- Only transforms; stop the loop when velocity is near zero; lazy-load tile images.

## Prompt

```text
Build the "Infinite draggable grid" effect for <section> of <site>, following effects/briefs/infinite-draggable-grid.md.
Viewport overflow hidden, touch-action none. For tile i (col c, row r): px = mod(c·cw + x, W) − cw; py = mod(r·ch + (c%2)·0.4ch + y, H) − ch.
pointerdown/move/up with capture; release keeps velocity, rAF loop multiplies by .94 until < .05. Click capture: preventDefault if moved > 6 px. Wheel: only deltaX (or shift).
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
