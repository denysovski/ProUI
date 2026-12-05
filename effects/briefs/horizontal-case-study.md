# Horizontal case study

> Scrolling down pins the section and walks sideways through a magazine-style strip of a project: intro, stills of different sizes, a chapter note and a closing quote.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | pinned section, scroll-scrubbed translateX, clip-path wipes, SplitText or line spans | case studies, campaigns, product stories | annnimate.com |

Ready code: [`effects/fx/horizontal-case`](../fx/horizontal-case/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A track of panels hung from a shared top line: text panels and image panels with their own height and aspect ratio. A counter and a hairline show progress.

## Motion

- Vertical scroll moves the track left (scrub).
- As a panel enters, its image wipes up into its frame and settles from a soft zoom; its text rises line by line. Each panel reveals once.
- Images drift slower than the strip (parallax, a few percent).
- Counter and hairline update with progress.

## Options

- parallax, duration, scrub, reveal once on or off

## Accessibility and reduced motion

- Content is in reading order in the DOM; the strip is just a transform.
- Reduced motion and phones: a normal vertical column with the same reveals.

## Mobile

Stacks into a vertical column under 760 px.

## Performance

- Section height from panel count; transforms only; reveal with class toggles.

## Prompt

```text
Build the "Horizontal case study" effect for <section> of <site>, following effects/briefs/horizontal-case-study.md.
Section height = max(250, panels·55) svh, sticky stage, flex track width max-content.
On scroll: t = progress; track translateX(-t·(scrollWidth − innerWidth)); for each panel with left < 85 % of the screen add .is-in (figure clip-path inset(100% 0 0 0) → inset(0) 1 s; img scale 1.12 → 1; lines rise 70 ms apart); img translateX by −6 %·(panel centre offset).
Counter = index of the last revealed panel; hairline scaleX = t.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
