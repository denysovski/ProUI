# Products that orbit and swap

> Products circle around the hero; picking one swaps it into the centre with its name and price.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | GSAP, Flip plugin, or Motion layout animations | drinks, cosmetics, small product ranges, menus | manayerbamate.com |

## Structure

A centre stage for the current product and three to eight smaller products on a circle or arc around it. Each small product is a button.

## Motion

- The ring turns slowly when idle; hovering stops it.
- Clicking a product flies it into the centre (shared-element transition) while the current one returns to its place on the ring.
- Name, flavour and price change with a short crossfade.

## Options

- ring shape and radius
- idle speed
- which details change on swap

## Accessibility and reduced motion

- Each product is a real button with its name; arrow keys move through the ring.
- Reduced motion: products swap with a crossfade, no flight.

## Mobile

The ring becomes a horizontal swipe row under the centre product.

## Performance

- Transform and opacity only; images preloaded at the centre size.

## Prompt

```text
Build the "Products that orbit and swap" effect for <section> of <site>, following effects/briefs/orbit-swap.md.
Use GSAP, Flip plugin, or Motion layout animations. Write it from this description; do not copy demo code from the sites it was seen on.
Content: <real content>. Use the design tokens for colour, type, radius and spacing.
It is the one signature moment of the page: count it against the effect budget (EF-20).
Respect prefers-reduced-motion with the static version, pause it off screen, and clean up on unmount.
```
