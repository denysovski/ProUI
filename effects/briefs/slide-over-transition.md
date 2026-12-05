# Slide over transition

> The next page slides up over the current one, which sinks, dims and drifts up behind it, so the two read as a stack.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Subtle | View Transitions API with CSS keyframes | apps, documentation, product sites, any site that wants a calm transition | annnimate.com |

Ready code: [`effects/fx/page-transitions`](../fx/page-transitions/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

Two snapshots, no cover. The titles of the new page start rising while the slide is still settling.

## Motion

- New page: translateY(100 %) → 0.
- Old page: translateY(-6 %), scale 0.94, brightness 0.55.
- About 800 ms, cubic-bezier(.7,0,.2,1); titles start at 25 %.

## Options

- duration, enter at

## Accessibility and reduced motion

- Reduced motion: none.

## Mobile

Same.

## Performance

- Snapshots only.

## Prompt

```text
Build the "Slide over transition" effect for <section> of <site>, following effects/briefs/slide-over-transition.md.
html[data-vt="slide"]::view-transition-old(root) { animation: sink .8s cubic-bezier(.7,0,.2,1) both } @keyframes sink { to { transform: translateY(-6%) scale(.94); filter: brightness(.55) } }
::view-transition-new(root) { animation: rise .8s cubic-bezier(.7,0,.2,1) both } @keyframes rise { from { transform: translateY(100%) } }
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
