# Gooey menu

> A floating action button fans out its child actions; the shapes melt together while they travel and separate into clear buttons.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | SVG goo filter on a background layer, CSS transitions | mobile-first sites, contact shortcuts, share menus | annnimate.com |

Ready code: [`effects/fx/gooey-menu`](../fx/gooey-menu/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A fixed corner container: the trigger, its actions, and a goo-filtered layer with one circle per button underneath. Icons and labels are on top and stay sharp.

## Motion

- On open, each action and its circle move to its spot with a springy curve and a 40 ms stagger: arc (default), line, grid, full circle or cluster.
- During travel the circles stretch out of the trigger and separate.
- Closing reverses in the opposite order. The trigger icon turns 45 degrees.

## Options

- pattern, radius, blur, arc angle, grid columns, duration, stagger

## Accessibility and reduced motion

- Trigger with aria-expanded and a label; actions are links or buttons with names, unfocusable when closed; Escape closes.
- Reduced motion: instant open.

## Mobile

Respect safe-area insets; at least 48 px per action.

## Performance

- One small filtered layer.

## Prompt

```text
Build the "Gooey menu" effect for <section> of <site>, following effects/briefs/gooey-menu.md.
Container fixed bottom-right 56 px. Background layer inset -160 px with filter url(#goo) and one 56 px circle per button.
spot(i): arc from 180° to 270° at radius 92 px; line −(i+1)·66 px; grid 2 columns. Open: set the same translate on each action and its circle with transition .5s cubic-bezier(.5,1.6,.4,1), delay i·40 ms.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
