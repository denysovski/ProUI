# Smoke transition

> The new page arrives through a soft, ragged mask that billows out from the click point, fast at first and slow near the edges.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Immersive | a cover with an SVG or CSS mask (feTurbulence for a ragged edge), Web Animations or GSAP | creative studios, fashion, music, launches | annnimate.com |

Ready code: [`effects/fx/page-transitions`](../fx/page-transitions/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A full-screen cover whose mask is a circle centred on the click, with a feathered edge. The ragged, wispy edge comes from an SVG turbulence displacement on the mask; the ready code uses a soft radial mask without turbulence.

## Motion

- The mask radius grows from 0 to beyond the farthest corner, fast at the start and slowing near the edges (ease-out, 650 ms).
- The edge drifts slightly while it grows so the shape never settles.
- The old page dims behind the smoke; the new page scales up slightly from the bottom as it appears.
- Titles rise in.

## Options

- duration, edge softness, raggedness, colour

## Accessibility and reduced motion

- Reduced motion: plain navigation.

## Mobile

Same; the mask origin is the tap point.

## Performance

- Animating a registered custom property (`--r`) keeps it on one element; turbulence filters cost: keep them small or pre-render a mask image.

## Prompt

```text
Build the "Smoke transition" effect for <section> of <site>, following effects/briefs/smoke-transition.md.
Register --r as <length>. Cover: fixed inset 0, background --cover, mask: radial-gradient(circle at var(--x) var(--y), #000 calc(var(--r) - 60px), transparent var(--r)).
On click: set --x/--y to the pointer, animate --r 0 → hypot(farthest corner)+80px in 650 ms cubic-bezier(.1,.7,.3,1), then navigate; on arrival fade the cover out in 380 ms.
For the ragged edge: an SVG mask with feTurbulence (baseFrequency .012, numOctaves 3) + feDisplacementMap (scale 40) on the circle.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
