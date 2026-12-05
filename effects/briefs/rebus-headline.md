# Rebus headline

> A headline set like a rebus or festival poster: big words, small photos, icons and one outlined word share centred lines.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | CSS flex-wrap lines, inline images sized in em, optional pop-in | music, events, festivals, playlists, menus, categories, culture sites | festival and playlist posters |

Ready code: [`effects/fx/rebus`](../fx/rebus/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

Several centred lines. Each line mixes heavy uppercase words, image chips (height about 0.78em, rounded 0.1em), small icons (0.7em) and one or two odd words set in an outlined italic or a real script. The words carry the meaning; images are decoration.

## Motion

- Once in view, items pop in one after another (45 ms apart) with a small overshoot.
- Hovering an image chip widens it (aspect ratio 1.45 → 2.2) to show more of the photo.
- No looping motion.

## Options

- font, script font, image chip ratio, icon set, stagger

## Accessibility and reduced motion

- Put the full sentence in `aria-label` when images replace words; images have empty alt.
- Reduced motion: no pop-in, no widening.

## Mobile

Font size clamps down (22 to 40 px); lines wrap naturally and stay centred; keep at least one word per line.

## Performance

- Small image chips: serve 160 px wide images, lazy-load below the fold.

## Prompt

```text
Build the "Rebus headline" effect for <section> of <site>, following effects/briefs/rebus-headline.md.
<h2 class="rebus" aria-label="full sentence">; each line is a flex row (wrap, centre, gap .22em .08em).
Words: 800 weight uppercase, letter-spacing −.035em, size clamp(28px, 6.2vw, 96px). Image chip: inline-block, height .78em, aspect 1.45, radius .1em, object-fit cover. Odd word: italic, transparent fill with a .022em text stroke (or the brand script). Pop-in on intersection, 45 ms stagger.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
