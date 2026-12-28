# Colour schemes

> A method for building a website palette that fits the subject, stays accessible and has a clear accent, plus starter palettes for each feel from the intake. Starters are a starting point: shift hue and chroma toward the brand before using one.

[Blueprints](README.md) · [Colour Rulebook](../../rules/color/README.md) · [Gradients Rulebook](../../rules/gradients/README.md) · [Type pairing](type-pairing.md)

## The method

- **Start from the subject**: collect colours that already belong to it: the logo, the product, the photography, the place, the material. A bakery's crust, a forest's greens, a law firm's ink and paper · Rules: `CL-03`
- **Pick a strategy**: **monochrome + accent** (one hue for everything, one accent for actions), **analogous** (neighbouring hues, calm), **complementary** (two opposite hues, energetic, one dominates), **neutral + signal** (greys tinted toward the brand, one strong accent) · Rules: `CL-01`
- **Decide light or dark**: from the feel and the use: long reading and trust lean light; products, night, cinema and luxury can lean dark. Say why · Rules: `CL-02`
- **Split 60-30-10**: **60 %** dominant (background and large areas), **30 %** secondary (surfaces, sections, navigation, imagery), **10 %** accent (buttons, links, focus, highlights). The accent stays rare so it keeps pointing at the action · Rules: `CL-15`
- **Name roles**: `bg`, `surface`, `text`, `text-muted`, `border`, `accent`, `on-accent`, plus `success`, `warning`, `danger`, `focus`. Components use roles, never raw values · Rules: `CL-04`, `CL-17`
- **Build in OKLCH**: keep hue and chroma, step lightness for ramps (50 to 950). Tint neutrals with a little of the brand hue (chroma 0.005 to 0.02) · Rules: `CL-05`, `CL-06`
- **Keep it small**: one dominant, one secondary, one accent, two or three neutrals, then state colours. Five to seven in total · Rules: `CL-07`
- **Check contrast**: body text 4.5:1 or more (aim for 7:1), large text and UI parts 3:1, button text on the accent 4.5:1. List them for both themes before building · Rules: `CL-09`
- **Design the other theme**: dark mode is a new palette: lower chroma, lighter surfaces for elevation, no pure black under pure white · Rules: `CL-12`

## Reading the feel

- **Classic**: Lightness: light background, deep text · Chroma: low, one deep accent · Hue direction: navy, ink, oxblood, forest
- **Modern**: Lightness: either; strong contrast · Chroma: neutrals near zero, one vivid accent · Hue direction: from the product; avoid purple-to-blue by default (`SL-01`)
- **Old-school**: Lightness: dark terminal or cream paper · Chroma: high on one hue · Hue direction: phosphor green, amber, print red and blue
- **Editorial**: Lightness: warm paper, near-black ink · Chroma: very low, one print accent · Hue direction: red, ultramarine, ochre
- **Minimal**: Lightness: white or near-white · Chroma: almost none · Hue direction: the accent can be the text colour
- **Playful**: Lightness: light, tinted · Chroma: high, two hues at most · Hue direction: warm and saturated, one dominates
- **Luxury**: Lightness: very dark or stone · Chroma: low · Hue direction: warm neutrals, brass, deep green

## Starter palettes

All pairs below were checked: text on background, muted text on background, and button text on the accent.

- **Classic and trustworthy**: Fits: law, finance, clinics, public bodies · Background: `#f9f6f1` · Surface: `#efebe2` · Text: `#122032` · Muted text: `#4a5666` · Accent: `#164781` · On accent: `#faf8f5` · Contrast (text / muted / button): 15.3 / 6.9 / 8.7
- **Modern dark**: Fits: SaaS, developer tools, agencies · Background: `#0b0d11` · Surface: `#16181d` · Text: `#eceff2` · Muted text: `#9fa5ae` · Accent: `#6fda75` · On accent: `#091509` · Contrast (text / muted / button): 16.8 / 7.8 / 10.6
- **Modern light**: Fits: products, startups, services · Background: `#f9fafc` · Surface: `#edf0f4` · Text: `#161b24` · Muted text: `#585e69` · Accent: `#cc2a1b` · On accent: `#fffbfa` · Contrast (text / muted / button): 16.6 / 6.3 / 5.2
- **Editorial**: Fits: magazines, writers, cultural venues · Background: `#f6f2e5` · Surface: `#ebe4d4` · Text: `#1a1512` · Muted text: `#5c534d` · Accent: `#af2b25` · On accent: `#f8f5ee` · Contrast (text / muted / button): 16.1 / 6.7 / 6.0
- **Luxury**: Fits: hotels, jewellery, high-end services · Background: `#0d0b09` · Surface: `#191512` · Text: `#ece7df` · Muted text: `#a49d94` · Accent: `#d3aa64` · On accent: `#130e0b` · Contrast (text / muted / button): 16.0 / 7.4 / 8.8
- **Playful**: Fits: kids, food, events, consumer apps · Background: `#faf5e3` · Surface: `#f2e8c3` · Text: `#221c3c` · Muted text: `#55516f` · Accent: `#c91b86` · On accent: `#fff9fd` · Contrast (text / muted / button): 14.9 / 6.9 / 5.1
- **Old-school terminal**: Fits: retro, developer, games · Background: `#09120b` · Surface: `#101f13` · Text: `#95f198` · Muted text: `#70a971` · Accent: `#f7b83d` · On accent: `#09120b` · Contrast (text / muted / button): 13.9 / 6.9 / 10.8
- **Minimal**: Fits: portfolios, architecture, galleries · Background: `#fcfcfc` · Surface: `#f0f2f4` · Text: `#101214` · Muted text: `#616366` · Accent: `#101214` · On accent: `#fcfcfc` · Contrast (text / muted / button): 18.3 / 5.8 / 18.3
- **Nature and local**: Fits: farms, gardens, outdoor, local trades · Background: `#f4f6ee` · Surface: `#e5eadc` · Text: `#132717` · Muted text: `#4c5d4f` · Accent: `#236436` · On accent: `#f7faf2` · Contrast (text / muted / button): 14.5 / 6.5 / 6.7
- **Health and care**: Fits: clinics, therapy, care services · Background: `#f4fafa` · Surface: `#e6f1f2` · Text: `#11242d` · Muted text: `#4d5e66` · Accent: `#007373` · On accent: `#f8fdfd` · Contrast (text / muted / button): 15.1 / 6.4 / 5.5

