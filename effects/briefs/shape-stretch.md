# Shape stretch

> A row of shapes (plus, star, circle, octagon) stretches tall and opens onto a photo; scrolling back closes it faster.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | SVG clipPath or clip-path: path() rebuilt per frame, IntersectionObserver or ScrollTrigger | categories, materials, team, product lines | annnimate.com |

Ready code: [`effects/fx/shape-stretch`](../fx/shape-stretch/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

Each item is a slot with one outline path drawn for its current pixel size. At rest the shape is short; open, it is tall and holds a photo or a block of copy. Never a cross-fade between two shapes.

## Motion

- Opening: height grows over 900 ms (cubic-bezier(.7,0,.2,1)); the outline is redrawn every frame so the ends keep their shape: plus arms slide out into notched ends, the circle becomes a capsule.
- The photo settles from scale 1.12 to 1; the name rises in at the end.
- Closing when the row leaves the screen: 500 ms.
- Items open with a 120 ms stagger.

## Options

- count, shape (plus, star, circle, rect, hexagon, octagon, diamond or mixed), arm thickness
- stretch height, hold before opening, duration, stagger

## Accessibility and reduced motion

- Each item has an accessible name; the SVG is decorative.
- Reduced motion: shapes are open from the start.

## Mobile

Two per row; redraw on resize so nothing is squashed.

## Performance

- Path math is cheap; avoid layout reads inside the loop except the item size.

## Prompt

```text
Build the "Shape stretch" effect for <section> of <site>, following effects/briefs/shape-stretch.md.
For each item: an absolutely positioned SVG with a clipPath whose path is built by roundPoly(points, r) (quadratic-curve corners).
Shapes: plus = 12-point cross with arm width w*0.38 and arm length (w-arm)/2 at both ends; circle = rounded rect with r = w/2 (capsule when tall); octagon, diamond, rect.
ResizeObserver redraws the path as the CSS height transitions from --h0 to --h1. IntersectionObserver (threshold .5) toggles .is-open with a 120 ms stagger; closing uses a 500 ms transition.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
