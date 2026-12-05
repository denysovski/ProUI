# Card transition

> The page shrinks into a card on a dark stage, the next page rises inside the card, and the card grows back to full screen.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | View Transitions API (cross-document) with CSS keyframes, or GSAP with SplitText for titles | studios, product sites, case-study navigation | annnimate.com |

Ready code: [`effects/fx/page-transitions`](../fx/page-transitions/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

Two snapshots: the old page and the new page, on a dark stage (the transition root background). No extra DOM.

## Motion

- 0 to 45 %: the old page scales to 0.82, rounds its corners to 24 px and dims.
- 30 to 60 %: the new page rises from below inside the same card size.
- 60 to 100 %: the card grows back to full screen and squares its corners.
- Every part ends on the same frame, so the old page never flashes through. About 950 ms.
- A click during the opening reverses from the current position (same-document routers).

## Options

- stage colour
- duration, title enter point

## Accessibility and reduced motion

- Reduced motion: no animation.
- Titles stay real text; only their wrappers move.

## Mobile

Same keyframes; scale 0.88 so the card still fills most of the screen.

## Performance

- Compositor-only: transform, clip-path and filter on snapshots.

## Prompt

```text
Build the "Card transition" effect for <section> of <site>, following effects/briefs/card-transition.md.
Add @view-transition { navigation: auto; } to every page and set html[data-vt="card"].
::view-transition { background: var(--stage, #111); }
old(root): 0 % none → 45 % scale(.82), radius 24 px, brightness .6 (hold to 100 %).
new(root): 0–30 % scale(.82) translateY(110 %) clipped round 24 px → 60 % translateY(0) → 100 % none, radius 0.
Duration 950 ms, cubic-bezier(.7,0,.2,1). Reduced motion: animation none.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
