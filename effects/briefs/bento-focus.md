# Bento focus

> Clicking a small tile in a bento grid grows it into the big slot while the other tiles slide to re-settle.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Subtle | CSS grid + FLIP | feature grids, galleries, dashboards, product details | annnimate.com |

Ready code: [`effects/fx/morph`](../fx/morph/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A bento grid with one large tile (2 × 2) and small tiles. The large slot is a position in the grid, not a fixed tile.

## Motion

- On click, the clicked tile takes the big slot (DOM order or grid-area change), every tile is FLIP-animated from its old box to its new one in one timeline (520 ms).
- The previous big tile shrinks into the place the clicked tile left.
- Inner content cross-fades between small and large layouts.

## Options

- duration, which tile starts big

## Accessibility and reduced motion

- Tiles are buttons with names; the big tile can have more text.
- Reduced motion: instant swap.

## Mobile

Two columns; the big tile spans both.

## Performance

- Images in tiles use object-fit; transforms only.

## Prompt

```text
Build the "Bento focus" effect for <section> of <site>, following effects/briefs/bento-focus.md.
Grid 4 columns, rows clamp(120px,14vw,190px), .is-big spans 2×2.
On click of a small tile: xfxFlip(allTiles, () => { oldBig.classList.remove('is-big'); tile.classList.add('is-big'); grid.insertBefore(tile, oldBig) }).
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
