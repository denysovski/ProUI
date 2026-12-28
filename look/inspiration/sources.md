# Where to look: sources by job

[Inspiration](README.md) · [Galleries](INSPIRATION.md) · [Details.so study](site-studies/details-so.md) · [Making gradients](../../code/toolkit/gradient-making.md)

Each source is good at one kind of question. Open the one that answers the question you have now, not all of
them. Researched in December 2026 from the sources' own pages.

## The split

- **Whole sites**: what a studio-grade site of this industry looks like: Open: [Details.so](#detailsso) site pages, Awwwards, Curated, Dark · It gives you: real production sites, filtered by industry and style · Stage: Research
- **One section**: a better hero, footer, pricing, team or contact: Open: [Unsection](#unsection), [Supahero](#supahero) (heroes only), Details.so categories · It gives you: single sections from real sites, filtered by type and style · Stage: Structure
- **One moment of motion**: a preloader, page transition, menu, scroll scene, hover: Open: [Details.so](#detailsso) (Transitions, Scroll, Pointer) · It gives you: short recordings of the interaction on the live site · Stage: Motion pass
- **A component**: a button, card, tab, accordion, dropdown: Open: Details.so UI elements and Vault, Bencho, 21st.dev · It gives you: component-level references, some with code · Stage: Build
- **A gradient or background picture**: Open: [Backgrounds Supply](#backgrounds-supply) · It gives you: 2,500 finished backgrounds in 70 collections · Stage: Type and colour
- **To make a gradient**: Open: [Gradient Lab](#gradient-lab), the tools in `code/toolkit/gradients.md` · It gives you: an editor that exports PNG, video or a live embed · Stage: Type and colour

Rule of thumb: whole-site galleries teach rhythm and tone, section libraries teach layout options, motion
libraries teach timing, background libraries supply material. Never take copy, logos, photos or code (`IM-09`).

## Details.so

- **What it is:** a library of single moments from live production sites, tagged by hand and added weekly.
  Every site has its own page that lists all of its captured moments, so it works both ways: by site and by
  moment. It also has an MCP server, so an agent can search it directly when it is connected.
- **Taxonomy (December 2026):**
  - UI elements: 3D, accordion, button, card, carousel, list, modal, rows, tabs.
  - Structure: CTA, footer, hero, legal, navigation (drawer, dropdown, fullscreen, morphing).
  - Page sections: 404, article, blog, case study, contact, content, about, FAQ, features, services, steps,
    newsletter, portfolio, pricing, products, social proof, logo, testimonial, stats, team, timeline.
  - Transitions and loading: contextual transition, page transition, preloader, section transition.
  - Scroll: media showcase, scroll animations, horizontal scroll, parallax, pinned scroll, stacked scroll,
    text showcase.
  - Pointer and hover: card hover, cursor interaction.
  - Industries: AI, architecture, art, crypto, education, fashion, finance, food, health, hospitality,
    industrial, legal, media, music, portfolio, product design, real estate, SaaS, sports, studio, video.
  - Styles: brutalist, corporate, editorial, experimental, image-led, luxury, maximalist, minimal, organic,
    playful, retro.
- **How to use it:** open the industry, pick three sites, open each site page and note which moments it was
  captured for. Those are the parts the site is known for. What we learned from about 70 of them is in
  [site-studies/details-so.md](site-studies/details-so.md).

## Unsection

- **What it is:** section-first inspiration, several thousand single sections from real sites, plus hover
  effects and an SVG shape library.
- **Taxonomy:** 14 section types (hero, feature, CTA, pricing, testimonial, footer, navbar, FAQ, blog, team,
  contact, logo, portfolio, blog header) and 17 style filters (minimal, flat, light, dark, colourful, pastel,
  black and white, card-based, bento, gradient, 3D, large typography, text-heavy, image-focused, vector,
  visible borders, uncommon).
- **How to use it:** filter by the section and one style that matches the direction, collect three options
  that are not "three cards in a row", and write down what each one answers for the visitor
  (`pages/blueprints/sections.md`).

## Supahero

- **What it is:** a free curated library of hero sections only.
- **How to use it:** in the outline step, when the first screen is the problem. Compare heroes side by side
  for four things: what fills the screen (product, person, type, place), where the headline sits, how many
  words it has, and whether there is one action or two. Then pick a hero pattern from `pages/landing/` that fits
  the content.

## Backgrounds Supply

- **What it is:** a paid library (one payment) of about 2,500 backgrounds in some 70 collections: gradients,
  mesh, grain, chrome, halftone, blur, aurora, glass, silk, smoke, plasma, ASCII and animated MP4s. Files are
  16:9 PNG, mostly about 3K, some 4K. Commercial use in client work and websites is allowed; reselling the files
  is not. Some backgrounds are free.
- **How to use it:** only when the brand needs a material the palette cannot draw in CSS. Recolour or choose
  close to the palette, crop a phone version, convert to AVIF/WebP (`GR-21`, `GR-13`).

## Gradient Lab

- **What it is:** a free browser editor from Backgrounds Supply for animated shader gradients, with 70-plus
  looks and about 200 presets, OKLab/OKLCH blending, grain, dither and tone controls, and PNG, MP4/WebM or
  live-embed export. Settings live in the URL.
- **How to use it:** see [Making gradients](../../code/toolkit/gradient-making.md). Export a still for most uses; a
  moving one follows `GR-20`.
