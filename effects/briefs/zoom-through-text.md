# Zoom through text

> A big word grows with the scroll until the camera flies through the gap between two of its letters into the next section.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Immersive | pinned section, transform-origin set to a letter gap, scroll scrub | studio intros, launches, chapter openers | annnimate.com |

Ready code: [`effects/fx/zoom-text`](../fx/zoom-text/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A pinned stage with one word (real text, split into letters for measuring) and the next section stacked behind it, hidden until the fly-through.

## Motion

- Scroll scales the word from 1 to about 80 with a cubic ease (slow start, then a rush).
- The transform origin is the middle of the gap between two chosen letters, so the camera passes through the gap, not a letter.
- When the zoom completes (about 85 %), the next section fades in on its own.

## Options

- which gap, next start, scrub smoothing

## Accessibility and reduced motion

- The word keeps its accessible name (aria-label on the heading); letter spans are aria-hidden.
- Reduced motion: the word, then the next section, no zoom.

## Mobile

Same; pick a gap near the centre of the word.

## Performance

- Huge scales of text are expensive: use a heavy, simple font and `will-change: transform` only while pinned.

## Prompt

```text
Build the "Zoom through text" effect for <section> of <site>, following effects/briefs/zoom-through-text.md.
Split the word into letter spans; measure the gap between letters g and g+1 → transform-origin (x of the gap centre, 55 % of the height).
t = progress; scale = 1 + t³·80. At t ≥ .85 add .is-through (next section opacity 0 → 1 in 600 ms). Recompute the origin on resize with the transform reset.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
