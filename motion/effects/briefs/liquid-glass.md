# Liquid glass panel

> A navigation bar, button or card that bends the content behind it like Apple's liquid glass: refraction at the edges, a soft highlight, a little chromatic fringe.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

- **Modern**: Tools: liquidGL (naughtyduk/liquidGL), liquid-glass-js (dashersw), liquid-glass-react (rdev) or an SVG displacement filter · Use in: floating navigation, media controls, one hero card over a photo · Seen on: apple.com (iOS 26 design language)

**The real thing:** [`real-glass`](../fx/real-glass/) bends light and needs no library; the guide is [Making real glass](../../../code/toolkit/glass.md).

## Structure

The glass element sits over a real photo or video. A displacement map bends what is behind it near the edges; the centre stays clear and readable. Text on the glass keeps its own contrast.

## Motion

- The highlight moves a little with scroll or tilt; the refraction follows the content moving behind it.
- On press, the panel squashes slightly and springs back (`IN-02`).

## Options

- refraction strength
- edge width
- chromatic aberration (0 to small)
- blur behind the centre

## Accessibility and reduced motion

- Text on the glass passes 4.5:1 against the brightest content behind it; add a tint when it does not.
- Reduced transparency (`prefers-reduced-transparency`): solid panel.

## Mobile

Safari and Firefox support SVG displacement only partly; fall back to `backdrop-filter: blur()` with a tint.

## Performance

- One or two glass elements per screen, only over imagery (`SL-04`).
- WebGL versions snapshot the page: re-snapshot only on resize.

## Prompt

```text
Build the "Liquid glass panel" effect for <section> of <site>, following motion/effects/briefs/liquid-glass.md.
Use motion/effects/fx/real-glass (WebGL over known pictures, an SVG filter over living pages); liquidGL, liquid-glass-js or liquid-glass-react only when the user names them. Write it from this description; do not copy demo code from the sites it was seen on.
Content: <real content>. Use the design tokens for colour, type, radius and spacing.
It is the one signature moment of the page: count it against the effect budget (EF-20).
Respect prefers-reduced-motion with the static version, pause it off screen, and clean up on unmount.
```
