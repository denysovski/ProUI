[References](README.md) · [Modern look](modern-look.md) · [Landing pages](../../pages/landing/README.md) · [Site types](../../pages/blueprints/site-types.md)

# Lexington Themes: 58 templates studied

**Every template on [lexingtonthemes.com](https://lexingtonthemes.com/templates) (Astro and Tailwind v4),
read page by page in December 2026, reduced to the patterns worth reusing.** Descriptions are ours; nothing is
copied. When a site type matches, open the template's live demo and study it before the look step ends.

## What makes them good

- **One idea per template.** Each template has one signature (a live timetable, a configurator, a sideways
  restaurant, a contact-sheet archive) and keeps everything else quiet.
- **Content is data.** Prices, services, rooms, roles and schedules live in one collection and feed every page,
  so facts never disagree. ProUI builds content the same way (`CP-08`).
- **The label column.** A small grey label in the first column, content in the rest, a hairline above: the most
  reused layout across the set.
- **Ruled rows instead of cards.** Lists, prices, facts and orders are plain rows with thin rules.
- **Tokens in one file.** Four to ten OKLCH colour tokens, often no accent at all: photos bring the colour.
- **Live details.** A ticking clock, "open now until 22:00", spots left, a running estimate: small truths that make
  a site feel alive without decoration.
- **View transitions** from a card photo into its page, and reduced motion respected everywhere.
- **Performance.** Lighthouse 96 to 100 on every template: static pages, few scripts, Lenis only for smoothness.

## Patterns to reuse

- **Label column with hairline sections**: Seen in: Pro FolioX, Author, Kotei, Semplice · ProUI piece: [pages/landing/ANATOMY.md](../../pages/landing/ANATOMY.md)
- **Live clock and open status**: Seen in: Coleman, Copperlane, Semplice, Flaco · ProUI piece: a small script with `Intl.DateTimeFormat` in the venue's time zone
- **Running estimate beside a form**: Seen in: Jacobsen, Copperlane, Mølle · ProUI piece: [code/recipes/instant.md](../../code/recipes/instant.md) (`IN-05`)
- **Card photo grows into its page**: Seen in: Jacobsen, Riflesso, Quartiere, Ella Mae · ProUI piece: [morph](../../motion/effects/fx/morph/), [page transitions](../../motion/effects/fx/page-transitions/)
- **Navigation hides on scroll down**: Seen in: Carriera, Trendspotter · ProUI piece: [hide header](../../motion/effects/fx/hide-header/)
- **Two-tone headings**: Seen in: Brightlight, Trendspotter · ProUI piece: [swiss-modern.md](swiss-modern.md)
- **Shader tiles and backgrounds from tokens**: Seen in: Navy, Brightlight, Gerstner, Buio · ProUI piece: [shader gradient brief](../../motion/effects/briefs/shader-gradient.md)
- **Sideways scrolling panels**: Seen in: Ottis · ProUI piece: [horizontal case](../../motion/effects/fx/horizontal-case/)
- **Words ink in with scroll**: Seen in: Astromax SP · ProUI piece: [scroll fill](../../motion/effects/fx/scroll-fill/)
- **Photo ribbon on a 3D curve**: Seen in: Semplice · ProUI piece: [coverflow](../../motion/effects/fx/coverflow/), [orbit gallery](../../motion/effects/fx/orbit-gallery/)
- **Photos cut into shapes**: Seen in: Vanta (circle, arch, square), Polchiara · ProUI piece: [shape stretch](../../motion/effects/fx/shape-stretch/)
- **Sticky aside on detail pages**: Seen in: Spaziobianco, Brightlight · ProUI piece: [blueprints](../../pages/blueprints/README.md)

## All 58

- [Gerstner](https://lexingtonthemes.com/templates/gerstner): universities, design schools · Patterns worth reusing: strict 12-column Swiss grid, full-screen sections, navigation that switches light/dark with the section under it, grayscale photos cut into dissolving squares, headlines wiping in under a bar, colour only from WebGL shader palettes
- [Mølle](https://lexingtonthemes.com/templates/molle): prefab cabins · Patterns worth reusing: dark cards with rounded inner blocks, pinned split panels that step through content, a configurator with a running total feeding the enquiry form, view transitions from cards into pages
- [Navy](https://lexingtonthemes.com/templates/navy): SaaS · Patterns worth reusing: OKLCH tokens (lavender ground, indigo ink, one ultramarine accent), a gradient shader that reads the same tokens, hairline rows, side labels on a 12-column grid
- [Poblenou](https://lexingtonthemes.com/templates/poblenou): burger restaurants · Patterns worth reusing: poster headers with tilted photos and stickers, zigzag, wave and scallop section edges, stacking menu cards, pink/green/sand grounds
- [Carriera](https://lexingtonthemes.com/templates/carriera): job board · Patterns worth reusing: salary on every listing, live salary lookup, each section pairs one sentence left with content right, mega menu that hides on scroll down
- [Jacobsen](https://lexingtonthemes.com/templates/jacobsen): supercar rental · Patterns worth reusing: cars cut out on pale grey studio backdrops, view transitions that carry the car from fleet to booking, a live booking estimate
- [Enlightr](https://lexingtonthemes.com/templates/enlightr): online academy · Patterns worth reusing: square colour tiles edge to edge, no rounded corners, numbered rows, one colour per topic carried everywhere, dithered duotone portraits
- [Polchiara](https://lexingtonthemes.com/templates/polchiara): churches · Patterns worth reusing: paintings framed in arches, circles and windows drifting on scroll, star and thin-line ornaments, the same four facts on every detail page
- [Duckbutt](https://lexingtonthemes.com/templates/duckbutt): barbershops · Patterns worth reusing: full-screen sections with one idea each on a 5/7 split, small off-centre photos or one large crop, one data source for services, prices and booking
- [Westend](https://lexingtonthemes.com/templates/westend): Nordic real estate · Patterns worth reusing: listing cards with price per m², energy class and viewing dates, a recently-sold table, uppercase headings, dark footer with a full-width wordmark
- [Ashgrove](https://lexingtonthemes.com/templates/ashgrove): tattoo studios · Patterns worth reusing: split display headings pushed to opposite edges, centre photo rail with fact rows on both sides, square markers as the only ornament, black and white
- [Dusk](https://lexingtonthemes.com/templates/dusk): conferences · Patterns worth reusing: duotone speaker portraits on midnight cards, per-day cobalt schedule bars, Swiss grid with generous spacing
- [Riflesso](https://lexingtonthemes.com/templates/riflesso): photo studios · Patterns worth reusing: one four-column grid from nav to footer, crop marks over columns, covers that grow under the cursor, images that grow into their page
- [Ottis](https://lexingtonthemes.com/templates/ottis): restaurants · Patterns worth reusing: full-screen panels that scroll sideways on desktop with a slim colour rail, shutter-slat photos that open to colour on hover, big uppercase type
- [Astromax SP](https://lexingtonthemes.com/templates/astromaxsp): design studios · Patterns worth reusing: titles in nine columns and facts in the last three, sticky work showcase that wipes between projects with the name in giant type, statements that ink in word by word
- [Studiomax](https://lexingtonthemes.com/templates/studiomax): model agencies · Patterns worth reusing: a 3D portrait row that turns with scroll, six-column grid with a small label in the first column, big grey links that turn black
- [Kævö](https://lexingtonthemes.com/templates/kaevo): brand guidelines · Patterns worth reusing: sidebar chapter navigation with scroll spy, live type tester with sliders, tiled specimens with captions, square corners
- [Sandstone](https://lexingtonthemes.com/templates/sandstone): interior designers · Patterns worth reusing: rounded photo panels on a stone ground, full-height photo panels with short captions, fact rows and galleries in case studies
- [Coleman](https://lexingtonthemes.com/templates/coleman): gyms and studios · Patterns worth reusing: full-bleed athlete photography with a thin live interface on top (clock, open status, next classes), a real timetable driving every page, edge-to-edge tiles with no gaps
- [Scarlet](https://lexingtonthemes.com/templates/scarlet): dental clinics · Patterns worth reusing: split heroes, soft sage tones, rounded cards, treatment pages with steps, duration, price and questions, one switch that turns all motion off
- [Bastion](https://lexingtonthemes.com/templates/bastion): construction · Patterns worth reusing: video hero over a skyline with project stats and a contact card, case-study project pages, photography leads and type supports
- [Mulberry](https://lexingtonthemes.com/templates/mulberry): accounting firms · Patterns worth reusing: order and calm: grids, stats, pricing clarity, case studies told as numbers
- [Vanta](https://lexingtonthemes.com/templates/vanta): schools · Patterns worth reusing: big rounded panels in stage colours, photos cropped into circle, arch and square, footer shapes that grow on arrival, an age ruler that fills stage by stage
- [Ella Mae](https://lexingtonthemes.com/templates/ellamae): boat and machine makers · Patterns worth reusing: product cut-outs on grey panels with specs right under them, tile buttons with the label on top, a step configurator ending in a quote, comparison tables
- [Brightlight](https://lexingtonthemes.com/templates/brightlight): invoicing SaaS · Patterns worth reusing: shader tiles that hold one centred card, hero product cards that stay while you scroll, two-tone headings, grey and white buttons, no accent
- [Aubergine](https://lexingtonthemes.com/templates/aubergine): landscapers · Patterns worth reusing: navigation as three large words over a photo slideshow, before/after per project, a year of care by season, composition that changes page to page
- [Spaziobianco](https://lexingtonthemes.com/templates/spaziobianco): fintech · Patterns worth reusing: quiet pages with one action per block, detail pages with a readable column and a sticky aside, integration pages with a sticky connector card
- [Semplice](https://lexingtonthemes.com/templates/semplice): photographers · Patterns worth reusing: a photo ribbon on a slight 3D curve that follows scroll and drags, centred glass navigation with a live city clock, sections opening on a hairline with a mono label, a contact-sheet archive
- [Carrington](https://lexingtonthemes.com/templates/carrington): law firms · Patterns worth reusing: attorneys, cases, offices and awards as structured pages, consultation flows, professional restraint
- [Flaco](https://lexingtonthemes.com/templates/flaco): architects · Patterns worth reusing: one screen, no scrolling: every page is one photograph with text laid over it, names rolling in word by word, meta across top and bottom
- [Newport](https://lexingtonthemes.com/templates/newport): homeowner associations · Patterns worth reusing: announcements first, documents easy to find, governance explained plainly
- [Rosewood](https://lexingtonthemes.com/templates/rosewood): contractors · Patterns worth reusing: calm editorial rhythm, large photography, case studies and process pages
- [Northbound](https://lexingtonthemes.com/templates/northbound): weddings · Patterns worth reusing: photo-forward storytelling, RSVP, schedule and gallery with no clutter
- [Copperlane](https://lexingtonthemes.com/templates/copperlane): car workshops · Patterns worth reusing: fixed price list with durations, real repair case files line by line, live estimate beside the booking form, open-now status in the workshop's time zone
- [Matterhaus](https://lexingtonthemes.com/templates/matterhaus): architecture studios · Patterns worth reusing: white space against image weight, split layouts for projects and studio, quiet type
- [Flabbergasted](https://lexingtonthemes.com/templates/flabbergasted): voice AI · Patterns worth reusing: a voice playground in the hero, seven semantic colour tokens driving stripes and meshes, sticky pricing header with a full comparison table
- [Ælen](https://lexingtonthemes.com/templates/aelen): physiotherapy · Patterns worth reusing: linen and birch palette with a mauve accent, a booking page with live summary, an exercise library with filters, fine-line icons
- [Trendspotter](https://lexingtonthemes.com/templates/trendspotter): AI tool directory · Patterns worth reusing: two-tone headings, tools as rows with a category-tinted logo tile, filters in the browser, a multi-step submit form with a live preview
- [Pro FolioX](https://lexingtonthemes.com/templates/profoliox): designer portfolios · Patterns worth reusing: small grey label left and content right on 12 columns, index rows with thin rules instead of boxed cards, one red accent
- [Carbon](https://lexingtonthemes.com/templates/carbon): website directories · Patterns worth reusing: each page opens with one line of text and lets the grid do the rest; big-word filters with counts
- [Author](https://lexingtonthemes.com/templates/author): hotels · Patterns worth reusing: 12 columns with a four-column rail for titles and facts and one thin line down its edge, full-bleed photo hero and footer, amenities as icons
- [Phanatik](https://lexingtonthemes.com/templates/phanatik): sports news · Patterns worth reusing: one story card in four sizes does every list, a live scores ticker in the sticky nav
- [Hirewise](https://lexingtonthemes.com/templates/hirewise): careers sites · Patterns worth reusing: rounded photos and light cards, one colour and mark per team used on chips and cards, salary bands on every role
- [Quartiere](https://lexingtonthemes.com/templates/quartiere): real estate · Patterns worth reusing: view transition from the card photo to the listing hero, neighbourhood guides with prices, a mega menu over the page
- [Outkast](https://lexingtonthemes.com/templates/outkast): PR agencies · Patterns worth reusing: a headline full of client photos, one family in medium weight, flat ink and grey buttons, no accent
- [Streamer](https://lexingtonthemes.com/templates/streamer): online radio · Patterns worth reusing: the same player card opens every show and episode, plain rows like a station log, an audio-reactive shader
- [Simplexity](https://lexingtonthemes.com/templates/simplexity): product designers · Patterns worth reusing: the page split in two halves like the navigation, full-bleed projects with captions holding in the middle of the screen
- [Snowpeak](https://lexingtonthemes.com/templates/snowpeak): magazines · Patterns worth reusing: rounded bento cards in topic colours, a floating navigation that opens into pill links and remembers its state
- [Hemingway](https://lexingtonthemes.com/templates/hemingway): magazines and podcasts · Patterns worth reusing: one fixed order on every story card (title, standfirst, person, topic and date), a different layout per page type
- [Williamsburg](https://lexingtonthemes.com/templates/williamsburg): stores · Patterns worth reusing: oversized wall titles, full-bleed product tile grids, a details drawer, OKLCH tokens with one rust accent
- [Buio](https://lexingtonthemes.com/templates/buio): Web3 · Patterns worth reusing: dither shaders in plain WebGL (planet, terrain, pixel 404), dithered portraits and covers, white on near-black
- [Alfred](https://lexingtonthemes.com/templates/alfred): security SaaS · Patterns worth reusing: charcoal and warm grey with serif type, incident reports typeset as documents, line drawings coloured from tokens
- [Kotei](https://lexingtonthemes.com/templates/kotei): growth agencies · Patterns worth reusing: every section opens with a huge title over a full-width rule, small caption left and content right, one lime accent, results first
- [ZeroIndex](https://lexingtonthemes.com/templates/zeroindex): API docs · Patterns worth reusing: docs and home in one shell, one page per endpoint with request tabs beside the response, ten tokens with light and dark values
- [Prima Persona](https://lexingtonthemes.com/templates/primapersona): one-page portfolios · Patterns worth reusing: one focused page, large project images with subtle parallax, a theme toggle in the footer
- [Halden](https://lexingtonthemes.com/templates/halden): app sites · Patterns worth reusing: phone mockups built in HTML that travel down the page, a pinned how-it-works, one download action per block
- [Kinfolk](https://lexingtonthemes.com/templates/kinfolk): beauty stores · Patterns worth reusing: every page on one grid of 2 px lines, plain ruled rows for lists and orders, black, white and one grey
- [Offcut](https://lexingtonthemes.com/templates/offcut): museums · Patterns worth reusing: each page opens on a full-screen idea (a gallery hall, works on wires, stamps to click), facts as ruled rows with red labels, Instrument Serif with Instrument Sans
