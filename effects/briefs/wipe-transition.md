# Wipe transition

> A coloured panel sweeps in from the left, overtakes the page and carries on out to the right, uncovering the next page close behind it.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Subtle | a cover element with Web Animations or GSAP; View Transitions API for same-document routers | agencies, portfolios, any multi-page site with one transition style | annnimate.com |

Ready code: [`effects/fx/page-transitions`](../fx/page-transitions/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

One fixed cover element above everything, in the brand colour. On a same-origin link click it covers the page, the browser navigates, and the new page starts covered and uncovers. Titles marked for it rise in behind the panel.

## Motion

- Cover: translateX(-100 %) → 0 in about 420 ms, cubic-bezier(.7,0,.2,1), faster than the reveal so it seems to overtake the page.
- Reveal: 0 → translateX(100 %) in about 520 ms on the new page.
- Titles rise line by line starting at 25 % of the reveal ("enter at").
- Total under 900 ms (`MO-11`).

## Options

- panel colour
- duration, enter at

## Accessibility and reduced motion

- Only same-origin links without modifier keys, `target`, `download` or hash-only changes; focus goes to the main heading of the new page.
- Reduced motion: plain navigation.
- Back/forward cache: remove a leftover cover on `pageshow`.

## Mobile

Same; the panel is full width.

## Performance

- One element and transforms only.
- Prefetch the next page on hover or pointerdown so the cover never waits (`IN-15`).

## Prompt

```text
Build the "Wipe transition" effect for <section> of <site>, following effects/briefs/wipe-transition.md.
On click of an internal link: prevent default, append a fixed full-screen panel in --cover colour, animate translateX(-100%) → 0 (420 ms), set a sessionStorage flag, navigate.
On the next page: if the flag is set, start with the panel covering, animate 0 → translateX(100%) (520 ms), remove it, and rise titles ([data-title] spans translateY(105%) → 0, 70 ms stagger, starting 25 % in).
Skip modified clicks, new tabs, downloads and hash links; clean up on pageshow.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
