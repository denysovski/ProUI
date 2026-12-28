# Style keywords

Named styles I can use in a prompt to say exactly what a site should look like. Each one is a ready set of
palette, type, layout, imagery and motion, built from my Pinterest board (`PINS.md`) and my own projects.

## How to use

- Name one **base style**: `Build a site for a ceramics studio in EDITORIAL CREAM.`
- Add **modifiers** if needed: `BLACK COAL + MEGA TYPE + DITHER GRAIN, maximal.`
- Keywords are case-insensitive; the short id (`black-coal`) works too.
- ProUI still applies. Each style lists the soft ProUI rules it switches on deliberately; everything else stays.
- If a style conflicts with the project's own brand, the brand wins and the style fills the gaps.

## Overview

- `BLACK COAL`: Near-black monochrome with one hot accent. Streetwear, studios, nightlife, tech brands with attitude.
- `RED SIGNAL`: BLACK COAL with red as a second voice: black, white and one saturated red used in blocks, not just details.
- `EDITORIAL CREAM`: Warm, quiet and expensive. Architecture, interiors, hospitality, wellness, culture.
- `GALLERY CLASSIC`: Museum and art-world feel: classical paintings, engravings, archive material treated with modern layout.
- `POSTER COLLAGE`: Maximalist print energy: collage, torn paper, stickers, halftone, overlapping type. Events, music, fashion drops, youth brands.
- `SWISS MINIMAL`: Strict grid, lots of white, small precise type. Studios, portfolios, architecture offices, consultancies.
- `FRAMER`: The look of the best Framer and studio sites: one grotesk in two weights, full-bleed photos, springs and layout animations, 80 ready sections. Also triggered by "Framer Motion" or "component page". See [framer/](framer/README.md).
- `MODERN SWISS`: The current premium look: real photography in inset rounded cards, one giant wordmark interacting with the subject, two-tone statements, glass proof chips, pill buttons with an arrow chip, a strict grid with lots of air. Real estate, architecture, energy, travel, sport, studios. See [look/references/swiss-modern.md](../references/swiss-modern.md).
- `QUIET STUDIO`: The clean studio look: soft grey canvas, white rounded panels, small text, big calm numbers, real photos. Studios, property, consultancies, services. See [look/references/quiet-components.md](../references/quiet-components.md).
- `EMBER GLASS`: Feels like: a light behind ribbed glass, deep red, white type · Good for: health, sport, energy, launches
- `MEGA TYPE`: The headline is the image: one or two words so big they run off the edges. Can be combined with any palette.
- `LIGHT BEAM`: Dark tech and SaaS where the product sits in a beam or glow of light in the brand colour.
- `VOID PARTICLES`: Particle and point-cloud typography on black: generative, techy, music or AI brands.
- `CHROME OBJECT`: One glossy 3D centrepiece: chrome, glass or iridescent material on a dark or neutral stage.
- `DITHER GRAIN`: Pixel dither, halftone, noise and ASCII textures on images and type. Digital-craft, music, culture, developer brands.
- `NOIR PORTRAIT`: Photo-led fashion and personal brands: large moody portraits, black and white or cold-graded, minimal type.
- `CONCRETE LIME`: Architectural brutalism with maximal type: white paper, ink, hairlines, one acid lime, a 3D white-clay model. Architecture, engineering, real estate, design studios.
- `PRODUCT CLEAN`: Light, precise product and app UI: dashboards, fintech, booking, mobile apps.
- `PLAYFUL POP`: Bright, illustrated and friendly. Kids, food, pets, community products.

## Modifiers

- `MAXIMAL`: more layers, bigger type, denser grids, collage and texture allowed, more motion moments
- `MINIMAL`: fewer elements, more white space, one image per screen, motion reduced to fades
- `DARK` / `LIGHT`: forces the base style into a dark or warm-light palette
- `WARM` / `COLD`: shifts neutrals to cream and stone, or to blue-grey and steel
- `STILL` / `CALM` / `KINETIC`: motion level: none, slow and subtle, or scroll-driven and expressive
- `MONO`: removes the accent colour completely
- `REBUS`: adds one rebus headline (words, inline photos, icons, an outlined word) as the page's signature moment; built from `motion/effects/fx/rebus/`
- `ACCENT <colour>`: replaces the default accent, for example `ACCENT cobalt`

