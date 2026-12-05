# Portrait ring

> A full-screen roster of black-and-white portraits on a big ring: scroll or click turns the next person into the top slot, in colour, while the name and background change.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | pinned section, stepped scroll, CSS transitions | team pages, athletes, speakers, artists | annnimate.com |

Ready code: [`effects/fx/dial`](../fx/dial/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

The same ring as the year dial with the active slot at 12 o'clock: round portraits, an outline ring on the top slot, the name above, and a background photo layer that cuts to the person's context.

## Motion

- Each step rotates the next portrait into the top slot (elastic landing).
- The outline closes around the leaving portrait and opens around the arriving one.
- The arriving portrait goes from grayscale to colour (600 ms).
- The name swaps; the background photo cuts over.

## Options

- trigger (scroll or click), step, duration

## Accessibility and reduced motion

- Portraits have the person's name as alt text; the name is in a live region.
- Reduced motion: instant swap.

## Mobile

Smaller portraits; the ring centre sits below the screen so the top arc is visible.

## Performance

- Preload the next background image.

## Prompt

```text
Build the "Portrait ring" effect for <section> of <site>, following effects/briefs/portrait-ring.md.
Use the dial with data-mode="portrait": ring top 22 %, active angle −π/2, portraits round with filter grayscale(1); .is-active gets filter none and outline 1.5 px with 8 px offset.
On each step: rotate the ring, counter-rotate items, set the name, swap the background <img> (opacity .18).
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