As CSS variables (two examples; the rest follow the same pattern):

```css
/* Modern dark */
:root {
  --bg: oklch(16.0% 0.008 260);
  --surface: oklch(21.0% 0.01 260);
  --text: oklch(95.0% 0.005 260);
  --text-muted: oklch(72.0% 0.015 260);
  --accent: oklch(80.0% 0.17 145);
  --on-accent: oklch(18.0% 0.03 145);
}

/* Editorial */
:root {
  --bg: oklch(96.0% 0.018 90);
  --surface: oklch(92.0% 0.022 88);
  --text: oklch(20.0% 0.01 60);
  --text-muted: oklch(45.0% 0.015 60);
  --accent: oklch(50.0% 0.17 28);
  --on-accent: oklch(97.0% 0.01 90);
}
```

## Palettes measured on real sites

Colours read from the computed styles of live sites in November 2026 (`look/inspiration/site-studies/`). They show
what "luxurious, not garish" looks like in practice: warm grounds, deep inks, one accent. Use them as proof
that a combination works, then shift the hue toward the brand (`CL-22`); never copy a brand's palette whole.

- **warm dark, technical**: Ground: `rgb(21,20,20)` · Ink: cream `rgb(255,251,245)` · Secondary text: ink at 60 % · Accent: orange `rgb(255,94,31)` · Seen on: Cloudflare
- **warm light, calm**: Ground: off-white `rgb(247,246,244)` · Ink: `rgb(12,10,8)` · Secondary text: ink at 60 % · Accent: none, ink buttons · Seen on: Rox
- **paper and electric**: Ground: paper `rgb(242,241,236)` · Ink: `rgb(16,15,15)` · Secondary text: ink at 55 % · Accent: blue `rgb(0,0,255)`, hero only · Seen on: Agentcard
- **cream editorial**: Ground: cream `rgb(250,244,235)` · Ink: near-black · Secondary text: ink at 66 % · Accent: black video hero · Seen on: Taxi Studio
- **ivory and earth**: Ground: ivory `rgb(249,250,240)` · Ink: brown `rgb(74,24,9)` · Secondary text: brown at 60 % · Accent: coral `rgb(255,131,94)` · Seen on: Heron
- **white and deep green**: Ground: white · Ink: near-black · Secondary text: ink at 60 % · Accent: green `rgb(11,116,67)` with mint text `rgb(217,255,224)` · Seen on: Fruitful
- **white and lime**: Ground: white · Ink: near-black · Secondary text: ink at 55 % · Accent: lime pill · Seen on: Ramp design
- **near-black product**: Ground: `rgb(10,10,10)` · Ink: white · Secondary text: white at 55 % · Accent: none, white pills · Seen on: xAI, X Money

What they share: no pure `#fff` grounds on the warm sites and no pure `#000` text anywhere; secondary text is
the ink at lower opacity, not a separate grey; the accent appears on the primary action and almost nowhere
else; a saturated field is used once, in the hero, if at all.

## Avoid

- Garish colour: neon on neon, rainbow gradients, saturated backgrounds behind long text (`CL-23`).

- Picking colours before the strategy and the reason (`CL-01`).
- Several saturated accents in one view (`CL-20`); the accent on large backgrounds.
- Grey text on coloured backgrounds (`CL-11`); colour as the only signal (`CL-10`).
- Demo colours from a component library left in place (`SL-19`, `EF-03`).

## Tools

Palette and contrast tools are listed in [code/toolkit/design-tools.md](../../code/toolkit/design-tools.md): OKLCH pickers,
contrast checkers and palette generators. Gradients come from the palette ([code/recipes/gradients.md](../../code/recipes/gradients.md)).
