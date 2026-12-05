# Image handoff

> The hero is a rounded card; a photo card rises under it, fills the frame, then shrinks into a slot of the next section while its copy arrives.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | sticky section, clip-path inset with round, scroll progress (ScrollTrigger or plain JS) | architecture, hospitality, product stories | annnimate.com |

Ready code: [`effects/fx/image-handoff`](../fx/image-handoff/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A sticky stage with the hero card, a full-screen photo layer, and the next section laid out normally with an empty slot block where the photo should land. The slot decides the landing size on every screen.

## Motion

- 0 to 40 %: the photo window rises from the bottom (top inset H → gap), pushing the seam up; the photo inside zooms 1.25 → 1.06.
- 40 to 55 %: the window grows to full bleed and its corners square off.
- 55 to 95 %: the window shrinks to the slot rectangle; the photo itself stops scaling so the subject stays in frame.
- Past 90 %: the copy on both sides rises in on its own timeline and tucks away when scrolling back.

## Options

- scroll length, radius, gap, landing width

## Accessibility and reduced motion

- The photo has real alt text; the copy is in the DOM.
- Reduced motion: hero, then the photo in its slot, no pinning.

## Mobile

Slot stacks between the two copy blocks; landing width 100 % minus padding.

## Performance

- Only clip-path and transform change per frame; measure the slot on resize, not on every frame if possible.

## Prompt

```text
Build the "Image handoff" effect for <section> of <site>, following effects/briefs/image-handoff.md.
Section 320svh tall, stage sticky 100svh. Layers: hero card (inset 12 px, radius 24 px), photo layer (absolute inset 0, clip-path inset()), next layout with [data-slot].
Progress t: <.4 top inset lerp(H, gap); .4–.55 all insets → 0, radius → 0; >.55 insets → slot rect relative to stage, radius → 14 px.
Inner image scale 1.25 → 1.06 → 1. Copy gets .is-landed after .9. Use an ease-in-out on each phase, scroll-scrubbed without smoothing lag.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
