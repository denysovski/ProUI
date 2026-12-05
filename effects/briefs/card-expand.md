# Card expand

> The next section arrives as an inset dark card and squares its corners as it reaches full width; its headline rises on its own at the end.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | sticky section, clip-path inset with round mapped 1:1 to scroll | chapter changes, dark feature sections, footers | annnimate.com |

Ready code: [`effects/fx/card-expand`](../fx/card-expand/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

The next section is full width from the start; only its clip edges animate (inset from the sides and top, rounded top corners). The content inside stays put: the card opens around the headline and photo instead of scaling them.

## Motion

- Scroll maps 1:1 to the clip (light smoothing only; an eased mapping makes the card lag behind the finger).
- Start: inset 24 to 48 px on the sides, radius 32 px at the top; end: inset 0, radius 0.
- The photo inside settles slightly (scale 1.06 → 1) so the card does not feel flat.
- Near full width the headline rises on its own timeline; scrolling back it drops away faster than it rose.

## Options

- start inset, start radius, scroll length

## Accessibility and reduced motion

- Real section content, not an image.
- Reduced motion: a normal full-width section.

## Mobile

Smaller start inset (12 px).

## Performance

- clip-path only; no layout changes.

## Prompt

```text
Build the "Card expand" effect for <section> of <site>, following effects/briefs/card-expand.md.
Section with a sticky inner; clip-path: inset(var(--top) var(--side) 0 var(--side) round var(--r) var(--r) 0 0) where side = lerp(40px, 0, t), r = lerp(32px, 0, t), t = scroll progress over 100svh (scrubbed 1:1).
At t > .9 add .is-open: headline lines translateY(105%) → 0 (700 ms); remove it below .85 with a 300 ms exit.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
