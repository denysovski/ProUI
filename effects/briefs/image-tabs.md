# Image tabs

> Each tab owns a photo; switching pulls the frame back to 90 %, hard-cuts at full speed, and the next shot drifts in from 110 %.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | Web Animations or GSAP, WAI tabs | services, features, rooms, menus | annnimate.com |

Ready code: [`effects/fx/image-tabs`](../fx/image-tabs/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A frame with one image per tab stacked inside, and a tablist with one panel per tab. Only one image and one panel are visible.

## Motion

- The frame (with its corners) scales 1 → 0.9 on a soft ease-in (260 ms).
- At the fastest moment the image cuts hard to the next one.
- The new image starts at 1.1 and settles to 1 on a slow drift (900 ms).
- The new copy rises line by line (70 ms stagger) after the old copy left.
- A click mid-way is not queued: the frame pulls back from where it is and cuts again.

## Options

- duration, line stagger

## Accessibility and reduced motion

- WAI tabs: arrows move, panels are linked with aria-controls.
- Images have real alt text.
- Reduced motion: instant swap.

## Mobile

Frame above the text at 4:3.

## Performance

- Preload the next tab image on tab hover or focus.

## Prompt

```text
Build the "Image tabs" effect for <section> of <site>, following effects/briefs/image-tabs.md.
Frame: overflow hidden, radius 14 px, images absolutely stacked, only .is-on visible.
go(i): cancel the running animation, read current scale, animate to .9 with cubic-bezier(.6,0,1,.6) for 260 ms × remaining distance; swap .is-on; animate 1.1 → 1 in 900 ms cubic-bezier(.1,.6,.2,1); rise panel lines (overflow clip spans) translateY(105%) → 0, 650 ms, 70 ms stagger.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
