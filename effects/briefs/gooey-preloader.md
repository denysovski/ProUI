# Gooey preloader

> Blobs swirl in and melt into one disc while a counter steps to 100, then the disc grows over the hero and hands over to the page.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | SVG goo filter (feGaussianBlur + feColorMatrix), Web Animations or GSAP with CustomEase | studios, launches, portfolios with a heavy first screen | annnimate.com |

Ready code: [`effects/fx/gooey-preloader`](../fx/gooey-preloader/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A fixed overlay above the page: a goo layer with four to eight circles, a counter in a corner, the logo above the goo (never inside it), and a disc element that carries the hero photo. The page underneath is fully rendered; the overlay only covers it.

## Motion

- 0 to 1.5 s: blobs travel in on a spiral from different radii and merge in the centre; the goo is strongest while they close in.
- The counter steps 0, 26, 58, 81, 100 in four beats of about 320 ms and rests on each number, on its own clock, not tied to the blobs.
- Merge done: the goo filter is switched off so the disc gets a clean edge; the logo fades in over the disc (300 ms).
- The disc shows the hero photo at its size, then grows in one continuous move (900 ms, cubic-bezier(.7,0,.2,1)) until it covers the screen; the overlay fades (350 ms) and the page entrance starts.
- Wait for `load` and a minimum time (1.2 to 1.8 s) so it never flashes; dispatch an event the page listens to.

## Options

- blob count (4 to 8), goo strength (blur 10 to 18 px, alpha matrix 18 to 24)
- minimum time, reveal duration
- logo, photo, colours

## Accessibility and reduced motion

- The overlay is `aria-hidden`; the page content is in the DOM from the start.
- Reduced motion: no preloader at all, the page shows at once.
- Never longer than about 2.5 s; a returning visitor in the same session skips it (`MO-30`).

## Mobile

Same sequence; the disc is sized in `vmin` so it stays round; counter smaller (40 px).

## Performance

- The SVG filter costs while it runs: switch it off as soon as the blobs merged.
- Lock scrolling only while the overlay is up and restore it on every exit path.

## Prompt

```text
Build the "Gooey preloader" effect for <section> of <site>, following effects/briefs/gooey-preloader.md.
Overlay: fixed, full screen, background = page background. Inside: .goo layer (filter: url(#goo), blur 14, matrix 22 -10) with 6 circles of 9 to 17 vmin.
Animate each circle from a point on a spiral (radius 30 to 40 vmin) to the centre in 1.5 s, all landing together as one 34 vmin disc.
Counter: steps to 100 in four beats (320 ms each), bottom left, tabular numbers, 40 to 110 px.
When the page has loaded and 1.4 s have passed: remove the goo filter, fade the logo in on the disc, grow the disc with the hero photo to cover the screen in 900 ms, fade the overlay out in 350 ms, then fire 'loaded' for the hero entrance.
Reduced motion: skip the overlay. Same session: skip it on the second page view.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
