# 3D tunnel vision

> The page flies forward through a tunnel whose walls are made of the content: project images, words or grid lines.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Immersive | Canvas 2D (see `effects/fx/tunnel/`) or three.js for textured walls, GSAP ScrollTrigger | agencies, portfolios, launches, chapter openers | offbrand.studio, outpacestudios.com |

## Structure

A pinned section with a canvas. The tunnel is drawn as rings or squares at increasing depth projected to the centre; images or labels sit on the walls. Scroll moves the camera along the tunnel; the exit opens into the next section.

## Motion

- Scroll moves the camera forward; rings nearer than the camera are recycled to the far end, so the tunnel never ends while pinned.
- Walls carry project images that grow and pass the viewer; the one closest to the centre can be clicked.
- At the end, the last ring opens to full screen and becomes the next section's background.

## Options

- shape: round or square
- wall content: images, words, grid lines
- speed per 100 px of scroll
- colour and fog distance

## Accessibility and reduced motion

- Projects in the tunnel also exist as a normal list below it for keyboard and screen readers.
- Reduced motion: a still frame of the tunnel and the list.

## Mobile

Shorter pin and fewer wall images (12 or less). The plain-canvas version in `effects/fx/tunnel/` runs well on phones.

## Performance

- Draw only what is inside the view; reuse image bitmaps; cap the pixel ratio.
- Stop drawing when the section is not pinned or not visible.

## Prompt

```text
Build the "3D tunnel vision" effect for <section> of <site>, following effects/briefs/canvas-tunnel.md.
Use Canvas 2D (see `effects/fx/tunnel/`) or three.js for textured walls, GSAP ScrollTrigger. Write it from this description; do not copy demo code from the sites it was seen on.
Content: <real content>. Use the design tokens for colour, type, radius and spacing.
It is the one signature moment of the page: count it against the effect budget (EF-20).
Respect prefers-reduced-motion with the static version, pause it off screen, and clean up on unmount.
```
