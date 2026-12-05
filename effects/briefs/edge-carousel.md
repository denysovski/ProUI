# Edge carousel

> Discs drift in a row and never get cut at the screen edge: near the edge they smear into a streak, with a thin coloured rim.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Immersive | three.js or OGL: render the row to a texture, a post-process shader bends the edges; GSAP for drift and drag | product ranges, records, flavours, avatars | annnimate.com |

No ready code: build it from this brief.

## Structure

A row of round images rendered once into an offscreen texture, then drawn full width through a fragment shader that compresses the outer band of the screen. The real items are an HTML list (links with names) on top or below for accessibility.

## Motion

- The row drifts slowly on its own; drag or page scroll slides it, with momentum.
- In the outer edge band (about 12 to 18 % of the width on each side) the shader squeezes the texture toward the edge, so a disc that reaches the edge thins into a streak instead of being cut; an entering disc grows out of a streak.
- One offset copy shows only in the overhang as a thin blue rim (not a full RGB split).
- Hover pauses the drift.

## Options

- edge band width, rim strength, centre disc size
- drift speed, scroll sensitivity, pause on hover

## Accessibility and reduced motion

- The canvas is decorative; the items are a real list of links.
- Reduced motion: no drift, a static row that scrolls by swipe.
- Without WebGL: a plain scroll-snap row with faded edges ([scroll fade](../fx/scroll-fade/)).

## Mobile

Narrower edge band (10 %), touch drag, no hover pause.

## Performance

- Re-render the row texture only when items change or the size changes; per frame only the offset uniform changes.
- Pause when off screen.

## Prompt

```text
Build the "Edge carousel" effect for <section> of <site>, following effects/briefs/edge-carousel.md.
Render the disc row into a WebGLRenderTarget (or a 2D canvas used as a texture) once.
Full-screen quad shader: uv.x in the outer 15 % on each side is remapped with a smooth power curve so content compresses toward the edge; add the row offset uniform for drift and drag.
Rim: sample the texture again with a small x offset and add it only where the main sample is transparent, tinted with the accent.
Drift 20 px/s, drag with inertia, page scroll adds offset. Accessible list of the same items in HTML. Fallback: scroll-snap row.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
