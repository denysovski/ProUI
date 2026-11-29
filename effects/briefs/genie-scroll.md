# Genie scroll

> A section shrinks into a point and pinches like the macOS genie effect while the next section takes over.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | GSAP ScrollTrigger, CSS clip-path or a WebGL plane for the true curve (see `effects/fx/genie-scroll/`) | chapter changes, product reveals, the end of a story section | joshpuckett.me, jhey.dev |

## Structure

Two stacked sections. The leaving section is pinned; its content is clipped by a polygon whose top edge stays wide while the bottom narrows to a point, then the whole shape slides down into that point.

## Motion

- First half of the scroll: the bottom of the section pinches toward the centre (clip-path polygon), corners round.
- Second half: the pinched shape is pulled down and scaled to nothing toward a target (a dock icon, a button, the next heading).
- The next section is revealed underneath at full size.

## Options

- target point
- pinch curve (linear or eased)
- duration in viewport heights

## Accessibility and reduced motion

- Content order in the DOM stays normal; only the visual transform changes.
- Reduced motion: a simple cross-fade between sections.

## Mobile

Works with touch scrolling; use the clip-path version, not WebGL.

## Performance

- Animate clip-path and transform only; no layout properties.
- One genie per page at most.

## Prompt

```text
Build the "Genie scroll" effect for <section> of <site>, following effects/briefs/genie-scroll.md.
Use GSAP ScrollTrigger, CSS clip-path or a WebGL plane for the true curve (see `effects/fx/genie-scroll/`). Write it from this description; do not copy demo code from the sites it was seen on.
Content: <real content>. Use the design tokens for colour, type, radius and spacing.
It is the one signature moment of the page: count it against the effect budget (EF-20).
Respect prefers-reduced-motion with the static version, pause it off screen, and clean up on unmount.
```
