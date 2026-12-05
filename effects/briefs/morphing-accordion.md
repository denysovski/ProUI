# Morphing accordion

> Each question sits in a pill; opening pours the answer out of it like liquid, merging for a moment, then settling into a clean rounded panel.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | SVG goo filter on a background layer, height animation, buttons with aria-expanded | FAQ, pricing details, specs | annnimate.com |

Ready code: [`effects/fx/goo-accordion`](../fx/goo-accordion/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

Per item: a background layer with two shapes (the pill and the answer panel) under a goo filter, and the real button and answer text on top, never filtered.

## Motion

- The answer panel shape grows down from the pill with a springy scale (650 ms) while the answer region opens in height (550 ms).
- While they touch, the goo melts the two shapes together; once settled there is an 8 px gap and the panel reads as its own shape.
- The answer text fades and rises after the shape starts.

## Options

- goo strength, gap, duration

## Accessibility and reduced motion

- Native button with aria-expanded and aria-controls; the answer is a region.
- Reduced motion: instant open, no goo.

## Mobile

Same; pill height at least 48 px.

## Performance

- Filter only the small background layer, never text.

## Prompt

```text
Build the "Morphing accordion" effect for <section> of <site>, following effects/briefs/morphing-accordion.md.
Item: .bg (filter url(#goo)) with <i> pill (56 px tall, radius 28) and <i> panel (scaleY 0 → 1 from top, radius 22, margin grows 0 → 8 px); button and .answer on top.
Toggle: set .answer height to its content height, panel --h to the same minus 8 px; ResizeObserver keeps it right when content changes.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
