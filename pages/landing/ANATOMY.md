[Landing pages](README.md) · [Heroes](HEROES.md) · [Templates](TEMPLATES.md) · [Layout Rulebook](../../rules/layout/README.md)

# Anatomy of a premium landing page

**Why the best templates look expensive, measured.** These numbers are a starting point for a 1440 px desktop and a
390 px phone; the design system tokens replace them.

## The frame

- **Content width**: Desktop: 1200 to 1280 px, 12 columns, 24 px gutters · Phone: full width, 20 px side padding · Why: one edge everything aligns to
- **Section spacing**: Desktop: 120 to 160 px between sections · Phone: 72 to 96 px · Why: space is what makes it feel calm and costly
- **Inside a section**: Desktop: heading block, 48 to 64 px, then content · Phone: 32 to 40 px · Why: heading and content read as one unit
- **Type scale**: Desktop: hero 64 to 96 px, section headings 40 to 56 px, body 17 to 18 px · Phone: hero 40 to 48 px, headings 30 to 36 px, body 16 to 17 px · Why: two sizes do most of the work
- **Line length**: Desktop: 50 to 70 characters for body · Phone: full width · Why: readable paragraphs
- **Radius**: Desktop: one value for cards (12 to 20 px), one for buttons · Phone: the same · Why: consistency reads as quality
- **Colours**: Desktop: one background, one surface, one ink, one accent · Phone: the same · Why: the accent marks only what to press

## The sections, in order

1. **Navigation.** Logo left, four or five links, one button right. Becomes a compact bar on scroll; hides on the way
   down on long pages ([hide header](../../motion/effects/fx/hide-header/)). On phones, a menu that opens as a full sheet.
2. **Hero.** One promise in eight words or fewer, one sentence that says who it is for, one primary button and at most
   one secondary link. The visual shows the product or the result. No label above the heading, no line of subtext
   under every element (`SL-16`, `SL-79`). See [HEROES.md](HEROES.md).
3. **Proof bar.** Five to eight customer logos in one muted colour, or a single line of proof ("4.8 from 2 100
   reviews"). Only real customers (`PS-01`).
4. **The problem or the change.** One short section that names the situation the visitor is in, in their words.
   Optional for products people already understand.
5. **How it works.** Three steps or a short product tour with real screenshots, not illustrations of laptops.
6. **Features.** A bento grid of four to six cells of different sizes; the largest cell holds the main feature with a
   real UI crop. Each cell: a short heading and one line, no icon soup (`SL-73`).
7. **Deep feature sections.** Two or three alternating text and image rows for the features that sell. Each image is a
   real screen, cropped tight, with a little motion on scroll.
8. **Proof in depth.** Testimonials with names and faces, a case study with a number, or a wall of short quotes.
9. **Pricing.** Three plans at most, the recommended one in the middle ([pricing blueprint](../blueprints/pricing.md),
   `PS-03` to `PS-06`).
10. **FAQ.** Six to ten real objections answered in one or two sentences each. Good for SEO and AI answers (`SEO-33`).
11. **Final call to action.** The promise again, bigger, with the same button as the hero.
12. **Footer.** Product links, company, legal, social, language; a newsletter field only if there is a newsletter.

Not every page needs all twelve. A waitlist page is hero, proof, three features and the form.

## Motion that template designers use

- **Load:** the hero heading and button rise 16 to 24 px and fade in, 500 to 700 ms, staggered by 60 to 80 ms.
  Nothing else animates on load.
- **Scroll:** sections fade up once, 12 to 20 px, as they enter. Images can scale from 1.04 to 1. No element animates
  twice.
- **One signature moment:** a scroll-pinned product tour, a 3D object or a tunnel. One per page (`EF-20`).
- **Hover:** buttons darken or lift 1 to 2 px; cards lift and the image zooms slightly. No cursor glows (`SL-34`).
- **Press:** every button answers instantly ([press](../../motion/effects/fx/press/), `IN-02`).
- **Reduced motion:** everything appears in place, with no movement.

## What makes a template look cheap

- a different radius, shadow or spacing on every card
- three accent colours and gradients on every section (`SL-01`, `SL-02`)
- icons in coloured circles above every feature (`SL-73`)
- a label above every heading and a line of grey text under it (`SL-16`, `SL-79`)
- stock photos of people pointing at laptops
- every section centred, every section the same height
