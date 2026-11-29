# Liquid chrome logo

> The brand mark rendered as flowing liquid metal: reflections run along its edges and it ripples when touched.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | paper-design liquid-logo (open source), Paper Shaders, or a custom WebGL shader | brand reveals, launch pages, loaders, one hero mark | paper.design, Framer "Liquid Metal Logo" |

## Structure

The logo as an SVG or a high-resolution PNG becomes a mask; a shader computes a distance field from its edges and runs a metallic gradient and noise along it. The real logo stays in the page as text or an `<img>` with alt text.

## Motion

- Reflections flow slowly along the shape in a loop.
- Pointer or touch adds a ripple at the contact point that fades in about a second.

## Options

- metal colour: chrome, gold, tinted
- flow speed
- edge sharpness
- dispersion (colour fringe)

## Accessibility and reduced motion

- The animated mark is decorative; the accessible name stays on the real logo element.
- Reduced motion: a still chrome rendering.

## Mobile

Render smaller and skip the ripple on phones if the frame rate drops.

## Performance

- Process the logo once and cache the distance field.
- One chrome mark per page, never on body text.

## Prompt

```text
Build the "Liquid chrome logo" effect for <section> of <site>, following effects/briefs/liquid-metal-logo.md.
Use paper-design liquid-logo (open source), Paper Shaders, or a custom WebGL shader. Write it from this description; do not copy demo code from the sites it was seen on.
Content: <real content>. Use the design tokens for colour, type, radius and spacing.
It is the one signature moment of the page: count it against the effect budget (EF-20).
Respect prefers-reduced-motion with the static version, pause it off screen, and clean up on unmount.
```
