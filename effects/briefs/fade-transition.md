# Fade transition

> A clean cross-fade with no cover and no dip: the old page stays solid while the new one fades in over it.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Subtle | View Transitions API, one CSS rule | any site; the safest default | annnimate.com |

Ready code: [`effects/fx/page-transitions`](../fx/page-transitions/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

Two snapshots. The browser default fades both pages at once, so the midpoint shows two half-transparent pages and the screen darkens; this keeps the old page opaque.

## Motion

- Old page: no animation (stays opaque).
- New page: opacity 0 → 1 over 400 to 600 ms with `mix-blend-mode: normal`.
- Titles rise with the fade.

## Options

- duration, enter at

## Accessibility and reduced motion

- Reduced motion: none.

## Mobile

Same.

## Performance

- The cheapest transition there is.

## Prompt

```text
Build the "Fade transition" effect for <section> of <site>, following effects/briefs/fade-transition.md.
@view-transition { navigation: auto; }
html[data-vt="fade"]::view-transition-old(root) { animation: none }
html[data-vt="fade"]::view-transition-new(root) { animation: in .5s ease both; mix-blend-mode: normal } @keyframes in { from { opacity: 0 } }
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
