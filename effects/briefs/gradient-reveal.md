# Gradient reveal

> A soft banded hill rises out of the light page and swells until its dark core fills the screen, carrying the visitor into a dark section.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | 2D canvas (no WebGL), scroll progress | sustainability, wellness, nature brands, a chapter change into a dark section | annnimate.com |

Ready code: [`effects/fx/gradient-reveal`](../fx/gradient-reveal/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A pinned canvas. Every band is the same hill drawn at a smaller scale, so bands are thick at the peak and tight at the base, like a landscape rather than stripes. The colour ramp runs from the page background to the next section's colour.

## Motion

- Scroll grows the hill height and width; its shoulders flatten as it swells.
- A blur grows with the hill (4 → 34 px) so the bands stay blended.
- The peak leans a little toward the pointer and lets go as it fills the screen.
- Height is computed per screen so the core reaches both sides at the same scroll position.
- Optional hand-back: scrolling further sinks the hill and the light page returns.

## Options

- bands (5 to 12), blur, starting width, lean amount, hand-back on or off
- colours from the page background, a middle tone and the dark section

## Accessibility and reduced motion

- The canvas is decorative; the next section is real text.
- Reduced motion: no canvas, the dark section starts directly.

## Mobile

Fewer bands (6), no pointer lean.

## Performance

- Draw only while visible and when progress or lean changed; cap device pixel ratio at 1.5.

## Prompt

```text
Build the "Gradient reveal" effect for <section> of <site>, following effects/briefs/gradient-reveal.md.
Pinned section 260svh with a sticky canvas. draw(t): growth g = smoothstep(t/.8); for b in 0..bands: colour = mix(pageBg → mid → core, b/(bands-1)); hill = cosine bump centred at peakX with height h*(.25+g*2.2)*s and width w*(.45+g*1.4)*(.55+s*.45), s = 1 - .82*b/(bands-1); shoulders flatten with g.
ctx.filter = blur(4 + g*30 px). The next section fades in when t > .82.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
