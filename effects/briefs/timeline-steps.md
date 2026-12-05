# Timeline steps

> A sticky photo frame stays beside the steps; when a step reaches the middle of the screen its photo wipes in along a diagonal.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Subtle | sticky CSS, IntersectionObserver, clip-path transitions | process, how it works, onboarding, product tours | annnimate.com |

Ready code: [`effects/fx/timeline-steps`](../fx/timeline-steps/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

Two columns: a sticky frame with one image per step (each with its own focus point) and the step copy scrolling past.

## Motion

- Scroll only chooses the active step (the step crossing the middle line).
- The photo wipes in on a diagonal edge (polygon clip-path, 900 ms) on its own clock, so it never stops half covered, and settles from scale 1.08.
- Scrolling back reverses faster (500 ms).
- Optional breakout: the last photo grows from its grid place to full bleed, scrubbed by scroll, moved and scaled but never re-cropped.

## Options

- wipe duration, wipe angle, step height, breakout on or off

## Accessibility and reduced motion

- Steps are headings in order; images have alt text.
- Reduced motion: photos swap without the wipe.

## Mobile

Frame on top (42svh, sticky under the header), steps below it with 40svh between them.

## Performance

- One IntersectionObserver with rootMargin -50 % 0; no scroll handler.

## Prompt

```text
Build the "Timeline steps" effect for <section> of <site>, following effects/briefs/timeline-steps.md.
Grid of two columns; .frame { position: sticky; top: calc(50svh - frameHeight/2) } with stacked imgs.
img { clip-path: polygon(0 0,0 0,0 0,0 0) } .is-on { clip-path: polygon(0 0,200% 0,0 200%,0 0) } transition .9 s cubic-bezier(.7,0,.2,1).
IntersectionObserver(rootMargin '-50% 0px -50% 0px') on steps → set active i: imgs j<=i get .is-on, z-index = j.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
