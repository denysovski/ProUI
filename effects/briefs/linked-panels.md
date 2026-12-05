# Linked panels

> Cards joined into one continuous soft shape by concave necks; hover makes room, a hard pull stretches a neck until it snaps and grows back.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | an outline redrawn every frame (SVG path) or an SVG goo filter on a background layer | process steps, pricing tiers, tags, FAQ groups | annnimate.com |

Ready code: [`effects/fx/linked-panels`](../fx/linked-panels/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A vertical or horizontal stack of panels. Behind them, one shape layer: the panels and the necks between them. Text sits on top and is never filtered.

## Motion

- Idle: one shape with waists between the panels.
- Hover: the hovered panel stays, the others move away 10 px, the necks stretch and thin.
- Pull: the dragged panel moves less than the pointer at first (resistance); past the snap threshold the neck breaks and both ends round off.
- Release: a thin thread grows back between the pieces and thickens, slower than the break.

## Options

- orientation, radius, neck width and pinch, gap, fill colour or photo cutout, snap threshold, wobbly or calm ease

## Accessibility and reduced motion

- Panels are focusable articles or links; focus behaves like hover.
- Reduced motion: static shape, no stretch.

## Mobile

Vertical only; drag with touch is optional, hover effects are off.

## Performance

- With the goo filter, keep the filtered layer small; with a redrawn path, recompute only on change.

## Prompt

```text
Build the "Linked panels" effect for <section> of <site>, following effects/briefs/linked-panels.md.
Background layer with filter: url(#goo): one rounded rect per panel plus a neck rect between neighbours (width 46 % of the panel, height = gap + overlap).
Hover: translateY panels above -10 px, below +10 px; necks follow and thin with length.
Drag: offset = sign(d)·|d|^0.8; when |d| > 70 px hide the neck (opacity 0), on release animate offsets back with a springy ease and show the neck after 420 ms.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
