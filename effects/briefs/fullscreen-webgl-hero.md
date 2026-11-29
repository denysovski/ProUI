# Full-screen interface hero

> A full-screen WebGL scene that is the brand's interface itself: light moves over a material, the headline sits in it, and the scene reacts to scroll.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Immersive | React Three Fiber, drei, a custom shader or ShaderGradient | design studios, product companies, flagship launches | metalab.com |

## Structure

A fixed canvas covering the first screen with one material (glass, fabric, liquid, light through blinds). The headline, navigation and button are HTML on top. Scroll fades and moves the scene as the content starts.

## Motion

- The scene moves slowly on its own (a 10 to 20 s loop), never distracting from the headline.
- Scroll tilts the camera and dims the scene over the first 100 vh.
- The pointer can bend the light a little in the hero only.

## Options

- material and palette from the brand
- loop speed
- scroll range

## Accessibility and reduced motion

- Text contrast checked on the brightest frame of the loop (`AX`).
- Reduced motion: one still frame as an image.

## Mobile

Render at a lower resolution, or show a still or a short video loop on phones.

## Performance

- The first paint is an image of the scene; the canvas fades in after load.
- Pause when hidden; cap the pixel ratio at 1.5 (`PF-34`).

## Prompt

```text
Build the "Full-screen interface hero" effect for <section> of <site>, following effects/briefs/fullscreen-webgl-hero.md.
Use React Three Fiber, drei, a custom shader or ShaderGradient. Write it from this description; do not copy demo code from the sites it was seen on.
Content: <real content>. Use the design tokens for colour, type, radius and spacing.
It is the one signature moment of the page: count it against the effect budget (EF-20).
Respect prefers-reduced-motion with the static version, pause it off screen, and clean up on unmount.
```
