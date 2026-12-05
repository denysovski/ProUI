# Team roster

> Group chips filter a horizontal slider of same-size people cards; clicking a person fades a dark, blurred panel over their photo with a short profile and links.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Subtle | CSS scroll-snap, a filter transition, details or a button-driven overlay | agencies, clubs, schools, companies with teams | annnimate.com |

No ready code: build it from this brief.

## Structure

A column of group chips (All, Design, Engineering…) and a horizontal scroll-snap row of equal cards: photo, name, role. Each card has a button that opens a profile overlay inside the card: dark tint with backdrop blur, two or three lines, and LinkedIn and X links.

## Motion

- Filtering uses the one filtering transition (`MO-29`): leaving cards fade and drop 14 px, the set swaps, new cards rise 45 ms apart.
- The profile overlay fades in (250 ms) and its lines rise; Escape or the close button hides it.
- The row can be dragged with the pointer and has previous/next buttons.

## Options

- groups, card size, overlay tint

## Accessibility and reduced motion

- Chips are toggle buttons with aria-pressed; the overlay is a disclosure inside the card with focus moved to it.
- Links have accessible names ("Ana on LinkedIn").
- Reduced motion: instant filter and overlay.

## Mobile

Chips become a horizontal scroll row above the slider; cards 78 % wide.

## Performance

- Lazy-load photos beyond the first screen.

## Prompt

```text
Build the "Team roster" effect for <section> of <site>, following effects/briefs/team-roster.md.
Layout: grid 200px 1fr; chips (aria-pressed); slider = ul with display flex, overflow-x auto, scroll-snap-type x mandatory, cards 280 px.
Filter with effects/fx/filter-swap. Card button toggles .is-open on the card: overlay background rgb(0 0 0 / .55) + backdrop-filter blur(10px), lines rise 60 ms apart; Escape closes and returns focus.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
