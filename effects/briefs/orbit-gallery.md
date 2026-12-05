# Orbit gallery

> A ring of soft-shaped photos turns around the headline with scroll; drag to throw it; fast turns stretch the shapes while the photos stay upright and undistorted.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | scroll progress plus Draggable/Inertia (or plain pointer events), springs | portfolios, studios, product collections, events | annnimate.com |

Ready code: [`effects/fx/orbit-gallery`](../fx/orbit-gallery/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A pinned stage with the headline in the centre and 6 to 12 items on an ellipse sized from the viewport and the headline, so photos never cover the copy. Each shape has a fixed, slightly irregular radius so it renders the same everywhere.

## Motion

- Scroll maps to rotation (for example 0.75 turns over the section).
- Drag adds to the scroll rotation and keeps momentum after release (friction 0.95 per frame).
- Speed drives a stretch along the direction of travel through a small spring; when the ring slows, shapes ease back with one slight overshoot.
- The photo inside gets the opposite stretch, so the shape bends but the picture does not.
- Shapes move around the ring but are never rotated: every photo stays upright.

## Options

- count, radius, roundness, flex (stretch strength or off), drag on or off, turns

## Accessibility and reduced motion

- Items are links with alt text; the headline is the section title.
- Reduced motion: no stretch, no momentum; the ring sits still.

## Mobile

The ring runs off the sides of the screen instead of shrinking into the headline.

## Performance

- One rAF loop only while visible; transforms only.

## Prompt

```text
Build the "Orbit gallery" effect for <section> of <site>, following effects/briefs/orbit-gallery.md.
Section 260svh, sticky stage. Each frame: angle = progress·turns·2π + drag; for item i at a = angle + i/n·2π: x = cos(a)·R, y = sin(a)·R·0.62.
Stretch s springs toward min(.35, |Δangle|·6). Item transform: translate(x,y) rotate(tan) scale(1+s, 1-s/2) rotate(-tan); its img gets the inverse scale in the same frame.
Pointer drag adds Δx/300 rad; release keeps velocity with 0.95 friction. Border radius per item fixed from its index.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
