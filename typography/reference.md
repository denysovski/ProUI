# Typography reference

> How fonts work together on websites that look expensive: what the 2026 reference sites actually load, why their pairs work, which free fonts give the same feel, which faces suit which kind of site, and how to check a pair before building. Every specimen below uses free fonts only.

[Typography](README.md) · [Back to ProUI](../README.md) · [Type pairing method](../blueprints/type-pairing.md) · [Typography Rulebook](../rules/typography/README.md) · [Site studies](../inspiration/site-studies/README.md)

<img src="specimens/heroes/overview.jpg" alt="Eight free font pairings as website specimens" width="100%">

## Contents

- [How fonts play together](#how-fonts-play-together): the roles in a type system and the four systems the studied sites use
- [What the reference sites use](#what-the-reference-sites-use): measured fonts, sizes and tracking from 17 live sites, with free alternatives
- [What big brands use](#what-big-brands-use): measured fonts of 32 tech, e-shop and fashion sites
- [Specimens](#specimens): eight free pairings rendered as real hero sections
- [Which type for which site](#which-type-for-which-site): kind of site → system → free fonts
- [Platform fonts](#platform-fonts): what iOS, Android, Windows and the web use by default
- [Well-known web fonts](#well-known-web-fonts): the faces everyone recognises, and when they are still right
- [Checking a pair](#checking-a-pair): the test every pairing must pass before the build
- [Licences and cheap alternatives](#licences-and-cheap-alternatives): free sources, trial fonts, what to buy

## How fonts play together

A website rarely needs more than three voices. Each one has a job:

- **Display**: headlines, the brand's personality · Typical settings seen on the reference sites: 48–176 px, weight 300–500 (rarely bold), tracking −1 % to −7 %, line height 0.85–1.05
- **Text**: paragraphs, UI, buttons · Typical settings seen on the reference sites: 14–24 px, weight 400–500, tracking 0 to −0.5 %, line height 1.4–1.6, secondary text at 55–66 % opacity
- **Accent** (mono, pixel, handwriting): labels, numbers, code, small notes · Typical settings seen on the reference sites: 11–15 px, often uppercase with +4 % to +16 % tracking

The display and text voices relate in one of four ways. Every studied site uses one of them, and none uses more than one:

- **One grotesk family**: the same sans for everything; hierarchy from size, weight and opacity only · Feels: engineered, calm, confident · Studied sites: Cloudflare, xAI, X Money, Agentcard, Cosmos, Fruitful, Brik, Heron, Ramp design, Shopify Editions
- **Serif display + sans text**: a serif carries the headline, a neutral grotesk carries everything else · Feels: warm, human, editorial, premium · Studied sites: Mintlify, Jack & Jill, Rox, Taxi Studio, Town
- **Mono as the third voice**: a monospace for labels, numbers and metadata next to either system · Feels: technical, precise, "built by engineers" · Studied sites: Mintlify, Cloudflare, TypeSafe, Cosmos, xAI, Ramp design, Brik, Agentcard (pixel)
- **Expressive accent**: condensed capitals, a pixel face or handwriting used for a few words only · Feels: memorable, playful, art-directed · Studied sites: Taxi Studio (condensed), TypeSafe (bitmap), Town (handwriting)

What the expensive-looking sites have in common:

- **Regular weights at large sizes.** Display weights sit between 300 and 500. Size and space create the hierarchy, not boldness. Cosmos is the exception, and it compensates with very tight tracking.
- **Tight display tracking.** Headlines run −1 % (xAI) to −7 % (Brik) tracking. Body text stays at 0.
- **Muted secondary text by opacity.** Lead paragraphs are the text colour at 55–66 % opacity, not a different grey hue, so they stay in the same colour family.
- **Two families, three at most.** Ten of the seventeen sites load one family plus a mono.
- **Emphasis by contrast.** xAI greys out the last word ("for everything you **build.**"), Rox mutes the second line, Jack & Jill and Mintlify switch to a serif for the headline only. None of them uses a gradient on text.

## What the reference sites use

Measured in the browser on 21 November 2026 (computed styles and the `@font-face` rules each site loads). Free alternatives are suggestions with a similar structure and feel, not copies.

- **Mintlify**: Display: ABC Arizona Flare, 40 px, 400, −2 % · Text: Inter · Accent: Paper Mono · Free alternative: Source Serif 4 or Literata + Inter + IBM Plex Mono
- **Cloudflare**: Display: STK Bureau Sans 500, 56 px, −2.5 % · Text: same · Accent: Apercu Mono Pro · Free alternative: Geist Sans + Geist Mono
- **Jack & Jill**: Display: Marist 400, 72 px, −2.5 % · Text: ABC Diatype 400/500 · Accent: none · Free alternative: Source Serif 4 + Inter
- **Fruitful**: Display: PP Neue Montreal 500, 68 px, −1 % · Text: Figtree · Accent: Source Serif 4 for quotes · Free alternative: Hanken Grotesk 500 + Figtree
- **Rox**: Display: Season Mix 420, 56 px, −2 % · Text: Geist · Accent: none · Free alternative: Literata or Source Serif 4 + Geist Sans
- **Shopify Editions**: Display: (each cover is art-directed) · Text: Inter Variable 500, 14 px, −1 % · Accent: none · Free alternative: Inter
- **Town**: Display: Material Upright (soft slab), 80 px, very light · Text: ABC Diatype · Accent: a handwriting face · Free alternative: Zilla Slab 300 + Figtree + a free script for notes
- **TypeSafe**: Display: Die Grotesk C Medium, up to 150 px, line height 0.8 · Text: Die Grotesk C · Accent: LisaTerminal (bitmap), JetBrains Mono, Fragment Mono · Free alternative: Schibsted Grotesk + VT323 + IBM Plex Mono
- **Taxi Studio**: Display: AG Book condensed capitals; Lust Text 300 for statements · Text: Akzidenz-Grotesk BE · Accent: none · Free alternative: Archivo (width 62 %) + Bodoni Moda + Hanken Grotesk
- **Agentcard**: Display: Neue Haas Grotesk Display 500, 72 px, −5.5 % · Text: Inter 400, 19 px · Accent: Geist Pixel · Free alternative: Inter Display or Hanken Grotesk + Inter + Geist Pixel
- **Cosmos**: Display: Cosmos Oracle (based on ABC Oracle) 700, 72 px, −4 % · Text: same · Accent: Basis Grotesque Mono · Free alternative: Hanken Grotesk 700 + IBM Plex Mono
- **Heron**: Display: Season Sans 400, 103 px, −3 % · Text: Season Sans · Accent: Season Mix · Free alternative: Hanken Grotesk 400 + Young Serif for accents
- **xAI**: Display: xVf (custom variable) 450, 60 px, −1 % · Text: same, 13 px · Accent: Geist Mono · Free alternative: Inter + Geist Mono
- **X Money**: Display: xVF Display 500, 48 px, −1 % · Text: xVF, 13 px · Accent: xMono · Free alternative: Inter + Geist Mono
- **Brik**: Display: HAL Matex Book 400, 130 px, −7 % · Text: same · Accent: Proto Mono · Free alternative: Hanken Grotesk 400 + Geist Mono
- **Ramp design**: Display: TWK Lausanne 300, 144 px, −1.5 to −4.5 % · Text: same · Accent: IBM Plex Mono · Free alternative: Hanken Grotesk 200–300 + IBM Plex Mono
- **Mobbin**: Display: (stylesheets did not load in the test browser)

> [!WARNING]
> One reference site served font files named "TRIAL" on its production homepage. Trial versions are licensed for testing only. ProUI never ships a trial font; it uses a free font or asks the user to buy the licence (`TY-27`).

## What big brands use

Measured in the browser on 21 November 2026 from the computed styles and loaded `@font-face` rules of each home page (Czech versions where they exist). "Free" means the font itself is open-licence.

- **Apple**: Headline: SF Pro Display 600, 48 px, −0.2 % · Text and accents: SF Pro Text · Free font to try: Inter
- **Microsoft**: Headline: Segoe UI Variable Display 500, 40–44 px, −1 px · Text and accents: Segoe UI 13 px, Aux Mono · Free font to try: Open Sans, Noto Sans
- **Google Store**: Headline: Google Sans Flex 500, 60 px, −1 px · Text and accents: same · Free font to try: Google Sans Flex (free)
- **GitHub**: Headline: Mona Sans 440–465, 48 px · Text and accents: Mona Sans, Hubot Sans, Mona Sans Mono · Free font to try: Mona Sans (free)
- **Vercel**: Headline: Geist 400–450, 48 px, −6 % · Text and accents: Geist Mono, Geist Pixel · Free font to try: Geist (free)
- **Linear**: Headline: Inter Variable 510, 56 px, −2.2 % · Text and accents: Inter, Berkeley Mono · Free font to try: Inter (free) + JetBrains Mono
- **Stripe**: Headline: Söhne 300, 48 px, −2 % · Text and accents: Söhne, Source Code Pro · Free font to try: Schibsted Grotesk, Inter
- **Notion**: Headline: Die Grotesk 500, 64 px · Text and accents: Inter, Lyon Text, iA Writer Mono · Free font to try: Host Grotesk, Familjen Grotesk
- **Figma**: Headline: figmaSans 400, 44 px, −1 % · Text and accents: figmaSans 330, figmaMono · Free font to try: Instrument Sans
- **OpenAI**: Headline: OpenAI Sans 500, 38 px, −2.5 % · Text and accents: OpenAI Sans, LF Serif · Free font to try: Rethink Sans
- **Spotify**: Headline: Spotify Mix Title 900, 96 px · Text and accents: Spotify Mix UI, Spotify Mix Mono · Free font to try: Figtree
- **Airbnb**: Headline: Airbnb Cereal 500–700 · Text and accents: same · Free font to try: Plus Jakarta Sans
- **Netflix**: Headline: Netflix Sans 700, 32 px · Text and accents: Netflix Sans · Free font to try: Hanken Grotesk
- **Tesla**: Headline: Universal Sans Display 500, 56 px · Text and accents: Universal Sans Text, Fira Code · Free font to try: Onest
- **Amazon**: Headline: Amazon Ember · Text and accents: same · Free font to try: Albert Sans
- **Alza**: Headline: Roboto 700 · Text and accents: Roboto 14 px · Free font to try: Roboto (free)
- **IKEA**: Headline: Noto IKEA 700, 32 px, −3 % · Text and accents: Noto IKEA 20 px · Free font to try: Noto Sans (free base)
- **Zalando**: Headline: Zalando Sans 520, 38 px · Text and accents: Zalando Sans; Tiempos loaded · Free font to try: Zalando Sans (free)
- **Nike**: Headline: Nike Futura ND condensed caps, 76 px · Text and accents: Helvetica Now Text and Display · Free font to try: Oswald or Anton + Inter
- **adidas**: Headline: adidasFG caps 700, 38 px, +3 px · Text and accents: AdihausDIN · Free font to try: Barlow Condensed + Barlow
- **H&M**: Headline: HM Slussen 700 (own family with widths) · Text and accents: HM Slussen · Free font to try: Hanken Grotesk, Archivo
- **Zara**: Headline: Didot 300 caps for editorial · Text and accents: Helvetica Now Text 12 px · Free font to try: Bodoni Moda + Inter Tight
- **COS**: Headline: Suisse Int'l 400, caps labels · Text and accents: same · Free font to try: Inter Tight
- **Hermès**: Headline: EB Garamond 440, 34 px · Text and accents: Manrope, Overpass Mono · Free font to try: the same three (all free)
- **Louis Vuitton**: Headline: Louis Vuitton Web 400, +0.4 px · Text and accents: same · Free font to try: Jost
- **Jacquemus**: Headline: Futura PT 400, +0.8 px · Text and accents: same · Free font to try: Jost
- **Gucci**: Headline: Gucci Sans Pro caps, −3 % · Text and accents: Gucci Sans Pro, Gucci Serif · Free font to try: Archivo
- **Prada**: Headline: GT America 500, 32 px · Text and accents: GT America 14 px · Free font to try: Albert Sans
- **SSENSE**: Headline: Favorit caps, 71 px, −3.5 % · Text and accents: JHA Times Now (serif) · Free font to try: Space Grotesk + Newsreader
- **Acne Studios**: Headline: Helvetica Now Text · Text and accents: Helvetica Now Micro, Helvetica Monospaced · Free font to try: Inter Tight + Fragment Mono

Aesop could not be measured (bot check). What the list shows: big brands commission their own grotesk (Spotify, Airbnb, Netflix, OpenAI, Figma, H&M, Gucci), retail runs on Helvetica Now or a free grotesk, and luxury pairs one serif or geometric face with a plain sans. Hermès builds its whole site from three free Google fonts.

## Specimens

The first set of specimens. Each is a full 1600 × 900 hero rendered with free fonts (SIL Open Font License). The copy is original. The source is in [`specimens/src`](specimens/src/).

<table>
  <tr>
    <td width="50%"><img src="specimens/heroes/neo-grotesk.jpg" alt="Geist Sans and Geist Mono on near-black"><br><b>One grotesk, three voices.</b> Geist Sans 500/400 and Geist Mono. Near-black warm background, cream text, one orange action. For SaaS, infrastructure and developer tools.</td>
    <td width="50%"><img src="specimens/heroes/serif-display-sans-text.jpg" alt="Source Serif 4 with Inter"><br><b>Serif headline, grotesk text.</b> Source Serif 4 (with a real italic for one word) and Inter. For hiring, documentation, B2B with a human voice.</td>
  </tr>
  <tr>
    <td><img src="specimens/heroes/editorial-didone.jpg" alt="Bodoni Moda with Hanken Grotesk on cream"><br><b>Didone statement.</b> Bodoni Moda and light Hanken Grotesk on cream. For fashion, drinks, hotels, agencies with a premium position.</td>
    <td><img src="specimens/heroes/condensed-caps.jpg" alt="Archivo condensed capitals on black"><br><b>Condensed capitals as the hero.</b> Archivo at width 62 %, weight 800. One line, once per page. For agencies, sport, events.</td>
  </tr>
  <tr>
    <td><img src="specimens/heroes/soft-slab.jpg" alt="Zilla Slab light with Figtree and a yellow highlight"><br><b>Soft slab and a friendly sans.</b> Zilla Slab 300 and Figtree, one marker highlight. For small-business software, education, community.</td>
    <td><img src="specimens/heroes/retro-terminal.jpg" alt="Schibsted Grotesk with IBM Plex Mono and VT323"><br><b>Bitmap labels, grotesk statements.</b> Schibsted Grotesk, IBM Plex Mono, VT323 for labels. For developer tools, AI models, games.</td>
  </tr>
  <tr>
    <td><img src="specimens/heroes/warm-serif-humanist.jpg" alt="Young Serif with Figtree in burnt brown on ivory"><br><b>Warm serif and a humanist sans.</b> Young Serif and Figtree in burnt-brown ink on ivory. For finance that wants to feel calm, local brands, food.</td>
    <td><img src="specimens/heroes/light-grotesk.jpg" alt="Hanken Grotesk 200 at a very large size"><br><b>Light grotesk at a large size.</b> Hanken Grotesk 200 at 150 px with tight tracking and IBM Plex Mono. For architecture, portfolios, design teams, luxury.</td>
  </tr>
</table>

## Which type for which site

- **SaaS, infrastructure, developer tools**: System: one grotesk + mono · Free fonts that work: Geist Sans + Geist Mono; Inter + JetBrains Mono; IBM Plex Sans + Plex Mono · Avoid: a decorative serif on product UI
- **AI product with a human angle (hiring, assistants)**: System: serif display + sans · Free fonts that work: Source Serif 4 / Literata + Inter; Young Serif + Figtree · Avoid: a robotic mono everywhere
- **Fintech, banking**: System: one grotesk; serif only for quotes · Free fonts that work: Hanken Grotesk + Figtree; Inter + IBM Plex Mono for numbers · Avoid: playful scripts, very thin weights for numbers
- **Agency, studio, portfolio**: System: expressive display + quiet grotesk · Free fonts that work: Bodoni Moda + Hanken Grotesk; Archivo condensed + Hanken; Hanken 200 at large sizes · Avoid: three expressive faces at once
- **Fashion, luxury, hotel, drinks**: System: high-contrast serif + light sans · Free fonts that work: Bodoni Moda + Hanken Grotesk 300; Source Serif 4 Display + Inter · Avoid: heavy weights, tight boxes, rounded sans
- **Local business (trades, clinic, restaurant)**: System: warm serif or friendly sans · Free fonts that work: Young Serif + Figtree; Zilla Slab + Figtree; Figtree alone · Avoid: condensed capitals, mono, pixel faces
- **Editorial, blog, documentation**: System: serif for reading or serif headlines · Free fonts that work: Literata / Source Serif 4 for long text + Inter for UI · Avoid: display faces for paragraphs
- **E-shop**: System: one grotesk, tabular numbers for prices · Free fonts that work: Inter, Hanken Grotesk, Figtree · Avoid: more than two families
- **Kids, games, community**: System: rounded or pixel accents, readable text · Free fonts that work: Figtree + VT323 for a few labels · Avoid: pixel or handwriting for paragraphs
- **Public sector, healthcare**: System: maximum legibility · Free fonts that work: Atkinson Hyperlegible Next, Inter, Source Sans 3 · Avoid: thin weights, low contrast, all caps

## Platform fonts

Apps and some sites use the system font of the device. It loads instantly and feels native, but it does not carry a brand.

- **Apple (macOS, iOS, iPadOS)**: System UI font: SF Pro, SF Compact, New York (serif), SF Mono · Notes: licensed for Apple platforms only; on the web use `-apple-system` / `system-ui`, never self-host
- **Android, Google**: System UI font: Roboto, Roboto Flex; Google Sans in Google's own products · Notes: Roboto is free (OFL)
- **Windows**: System UI font: Segoe UI, Segoe UI Variable · Notes: system font, not for self-hosting
- **Web, cross-platform**: System UI font: `system-ui` stack, or a self-hosted brand font · Notes: brand sites self-host one or two families

```css
/* native stack for app-like interfaces */
font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
```

## Well-known web fonts

These faces are everywhere. They are good fonts; the problem is that a headline set in one of them looks like every other generated site. ProUI keeps them for text and UI, and chooses a display face with more character (`SL-59`).

- **Inter**: Kind: neo-grotesk · Still the right choice for: text and UI almost anywhere; set the display in something else
- **Geist Sans / Geist Mono**: Kind: grotesk + mono · Still the right choice for: developer and product sites; free from Vercel
- **Roboto, Open Sans, Lato**: Kind: humanist / neo-grotesk · Still the right choice for: long text in apps and dashboards
- **Montserrat, Poppins**: Kind: geometric · Still the right choice for: rarely; they read as template
- **DM Sans, Plus Jakarta Sans, Manrope, Outfit**: Kind: geometric / grotesk · Still the right choice for: text when the brand is friendly
- **Space Grotesk, Syne**: Kind: quirky grotesk · Still the right choice for: small labels only
- **Playfair Display, Cormorant, Fraunces, Instrument Serif**: Kind: display serif · Still the right choice for: rarely; most "AI landing page" serifs come from this list
- **Source Serif 4, Literata, Newsreader**: Kind: text serif · Still the right choice for: long reading, editorial
- **IBM Plex (Sans, Serif, Mono), JetBrains Mono**: Kind: superfamily, mono · Still the right choice for: technical brands, numbers, code

## Checking a pair

A pairing is only chosen after it passes this test, rendered with the real headline and copy (`TY-26`):

- **Roles**: every face has one job (display, text, accent) and there are no more than three
- **Contrast**: the two faces are clearly different (serif vs sans, or very different widths or weights); two similar grotesks look like a mistake
- **Shared proportions**: x-heights are close (within about 10 %) so mixed lines sit on the same visual size
- **Era and mood**: both fit the brief: a 1960s grotesk with a 1990s web font looks accidental
- **Weights exist**: the text face has 400 and 500 or 600, and a real italic if the copy needs emphasis
- **Languages**: every glyph the site needs exists (Czech: á č ď é ě í ň ó ř š ť ú ů ý ž and their capitals)
- **Numbers**: tabular figures exist for prices, tables and counters
- **Sizes**: display at 3–6 × the body size on desktop; the scale still works at 360 px
- **Tracking**: display −1 % to −5 %, body 0, uppercase labels +4 % to +12 %
- **Specimen**: the hero, a paragraph, a button, a price and a label, in light and dark, side by side for two or three candidates
- **Weight on the wire**: two families, at most four files on first load, WOFF2, `font-display: swap`, a metric-matched fallback

```text
Specimen test string
Hero:    the real headline, two lines
Body:    the real first paragraph
UI:      Get started · Book a call · 1 290 Kč / měsíc
Label:   PRICING · STATUS · 21. 11. 2026
Czech:   Příliš žluťoučký kůň úpěl ďábelské ódy
```

## Licences and cheap alternatives

- [Google Fonts](https://fonts.google.com): Licence: SIL OFL mostly · Notes: free for any use; self-host the files instead of loading from Google for privacy (`PE`)
- [Fontsource](https://fontsource.org): Licence: same as each font · Notes: npm packages of open fonts, easy self-hosting
- [Fontshare](https://www.fontshare.com): Licence: free for personal and commercial use · Notes: Satoshi, General Sans, Cabinet Grotesk, Switzer, Gambetta, Zodiak and more
- [Geist](https://vercel.com/font): Licence: SIL OFL · Notes: Geist Sans, Geist Mono, Geist Pixel
- [Velvetyne](https://velvetyne.fr), [Collletttivo](https://www.collletttivo.it): Licence: open licences · Notes: expressive display faces
- **Commercial foundries (Dinamo, Pangram Pangram, Klim, Commercial Type, Grilli Type, Colophon)**: Licence: paid desktop and web licences · Notes: buy for the domain and expected traffic; many offer trial files for testing only

When the brief needs a commercial face, ProUI names it, suggests the free alternative from the list above for the build, and lists the licence as something the client buys before launch.