## MODERN SWISS

Keyword: `MODERN SWISS` or `modern-swiss`

The current premium look, distilled from the latest 150 pins and nine chosen reference designs
([look/references/swiss-modern.md](../references/swiss-modern.md), [look/references/modern-look.md](../references/modern-look.md)).

- **Palette:** page #F3F2EE or #FFFFFF, ink #111111, greys #6E6E6E and #BDBDBD, photos bring the colour; one accent used once per view (lime #C8F169, orange #F26A1B or forest #1F5F3A)
- **Type:** One grotesk in two weights (Inter Tight, Neue Montreal, Switzer, Saans); display 300 to 500, tracking -0.04 em; uppercase only for short statements; two-tone sentences (ink, then grey)
- **Layout and imagery:** Full-bleed daylight photography of real places, often in an inset rounded hero card; one giant wordmark behind or around the subject; small glass or white proof cards on photos; scattered photos with two-line captions; ruled lists; big-number stats rows
- **Motion:** Lines rise once, photos settle from 1.06, the wordmark drifts slightly with scroll; one signature moment per page ([motion/effects/fx](../../motion/effects/fx/README.md))
- **ProUI rules it allows:** SL-26 (caps labels) for meta text in corners; glass only over photos (SL-04)
- **Avoid:** illustrations and 3D blobs, more than one accent, gradients that are not light, serif display faces
- **Prompt:** `Use ProUI. Build <site> for <a real estate, energy or travel brand> in MODERN SWISS: full-bleed daylight photo in an inset rounded card, one giant wordmark behind the subject, two-tone statements, one lime or orange accent used once per view. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157835625520/) · [2](https://cz.pinterest.com/pin/661255157835618565/) · [3](https://cz.pinterest.com/pin/661255157835585321/) · [4](https://cz.pinterest.com/pin/661255157835584876/) · [5](https://cz.pinterest.com/pin/661255157835605630/) · [6](https://cz.pinterest.com/pin/661255157835582177/) · [7](https://cz.pinterest.com/pin/661255157835584898/) · [8](https://cz.pinterest.com/pin/661255157835585022/) · [9](https://cz.pinterest.com/pin/661255157835584937/) · [10](https://cz.pinterest.com/pin/661255157835586596/)

## QUIET STUDIO

Keyword: `QUIET STUDIO` or `quiet-studio`

The clean studio look: soft grey canvas, white rounded panels, small text, big calm numbers, real photos. Built from
the components in [look/references/quiet-components.md](../references/quiet-components.md) and
[look/references/components.css](../references/components.css).

- **Palette:** canvas #F2F2F0, panel #FFFFFF, soft panel #F7F7F5, ink #141414, grey #5F5F5C (checked 5.7:1), hairline ink at 10 %; photos bring the colour; usually no accent, the black pill button is it
- **Type:** one grotesk (Inter Tight, Neue Montreal, Switzer) at 400 to 500; labels 12 to 14 px, statements 26 to 44 px in two tones, numbers 30 to 48 px light; no uppercase headings
- **Layout and imagery:** inset photo hero with a giant wordmark and a glass card; centred statement; tall nearly empty service cards; stat rows in a panel; editorial intro with a captioned photo grid; photo feature cards; process on glass; 100 to 160 px of canvas between sections; radii 24, 16, 10 px and pills
- **Motion:** photos settle from 1.04, panels rise a few pixels, process steps advance; nothing loops
- **ProUI rules it allows:** small 12 px meta text for labels and captions only; glass only over photos (SL-04)
- **Avoid:** borders between sections, alternating colour bands, more than one filled button per view, chips on every card, decorative numbers, bold headings
- **Prompt:** `Use ProUI. Build <site> for <a studio or a service business> in QUIET STUDIO: soft grey canvas, white panels, one grotesk at 400 to 500, light big numbers, captioned photo grid, the black pill as the only filled button. Main action: <action>.`

## EMBER GLASS

Keyword: `EMBER GLASS` or `ember-glass`

One light glowing behind ribbed glass, frosted panels, white type. Hot, bodily, without a stock photo. Studied on
[Pelmatech](../inspiration/site-studies/pelmatech.md), ready as [health.html](../../pages/landing/templates/health.html).

- **Palette:** field #210204 to #7D0A10, light #CF1F14 to #FF8A1C, core #FFD043 under a tenth of the area, text #FFF4EE, one white button; a calm section in #F8EDE5. Another hue keeps the same order from nearly black to bright
- **Type:** one grotesk at 400 (Host Grotesk, Neue Montreal), headline 7 to 8 % of the width, tracking −4.5 %; body 17 to 18 px
- **Layout and imagery:** full-screen hero with an empty middle, frosted bar, a card with real times or data on the right, headline bottom left, button bottom right, five short facts in the last row; below it one light section, then dark again
- **Motion:** the glow drifts slowly behind the ribs, headline lines rise, the card comes from the right; nothing else moves
- **ProUI rules it allows:** glass over the picture (SL-04), one signature gradient (GR-02, GR-23)
- **Avoid:** glow behind paragraphs, a yellow core behind white text, grey glass, neon outlines, more than two glowing sections
- **Prompt:** `Use ProUI. Build <site> for <a health, sport or energy brand> in EMBER GLASS: a glow behind ribbed glass in <hue>, frosted bar and one frosted card with <real data>, light headline bottom left, one white button, five facts under it, one light section below. Main action: <action>.`

## BLACK COAL

Keyword: `BLACK COAL` or `black-coal`

Near-black monochrome with one hot accent. Streetwear, studios, nightlife, tech brands with attitude.

- **Palette:** background #0B0B0C, surface #151517, line #26262A, text #EDEDED, muted #8C8C90, one accent (default #FF3B1F)
- **Type:** Heavy condensed or wide grotesk, uppercase display (Clash Display, Cabinet Grotesk); neutral text face (General Sans, Switzer); mono only for codes and prices
- **Layout and imagery:** Full-bleed black and white photography, product grids on black, hairline dividers, tight small labels in the corners
- **Motion:** Slow reveals, hard cuts between sections, hover that inverts black and white
- **ProUI rules it allows:** SL-26 (caps labels) allowed
- **Avoid:** glows, purple, gradients, soft rounded cards
- **Prompt:** `Use ProUI. Build <site> for <a streetwear label, a club or a photographer> in BLACK COAL: near-black ground, black and white full-bleed photos, uppercase condensed headline, hairlines, one hot accent, hover that inverts. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157834990238/) · [2](https://cz.pinterest.com/pin/661255157834990229/) · [3](https://cz.pinterest.com/pin/661255157834990227/) · [4](https://cz.pinterest.com/pin/661255157830862801/) · [5](https://cz.pinterest.com/pin/661255157830862776/) · [6](https://cz.pinterest.com/pin/661255157830829028/) · [7](https://cz.pinterest.com/pin/661255157830829022/) · [8](https://cz.pinterest.com/pin/661255157830828953/) · [9](https://cz.pinterest.com/pin/661255157830828836/) · [10](https://cz.pinterest.com/pin/661255157830828820/) · [11](https://cz.pinterest.com/pin/661255157830828668/) · [12](https://cz.pinterest.com/pin/661255157830272313/)

## RED SIGNAL

Keyword: `RED SIGNAL` or `red-signal`

BLACK COAL with red as a second voice: black, white and one saturated red used in blocks, not just details.

- **Palette:** black #0A0A0A, white #F4F2EE, red #E3170A (blocks and type), grey #7A7A7A
- **Type:** Bold condensed grotesk, some words set huge in red; serif never
- **Layout and imagery:** Red panels and stripes, poster grids, cut-out photos, numbers and dates as graphics
- **Motion:** Snappy wipes in red, text that slides in from a mask
- **ProUI rules it allows:** SL-26 allowed
- **Avoid:** more than one accent colour, pastel tones
- **Prompt:** `Use ProUI. Build <site> for <an event, a studio or a sports brand> in RED SIGNAL: black, off-white and one saturated red in whole blocks, bold condensed type with single words huge in red, red wipes between sections. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157834990234/) · [2](https://cz.pinterest.com/pin/661255157830862786/) · [3](https://cz.pinterest.com/pin/661255157830829030/) · [4](https://cz.pinterest.com/pin/661255157830828973/) · [5](https://cz.pinterest.com/pin/661255157830828970/) · [6](https://cz.pinterest.com/pin/661255157830828850/) · [7](https://cz.pinterest.com/pin/661255157830828843/) · [8](https://cz.pinterest.com/pin/661255157830897331/) · [9](https://cz.pinterest.com/pin/661255157830897330/) · [10](https://cz.pinterest.com/pin/661255157830897336/)

## EDITORIAL CREAM

Keyword: `EDITORIAL CREAM` or `editorial-cream`

Warm, quiet and expensive. Architecture, interiors, hospitality, wellness, culture.

- **Palette:** cream #F2EEE6, stone #E4DED3, sage #C9CEC1, ink #1F1D1A, muted #6E6A62; accent optional (terracotta #B5552E or deep blue #23396B)
- **Type:** High-contrast upright serif for headlines (Boska, Gambetta, Erode); calm grotesk for text (Switzer, General Sans); small caps for labels
- **Layout and imagery:** Large landscape and building photography, wide margins, narrow text columns, asymmetric two-column layouts
- **Motion:** Slow fades, gentle parallax on photos, nothing bouncy
- **ProUI rules it allows:** SL-27 (periods in titles) allowed as voice
- **Avoid:** neon, glow, dense UI, emojis
- **Prompt:** `Use ProUI. Build <site> for <an architect, a hotel or a wellness house> in EDITORIAL CREAM: cream and stone, upright high-contrast serif headlines, narrow text columns, wide landscape photos, slow fades. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157834109160/) · [2](https://cz.pinterest.com/pin/661255157834109157/) · [3](https://cz.pinterest.com/pin/661255157834109156/) · [4](https://cz.pinterest.com/pin/661255157833963460/) · [5](https://cz.pinterest.com/pin/661255157833963306/) · [6](https://cz.pinterest.com/pin/661255157833959154/) · [7](https://cz.pinterest.com/pin/661255157833959043/) · [8](https://cz.pinterest.com/pin/661255157833959038/) · [9](https://cz.pinterest.com/pin/661255157832821721/) · [10](https://cz.pinterest.com/pin/661255157832487251/) · [11](https://cz.pinterest.com/pin/661255157832478917/) · [12](https://cz.pinterest.com/pin/661255157830869123/)

## GALLERY CLASSIC

Keyword: `GALLERY CLASSIC` or `gallery-classic`

Museum and art-world feel: classical paintings, engravings, archive material treated with modern layout.

- **Palette:** paper #EFEBE3, ink #1A1A1A, oxblood #6B1E1E or gold #A88A4A as accent
- **Type:** Classical serif display (Boska, Gambetta), small grotesk captions, large numerals for dates and statistics
- **Layout and imagery:** Artwork shown big with captions like a catalogue, timelines, index lists, big statistics
- **Motion:** Slow zoom on artworks, page-turn style transitions
- **ProUI rules it allows:** none extra. Catalogue entries get titles and dates, never 01 / 02 numbering (SL-17)
- **Avoid:** tech gradients, stock icons
- **Prompt:** `Use ProUI. Build <site> for <a museum, a gallery or an archive> in GALLERY CLASSIC: public-domain paintings or engravings shown large, thin rules, quiet captions, much empty wall around each picture. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157834108993/) · [2](https://cz.pinterest.com/pin/661255157833959131/) · [3](https://cz.pinterest.com/pin/661255157833959055/) · [4](https://cz.pinterest.com/pin/661255157833929521/) · [5](https://cz.pinterest.com/pin/661255157833925231/) · [6](https://cz.pinterest.com/pin/661255157832938354/) · [7](https://cz.pinterest.com/pin/661255157832935757/) · [8](https://cz.pinterest.com/pin/661255157832643244/) · [9](https://cz.pinterest.com/pin/661255157832442269/) · [10](https://cz.pinterest.com/pin/661255157831044861/)

## POSTER COLLAGE

Keyword: `POSTER COLLAGE` or `poster-collage`

Maximalist print energy: collage, torn paper, stickers, halftone, overlapping type. Events, music, fashion drops, youth brands.

- **Palette:** paper white #F5F3EE, black, plus one or two loud accents (red #E3170A, pink #FF4FA3 or acid #C8FF2E)
- **Type:** Mixed display faces on purpose (grotesk plus a blackletter or stencil), giant numbers, rotated labels
- **Layout and imagery:** Layered collage, cut-out photos, stickers, halftone textures, rule lines, dense poster grids
- **Motion:** Stop-motion style steps, sticker pop-ins, marquee strips
- **ProUI rules it allows:** SL-08 (grain/halftone), SL-14 (stickers/pills), SL-26 allowed
- **Avoid:** clean SaaS components, glassmorphism
- **Prompt:** `Use ProUI. Build <site> for <a festival, a band or a fashion drop> in POSTER COLLAGE: cut-out photos, torn paper, halftone, overlapping type, one poster-like first screen; text blocks stay plain and readable. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157834109112/) · [2](https://cz.pinterest.com/pin/661255157834109009/) · [3](https://cz.pinterest.com/pin/661255157833963346/) · [4](https://cz.pinterest.com/pin/661255157833963319/) · [5](https://cz.pinterest.com/pin/661255157833959068/) · [6](https://cz.pinterest.com/pin/661255157833925301/) · [7](https://cz.pinterest.com/pin/661255157833921414/) · [8](https://cz.pinterest.com/pin/661255157832938350/) · [9](https://cz.pinterest.com/pin/661255157832938315/) · [10](https://cz.pinterest.com/pin/661255157832927450/) · [11](https://cz.pinterest.com/pin/661255157830897336/)

## SWISS MINIMAL

Keyword: `SWISS MINIMAL` or `swiss-minimal`

Strict grid, lots of white, small precise type. Studios, portfolios, architecture offices, consultancies.

- **Palette:** white #FAFAF8, ink #111111, grey #9A9A9A, one accent used once (signal orange #FF5A1F or blue #2B4BFF)
- **Type:** One grotesk family only (Switzer, General Sans), sizes from a strict scale, left aligned
- **Layout and imagery:** 12-column grid, small text blocks, images aligned to the grid, generous empty fields
- **Motion:** Almost none: fades and underline animations
- **ProUI rules it allows:** none extra. Order comes from the grid, never from 01 / 02 numbering (SL-17)
- **Avoid:** decoration of any kind, shadows, gradients
- **Prompt:** `Use ProUI. Build <site> for <an architecture office or a consultancy> in SWISS MINIMAL: a strict 12-column grid, one grotesk, small precise type, much white, no decoration, one image per screen. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157835225657/) · [2](https://cz.pinterest.com/pin/661255157834109158/) · [3](https://cz.pinterest.com/pin/661255157833921283/) · [4](https://cz.pinterest.com/pin/661255157833921277/) · [5](https://cz.pinterest.com/pin/661255157832487251/) · [6](https://cz.pinterest.com/pin/661255157832487239/) · [7](https://cz.pinterest.com/pin/661255157830869170/) · [8](https://cz.pinterest.com/pin/661255157830869167/)

## MEGA TYPE

Keyword: `MEGA TYPE` or `mega-type`

The headline is the image: one or two words so big they run off the edges. Can be combined with any palette.

- **Palette:** follows the base style; usually black or white with one accent
- **Type:** Very large display (12 to 25 vw), tight tracking, cropped at the viewport edges, often uppercase
- **Layout and imagery:** Word as the hero, a single image overlapping the letters, small text tucked into corners
- **Motion:** Letters that slide or scale on scroll, masked reveals
- **ProUI rules it allows:** SL-62 (tight tracking) allowed on display sizes only
- **Avoid:** more than one mega headline per screen
- **Prompt:** `Use ProUI. Build <site> for <a launch or a campaign page> in MEGA TYPE: one or two words so large that they run off the edges, one photo that meets them, everything else small and calm. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157835225661/) · [2](https://cz.pinterest.com/pin/661255157834990234/) · [3](https://cz.pinterest.com/pin/661255157834990229/) · [4](https://cz.pinterest.com/pin/661255157833963461/) · [5](https://cz.pinterest.com/pin/661255157833910534/) · [6](https://cz.pinterest.com/pin/661255157833910450/) · [7](https://cz.pinterest.com/pin/661255157833910417/) · [8](https://cz.pinterest.com/pin/661255157832938340/) · [9](https://cz.pinterest.com/pin/661255157831026003/) · [10](https://cz.pinterest.com/pin/661255157830935503/)

## LIGHT BEAM

Keyword: `LIGHT BEAM` or `light-beam`

Dark tech and SaaS where the product sits in a beam or glow of light in the brand colour.

- **Palette:** black #07080A, surface #111318, line #1E222A, text #E8EAED, light source in brand colour (orange #FF6A00 or blue #2F6BFF)
- **Type:** Clean grotesk (Satoshi, General Sans), mono for code and data
- **Layout and imagery:** Product UI shown big inside the light, code snippets, sparse feature rows (not three cards)
- **Motion:** Light that slowly breathes, UI parts that assemble on scroll
- **ProUI rules it allows:** SL-02 allowed for the one light source
- **Avoid:** purple-blue gradient, orbs everywhere, three feature cards
- **Prompt:** `Use ProUI. Build <site> for <a SaaS or developer product> in LIGHT BEAM: near-black ground, the real product screenshot standing in one beam of the brand colour, thin borders, no other light on the page. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157834990239/) · [2](https://cz.pinterest.com/pin/661255157833963403/) · [3](https://cz.pinterest.com/pin/661255157833959143/) · [4](https://cz.pinterest.com/pin/661255157833921301/) · [5](https://cz.pinterest.com/pin/661255157833910494/) · [6](https://cz.pinterest.com/pin/661255157832478885/) · [7](https://cz.pinterest.com/pin/661255157831008818/) · [8](https://cz.pinterest.com/pin/661255157830925098/) · [9](https://cz.pinterest.com/pin/661255157830925093/) · [10](https://cz.pinterest.com/pin/661255157830869219/)

## VOID PARTICLES

Keyword: `VOID PARTICLES` or `void-particles`

Particle and point-cloud typography on black: generative, techy, music or AI brands.

- **Palette:** black #000000, one neon colour for particles (acid #C8FF2E or teal #2EF2C8), white text
- **Type:** Wide grotesk display formed or overlaid by particles, small mono labels
- **Layout and imagery:** One particle object or word as the hero, everything else very quiet
- **Motion:** Particles that drift and react to the cursor, with a static fallback
- **ProUI rules it allows:** SL-34 (cursor reaction) allowed for the hero only
- **Avoid:** more than one particle system per page
- **Prompt:** `Use ProUI. Build <site> for <an AI, music or generative brand> in VOID PARTICLES: the brand name formed from particles on black, drawn only while visible, with a still picture for reduced motion. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157833921424/) · [2](https://cz.pinterest.com/pin/661255157833921420/) · [3](https://cz.pinterest.com/pin/661255157833921419/) · [4](https://cz.pinterest.com/pin/661255157833921418/) · [5](https://cz.pinterest.com/pin/661255157833921415/) · [6](https://cz.pinterest.com/pin/661255157832643331/) · [7](https://cz.pinterest.com/pin/661255157832643324/) · [8](https://cz.pinterest.com/pin/661255157832487243/)

## CHROME OBJECT

Keyword: `CHROME OBJECT` or `chrome-object`

One glossy 3D centrepiece: chrome, glass or iridescent material on a dark or neutral stage.

- **Palette:** dark stage #0C0C0E or neutral #E9E9EA, object colours come from reflections; one accent for UI
- **Type:** Neutral grotesk, medium sizes; the object is the display element
- **Layout and imagery:** Object centred or off-centre with generous space, short text, one CTA
- **Motion:** Slow rotation, soft hover tilt, light sweeps over the surface
- **ProUI rules it allows:** none
- **Avoid:** multiple 3D objects, objects as wallpaper
- **Prompt:** `Use ProUI. Build <site> for <a product or studio launch> in CHROME OBJECT: one chrome or glass object on a neutral stage, turning slowly with scroll, short text, a poster image before it loads. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157835225656/) · [2](https://cz.pinterest.com/pin/661255157834108985/) · [3](https://cz.pinterest.com/pin/661255157833963369/) · [4](https://cz.pinterest.com/pin/661255157833925235/) · [5](https://cz.pinterest.com/pin/661255157833925232/) · [6](https://cz.pinterest.com/pin/661255157833910416/) · [7](https://cz.pinterest.com/pin/661255157831044982/) · [8](https://cz.pinterest.com/pin/661255157830925104/)

## DITHER GRAIN

Keyword: `DITHER GRAIN` or `dither-grain`

Pixel dither, halftone, noise and ASCII textures on images and type. Digital-craft, music, culture, developer brands.

- **Palette:** black #0A0A0A and white, or paper #EDEBE6 and ink; optional single accent
- **Type:** Grotesk or mono display; pixel or bitmap details
- **Layout and imagery:** Dithered photos and shapes, scanline or grain overlays, bitmap icons
- **Motion:** Dither that resolves into the full image on hover or scroll
- **ProUI rules it allows:** SL-08 (dithering) and SL-33 (ASCII) allowed
- **Avoid:** using dither on every image
- **Prompt:** `Use ProUI. Build <site> for <a developer tool, a label or a culture site> in DITHER GRAIN: two-colour dithered pictures, a pixel or mono face for data only, clean body text, one shader at most. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157835225660/) · [2](https://cz.pinterest.com/pin/661255157833921421/) · [3](https://cz.pinterest.com/pin/661255157832935777/) · [4](https://cz.pinterest.com/pin/661255157832643326/) · [5](https://cz.pinterest.com/pin/661255157832487252/) · [6](https://cz.pinterest.com/pin/661255157831008896/) · [7](https://cz.pinterest.com/pin/661255157831008816/)

## NOIR PORTRAIT

Keyword: `NOIR PORTRAIT` or `noir-portrait`

Photo-led fashion and personal brands: large moody portraits, black and white or cold-graded, minimal type.

- **Palette:** black and white photography, background #0E0E0E or #F1F1EF, text in pure contrast, no accent or one
- **Type:** Refined grotesk or a light serif, small and quiet
- **Layout and imagery:** Portrait fills most of the screen, text sits in a corner, lookbook sequences
- **Motion:** Slow crossfades between portraits, subtle image zoom
- **ProUI rules it allows:** none
- **Avoid:** busy UI around the photos
- **Prompt:** `Use ProUI. Build <site> for <a photographer, a model or a personal brand> in NOIR PORTRAIT: large moody portraits, black and white or cold grading, minimal type, one line per screen. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157834990238/) · [2](https://cz.pinterest.com/pin/661255157834990231/) · [3](https://cz.pinterest.com/pin/661255157833959149/) · [4](https://cz.pinterest.com/pin/661255157832643333/) · [5](https://cz.pinterest.com/pin/661255157832643328/) · [6](https://cz.pinterest.com/pin/661255157831008901/) · [7](https://cz.pinterest.com/pin/661255157831008827/) · [8](https://cz.pinterest.com/pin/661255157830925154/)

## PRODUCT CLEAN

Keyword: `PRODUCT CLEAN` or `product-clean`

Light, precise product and app UI: dashboards, fintech, booking, mobile apps.

- **Palette:** white #FFFFFF, surface #F5F6F8, line #E4E6EA, ink #0F1115, one accent (blue #2B5BFF or orange #FF5A1F)
- **Type:** Satoshi or General Sans, a tight type scale, tabular numbers
- **Layout and imagery:** Real UI screens, phone mockups of the real product, clear hierarchy, cards only where content is a card
- **Motion:** Micro-interactions from the MO rules, nothing decorative
- **ProUI rules it allows:** none
- **Avoid:** fake dashboards (SL-20), three-tier pricing by default
- **Prompt:** `Use ProUI. Build <site> for <a fintech, booking or admin app> in PRODUCT CLEAN: white and one tinted neutral, one accent for actions, real data, tabular numbers, all states, no decoration. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157834109132/) · [2](https://cz.pinterest.com/pin/661255157834109122/) · [3](https://cz.pinterest.com/pin/661255157834109119/) · [4](https://cz.pinterest.com/pin/661255157833963320/) · [5](https://cz.pinterest.com/pin/661255157833929498/) · [6](https://cz.pinterest.com/pin/661255157833925308/) · [7](https://cz.pinterest.com/pin/661255157833910460/) · [8](https://cz.pinterest.com/pin/661255157832927433/)

## PLAYFUL POP

Keyword: `PLAYFUL POP` or `playful-pop`

Bright, illustrated and friendly. Kids, food, pets, community products.

- **Palette:** two or three saturated colours (for example #FF6B35, #2EC4B6, #FFD23F) on off-white #FFF9F0
- **Type:** Rounded or soft display (Chillax), friendly text face
- **Layout and imagery:** Illustrations, stickers, rounded shapes, playful photo crops
- **Motion:** Bouncy only on celebratory moments (MO-13 still applies to everyday UI)
- **ProUI rules it allows:** SL-14 (pills) allowed
- **Avoid:** using it for premium or serious brands
- **Prompt:** `Use ProUI. Build <site> for <a kids, food or pet brand> in PLAYFUL POP: bright flat colours, original illustrations, big rounded buttons, one small bounce, easy words. Main action: <action>.`
- **Example pins:** [1](https://cz.pinterest.com/pin/661255157834109135/) · [2](https://cz.pinterest.com/pin/661255157833963323/) · [3](https://cz.pinterest.com/pin/661255157833959075/) · [4](https://cz.pinterest.com/pin/661255157833925318/) · [5](https://cz.pinterest.com/pin/661255157833925248/) · [6](https://cz.pinterest.com/pin/661255157833910470/)

## CONCRETE LIME

Keyword: `CONCRETE LIME` or `concrete-lime`

Architectural brutalism with maximal type. The page is a drawing sheet: white paper, ink, hairlines and
labels like a title block, one acid lime for everything that is "live", and oversized grotesk headlines.
The material is shown raw, as in brutalist buildings: the structure, the grid and the numbers are the
decoration. There is no single established name for it; it sits between Swiss typography, web brutalism and
the drawing language of architecture offices. Architecture, engineering, construction, real estate, urban
planning, industrial design, design studios. Full study of a site built in it: [HMOTA](../inspiration/site-studies/hmota.md).

- **Palette:** paper #FFFFFF, paper-2 #F6F6F4, ink #0A0A0A, grey ink #5E5E5E, label grey #757575, hairline #E4E4E0, lime #C8FF2E. Lime is a surface or a mark (pill, dot, underline, loader, 3D trees), never text on white (1.1:1); ink on lime is 16.8:1. One section of the page may turn to ink with lime focus rings
- **Type:** an oversized neo-grotesk for headlines (Instrument Sans, PP Neue Montreal, Switzer), up to `clamp(56px, 11.5vw, 220px)`, tight tracking, two short lines; a text serif for statements (Hedvig Letters Serif) at `clamp(27px, 3.1vw, 58px)`; a small mono-like sans for labels, data and numbers (Geist, 12–13.5 px)
- **Layout and imagery:** a 12-column grid with `clamp(12px, 1.4vw, 24px)` gaps and `clamp(14px, 1.5vw, 28px)` side padding; sections `clamp(96px, 14vw, 240px)` apart (tight ones `clamp(64px, 8vw, 140px)`); label/value columns like a drawing title block; hairline tables; an asymmetric scattered project grid; plans, axonometrics and a white-clay 3D model instead of stock photos
- **Motion:** slow and exact: Lenis smooth scroll (lerp 0.1), headlines and statements revealed line by line through masks (1.05 s, expo out, 85 ms apart), one scroll-driven 3D story on the first screen, a brand-shaped intro loader only for it (`MO-30`–`MO-32`), page transitions as a short veil with a thin lime line, filtering with the filter swap (`MO-29`)
- **ProUI rules it allows:** none extra. The full-screen 3D first scene follows `MO-30`–`MO-32`, `PF-34` and `DC-26`
- **Avoid:** rounded cards, shadows on cards, gradients, glass, emoji or icons on content, more than one accent, lime text on white, numbered sections (`SL-17`), photos of people as decoration
- **Prompt:** `Use ProUI. Build <site> for <an architecture, engineering or design studio> in CONCRETE LIME: white paper, ink, hairlines, one acid lime, maximal type and a white-clay 3D model as the only spectacle. Main action: <action>.`
- **Example sites:** [HMOTA](https://denysovski.github.io/HMOTA/) · [Kononenko](https://kononenkogroup.com) · [Telha Clarke](https://telhaclarke.com.au)

## Combinations that work

- `BLACK COAL + MEGA TYPE`: streetwear drop, studio landing page.
- `RED SIGNAL + POSTER COLLAGE, MAXIMAL`: event, festival, music release.
- `EDITORIAL CREAM + GALLERY CLASSIC`: museum, gallery, cultural institution.
- `SWISS MINIMAL + MEGA TYPE`: architecture office or design studio portfolio.
- `CONCRETE LIME + MEGA TYPE`: architecture or engineering studio with a 3D model on the first screen.
- `LIGHT BEAM + CHROME OBJECT`: developer tool or AI product launch.
- `VOID PARTICLES + DITHER GRAIN, DARK`: music, generative art, creative tech.
- `NOIR PORTRAIT + MINIMAL`: personal brand, photographer, model portfolio.
- `PRODUCT CLEAN + ACCENT orange`: SaaS or fintech product site.
