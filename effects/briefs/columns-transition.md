# Columns transition

> Five columns rise one after another and cover the screen, then keep moving up in the same order like blinds being pulled.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | a cover with column elements, Web Animations or GSAP | fashion, events, portfolios | annnimate.com |

Ready code: [`effects/fx/page-transitions`](../fx/page-transitions/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A fixed cover made of five flex columns (three on phones, because thinner columns stop reading as columns).

## Motion

- Cover: each column rises from translateY(100 %) to 0 in 420 ms, 55 ms after the previous one, from the left.
- Reveal on the new page: they continue upward to -100 % in the same order (520 ms); they do not reverse.
- Titles rise with the columns.

## Options

- column count, colour, duration, enter at

## Accessibility and reduced motion

- Reduced motion: plain navigation.

## Mobile

Three columns under 640 px.

## Performance

- Transforms only on five elements.

## Prompt

```text
Build the "Columns transition" effect for <section> of <site>, following effects/briefs/columns-transition.md.
Cover: display flex; 5 × <i> (3 under 640 px) with the cover colour.
Leave: animate each i translateY(100%) → 0, 420 ms, delay i·55 ms, cubic-bezier(.7,0,.2,1); then navigate.
Arrive: start covered, animate each 0 → translateY(-100%), 520 ms, same stagger, then remove.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
