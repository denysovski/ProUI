# Fluid simulation under the pointer

> The hero photo or wordmark ripples like a liquid where the pointer moves, then settles back to a sharp image.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Immersive | three.js or OGL, a WebGL fluid solver (stable fluids), React Three Fiber optional | athlete, music and fashion heroes, one per site | landonorris.com |

## Structure

A full-bleed canvas behind the real hero text. The image is a texture; a low-resolution velocity and dye field (128 to 256 px) is advected every frame and used to displace the texture coordinates. The headline and button stay as HTML above the canvas.

## Motion

- Pointer movement injects velocity into the field with a soft brush, so the image smears and folds in the direction of the stroke.
- The field decays each frame: after about one second without input the image is sharp again.
- A slow idle swirl can run when the pointer is outside the hero, very faint.

## Options

- brush size and strength
- decay time (0.6 to 1.5 s)
- resolution of the simulation
- colour shift on the dye (off by default)

## Accessibility and reduced motion

- The canvas is `aria-hidden`; the hero text is real text in the page.
- Reduced motion: show the still image, no simulation.
- Never on working UI; this is not a cursor glow on cards (`SL-34`), it is the hero image itself.

## Mobile

Touch drags work the same; no hover state is needed. On low-end phones, show the still image (check `navigator.hardwareConcurrency` and the frame time of the first second).

## Performance

- Render the simulation at quarter resolution, cap the pixel ratio at 1.5, pause it when the hero leaves the screen (`PF-34`).
- Load the WebGL code after the hero image has painted; the image is the LCP, not the canvas.

## Prompt

```text
Build the "Fluid simulation under the pointer" effect for <section> of <site>, following effects/briefs/fluid-cursor-hero.md.
Use three.js or OGL, a WebGL fluid solver (stable fluids), React Three Fiber optional. Write it from this description; do not copy demo code from the sites it was seen on.
Content: <real content>. Use the design tokens for colour, type, radius and spacing.
It is the one signature moment of the page: count it against the effect budget (EF-20).
Respect prefers-reduced-motion with the static version, pause it off screen, and clean up on unmount.
```
