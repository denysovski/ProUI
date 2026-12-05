# Alternating timeline

> A centre line draws down with the scroll; when its head reaches an entry, the text rises on one side and the photo opens on the other.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Subtle | scroll position for the line only, IntersectionObserver or ScrollTrigger callbacks for entries | company history, process, roadmaps, case-study chapters | annnimate.com |

Ready code: [`effects/fx/alternating-timeline`](../fx/alternating-timeline/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

An ordered list. Each entry: text block, media block and a dot on the line. Entries alternate sides. The line, dots, text and photos all read their state from the line head, so they stay in sync.

## Motion

- The line head is scrubbed by scroll (scaleY of a 1 px line).
- When the head passes an entry: the dot grows into a ring (spring), the text rises 24 px with an 80 ms stagger, the photo opens with clip-path from the top over 1 s and settles from scale 1.12.
- Each reveal runs on its own clock, so its feel does not depend on scroll speed.
- Scrolling back up reverses each entry faster (350 ms).

## Options

- draw point (where on screen the head sits), duration, stagger, which side starts

## Accessibility and reduced motion

- A real `<ol>` with headings; dots are decorative.
- Reduced motion: everything visible, the line full length.

## Mobile

One column, the line on the left, the photo under its text; photos open only when their whole frame is on screen.

## Performance

- One scroll handler with rAF; class toggles do the rest in CSS.

## Prompt

```text
Build the "Alternating timeline" effect for <section> of <site>, following effects/briefs/alternating-timeline.md.
<ol class="timeline"> with <li> entries (text + figure). A 1 px line at 50 % with a head element scaleY = clamp((innerHeight*0.6 - listTop)/listHeight).
For each entry: on = headY >= entry centre - 25 % of its height. Toggle .is-on / .is-back; CSS does the reveals (text rise .8 s, clip-path inset(0 0 100% 0) → inset(0) 1 s cubic-bezier(.7,0,.2,1), dot scale 1.9 with a spring).
Under 760 px: single column, line at 8 px.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
