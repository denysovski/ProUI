# Morphing list

> A list of projects where a clicked row grows into a detail panel and its thumbnail, title and meta travel to their places in the panel; closing folds it back.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Subtle | FLIP (Web Animations or GSAP Flip), or the View Transitions API with view-transition-name | work indexes, menus, changelogs, job lists | annnimate.com |

Ready code: [`effects/fx/morph`](../fx/morph/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

Rows with a thumbnail, title and meta, each part marked with a stable id. The open state is the same row with a different layout (large image, longer text), not a separate element.

## Motion

- Measure every row and part, switch the layout, then animate each from its old box to its new one (FLIP, 520 ms, cubic-bezier(.3,.9,.2,1)).
- Other rows slide to make room in the same timeline.
- Extra detail text fades and rises after the parts arrive.
- Opening another row closes the open one in the same move.

## Options

- duration, ease, one or many open

## Accessibility and reduced motion

- Rows are buttons or have a button with aria-expanded; the detail region is linked.
- Reduced motion: instant layout change.

## Mobile

The open row becomes full width with the image on top.

## Performance

- FLIP touches only transforms; avoid animating height directly.

## Prompt

```text
Build the "Morphing list" effect for <section> of <site>, following effects/briefs/morphing-list.md.
Use xfxFlip(parts, change) from effects/fx/morph: collect rows and [data-flip-id] parts, record rects, toggle .is-open (grid changes to one column, image 100 % × 280 px), animate each part from old rect to new with translate + scale, transform-origin 0 0.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
