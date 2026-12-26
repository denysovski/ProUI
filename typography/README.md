<img src="cover.jpg" alt="Typography: type metrics on the letters Ag and four font roles" width="100%">

[Back to ProUI](../README.md) · [Paid display faces](#paid-display-faces-worth-buying) · [UNCUT.wtf](#uncutwtf-the-indie-catalogue) · [Reference tables](reference.md) · [Type pairing method](../blueprints/type-pairing.md) · [Typography Rulebook](../rules/typography/README.md)

**Which fonts modern websites use, which free fonts give the same feel, and which fit which kind of site.** Every font shown here is free for commercial use. The detailed tables live in [reference.md](reference.md).

<img src="specimens/grotesk-statements.jpg" alt="Six grotesk headlines with small pixel labels on warm backgrounds" width="100%">

## The short version

1. **Start with a grotesk.** Most modern sites use one sans family for everything: Apple, Google, Linear, Vercel, GitHub, Zalando, Prada.
2. **Make headlines big, not bold.** Weight 500–600, tracking −2 % to −5 %, line height around 1.
3. **Add one accent voice at most.** A mono or pixel font for labels and numbers, or a serif for statements.
4. **Two families, three at most.** Body text stays at 16 px or more.
5. **Check Czech and the licence** before you build (`TY-26`, `TY-27`).
6. **Browse before you pick.** Open [UNCUT.wtf](#uncutwtf-the-indie-catalogue) once per project and shortlist from it, so the choice is not the same ten fonts every time (`SL-59`).

## Pick by kind of site

- **SaaS, developer tools:** Geist + Geist Mono, or Inter + JetBrains Mono
- **Studio, portfolio, agency:** Schibsted Grotesk or Host Grotesk + a pixel label (Jersey 10, Tiny5, VT323)
- **E-shop:** Inter Tight for headlines, Inter for everything else; Zalando Sans or Archivo also work
- **Fashion and luxury:** EB Garamond or Bodoni Moda + Manrope or Inter Tight; Jost for a Futura look
- **Sport and sales:** Oswald, Anton or Barlow Condensed capitals + Barlow
- **Editorial, blog:** Newsreader or Source Serif 4 + Familjen Grotesk
- **Friendly apps, booking, travel:** Figtree, Plus Jakarta Sans or Google Sans Flex
- **Finance, B2B:** Manrope or Hanken Grotesk + IBM Plex Mono for numbers

<img src="specimens/pairings.jpg" alt="Six small website heroes, one pairing for each kind of site" width="100%">

## Paid display faces worth buying

Ten new sans faces picked by [Craftwork](https://www.instagram.com/p/Df438jtDUl9/) in November 2026. They are
cheap (10–54 USD) and give a site a voice that free fonts rarely have, which helps against the
overused-font look (`SL-59`). Use **one** of them for headlines or a wordmark and keep a free grotesk for
text. Before building, buy the licence that covers web use, check that Czech accents are included
(`TY-20`, `TY-27`), test it on a specimen next to the text font (`TY-26`), and never ship the free "demo" files, which are for personal use only.

- **Magnuvo** (Limitype): Price: 31 USD · Character: heavy geometric display with sharp angular cuts · Use it for: posters, events, streetwear, packaging · Style keyword: `POSTER COLLAGE`, `RED SIGNAL` · Free stand-in for drafts: Unbounded 800, Syne 800
- **Xipta Sans**: Price: 23 USD · Character: neutral neo-grotesk in three weights · Use it for: product sites, UI, editorial text · Style keyword: `PRODUCT CLEAN`, `SWISS MINIMAL` · Free stand-in for drafts: Inter Tight, Schibsted Grotesk
- **Hook**: Price: 14 USD · Character: bold condensed headline sans, 16 styles · Use it for: sport, surf, outdoor, sales headlines · Style keyword: `MEGA TYPE`, `BLACK COAL` · Free stand-in for drafts: Anton, Bebas Neue
- **Forten Crush**: Price: 30 USD · Character: retro sans with softly rounded corners · Use it for: food, drinks, vintage brands, merch · Style keyword: `PLAYFUL POP` · Free stand-in for drafts: Rubik 800, Bowlby One
- **GC Skywrath** (Onyx Studio): Price: 54 USD · Character: variable sans, eight weights, ink traps · Use it for: tech brands, studios, identities that need one family from UI to headline · Style keyword: `CONCRETE LIME`, `BLACK COAL` · Free stand-in for drafts: Familjen Grotesk, Bricolage Grotesque
- **Artocle**: Price: 31 USD · Character: sharp condensed display, tall narrow letters · Use it for: huge one-line headlines, posters, music · Style keyword: `MEGA TYPE`, `POSTER COLLAGE` · Free stand-in for drafts: Big Shoulders Display, Antonio
- **Zunero Club**: Price: 30 USD · Character: playful geometric that breaks the rules · Use it for: kids, games, community, festivals · Style keyword: `PLAYFUL POP` · Free stand-in for drafts: Rubik Mono One, Righteous
- **Oklean**: Price: 35 USD · Character: thin, wide, elegant sans for logos · Use it for: fashion, beauty, hotels, wordmarks · Style keyword: `NOIR PORTRAIT`, `EDITORIAL CREAM` · Free stand-in for drafts: Jost 300, Tenor Sans
- **Nuvorqa**: Price: 10 USD · Character: rounded unicase in five weights · Use it for: tech and kids brands, short labels and logos, never paragraphs · Style keyword: `PLAYFUL POP`, `LIGHT BEAM` · Free stand-in for drafts: Unica One
- **Vyreliq**: Price: 10 USD · Character: calm contemporary sans for identities and editorial · Use it for: studios, magazines, brand guidelines · Style keyword: `EDITORIAL CREAM`, `SWISS MINIMAL` · Free stand-in for drafts: Host Grotesk, Geologica

The best value here: **GC Skywrath** when one family has to do everything, **Hook** or **Artocle** for a
single huge headline, **Oklean** for a luxury wordmark. The display-only faces (Magnuvo, Forten Crush,
Zunero Club, Nuvorqa) are for a few words per page; set them at 48 px and up.

## UNCUT.wtf, the indie catalogue

[uncut.wtf](https://uncut.wtf) is a curated catalogue of **163 free typefaces from independent designers**,
described as "somewhat contemporary fonts, free for commercial use". It has no ads, can be searched, and
shows fonts as a grid or a list. Count by style: **Sans 66, Serif 27, Mono 23, Display 47**. It is the first
place to look when Google Fonts and Fontshare give the same answers again and again (`SL-59`).

What the catalogue is, and what it is not:

- **A shop window, not a host.** Each font page links to the designer's own download. You get font files, not
  a CSS link, so self-host WOFF2 (`TY-19`). Nothing is loaded from uncut.wtf itself.
- **Licences differ per font.** The site only says "free for commercial use" and "all fonts copyright of their
  respective creators". Most are SIL Open Font Licence; a few have no explicit licence file. Read the licence
  on the designer's page and keep a copy in the repository (`TY-27`). If a font has no clear licence for web use, take another.
- **Glyph coverage varies.** Many indie fonts have no Czech letters. Run the Czech test line before you fall in
  love with one (`TY-20`, `TY-26`).
- **Variable files are rare.** Count the weights you need; several families come in two or three styles only.

Fonts confirmed on UNCUT.wtf (open the site for the full 163; the list below is a starting point, not the catalogue):

- **Uncut Sans**: Style: Sans · Source: Kasper Nordkvist, OFL · Character: slightly quirky geometric grotesk, the site's own face; Regular to Bold with italics, variable file · Use it for: product pages, studios, text and headlines · Check: 58 languages listed; check Czech accents
- **Sprat**: Style: Display serif · Source: Ethan Nakache, Collletttivo · Character: Eric Gill meets 80s movie posters, variable, 18 styles · Use it for: statements, posters, a wordmark · Check: headline sizes only
- **Ortica**: Style: Serif · Source: Benedetta Bovani, Collletttivo · Character: warm editorial serif in several weights · Use it for: editorial, food, culture, long statements · Check: test Czech
- **Vercetti**: Style: Sans · Source: listed on UNCUT.wtf with its own download and licence page · Character: grotesk for headings · Use it for: big headings, portfolios · Check: read the licence on its page first
- **FreeMono**: Style: Mono · Source: Primož Peterlin and Steve White · Character: plain typewriter mono · Use it for: prices, labels, code · Check: one mono per site

More Collletttivo families (Messapia, Halibut Serif, Mazius Display, Apfel Grotezk, Coconat, Ribes, Mattone, Porpora,
Sinistre) are in the same open-foundry circle. Confirm each on uncut.wtf and on the designer's page before using it.

### Picking from UNCUT.wtf, step by step

1. **Decide the job first.** Display, text or mono (`blueprints/type-pairing.md`). Display faces are only for headlines (`TY-24`).
2. **Filter by style.** Sans for text, Serif for statements, Mono for data, Display for one wordmark.
3. **Shortlist three or four.** Look at the grid, then at the list view with your own words typed in. Drop any that look like a font you already used on the last project.
4. **Run the four checks**, in this order: Czech test line (`TY-20`), licence file (`TY-27`), weights you need, how it reads at 16 px (`TY-06`). A font that fails one is out.
5. **Specimen against a safe text face.** Put each survivor next to a quiet Google Fonts or Fontshare text face (`TY-26`). Show the user the specimens named by what they are, not by number.
6. **Build with the real file.** Download from the designer, convert to WOFF2, subset to the languages you ship, `font-display: swap`, a metric-matched fallback (`TY-19`, `TY-21`).
7. **Artifacts and live previews** that only allow Google Fonts or cdnjs: draft with a free stand-in from the list below, name the UNCUT face in the prompt, and swap it in for the real build.

- **Uncut Sans**: Host Grotesk, Hanken Grotesk
- **Sprat**: Bricolage Grotesque 800, Young Serif
- **Ortica**: Literata, Source Serif 4
- **Vercetti**: Schibsted Grotesk, Archivo
- **FreeMono**: JetBrains Mono, IBM Plex Mono

## Saans and the Unanim type system

[unanim.studio](../inspiration/site-studies/unanim.md) runs its whole brand on **Saans** by Displaay Type
Foundry, in two weights only: **400 for everything big** (the 711 px wordmark included) and **500 for
small UI labels**. Nothing is bold. Hierarchy comes from size: 12–13 px labels sit next to a word that is
half the screen tall.

Saans is a commercial font: buy a licence from Displaay before using it in a build (`TY-27`); trial files
are for testing only. These free fonts give the same feel, shown below in the same system (Inter, Geist and Instrument Sans would also work but are overused, `SL-59`):

- **Host Grotesk**: Closeness: closest · Notes: similar open shapes and rounded terminals; 400 and 500 cover everything
- **Hanken Grotesk**: Closeness: neutral · Notes: safest for small UI, slightly colder
- **Albert Sans**: Closeness: warmer · Notes: softer curves, good for long indented statements
- **Onest**: Closeness: technical · Notes: when the studio also ships product UI; good Cyrillic

The system, whichever font you use:

```css
:root { --font: "Saans", "Host Grotesk", sans-serif; }
body  { font: 400 15px/1.5 var(--font); letter-spacing: -.007em; }
.ui   { font-size: 13px; line-height: 15px; font-weight: 500; -webkit-font-smoothing: auto; }
.menu { font-size: 17px; line-height: 15px; font-weight: 500; }
.statement { font-size: clamp(32px, 3.4vw, 52px); line-height: 1.05; letter-spacing: -.02em; text-indent: 28%; }
.wordmark  { font-size: 49vw; line-height: 1; letter-spacing: -.03em; font-weight: 400; white-space: nowrap; }
```

<img src="specimens/unanim-type.jpg" alt="A dark studio hero with a giant cropped lowercase wordmark and a dock menu, above four columns showing Host Grotesk, Hanken Grotesk, Albert Sans and Onest at 400 and 500 with an indented statement" width="100%">

## Grotesks

The default for modern websites. Neutral ones (Inter, Geist) for interfaces, characterful ones (Schibsted, Host, Familjen, Bricolage) for big statements.

<img src="specimens/grotesks.jpg" alt="24 free grotesk fonts with sample text and Czech test line" width="100%">

## Bitmap and pixel labels

For tags, counters, order numbers and status lines, always in capitals next to a grotesk. Never for paragraphs. Silkscreen, DotGothic16 and Workbench have no Czech characters.

<img src="specimens/bitmap-labels.jpg" alt="12 pixel and bitmap fonts shown as labels and chips" width="100%">

## Mono

For prices, code, dates and small uppercase labels. One mono per site.

<img src="specimens/mono.jpg" alt="12 free monospace fonts" width="100%">

## Serifs for fashion, luxury and editorial

A serif carries the statement; a plain grotesk carries prices, sizes and navigation.

<img src="specimens/serif-fashion.jpg" alt="16 free serif and didone fonts" width="100%">

## Condensed, geometric and display

Condensed capitals sell sport and sales. Geometric sans reads as fashion and architecture. Headlines only.

<img src="specimens/display-condensed.jpg" alt="12 condensed, geometric and display fonts" width="100%">

## What big brands use

Measured on the live sites in November 2026. Where the brand font is free it is shown as is; otherwise a free font with a similar feel. Full numbers (sizes, weights, tracking) are in [reference.md](reference.md#what-big-brands-use).

**Free brand fonts you can use today:** Google Sans Flex (Google), Mona Sans and Hubot Sans (GitHub), Geist and Geist Pixel (Vercel), Zalando Sans (Zalando), Inter (Linear), Roboto (Alza). Hermès uses EB Garamond, Manrope and Overpass Mono, all free.

<img src="specimens/brands-tech.jpg" alt="Fonts of 14 tech brands with free matches" width="100%">

<img src="specimens/brands-eshops.jpg" alt="Fonts of 9 e-shops with free matches" width="100%">

<img src="specimens/brands-fashion.jpg" alt="Fonts of 8 fashion and luxury brands with free matches" width="100%">

## Before you build

- Set the real headline, a paragraph, a button, a price and a label in the chosen fonts, side by side.
- Type `Příliš žluťoučký kůň úpěl ďábelské ódy` and check that no letter falls back to another font.
- Self-host WOFF2 files (Fontsource or the foundry), load only the weights you use, `font-display: swap`.
- Never ship a trial font. Paid fonts are bought for the domain before launch; build with the free match until then.

Where to get free fonts: [UNCUT.wtf](https://uncut.wtf) (163 indie fonts, check each licence), [Google Fonts](https://fonts.google.com), [Fontsource](https://fontsource.org) (npm packages), [Fontshare](https://www.fontshare.com) (Satoshi, General Sans, Switzer), [Geist](https://vercel.com/font).

The sheets are rendered from open-licence fonts with original sample text; the generator is in [`specimens/src`](specimens/src/). Brand names identify the sites measured; no logos or brand fonts are included.
