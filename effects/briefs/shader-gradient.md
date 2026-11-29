# Shader gradient background

> A slow, grainy, three-dimensional gradient made from the brand colours, behind one hero.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | ShaderGradient (ruucm/shadergradient) for React or Framer, or a hand-written fragment shader | product launches, apps, music, one hero per site | shadergradient.co |

## Structure

A canvas behind the hero with a plane, sphere or waterplane shape, coloured with two or three brand colours, lit and slightly grainy. Built and tuned in the ShaderGradient editor, then exported as props.

## Motion

- Very slow movement (speed 0.1 to 0.3); the gradient breathes, it does not swirl.
- Optional: colours shift as the user scrolls into the next section.

## Options

- shape: plane, sphere, waterplane
- colours (from the palette, `CL`)
- grain and lighting
- speed

## Accessibility and reduced motion

- Text contrast checked on every part of the gradient.
- Reduced motion: a still image exported from the same settings.

## Mobile

Export a still or a short video for phones when the frame rate drops.

## Performance

- Lazy-load; the first paint is a CSS gradient with the same colours.
- Not a purple-to-blue default (`SL-01`); not behind every section (`SL-02`).

## Prompt

```text
Build the "Shader gradient background" effect for <section> of <site>, following effects/briefs/shader-gradient.md.
Use ShaderGradient (ruucm/shadergradient) for React or Framer, or a hand-written fragment shader. Write it from this description; do not copy demo code from the sites it was seen on.
Content: <real content>. Use the design tokens for colour, type, radius and spacing.
It is the one signature moment of the page: count it against the effect budget (EF-20).
Respect prefers-reduced-motion with the static version, pause it off screen, and clean up on unmount.
```
