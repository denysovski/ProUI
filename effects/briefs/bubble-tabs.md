# Bubble tabs

> Tabs swap a packed cluster of word and photo circles: circles both tabs share glide to their new places, the rest pop out or grow in.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | a small packing simulation in JS, Web Animations or GSAP, WAI tabs pattern | services, disciplines, team skills, product categories | annnimate.com |

Ready code: [`effects/fx/bubble-tabs`](../fx/bubble-tabs/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A tab list and one stage. Each tab owns a set of items (word or photo, a key and a relative size). Items with the same key in two tabs are the same circle. Positions are computed, not set by hand.

## Motion

- Packing: items start on a spiral, are pulled toward the centre (the pull is weaker along the long axis, so the cluster fills a wide or tall stage) and pushed apart when they overlap, for about 250 steps. Same input, same result.
- Shared circles glide to their new spot and size (700 ms) and rise about 18 px first, so the path is a shallow arc.
- Circles only in the old set shrink to nothing (350 ms); circles only in the new set grow from 0 with a slight overshoot, after a 25 % delay.
- A click mid-switch starts the next switch from the current positions.

## Options

- circles per tab, size range, gap
- duration and stagger

## Accessibility and reduced motion

- `role=tablist`, `tab`, `tabpanel`; arrows, Home and End move between tabs (`AX-09`).
- Word circles are real text; photo circles have empty alt when decorative.
- Reduced motion: circles jump to their places.

## Mobile

The stage gets taller (about 520 px) and the packing follows its shape; at least 44 px per circle.

## Performance

- Run the packing once per tab and cache it; recompute on resize after 200 ms.
- Animate transform, width and height of a few dozen elements only.

## Prompt

```text
Build the "Bubble tabs" effect for <section> of <site>, following effects/briefs/bubble-tabs.md.
Markup: a tablist, a stage (position relative, height clamp(320px, 55vw, 560px)), and one <template> per tab whose children have data-key and data-size.
Write pack(items, W, H): spiral start (golden angle), 260 iterations of centre pull (0.012, weaker on the long axis) and pairwise overlap push with an 8 px gap, clamped to the stage.
On tab change: diff keys; shared → animate transform via a midpoint 18 px higher and width/height to the new size in 700 ms cubic-bezier(.5,0,.2,1); removed → scale to 0 in 350 ms; added → scale 0 → 1 with overshoot after 175 ms, 25 ms stagger.
Keyboard: WAI tabs. Resize: debounce 200 ms, re-pack.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
