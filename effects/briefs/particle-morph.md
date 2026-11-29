# Particle morph

> Thousands of particles form one shape, scatter on scroll and reassemble into the next shape.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Immersive | three.js (Points, GPU buffers), GSAP ScrollTrigger, React Three Fiber optional | launches, tech and product reveals, music | igloo.inc |

## Structure

One `Points` object with 50 000 to 150 000 particles. Each target shape (logo, product, word, sphere) is sampled into a position buffer of the same length. A vertex shader mixes between buffers by a progress uniform; noise adds drift.

## Motion

- Scroll drives the progress uniform from shape to shape, pinned for the length of the section.
- Between shapes the particles scatter along curl noise, then pull into the new form.
- The pointer gently pushes nearby particles away (radius about 10 % of the screen), only inside this scene.

## Options

- particle count (desktop and phone)
- list of target shapes
- scatter strength
- colour per shape

## Accessibility and reduced motion

- Each shape has a real caption in HTML that is read in order.
- Reduced motion: show the final shape of each step as a still image.

## Mobile

Use 20 000 particles or fewer and no pointer push; scroll still drives the morph.

## Performance

- All animation in the shader; the CPU only updates one uniform per frame.
- Pause rendering when the section is off screen (`PF-34`).

## Prompt

```text
Build the "Particle morph" effect for <section> of <site>, following effects/briefs/particle-morph.md.
Use three.js (Points, GPU buffers), GSAP ScrollTrigger, React Three Fiber optional. Write it from this description; do not copy demo code from the sites it was seen on.
Content: <real content>. Use the design tokens for colour, type, radius and spacing.
It is the one signature moment of the page: count it against the effect budget (EF-20).
Respect prefers-reduced-motion with the static version, pause it off screen, and clean up on unmount.
```
