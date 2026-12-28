[References](README.md) · [Latest 150 pins](pins.md) · [Buttons](buttons.md) · [Swiss modern](swiss-modern.md) · [Lexington study](lexington.md)

# The modern look

**What the best current website designs share, written as decisions an agent can follow.** Distilled from the
latest 150 pins of the `web-design` board, 58 Lexington templates, the nine reference designs in
[swiss-modern.md](swiss-modern.md), unanim.studio and the Dribbble glassmorphism tag (December 2026).
The rules that enforce it are linked in brackets.

## The look in one paragraph

A real photograph carries the page. Type is one clean grotesk in two weights, set large and tight for one
short promise and small and calm for everything else. The layout is a strict grid with a lot of air, text
pushed to edges in small blocks. Colour comes from the photo plus one accent. Proof floats on the photo in
small cards. Buttons are pills. Motion is slow, eased and rare. Nothing exists only to look clever.

## Layout

- **Inset hero card.** The hero photo sits in a rounded card 8 to 16 px from the window edge, with the
  navigation inside the card. It reads as premium and frames the photo (pins 4, 15, 24, 30, 60, 78, 85, 99).
- **One giant word.** A wordmark or a single word across the full width, often behind or cropped by the
  subject, in the same family as the body, heavy or regular. Use it once per site (`EF-20`).
- **Swiss order.** 12 columns, text in columns 1 to 5 or 8 to 12, never centred blocks of paragraph text.
  Small labels carry information (a category, a place, a year), not decoration (`SL-16`).
- **Big numbers as content.** Stats rows (50+, 100+, $3.5M), prices, years: set large,
  with a short label beneath, instead of icons.
- **Rhythm.** 120 to 160 px between sections on desktop, 72 to 96 px on phones ([pages/landing/ANATOMY.md](../../pages/landing/ANATOMY.md)).
- **Edge to edge or inset, never both on one page.** Pick full-bleed photography (Lexington Coleman) or
  inset rounded panels (Sandstone, Vanta) and keep it.

## Gradients that look expensive

Most gradients in good designs are not "gradients": they are light. Use them for one of these jobs only
([Gradients Rulebook](../../rules/gradients/README.md)):

- **Sky and atmosphere**: the photo's own sky continues into the page: a vertical fade from the photo colour to the page background over 30 to 40 % of the hero · Where: under hero photos, behind headlines on landscapes
- **Legibility**: a dark scrim from 0 % to 55 % black over the bottom third of a photo, never a flat overlay on the whole image · Where: text on photos
- **A soft light field**: two or three large radial gradients in close hues, blurred, on a dark or light ground (`GR-07`) · Where: one hero or one closing section
- **Depth on surfaces**: a top highlight on glass and cards: white 22 % to 0 over the top 40 % · Where: glass panels, buttons on photos
- **Transition**: a banded hill or sky that carries the eye into the next section ([gradient reveal](../../motion/effects/fx/gradient-reveal/)) · Where: one chapter change

Make them better:

- **Interpolate in OKLCH** (`linear-gradient(in oklch, …)`) so midpoints do not turn grey or muddy (`GR-18`).
- **Close hues.** Stay within about 40 degrees of hue (forest to lime, sky to pale blue). Rainbow is a tell (`SL-01`).
- **Few stops, long ramps.** Two or three stops over a large distance; add 2 to 4 % noise against banding (`GR-08`).
- **From the palette.** Every stop is a token (`GR-04`); the dark end of a section gradient is the next section's background.
- **Never** on every button, behind body text, in headings as rainbow text, or animated behind text (`GR-15`, `EF-14`, `SL-28`).

## Buttons

Pills, two sizes, one primary per view, and an arrow chip for the main action. The full reference with code
and states is [buttons.md](buttons.md); open [buttons.html](buttons.html) to see them.

## Fonts

- **One family, two weights** (400 and 500 or 600). Size and colour make the hierarchy, not five weights.
- Good free choices: Inter Tight, Inter, Geist, Hanken Grotesk, Familjen Grotesk, Manrope, Onest; from Fontshare:
  Switzer, Satoshi, General Sans. Paid and worth it: Neue Montreal, Saans, Söhne, ABC Diatype
  ([typography](../typography/README.md)).
- Display headlines tight: letter spacing -0.03 to -0.05 em, line height 0.9 to 1.0. Body 16 to 18 px, line height
  1.45 to 1.6, spacing 0.
- A serif accent word works on editorial and wellness sites (pin 54), upright and one per page at most (`SL-23`);
  never mix two display families.
- Uppercase for short headlines (two to five words) and small labels only, tracked +0.02 to +0.06 em when small.

## Text and captions

- **Hierarchy in three steps:** one big headline, one support sentence at about 40 % of its size, small labels
  and captions at 12 to 14 px. Skip the middle sizes.
- **Short lines.** Body text 45 to 70 characters; support sentences under 120 characters.
- **Captions belong to the thing.** Project name and year under the image, left aligned to its edge, 8 to 12 px
  away, in the small size. Facts in ruled rows (label left, value right) instead of paragraphs.
- **Push text to edges.** Headline bottom left of the hero, details bottom right; do not float text in the middle
  of an empty area unless it is the only thing on screen.

## How much text

- **Hero headline**: 3 to 8
- **Hero support**: one sentence, 12 to 25
- **Section headline**: 2 to 7
- **Section body**: 25 to 60, or a list of 3 to 5 facts
- **Card**: a title and one line
- **Whole landing page**: 400 to 900 words; long-form pages (services, case studies, guides) can run 1 000 to 2 500 for SEO

Cut every sentence that repeats the headline, every adjective that could describe any company, and every
label that the layout already makes clear (`SL-79`, `SL-80`).

## UX and UI quality

- One action per view; the second action is a text link.
- Every control answers on press within 100 ms (`IN-01`); forms validate inline and keep input.
- Dropdowns and dialogs stay inside the window and above all content (`IX-29`).
- Real states: hover, focus, pressed, loading, empty, error ([States](../../rules/states/README.md), `IX-01`).
- Tap targets 44 px; nothing important on hover only.
- Proof next to the action: rating, logos, a number (`PS-01`).

## Animation quality

- Ease out for entrances (`cubic-bezier(.2,.8,.2,1)`), ease in-out for moves (`cubic-bezier(.7,0,.2,1)`), springs
  only for things the finger moves.
- 200 to 300 ms for UI, 600 to 900 ms for reveals, under 900 ms for page transitions (`IN-24`).
- Things rise 16 to 24 px and fade, once. Images settle from scale 1.06 to 1. No bounce on text.
- One signature moment per page; everything else quiet (`EF-20`). Ready pieces: [motion/effects/fx](../../motion/effects/fx/README.md).

## Glass, used well

Glass works over photos, video and strong colour, for small floating things: a navigation pill, a booking card,
a rating badge. Tint it until text passes 4.5:1, add a hairline border and a top highlight, keep one or two per
screen, and give it a solid fallback ([glass](../../motion/effects/fx/glass/), [brief](../../motion/effects/briefs/glassmorphism.md)).

## Optimisation

- Hero photo: AVIF or WebP, 1600 to 2400 px wide, `fetchpriority="high"`, never lazy; everything below lazy.
- Fonts: two files (woff2, subset), `font-display: swap`, preload the display weight.
- Animate only transform, opacity, clip-path and filter; pause canvas and video off screen.
- Budget: LCP under 2.5 s on 4G, CLS under 0.1, INP under 200 ms ([Performance Rulebook](../../rules/performance/README.md)).
