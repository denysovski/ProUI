[Colours](README.md) · [Colour Rulebook](../../rules/color/README.md) · [Accessibility Rulebook](../../rules/accessibility/README.md) · [Typography](../typography/README.md)

# Contrast check

**Check the contrast before anyone falls in love with a palette.** A colour scheme that looks calm on a mood board
often fails the moment real text sits on it: grey secondary text on an off-white page, a brand red used for links,
white text on a mid-tone button, thin type on a dark background. Fixing it later means repainting a finished site.
This check runs in the workflow *before* the system step shows anything, so the user only ever chooses between
palettes that already work (`CL-09`, `AX-05`).

## The order

1. **List the pairs, not the colours.** Write down every place text or a control will sit on a colour: body text on
   the page, on cards and on the footer; secondary text; links; the primary button label; text on the accent;
   text over photos; input borders; the focus ring; the selected tab. Each pair with the size and weight it will
   have. A palette of six colours easily makes twenty pairs.
2. **Pick the faces first, then test them in their real weights.** Thin and light weights need more contrast than
   regular ones; a 300-weight sans at 16 px that passes 4.5:1 can still be hard to read. The check takes size and
   weight per pair for this reason (`TY-26`).
3. **Run the check for every theme.** Light and dark are separate palettes and both must pass (`CL-13`, `SL-06`).
4. **Fix the failures by moving lightness, not hue.** Keep the brand hue and chroma, move OKLCH lightness until the
   pair passes; the checker suggests the nearest passing value. Never fix contrast by making text bigger alone, or
   by adding a shadow behind it.
5. **Write the list into `proui/DECISIONS.md`** with every pair, its ratio and the result, then show only passing
   palettes in that step.
6. **Check text on images separately.** Measure the text against the lightest and the darkest part of the image
   area it sits on; if either fails, add a scrim or move the text (`IM` rules).
7. **Check again at the end.** Run the checker on the final CSS and an axe or Lighthouse audit in the browser before
   launch (`AX-16`).

## What passes

WCAG 2.2 AA is the gate. It is the legal standard in most places (the European Accessibility Act points to it).

- **Body text:** at least **4.5:1**.
- **Large text** (24 px and up, or 18.66 px bold and up): at least **3:1**. Aim higher for long headlines.
- **UI parts, icons, input borders, focus rings, the selected state:** at least **3:1** against what is next to them.
- **AAA**, worth aiming for in long reading: 7:1 for text, 4.5:1 for large text.
- **Exempt:** disabled controls, pure decoration and logos. Placeholder text is not exempt when it carries
  information (`AX-05`).

The checker also shows **APCA Lc**, the newer contrast model being developed for WCAG 3. It accounts for size and
weight and is stricter with light text on dark backgrounds and with thin type. It is advice, not a gate: when a pair
passes WCAG but falls short of the APCA advice, prefer a little more contrast, especially for small or thin text.

## The checker

`scripts/proui-contrast.mjs`, no dependencies (Node 18 or newer). It reads hex, `rgb()`, `hsl()`, `oklch()`,
`oklab()` and `var(--token)`, composites semi-transparent colours over their background, and prints the WCAG ratio,
AA and AAA, APCA Lc and, for every failure, the nearest passing colour in hex and OKLCH.

```bash
# one pair: text colour, background
node scripts/proui-contrast.mjs "#6b675e" "#f5f3ee"
node scripts/proui-contrast.mjs "#8f8f8f" "#111111" --size 14 --weight 300

# a palette with named pairs in light and dark (the recommended way)
node scripts/proui-contrast.mjs look/colors/contrast.example.json

# the custom properties of a finished stylesheet (pairs guessed from token names)
node scripts/proui-contrast.mjs src/styles.css

# for tools and CI
node scripts/proui-contrast.mjs contrast.json --json
node scripts/proui-contrast.mjs contrast.json --ci    # exits with 1 when a pair fails AA
```

Example output:

```text
LIGHT
AAA   16.60:1  Body text  (#16140f on #f5f3ee, text)
AA     5.08:1  Secondary text  (#6b675e on #f5f3ee, text)   APCA Lc 71.1 < 90 for 15px/400
FAIL   4.49:1  Link in text  (#e00b0b on #f5f3ee, text)   APCA Lc 64.6 < 75 for 17px/400
      fix: #de0507  oklch(56.7% 0.231 28.9)  → 4.58:1
FAIL   1.46:1  Input border  (#d9d5cc on #ffffff, non-text (UI, icons, borders, focus))
      fix: #98948c  oklch(66.9% 0.013 86.8)  → 3.01:1
```

## The palette file

One JSON file per project, kept next to the design tokens. `themes` holds the colours by role (`CL-04`); `pairs`
lists every combination the site uses. `use` is `body` (default), `ui`, `icon`, `border`, `focus`, `decorative` or
`disabled`. A pair may name `under` for a semi-transparent background (what shows through it).

```json
{
  "themes": {
    "light": { "bg": "#f5f3ee", "text": "#16140f", "muted": "#6b675e", "accent": "#e00b0b", "on-accent": "#ffffff" },
    "dark":  { "bg": "#0d0d0c", "text": "#f2f0ea", "muted": "#9a968c", "accent": "#ff4a3d", "on-accent": "#0d0d0c" }
  },
  "pairs": [
    { "name": "Body text", "fg": "text", "bg": "bg", "size": 17, "weight": 400 },
    { "name": "Secondary text", "fg": "muted", "bg": "bg", "size": 15, "weight": 400 },
    { "name": "Primary button label", "fg": "on-accent", "bg": "accent", "size": 16, "weight": 600 }
  ]
}
```

A full example is [contrast.example.json](contrast.example.json). It fails on purpose in three places (a brand red
used for links, and light input borders in both themes) to show what the checker catches.

## Common failures and their fixes

- **Grey secondary text on off-white.** Darken the grey (OKLCH lightness down) rather than making it bigger.
- **Brand red or orange as link colour.** Use a darker shade of the same hue for text; keep the bright one for
  filled buttons with white or black labels.
- **White on a mid-tone accent.** Either darken the accent or switch the label to near-black; check both.
- **Thin type on dark backgrounds.** Raise the weight one step or the text lightness; APCA will flag it first.
- **Grey text on a coloured surface.** Use a tint of the surface colour instead of grey (`CL-11`).
- **Text over photos.** A scrim or a calm area of the photo, measured at its lightest point.
- **Low-contrast dark mode.** Dark themes need their own checked values, not inverted light ones (`SL-06`).

## Sources

- W3C, [WCAG 2.2: Contrast (Minimum) 1.4.3, Contrast (Enhanced) 1.4.6, Non-text Contrast 1.4.11](https://www.w3.org/TR/WCAG22/).
- Myndex, [APCA (Accessible Perceptual Contrast Algorithm)](https://github.com/Myndex/apca-w3), the model the
  checker's Lc values follow (APCA-W3 0.1.9); the size and weight table is a simplified reading of its guidance.
