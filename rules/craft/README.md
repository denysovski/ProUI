<img src="cover.jpg" alt="Design Craft Rulebook: Small decisions that separate a considered design from a template." width="100%">

[All rulebooks](../README.md) · Prefix `DC` · Design · 15 rules

**Small decisions that separate a considered design from a template.**

```text
Apply the Design Craft Rulebook (DC) to this page.
Review this page against DC-02 to DC-10.
Why does DC-02 matter here?
```

## Do · 14

What a finished, professional site does.

- `DC-02` **Drop labels that repeat the content.** No "Our Services" above three service cards that say so themselves, no "Email:" in front of an address, no text that repeats its heading. Form fields are the exception: they always keep their label (`FO-02`).
- `DC-05` **Use a design system.** Define tokens before building: colour, type scale (about 5–7 sizes), spacing scale (for example 4, 8, 12, 16, 24, 32, 48, 64, 96), radii, shadows, motion durations. A one-off value is a missing token or a mistake.
- `DC-06` **Show the actual product.** Real screenshots, real photos, a video or a live demo of the real thing, never an abstract illustration in its place.
- `DC-07` **Enlarge the main feature.** The most important thing on each page is clearly the biggest. Hierarchy is readable at a glance.
- `DC-10` **Emphasise the CTA.** One primary action per view, visually the strongest element. Secondary actions look secondary.
- `DC-12` **Keep icons consistent.** One set, one stroke width, one corner style, one size grid (16, 20, 24), each icon balanced by eye against the cap height of the text next to it.
- `DC-14` **Inner radius = outer radius − padding.** A card with 20 px radius and 8 px padding holds children with 12 px radius. Nested corners then look concentric.
- `DC-17` **Align by eye, not by pixels.** Optically centre play triangles, arrows and round icons. Nudge icons next to text to sit on the visual centre line.
- `DC-20` **Animate useful feedback.** Animation confirms something happened (added to bag, saved, error). It is never only decoration.
- `DC-21` **One radius scale.** Corners come from a small radius scale (for example 4, 8, 12, 999). Every card, button and input uses it, and nested corners stay concentric (`DC-14`).
- `DC-26` **Shadows fall on open ground, never through houses.** <sub>SOFT</sub> In an architectural or product scene a shadow lands only where something could receive it. Mask the shadow-catching ground inside every footprint, so a shadow stops at the edge of a building instead of showing through it. See-through volumes do not receive shadows, and their sunlit walls must never be brighter than the shade behind them (cap their colour), or a shadow seen through a wall turns into a white patch. Every shadow starts at the foot of what casts it; a gap means the shadow map is stale or biased.
- `DC-27` **Borders in alpha, not grey hex.** Hairlines and dividers use a translucent ink (`rgb(0 0 0 / 0.1)`, `color-mix(in oklch, var(--ink) 12%, transparent)`) instead of a fixed grey, so the same border works on white, on a tinted section, on a photo and in dark mode.
- `DC-28` **Shadows in layers.** When something needs elevation, build its shadow from two or three stacked low-opacity shadows (a tight one for contact, a wider soft one for distance) tinted with the background's hue, not one large grey blur (`PL-09`, `SL-53`).
- `DC-29` **Fade the edges of scrolling rows.** A horizontally scrolling row (carousel, logo strip, tabs) fades out at the edges with a mask (`mask-image: linear-gradient(90deg, transparent, #000 8% 92%, transparent)`) instead of cutting items off hard or adding gradient overlays that fight the background.

## Don't · 1

What never ships.

- `DC-24` **Decoration that competes with content.** No ornament, shape or effect draws the eye before the headline, the product or the action. If people remember the decoration first, remove it. Ornaments, extra gradients and shapes that say nothing go as well.

## Related anti-slop rules

Don'ts from the [Anti-Slop Rulebook](../anti-slop/README.md) that belong to this subject.

- `SL-15` Badges above headlines
- `SL-16` A tiny label above every heading
- `SL-17` Decorative counting
- `SL-18` Squircles everywhere
- `SL-19` Untouched component library
- `SL-20` Over-the-top detailed UI mockups
- `SL-21` Overly detailed diagrams
- `SL-29` Lucide icons everywhere
- `SL-30` Emojis in headings and UI
- `SL-31` Sparkle icons for anything "AI" or "new"
- `SL-32` Code breadcrumbs as decoration
- `SL-33` ASCII art and ASCII animations
- `SL-34` A glow that follows the cursor
- `SL-49` Side-stripe accent borders
- `SL-52` Hard offset shadows by reflex
- `SL-67` Neo-brutalist kit
- `SL-70` Shape-assembled illustrations

## Kept in one place

These numbers said the same as another rule. They still work in prompts and lead to the rule that holds now; check it together with this rulebook.

- `DC-01` → `SL-14` Tags and pills everywhere
- `DC-03` → `SL-23` Italics as decoration
- `DC-04` → `SL-25` Excessive mono fonts
- `DC-08` → `LY-06` Group with spacing
- `DC-09` → `CP-02` Specific beats clever
- `DC-11` → `CL-15` One accent colour, used sparingly
- `DC-13` → `DC-24` Decoration that competes with content
- `DC-15` → `AX-05` Contrast
- `DC-16` → `TY-16` Balance and pretty wrapping
- `DC-18` → `TY-18` Numerals by context
- `DC-19` → `ST-02` Loading state
- `DC-22` → `IX-31` Make what is clickable look clickable
- `DC-23` → `DC-12` Keep icons consistent
- `DC-25` → `DC-05` Use a design system

## How to check

- Squint at each page: one focal point, one primary action.
- List every distinct spacing, radius and colour value in the CSS; anything not a token is a fix.

---

Previous: [Anti-Slop Rulebook](../anti-slop/README.md) · Next: [Typography Rulebook](../typography/README.md)

<sub>Generated from `rulebook.json` by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>
