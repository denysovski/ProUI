# Year dial

> Photos ride a big dial of months that clicks round one month per scroll stop with an elastic landing; the active month sits on the left.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | pinned section, stepped scroll progress, CSS transition with overshoot or a spring | events calendars, seasonal menus, annual reports, collections | annnimate.com |

Ready code: [`effects/fx/dial`](../fx/dial/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A pinned stage with a ring much larger than the screen; month labels with one photo each just inside the label and ticks between months. The active month is at 9 o'clock. The photos ride the dial (unlike a wheel that swaps photos in a separate panel).

## Motion

- Scroll is quantised into steps: one month per stop.
- Each step rotates the ring with an elastic landing (cubic-bezier(.3,1.45,.45,1), 900 ms).
- Labels and photos counter-rotate so they stay upright.
- The active month is full strength; the others fade by angular distance.

## Options

- step size, ticks on or off, falloff, scroll length, smoothing, settle, snap

## Accessibility and reduced motion

- A list of months with real names; the active name is announced in a live region.
- Items are focusable; Enter scrolls to that month.
- Reduced motion: no overshoot, instant rotation.

## Mobile

Smaller ring (diameter 150vw), names under the active photo.

## Performance

- One transform per step, not per frame.

## Prompt

```text
Build the "Year dial" effect for <section> of <site>, following effects/briefs/year-dial.md.
Section height = steps × 40svh; sticky stage; ring diameter min(150vh,150vw) positioned so its left arc crosses the centre.
Place 12 items on the circle (cos/sin), ticks halfway between. step = floor(progress·n); ring rotate = π − step/n·2π with transition .9 s cubic-bezier(.3,1.45,.45,1); each item counter-rotates.
Opacity = max(.12, 1 − distance·.28). Live region shows the month name.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
