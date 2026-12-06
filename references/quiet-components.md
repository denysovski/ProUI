[References](README.md) · [MODERN SWISS](swiss-modern.md) · [Modern look](modern-look.md) · [Live sheet](components.html) · [CSS](components.css)

# Quiet components

**The clean studio look: soft grey canvas, white rounded panels, small text, big calm numbers, real photos.** Three
recent reference sites (an architecture studio with an inset photo hero and a giant wordmark, a residential
developer with an editorial intro and a captioned photo grid, a design studio with stacked stat rows and photo
feature cards) share one quiet system. This page writes it down so ProUI can build it on purpose. The components
are in [components.css](components.css), shown together in [components.html](components.html). Keyword:
`QUIET STUDIO` ([STYLES.md](../style/STYLES.md#quiet-studio)).

<img src="components/sheet.jpg" alt="The quiet components together: inset hero with wordmark and glass card, a two-tone statement, four tall service cards, stat rows in a panel, an editorial intro with a captioned photo grid, three photo feature cards and a process list on glass" width="100%">

## What makes it look modern

It is mostly what is left out.

- **A soft canvas, not white.** The page is a warm light grey (#F2F2F0); white is kept for panels and cards that sit
  on it. Two surfaces are enough.
- **Small text, big gaps.** Body and labels at 12 to 14 px, the statement at 26 to 44 px, almost nothing in between.
  Sections are separated by 100 to 160 px of empty canvas instead of lines or colour bands.
- **One typeface, two weights.** A neutral grotesk (Inter Tight, Neue Montreal, Switzer) at 400 to 500, tight
  tracking on large sizes. No bold, no serif, no uppercase headings.
- **Two-tone sentences.** A statement starts in ink and finishes in grey. It replaces a heading plus a paragraph.
- **Rounded containers everywhere, all with the same radii.** 24 px for sections and the hero, 16 px for cards,
  10 px for images inside cards, full pills for buttons and tags.
- **Real photos carry all the colour.** The interface is greyscale. Daylight architecture, materials and people.
- **Numbers are big and light.** Stats at 30 to 48 px in a light weight, with a tiny label, not bold counters.
- **Few, small controls.** One black pill button with an arrow chip per view, quiet underlined text links for the
  rest, tiny pill tags used once per section.
- **Glass only on photos.** A blurred, light card sits on a photo to hold a call to action or a list.

## The components

Each one is a class in [components.css](components.css). Tokens come first: `--canvas`, `--panel`, `--panel-2`,
`--ink`, `--ink-2`, `--line`, `--glass`, four radii, `--gap`, `--pad`, `--sec`, one font and one ease.

### Inset hero (`.q-hero`)
A full-width photo in a rounded card with a small margin to the window edge. Headline top left at 30 to 52 px; the
brand as a giant wordmark bottom right, cut by the card edge; a glass booking card bottom left; the navigation sits
on the photo in white. **When:** studios, architecture, hospitality, anything with one strong photo.

### Statement (`.q-statement`)
A centred paragraph at 26 to 44 px, at most 30 characters a line, the second half grey. A tag above it and a text
link under it. **When:** right after the hero, instead of an "About us" heading.

### Pill tag (`.q-tag`)
A 12 px label in a white pill with a hairline. One per section, or a short row under an intro. Never a stack of
chips on every card (`SL` rules).

### Buttons (`.q-btn`, `.q-link`)
The black pill with a white arrow chip is the only filled button on a view (`IX-31`). Everything else is an
underlined text link with an arrow. On photos the colours invert.

### Service cards (`.q-services`, `.q-service`)
Four tall cards, nearly empty: a small round photo top left, a tag top right, the name bottom left. The space is
the design. Hover lifts the card from soft grey to white. **When:** three to five services or categories.

### Stat rows (`.q-stats`)
A stack of white rows on a soft panel: one short line of grey text on the left, a big light number on the right with
a tiny label under it. Calmer and easier to read than a grid of counters. Only real numbers (`PS` rules).

### Panel (`.q-panel`)
The rounded white (or soft) container a whole section lives in. Use it to group a statement with stats, or a form.

### Editorial intro (`.q-intro`)
One paragraph at 20 to 26 px on the left, a smaller meta paragraph and a text link on the right, three tags under the
paragraph. **When:** the opening of a portfolio or a project page.

### Photo grid with captions (`.q-grid`)
Two photos side by side with small radii and a one-line caption under each: name in ink, type in grey, year on the
right. The caption is what makes it look like a studio and not a stock gallery.

### Feature cards (`.q-feature`)
Three photo cards with a short title on the photo top left and one line at the bottom, a soft wash for contrast, a
slow zoom on hover. No decorative numbers in the corner (`SL-17`); use them only for real steps.

### Process on glass (`.q-steps` in `.q-glass`)
A photo with a dark glass panel on one side listing the steps in large type; the current step is white, the rest are
faded. Steps advance with scroll or on their own. Mark the current one with `aria-current="step"`.

### Quiet navigation (`.q-nav`)
Logo left, three links centred at 13 px, one small pill button right. Nothing else.

## Rules of thumb

- **Two surfaces, one ink, one grey.** Canvas and panel; ink and `--ink-2`. Check the grey with
  `node scripts/proui-contrast.mjs` on both surfaces: #5F5F5C passes at 5.7:1 on the canvas, lighter greys
  usually do not ([contrast](../colors/contrast.md)).
- **Small text is still at least 12 px** and the main body text at least 16 px where people read paragraphs
  (`TY` rules). Small labels are fine; small paragraphs are not.
- **The same four radii everywhere.** Mixing 12, 20 and 32 px on one page is what makes a template look assembled.
- **White space is the separator.** No borders between sections, no alternating background bands.
- **One accent at most**, and often none: the black button is the accent.
- **Everything aligns to one grid edge**: hero headline, section titles, cards and captions start on the same line.

## Prompt

```text
Build with ProUI in the QUIET STUDIO style (references/quiet-components.md, references/components.css):
canvas #F2F2F0 with white rounded panels, one grotesk at 400 to 500, small 12 to 14 px text and large calm
statements in two tones, an inset photo hero with a giant wordmark and a glass card, tall nearly empty service
cards, stat rows with big light numbers, an editorial intro with a captioned photo grid, photo feature cards and a
process list on glass. One black pill button per view, underlined text links for the rest. Real photos carry
the colour. Check every text pair with scripts/proui-contrast.mjs before showing the palette.
```

## Sources

Studied from three screenshots shared by the owner (Pinterest saves of an architecture studio site, OCHO residential
development and a design studio template by Future Interface Studio). Names, layouts and copy here are ProUI's own;
the sheet uses ProUI's sample photos.
