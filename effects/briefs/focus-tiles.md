# Focus tiles

> Small magnifier tiles hop across a playing video, landing on the most detailed spots, each with a reading and a thin line to the previous tile.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Immersive | three.js or raw WebGL: one shader draws the video, tiles, frames and lines | tech, AI, science, sports analysis heroes | annnimate.com |

No ready code: build it from this brief.

## Structure

A video texture on a full-screen quad. A fragment shader draws up to 12 tiles: each samples the video at its centre with a zoom factor, draws a 1 px frame and a label, and a line to the previous tile. Positions come from a small JS loop.

## Motion

- A focus point picks a new spot every 0.5 s and glides there; before a tile opens, sample 4 to 6 nearby points and keep the one with the most detail (highest local contrast).
- A new tile every 0.2 s: it opens from its centre and grows into its zoom; at 12 tiles the oldest shrinks back into its centre.
- A tile the focus passes over zooms in slightly.
- Pointer mode: the focus follows the cursor instead.

## Options

- tile size, zoom, max tiles, line opacity, labels on or off, follow random or pointer

## Accessibility and reduced motion

- Decorative; the video has a text alternative or captions if it carries meaning.
- Reduced motion: the plain video, paused, with a play button.
- No WebGL or a video without CORS: the plain video.

## Mobile

Fewer tiles (6) and no labels.

## Performance

- Everything in one draw call so tiles never lag behind the video.
- Detail sampling on a 64 px downscaled frame every 0.2 s, not per pixel.

## Prompt

```text
Build the "Focus tiles" effect for <section> of <site>, following effects/briefs/focus-tiles.md.
Video → texture (crossOrigin anonymous). Uniforms: tiles[12] (x, y, size, zoom, age), focus point, line opacity.
Fragment: for each tile, if the pixel is inside, sample video at tile centre + (uv - centre)/zoom; draw a 1 px frame; lines as distance-to-segment < 0.5 px.
JS: every 200 ms pick the most detailed of 5 candidates around the focus (contrast on a 64 px canvas copy), push a tile, retire the oldest after 12. Fallback: plain <video>.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
