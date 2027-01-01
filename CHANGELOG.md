# Changelog

## 8.11.0 (2027-01-01)

- **Lenis in the showcase:** the wheel moves the page softly, and so does everything that scrolls inside a demo, in its window and in the code. It runs only while something moves. Fingers, weak devices and reduced motion keep the scrolling of the browser.

## 8.10.0 (2027-01-01)

- **Bubble tabs:** solid circles that never lie on top of each other; pressed into a corner for about a second they burst and the tab begins again. Slower.
- **Filling accordion** (was pouring): no stream any more, the water comes in from the right and goes on moving quietly, a little more under the pointer.
- **Loaders:** eight orders of dots instead of four and six new soft shapes. The petal loader starts softly.
- **Smoother:** hover index keeps the old picture until the new one covers it, morph moves real sizes so nothing is stretched, reorder comes down slowly and its colour fades after it, blur slide follows with its height and cuts nothing, skeleton leaves and fills row by row, dialogs close faster.
- **Fixed:** the quick window kept a place for a scrollbar that was not there and moved the page to the left.
- **Showcase:** five quiet seconds after somebody pressed something, the demo goes back to its first state and plays by itself again. The dark layer no longer stays after a dialog is closed. No text cursor in demos. The section with whole pages is gone.

## 8.9.0 (2027-01-01)

- **Redrawn effects:** compare (one white line, only the line can be dragged), rib swap (every rib carries the old and the new picture, no empty moment), word split (one picture, a clean end), zoom text (flies through the hole of a letter, drawn as SVG and sharp at any size), count up and progress ring (digits roll on drums with a blur of their own speed and never move sideways).
- **Buttons:** the label turns white wherever the colour passes under it (ripple, spotlight, download), the download number runs softly, the border of draw is a real line that also leaves smoothly, a thinner fold on peel, the arrow sits in the middle of the line.
- **Smoother:** hide header leaves in a quarter of a second, icon morph swells, leans and comes back, hover members show one name at a time, coverflow has clean edges and proper arrows.
- **Showcase:** the demonstrating hand steps aside as soon as a real pointer comes into the tile, so the first link always answers. Shorter pages inside the demos, a gliding mark in the side rail that closes when you leave, pointer cursor on everything that can be pressed.

## 8.8.2 (2027-01-01)

- **The showcase for every device.** Styles are in the page and the scripts in one file: 7 files instead of 18, the first picture in half the time on a slow phone. Smaller pictures for phones, a smaller typeface, and a light mode that switches itself on when a device cannot keep up.
- **Fixed:** on a phone the finger got caught in the first demo that scrolls and the page could not go on.
- **Fixed:** older browsers without constructable style sheets show the demos too.

## 8.8.1 (2027-01-01)

- **Fixed:** a browser that still held the page of an older version got the new files for it, and every tile stayed empty. The page now notices this and fetches itself again.

## 8.8.0 (2027-01-01)

The showcase is built again, light enough for any computer.

- **No iframes and no loader.** A demo is put into the page when its tile is on the screen and taken out when it is gone. At most a handful live at the same time.
- **Only simple demos.** 115 stay on the page; gradients, shaders and page transitions are still in `motion/effects/fx/`, but do not play there. The one gradient is on the first screen.
- **A new foot** with a range of hills made of dots. Under the pointer they turn into ones and zeros.

## 8.7.1 (2027-01-01)

- **The showcase makes everything ready first.** A short loader, then no demo has to be loaded while somebody scrolls. Sleeping demos cost nothing.
- **A demo that lives from scrolling keeps the wheel**, so the page never moves under it.
- **Fixed:** `scroll-draw` in the showcase never finished its line; `app-nav` threw an error while its pager had no width.

## 8.7.0 (2027-01-01)

A showcase you can play with.

- **Demos play while they are on the screen** and rest when they are not. Each one can be tried in its tile, has a button that plays it again, and only the line under it opens its window.
- **App bars stand twice:** one plays by itself, one is yours to scroll and press.
- **No photographs.** Plain panels in blue, grey and black, larger tiles, fewer in a row.
- **The first screen opens like a scene** and steps back in depth while the page comes over it. The bar has one line and nothing in it changes place.
- **Made again:** `goo-accordion` (real water), `bubble-tabs` (circles that push each other), `snap-slider`, `rib-swap`, `glass-compare` (also for two whole screens), `hover-members`, `blur-lines`, and the ribbed letters, now drawn with WebGL.
- **Softer dialogs:** `kit.confirm` grows out of the button that asked; `quick-modal` lands in three beats.
- **Fixed:** in `gap-reorder` a row could not be dropped in the first or the last place; names in `hover-members` piled up when the pointer moved fast.

## 8.6.0 (2027-01-01)

A showcase that stands still until you point at it.

- **Nothing plays by itself any more.** Every tile is a picture; its demo is loaded under the mouse and taken away afterwards. Scrolling has nothing left to wait for.
- **The code is there too.** A demo opens in a window over the page with its prompt, HTML, CSS and JavaScript, each with a copy button.
- **Glass without a border.** `glass`, `glass-tabs`, `glass-stack`, `live-pill` and `glass-compare` are now a blur, a light from the corner and a long shadow.
- **Gradients follow the pointer**, softly and in every frame (`gradient-field`, `ribbed-glass`; `data-follow="off"` stops it).
- **Eighteen typefaces** instead of one, a demo that shows them, and dark pictures, portraits and 3D objects instead of light houses.
- **Fixed:** the shine on a button broke off when the mouse left.

## 8.5.0 (2027-01-01)

Hybrids, and a showcase that keeps up.

- **Six hybrid effects:** `ribbed-light` (the light of the LUNIS handbook as a background), `glass-tabs`, `glass-stack`, `live-pill`, `rib-swap` and `glass-compare`. 85 effects in all, each with a prompt.
- **New showcase:** a first screen with the ribbed light, a glass bar that goes away on the way down and returns on the way up, smooth scrolling with Lenis, photos from Unsplash with their authors in the footer, and two new groups, Hybrids and Components.
- **Much lighter:** buttons without a frame each, three demos loading at a time, wireframes, and nothing that plays off the screen.
- **Fixed in the effects:** `dock-menu` stuttered (a blurred panel over a moving page, and focus jumping in the middle), the shrinking app bar closed off centre, the old name in `hover-members` was drawn over the whole section, `floating-navbar` blurred a changing shape in every frame, `gradient-reveal` drew six times more points than anybody sees, and a like button now says its number to screen readers.

## 8.4.0 (2027-01-01)

Settings, so that nobody has to write to support.

- **[A plan for the settings page](pages/blueprints/settings.md).** Fifteen things in four groups (Profile, Preferences, Billing, Account), how each row behaves, what asks for the password again, what the server must do behind it, what stores and the law ask, a prompt and a checklist.
- **[A ready page](code/recipes/app-kit/settings.html)** in the app kit with all fifteen working, in light, dark and on a phone. Also in the live showcase.
- **Seven new rules:** `DB-33` to `DB-35`, `SEC-56`, `SEC-57`, `PE-35`, `CP-23`. 694 in all. The steps *build* and *ready*, `ship`, the security checklist and the map know about them.
- **App kit:** questions name both answers (`keep: 'Keep Pro'`), a menu that opens upwards stays at its button while you search, no blue cross of the browser in its search.

## 8.3.0 (2026-12-31)

See it before you ask for it.

- **[Live showcase](https://denysovski.github.io/ProUI/).** Navigation, app bars, text, buttons, scroll, photos, glass and light, forms, loading, movement and whole pages, all running on one page. Open one to see it large, on a phone's width, and to copy its prompt.
- **One file is one demo.** `showcase/demos/`, how to add one is in `showcase/README.md`. Every push to `main` publishes it.
- **New on the page:** a mega menu, a split bar, a side rail, a command bar, letters that change weight, lines that rise, light in the letters and letters behind ribbed glass.
- **Fixed:** the closed bar of `settle-menu` showed square corners over a picture in Chrome.

## 8.2.0 (2026-12-30)

One way of moving, and fast before anybody complains.

- **Settle, the easing model.** `motion/easing/`: four curves, a spring without a bounce, one tempo, `ease.css` to copy, `ease.js` for GSAP, Motion and canvas, a demo. A shape starts with one side, the other follows a beat later, contents land last. Every new project uses it (`MO-43`, HARD RULE); the chain does not close the step *build* without it.
- **Two effects on it:** `settle-menu`, a bar that opens into the whole menu, and `icon-morph`, one icon that flows into another. The older effects read the same names.
- **Slow, and you can't tell yet** (`code/production/SLOW-APP.md`): nothing zipped, saving one by one, one slow step, waiting for the server, the same page built again. Measured, with code, and with what must stay safe.
- **The scripts look for it:** `proui-scan` names `transition: all`, too many curves and a trip to the database per row; `proui-verify` names text sent without compression and the slowest answer of the server.
- Eight new rules: `MO-43` to `MO-47`, `PF-39`, `PF-40`, `SEC-55`. 687 in all, 79 effects.

## 8.1.0 (2026-12-28)

Light: gradients and glass that look like the real thing.

- **Real glass.** `motion/effects/fx/real-glass/` bends the picture behind it with the law of refraction, splits a little colour at the rim, has a lit edge and weight. WebGL over photos and gradients in every browser, an SVG filter over living pages in Chromium, a frosted version for the rest.
- **Nine gradients** in `gradient-field/`: mesh, beam, corner, silk, aurora, orb, horizon, smoke, dawn. Mixed in OKLab, no grey middle, no bands, still or moving, PNG on request.
- **See both:** `motion/effects/fx/glass-demo.html`.
- **New guides:** [Making real glass](code/toolkit/glass.md), nine kinds of gradient with colours in [Making gradients](code/toolkit/gradient-making.md), [A dashboard that answers](pages/blueprints/dashboard.md) with buttons, windows and movement, and [eleven shots studied](look/inspiration/site-studies/eleven-shots.md).
- Six new rules: `GR-24` to `GR-26`, `DB-30` to `DB-32`. 679 in all, 77 effects.

## 8.0.0 (2026-12-28)

A new order, and a lot to start from.

- **Seven folders instead of twenty-three.** `workflow`, `pages`, `look`, `motion`, `code`, `grow` and `rules`, each answers one question. The README says what every part is for. Old paths still open: `read recipes/dropdowns.md` finds `code/recipes/dropdowns.md`.
- **No pictures in the guides.** 27 covers and all screenshots are gone. Only the opening picture stays, and the font sheets as links.
- **Six ready landing pages** in `pages/landing/templates/`: health in the ember look, software, studio, shop, mobile app, festival. Plain code, responsive, moving, with one shared motion file.
- **Thirty-six button reactions**, a **size finder** that a shop remembers, and **ribbed glass**. 75 effects now.
- **App kit** for web apps: shell, filters, table, command palette, detail, toasts with Undo, settings, light and dark from two seeds; and a guide which part fits which job, after a study of Saas UI.
- **From one user to many** (`SCALE.md`): load test, indexes, caching, jobs, more servers, with code that was run and measured. New `scripts/load-test.mjs`.
- **Gradient studio:** a tool that makes the glowing ribbed gradients and saves them in the size of a post, a slide or a website.
- **Study of Pelmatech**, 13 new rules (`PF-35` to `PF-38`, `CM-16` to `CM-19`, `DB-27` to `DB-29`, `IX-35`, `GR-23`), 673 in all.
- Every link and path in the guides is checked on every push (`scripts/check-links.mjs`).

## 7.2.0 (2026-12-27)

Every rule, effect, prompt and guide read again and checked against the others.

- **One rule, one place.** 120 rules that said the same as another one were merged: 660 remain, each with everything its doubles knew. Old numbers still work: `rules PE-10` prints `PE-23`, and every rulebook lists what moved.
- **Rules no longer contradict each other.** Form labels always stay (`DC-02`, `FO-02`). Steps and pictures are never numbered, also not in our own briefs, sections and gallery (`SL-17`). One number of retries (`ST-17`). Own controls, but no rebuilt behaviour (`CQ-03`, `IX-33`). Page transitions up to 400 ms in an app, 900 ms on a brand site (`IN-24`). No italics as decoration (`SL-23`).
- **A prompt for everything.** New [effects/fx/PROMPTS.md](effects/fx/PROMPTS.md) with one for each of the 72 effects, one in each of the 17 styles, a common one for the 80 Framer sections.
- **Section stack and stack scroll are one effect**, for cards and for whole sections.
- **Fixed:** `BLACK COAL` had lost its heading, `QUIET STUDIO` was missing from the overview, shape stretch broke its outline on phones, wrong rule numbers in several guides, old words from before the chain ("checkpoints", "passes").
- `F-66` is now contact in three taps, as `FO-19` asks. `MODERN SWISS`, `QUIET STUDIO` and `FRAMER` have effect presets.
- `rules SL-17` prints a single rule.
- The check that runs on every push now fails when an effect, brief or style has no prompt, when something is listed twice, when a merged number is used in a guide, or when a quoted count is wrong.

## 7.1.1 (2026-12-26)

- **The CI template downloads nothing.** `quality.yml` runs the two scanners from the project's own `proui/tools/`. `proui.mjs start` now puts them there together with the other tools.
- The scanners skip `proui/tools/`, so they no longer report themselves.
- The package no longer mentions build scripts that are not in it.

## 7.1.0 (2026-12-26)

- **No change to your settings without your yes.** `start` only makes a `proui/` folder. The Claude Code hook is now a separate, optional `guard`: it shows the exact change first and writes it only after you agreed. `guard off` removes it.
- **No copied code from other libraries.** The 33 Motion Primitives files are gone; the catalogue links to the original project.
- **Nothing installed from "latest" or from a remote address.** Commands that pulled components from registries were removed; the install guide says how to add one safely. Every npm package that is still named has an exact version, also in the CI template.
- Every path in the guides points to a file that is in the package.

## 7.0.0 (2026-12-26)

- **One chain instead of a manual.** `workflow/` is now twelve short pages, from a wish to a live site. Each says what it starts from, what to read, what to do, how to close it and what the next one takes over. They replace the 37 KB `WORKFLOW.md`, `GATES.md` and the 24 gates.
- **One script that leads.** `scripts/proui.mjs` prints the current step, refuses the next one without proof, and opens the right file: `find <word>`, `rules <PREFIX>`, `read <file>`. It replaces `proui-gate.mjs`. A check step has to say what each of its rulebooks changed.
- **`SKILL.md` is a quarter of its old length.** It starts the script and holds only what is true in every step. The long list moved to [MAP.md](MAP.md).
- **No tables.** 469 of them became lists in every guide, rulebook and catalogue.
- A small job has its own page, `workflow/small.md`.

## 6.0.0 (2026-12-26)

- **Gates** (`PE-34`, HARD RULE, `workflow/GATES.md`): the workflow is now a row of 24 locked doors. `scripts/proui-gate.mjs` refuses to skip or to close a door without proof, and with `--hook` Claude Code cannot finish while one is open. Small jobs have two.
- **Browser check** (`scripts/proui-verify.mjs`): every page at six widths; fails on sideways overflow, broken, stretched or blurry images, text that cannot be read over photos and gradients (measured on the pixels), cut text, small targets, layout jumps, content that never appears and errors. An old report stops counting the moment the code changes.
- **Real life** (`ST-22`, HARD RULE, `production/REAL-LIFE.md`): thirteen interruptions from a call at Pay to a dead battery, with fixes, tests and a draft helper.
- **No results and sold out** (`ST-06` now a HARD RULE, `ST-23`, `blueprints/no-results.md`): did you mean, closest matches, notify me, and a search that forgives typos.
- **No contact form** (`FO-19` rewritten): one question at a time, a phone number or email last, straight to WhatsApp or email.
- **Hover lifts, it does not jump** (`IX-34`, HARD RULE): 1 %, 0.3 s, Apple's curve; photos never zoom on their own.
- **Ten premium interactions** (`MO-42`) and **ten app navigations** (`NV-17`) as ready code with demos in `effects/fx/`.
- **Nine laws** (`PS-28`, `references/ui-laws.md`).
- The README has no tables any more. 780 rules.

## 5.15.0 (2026-12-22)

- **Made by hand** (`IX-33`, HARD RULE): nothing on screen is drawn by the browser. Number arrows, date and colour
  pickers, select lists, suggestions, tooltips, file buttons, checkboxes, scrollbars and dialogs are the project's own.
  `IX-02`, `IX-12` and `CQ-03` now say the same; the components pass, the final checklist and the scanner check it.
- New recipe `recipes/own-controls.md`, built and tested on InvoiceIt. 773 rules.

## 5.14.0 (2026-12-20)

- **Details.so study** (`inspiration/site-studies/details-so.md`): 56 studio-grade sites measured by the moments
  Details.so captured them for (hero 62 %, footer 46 %, preloader 38 %, page transition and pinned scroll 25 %,
  fullscreen menu 23 % against dropdown 16 %, 3D only 9 %), ten read live with Thunderbuns as the reference
  (Motive, PDA, LORD, Monument, Oblik, Premotio, CRAV, Vaulk, Studio Freight): home page orders, how headlines,
  navigation, calls to action, contact lines and footers are written, spacing, a motion timing table for
  preloaders, page transitions, menus and reveals, how they stay fast, type and colour, five build prompts.
  Sites with italic display type left out.
- **Sources by job** (`inspiration/sources.md`): which source answers which question: whole sites (Details.so
  site pages), one section (Unsection, Supahero), one moment of motion (Details.so transitions and scroll),
  components, gradient pictures (Backgrounds Supply), making gradients (Gradient Lab). Details.so taxonomy and
  its MCP server, Unsection's 14 section types and 17 styles.
- **Making gradients** (`toolkit/gradient-making.md`): choosing CSS, a picture or a shader by the job; mixing
  in OKLCH/OKLab without the grey middle (longer hue, a chroma midpoint); mesh proportions; grain, dither,
  halftone; using library backgrounds; moving gradients as video; code. Gradient Lab, Backgrounds Supply and
  the Learn UI generator added to `toolkit/gradients.md`.
- **Gradient rules** `GR-17` to `GR-22`: pick the source by the job, no grey middle, grain at the size it is seen,
  animated gradients behave like video, art-direct bought backgrounds, not a gradient for every section.
  772 rules.
- **No italics** for the owner's sites (`style/MY-STYLE.md`).

## 5.13.0 (2026-12-10)

- **UNCUT.wtf in the type choice** (`typography/README.md`): the catalogue of 163 free indie fonts (Sans 66, Serif 27,
  Mono 23, Display 47) is now a font source with a step-by-step pick (filter, shortlist three or four, Czech line,
  licence file, weights, specimen, WOFF2 self-hosting) and Google Fonts stand-ins for drafts. Added to the method in
  `blueprints/type-pairing.md`, to the Design system stage, the Type and colour checkpoint and pass in
  `workflow/WORKFLOW.md`, to `commands/typeset.md`, the directions template and `toolkit/design-tools.md`.
- **Designed footers** (`blueprints/footer.md`): six patterns (giant wordmark, footer reveal, two-tone, ruled rows,
  crop marks, sentence invitation) and a six-step way to write a footer prompt that is not generic.
- **Conversational contact** (`blueprints/conversational-contact.md`): a personal first question, a private call and a
  named reply instead of "Contact us" and a form; wording table in Czech, a three-step flow, the footer version.

## 5.12.0 (2026-12-09)

- **Line height that shows the whole font** (`TY-29`): body 1.3 to 1.6, tight display lines only where nothing
  clips them; a reveal mask gets about .22 em of room below and .08 em on the right, pulled back with negative
  margins, and the reveal starts fully below that room. Test with descenders and accents. In the final checklist and
  in `production/CUT-TEXT.md`. 766 rules.
- New cover `assets/proui-cover.png` (replaces `proui-banner.png`): Host Grotesk, quiet greys, four sites built
  with ProUI as the main element, no workflow cards.

## 5.11.0 (2026-12-09)

- **No cut-off text** (`TY-28`, HARD RULE): no letter, digit or word is ever clipped, at any width, zoom or state.
  New guide `production/CUT-TEXT.md` (tight tracking inside reveal masks, rolling counters, labels past the screen
  edge on phones, fixed boxes, `nowrap` without an ellipsis, fixed bars) and **`scripts/proui-cut-text.js`**, a
  browser check that lists every clipped text with what cut it and by how many pixels. It is in the final checklist
  and in the quality check stage of the workflow. 765 rules.

## 5.10.0 (2026-12-07)

- **Analytics** (`analytics/`): measuring what visitors actually do, only after consent. A measurement plan with
  intake questions and tool choice (GA4, Clarity, Plausible, Umami), an event dictionary (`generate_lead` on a
  confirmed send, `form_start`, `form_abandon` with the last field, `click_phone`, `section_time`, `scroll_depth`,
  each with `device_type`), consent in Czech and EU law with basic Consent Mode v2 and Clarity Consent v2, setup and
  the four reports to read, and **`kit/proui-analytics.js`**, one dependency-free script that does it all.
- **`ProUI analytics`** command (22 commands); intake round 5 asks what counts as success; the launch pass installs
  and verifies the plan.

## 5.9.0 (2026-12-06)

- **Advanced attacks** (`security/attacks/advanced.md`, `AT-90` to `AT-109`): twenty pen-test level attacks (HTTP/2
  Rapid Reset, bcrypt's 72-byte limit behind Okta's 52-character usernames, SAML signature wrapping, nOAuth, GraphQL
  aliases, 2FA replay, ReDoS, JWT algorithm confusion, request smuggling, cache poisoning and deception, spoofed IP
  headers, views that bypass RLS, `Math.random()` tokens, timing attacks, padding oracles, prototype pollution, SSTI,
  XXE, WebSocket hijacking, Spotify's Unicode usernames), each with a real case, defence and test. New level **A**.
- **Security plan** (`security/PLAN.md`): four phases from static checks to a professional test.
- **Scanner:** ten new checks for the advanced attacks; `.sql` files are now scanned (views without
  `security_invoker`).
- **Sign in with Google** (`recipes/google-sign-in.md`): `openid profile` only, account key provider + `sub`, PKCE,
  `state`, `nonce`, verified ID token, no e-mail linking, a nickname asked on first sign-in, data model and code for
  Auth.js and `openid-client`.

## 5.8.0 (2026-12-06)

- **Break tests** (`production/BREAK-TESTS.md`): nineteen things real people do that a demo never does, each with
  what to check and how to fix it, a quick list and which ones a static site needs. New rule `PE-33`. 764 rules.
- **Rebus by name:** "rebus" or "rebus design" now leads straight to `effects/fx/rebus/` and the brief from the skill
  map, and `REBUS` is a style modifier.

## 5.7.0 (2026-12-06)

- **Quiet components** (`references/quiet-components.md`): the clean studio look studied from three reference sites,
  written down as what makes it modern, twelve components, rules of thumb and a prompt.
- **`references/components.css`** and a live **`references/components.html`**: tokens plus inset hero with wordmark
  and glass card, two-tone statement, pill tag, pill button and text link, tall service cards, stat rows, panel,
  editorial intro, captioned photo grid, photo feature cards, process on glass and a quiet navigation. The grey is
  checked with `proui-contrast.mjs`.
- **Style keyword `QUIET STUDIO`.**

## 5.6.0 (2026-12-06)

- **Contrast check** (`colors/contrast.md`): a step before the type and colour checkpoint. List every text and UI
  pair with the size and weight of the chosen faces, check both themes, fix by moving OKLCH lightness, show only
  palettes that pass, check text on images and the final CSS again.
- **`scripts/proui-contrast.mjs`:** no dependencies. Reads hex, rgb, hsl, oklch, oklab and CSS variables, handles
  transparency, prints the WCAG 2.2 ratio with AA and AAA, APCA Lc as advice by size and weight, and the nearest
  passing colour for each failure. Takes one pair, a palette JSON with named pairs per theme, or a stylesheet.
  `--json` and `--ci`; CI now runs it.
- `colors/contrast.example.json`, the workflow, the skill map and the final checklist point to it.

## 5.5.0 (2026-12-06)

- **Portfolio** (`blueprints/portfolio.md`): who reads a portfolio and what they look for (NN/g survey of 204 hiring
  managers), the pages it needs, a seven-part case study, showing the work, the project list, the hero, being found,
  keeping it alive and a checklist, with sources.
- **Service and project lists** (`blueprints/service-lists.md`): ten list patterns that do not look generated,
  each with build notes, the level it needs and the ProUI effect to start from.
- **Five heroes people remember** in `landing/HEROES.md`: Split, Full-bleed, Orbit, Gallery and Wordmark, each with
  the businesses it fits, how to build it and a phone version designed on purpose.
- **Clickability** (`references/clickability.md`) and two new rules: `IX-31` make what is clickable look clickable,
  `IX-32` no ghost button for the main action. 763 rules.
- **Practice** (`workflow/PRACTICE.md`): six habits that train the eye, and the greyscale and blur tests, now part of
  the final checklist.
- **Built with ProUI:** BONE added to the showcase.
- Sources: posts by ose.builds, teseria.dev, lnunesdesigns and kopp on Instagram, credited where used; descriptions
  are paraphrased and the build notes are ProUI's.

## 5.4.0 (2026-12-05)

- **Studio effects:** 22 new plain effects in `effects/fx/` (52 in total), written from scratch after studying
  33 Annnimate animations: page transitions (fade, slide, window, card, wipe, columns, smoke), gooey preloader,
  bubble tabs, image tabs, alternating timeline, timeline steps, hover index, floating navbar, gooey menu, goo
  accordion, morphing dialog, list and bento, infinite grid, orbit gallery, zoom through text, image handoff,
  gradient reveal, horizontal case study, year dial and portrait ring, shape stretch, linked panels. Two demos:
  `studio-demo.html` and `transitions-demo.html`.
- **Rebus headline** (`fx/rebus`): centred lines mixing words, inline photos, icons and outlined words.
- **Glass** (`fx/glass`): a CSS-only glass surface with fallbacks for no blur and reduced transparency.
- **Briefs:** 33 new build briefs with prompts (63 in total).
- **Dropdowns:** `IX-29` and `IX-30`, `recipes/dropdowns.md` (popover, anchor positioning with flips, bottom
  sheets, a z-index scale) and a scanner check for hand-picked huge z-index values. 761 rules.
- **References:** `modern-look.md` (layout, gradients, fonts, text, how much text, UX, motion, speed),
  `buttons.md` with a live `buttons.html`, `swiss-modern.md` (nine chosen designs and a build prompt),
  `pins.md` (the latest 150 pins with links), `lexington.md` (all 58 Lexington Themes templates).
- **Skiper UI:** all 106 components indexed by category.
- **Style keyword `MODERN SWISS`.**
- **Own code passes the ProUI scanner:** the new effects default to a calm expo-out ease (a spring is an opt-in
  `--xfx-ease`, `MO-13`), build markup with DOM methods instead of `innerHTML` (`SEC-06`), and use `--z-cover` from
  the z-index scale (`IX-30`). Two demos no longer scroll sideways on phones.
- **Repository:** a short root README with contents; READMEs added to `effects/catalog`, `effects/kits` and the
  template subfolders.

## 2026-11-29 · New banner

- `assets/proui-banner.png` redrawn: one typeface (Inter Tight, no serif anywhere), NATURIK colours (carbon black,
  cobalt, acid lime), a large ProUI header, tilted screenshots of BrandIt Studio, ModernityRay (CourtSy) and HMOTA, the counts (759 rules,
  28 rulebooks, 30 effects, 30 briefs, 20 passes, 50 security holes) and the workflow in one row at the bottom. It
  replaces the separate how-it-works image.

## 5.3.0 (2026-11-29)

Studied from short videos by design, development and marketing creators on Instagram, and from other skill sets.

- **Anti-slop:** the three defaults go. `SL-16` a tiny label above every heading, `SL-34` a glow that follows the
  cursor and the new `SL-79` subtext under every label are no longer soft; `SL-37` dashes as punctuation. New
  `SL-80` shipping the first suggestion and `SL-81` the vibe-coded feel. The scanner finds eyebrow classes,
  pointer-driven glows, spaced dashes, subtitle classes, lone spinners and missing pressed states.
- **New rulebooks:** Instant Feedback (`IN`, 24 rules: every press answers in 100 ms, skeletons, optimistic actions,
  offline queue), Persuasion and Psychology (`PS`, 27 rules: proof, anchoring, decoy, pratfall, aesthetic-usability,
  verbatim, FOMO only when true, no dark patterns), Commerce and Ads (`CM`, 15 rules from a study of 48 brands:
  product alone on white, sell the promise, compare to the professional, whole-number prices), Code Quality (`CQ`,
  16 rules inspired by Ponytail, Karpathy's guidelines, Matt Pocock's skills, Impeccable and Condom).
- **Security:** `SEC-41` to `SEC-54`; `security/LEVELS.md` with four test levels; `security/VIBE-CODED-50.md`
  maps the fifty holes of vibe-coded apps to rules, attacks and levels; checklist I17 to I24; seven new scanner
  checks (source maps, open database rules, tokens in localStorage, weak signing secrets, default passwords,
  `alg: none`, AI tools with admin clients).
- **SEO:** `SEO-30` to `SEO-36`; new folder `seo/`: how search works, domain first (why GitHub Pages is slow to rank),
  the launch list, being the answer AI tools quote, and what counts as spam.
- **New folders:** `landing/` (anatomy of premium landing pages, fourteen hero patterns, ten page types, commerce),
  `psychology/` (27 effects and the components that carry them, video and ad structure with FOMO at the end).
- **Effects:** five new plain effects in `effects/fx/` (3D tunnel, image tunnel, genie scroll, press feedback with
  optimistic toggles, skeletons) with `signature-demo.html`; ten new briefs (fluid simulation hero, physics
  playground, particle morph, 3D tunnel, genie scroll, full-screen interface hero, liquid glass, shader gradient,
  liquid chrome logo, products that orbit and swap); `toolkit/ui-libraries.md` (Motion, Kokonut UI, Bklit UI,
  React Three Fiber, ShaderGradient, liquid glass, liquid-logo); cursor glows removed from levels, kits and presets.
- **Recipes:** `recipes/instant.md` with pressed states, optimistic actions, an IndexedDB offline queue, an app
  shell, prefetching and buttons that show their work. `production/CODE.md` for the new code pass.
- **Workflow:** six intake rounds (style, screens and offline, effects and 3D, sound only on Yes, search and
  selling, security level and code quality); new passes Psychology and commerce, Instant feedback and Code; a
  folder coverage table so no folder is skipped. Sounds: Bencho as an option, only on an explicit Yes.
- **Consistency:** every folder README opens with a cover, a navigation line and one bold sentence. Covers
  redrawn without the eyebrow crumb and glow, counts read from the repository. Workflow diagram and banner rebuilt (`assets/src/render.py`). 759 rules.

## 2026-11-28 · SL-78

- `SL-78` pulsing dots and the "coming soon" costume (hard rule), learned from a BrandIt card that used an italic serif line, a pulsing dot and a gradient wash. 653 rules.

## 5.2.0 (2026-11-28)

- **New folder `production/`:** `CONCEPTS.md` sorts about 90 engineering terms ("who's gonna tell vibe coders
  about…") into now, grows and big for websites and small apps; `RESILIENCE.md` covers 11 bad-network cases
  and 11 deletion cases with fixes, a fetch helper with timeout, content check and backoff, and tests;
  `CLEANUP.md` is the new last pass of every project (dead code, duplicates, unused components, overbuilt
  code, legacy, redundant queries, abandoned files, technical debt) with Knip, depcheck, madge and jscpd.
- Workflow: Pass: Cleanup before the quality check; the States pass checks resilience; Launch checks the
  production basics and the new legal rules; `ProUI pass cleanup`.
- New rules (no duplicates of existing ones): `ST-17` timeouts and a way out, `ST-18` unexpected answers,
  `ST-19` payment result survives a lost connection, `ST-20` links to deleted things, `ST-21` deleting is
  designed; `FO-20` lock the button while it sends; `IX-28` toasts wait while you read them; `CL-24` no
  theme flash; `LY-26` tables on phones are rebuilt, not shrunk; `SEC-38` no session tokens in
  localStorage, `SEC-39` verify the email, `SEC-40` no public storage buckets; `PE-27` deleting an account
  deletes the data, `PE-28` cancelling as easy as signing up, `PE-29` reminder before a trial turns paid,
  `PE-30` AI chat answers a crisis safely, `PE-31` production basics and nothing bigger, `PE-32` clean up
  before handing over; `SL-77` stacked tells. 652 rules.
- New blueprint `blueprints/tables-on-phones.md`: six moves with markup and container-query CSS.
- New template `templates/brand-guidelines/`: a 17-page brand book at 16:9, light and dark, prints to PDF.
- Inspiration: Designeer (Finds feed) and Saved (ad labels) updated.

## 5.1.0 (2026-11-27)

- `FO-19` is now a hard rule, "Topic first, then three fields": the visitor picks a topic (Product,
  Partnership, Bug, Other), then the form shows only name, email and a description matched to the topic.
  `blueprints/contact.md` rewritten around it.
- Inspiration: Saaspo and Unsection described from their pages (page types, industries, 13 section types);
  Bencho added (150+ live micro-interactions by trigger), also in the toolkit and the research table.

## 5.0.0 (2026-11-27)

- **New folder `security/`:** an attack library of 49 attacks in 9 groups (injection, access control,
  sign-in, shops and money, browser-side, files and server, secrets and dependencies, abuse and cost, AI
  features), each with an example, the impact, the defence at a basic and an intermediate level and a way to
  test it; the security checklist (11 basic, 17 intermediate checks); self-tests with `curl` and two test
  accounts; a report template.
- **New script `scripts/proui-security-scan.mjs`:** finds secret keys (also in Git history and build output),
  string-built SQL, shell commands, mass assignment, prices, roles and AI models read from the request,
  open CORS, unverified JWTs and webhooks, non-atomic coupons, raw HTML, open redirects, SSRF and path
  traversal. Runs in the CI template with `npm audit`.
- Workflow: the security pass now follows `security/CHECKLIST.md` and writes `proui/SECURITY.md`.
- New security rules `SEC-27` to `SEC-37`: owner checked on every object, admin checked on the server,
  allow-listed fields, the server sets every price, atomic one-time things, budgets and limits on every
  paid API, AI features that trust the prompt, secrets in Git, SSRF, open redirects, paths from input.
- New design rules from studied videos (no duplicates of existing rules): `SL-74` an arrow on every button,
  `SL-75` dot-separated slogans, `SL-76` everything in a card; `MO-34` to `MO-41` (appear from 0.97, shake a
  wrong password, directional steps, accordions to real height, no transitions during a theme switch, only
  the first tooltip waits, release velocity to a spring, less motion for frequent actions); `DC-27` alpha
  borders, `DC-28` layered shadows, `DC-29` masked scroll edges; `LY-25` dvh; `IM-16` multiply for white
  product shots; `IX-27` fewer choices in groups; `FO-19` a guided enquiry instead of a long contact form;
  `PG-29` lookbooks people can swipe and tap, `PG-30` shop the look. `CP-03` gains the AI tells "quiet",
  "real", "crafted" and "thoughtfully". 633 rules.
- New blueprint `blueprints/lookbook.md`: a clothing brand's lookbook in three levels.
- Inspiration: Curated, Details, Saaspo, Unsection, Awwwards and Spell UI described with what to use them
  for, also in the research table and the toolkit.

## 4.6.0 (2026-11-25)

- New folder `colors/`: colour schemes in `palettes.json` with generated CSS variables and a swatch sheet.
  Includes tuned replacements for pure black, white, grey, blue and red (after lay.the.designer), nine palettes
  read from recent projects and four curated sets. Designed to grow: add a palette, run `node colors/build.mjs`.

## 4.5.0 (2026-11-25)

- New blueprint `blueprints/cart.md`: a shop's cart drawer that raises the order value honestly (layout,
  free-gift ladder, one-click add-ons, paid extras done legally, what to measure), after the cart
  Shovel Studio built for Hours.
- New rules: `PG-24` (hard) the cart is a drawer that sells, `PG-25` a free-gift ladder instead of discount
  codes, `PG-26` one-click add-ons that need no choice, `PG-27` (hard, don't) a paid extra hidden in the
  checkout button, `PG-28` test cart changes on order value. 602 rules.
- Typography: "Paid display faces worth buying", ten new sans faces (Magnuvo, Xipta Sans, Hook, Forten
  Crush, GC Skywrath, Artocle, Zunero Club, Oklean, Nuvorqa, Vyreliq) with price, character, use, style
  keyword and a free stand-in for drafts.

## 4.5.0 (2026-11-25)

- Full study of unanim.studio (`inspiration/site-studies/unanim.md`): Saans in two weights, the measured type
  scale, colour, grid, the dock menu that opens upward while the page recedes, the hero that sinks under a black
  shade, blur line reveals, micro-interactions, and the studio's identity on Dribbble.
- Seven more reference sites and a pitch-deck reel (`reference-sites.md`): Journalist House, Apekon, Jeppesen,
  Motive, Blurred, InterNest, Focus Industries.
- New style `FRAMER` (`style/framer/`): the look, a motion system, 80 sections `F-01`…`F-80` with prompts,
  Framer Motion recipes and a live gallery of all 80 in plain HTML, CSS and JS.
- Twelve new plain-JS effects (`effects/fx/`): dock menu, recede hero, blur lines, hover members (after Skiper UI
  skiper6), section stack, word split, scroll fill, card expand, focus words, focus pull, underline swap, hide
  header; demo in `effects/fx/motion-demo.html`.
- Annnimate catalogue: all 168 animations described in our own words (`effects/catalog/annnimate.md`).
- Typography: Saans and the Unanim type system with free matches and a specimen.
- Optional interface sounds (`sounds/`): nine synthesised sounds and WAV files, off by default, never part of
  the workflow.

## 4.4.0 (2026-11-22)

- Study of HMOTA, a site built with ProUI, written from its source: tokens, spacing, pages, the motion
  system, the scroll-driven 3D first screen, the intro loader, 3D performance, light and shadow, and the
  bugs hit along the way (`inspiration/site-studies/hmota.md`).
- Style keyword `CONCRETE LIME`: architectural brutalism with maximal type.
- New effect `effects/fx/petal-loader/`: a brand-shaped intro loader that fills clockwise.
- New rules: `MO-30` (hard) intro loader only for a heavy first screen, `MO-31` loader shaped like the
  brand, `MO-32` (hard) warm up the scene behind the loader, `MO-33` no moving fills clipped by SVG
  `clipPath`, `NV-15` (hard) every new page opens at its top, `NV-16` hide-on-scroll by distance,
  `PF-34` (hard) render 3D on demand, `DC-26` shadows only on open ground. 597 rules.
- Main README ends with a "Built with ProUI" section showing HMOTA.

## 4.3.0 (2026-11-22)

- `LY-23` (hard): every page works on a phone, checked at 320, 360, 390 and 430 px: no sideways overflow,
  text that fits and is start-aligned, images cropped for the narrow frame, 44 px controls, reachable navigation.
- `LY-24` (hard): phones get their own spacing, about 64–96 px between sections, 32–48 px between blocks and
  16–24 px side padding; add space before shrinking text.
- `AX-16` is now hard: accessibility is tested before every release (audit, keyboard, screen reader on desktop
  and phone, contrast, 200 % zoom). 589 rules.

## 4.3.1 (2026-11-21)

- New rule `SL-73`: no decorative icons, emojis or clip-art on content cards on professional sites (587 rules).

## 4.3.0 (2026-11-21)

- Every README rewritten and given a cover image: the same dark canvas as the banner with a wireframe
  sketch of what the folder holds. Rulebook covers are generated from each `rulebook.json` and show its
  own rules (`assets/src/covers/build.py`).
- Main README shorter: a board of the main folders, the workflow in five steps, rulebooks by area, and the
  long lists of websites and tools moved to `toolkit/README.md`.
- Rulebook pages show the rule count, example prompts with their IDs, and links to the previous and next
  rulebook. The rulebook index lists the number of rules per rulebook.

## 4.2.0 (2026-11-21)

- Typography rewritten as a short visual guide: ten specimen sheets (grotesk statements with pixel labels,
  24 grotesks, 12 pixel fonts, 12 monos, 16 serifs, 12 condensed and display faces, six pairings by kind of
  site, and what 31 tech, e-shop and fashion brands use with free matches). Detailed tables moved to
  `typography/reference.md`, now with the measured fonts of 32 brand sites.
- Marketplace package builder (`scripts/build-package.mjs`) that leaves out the owner's personal style files
  and every reference to them.

## 4.2.0 (2026-11-21)

- Filter swap (`effects/fx/filter-swap/`): the one transition for filtering a grid or list. Shown items fade
  out and drop 14 px, the set swaps after 260 ms, new items fade in rising 14 px, 45 ms apart. Plain CSS and
  JS, reduced-motion version included. Pattern from the machacekdesign.cz portfolio.
- Rule `MO-29` (hard): filtering uses this transition and nothing else, no growing cards, clip reveals,
  scaling or shuffling (586 rules).

## 4.1.0 (2026-11-21)

- Typography guide (`typography/`): how fonts play together, the four type systems seen on well-known sites,
  what 17 reference sites use with free alternatives, platform fonts, licences, and eight specimen images
  set in open-licence fonts.
- Site studies (`inspiration/site-studies/`): 17 live sites studied in the browser (type, colour, navigation,
  cookie banners, footers) with a build prompt per site in our own words; `animations.md` with the easing
  curves they use, a prompt per motion pattern, and what colour and motion say about a site.
- Legal and trust blueprint (`blueprints/legal-and-trust.md`): pages per site type, EU and Czech cookie
  consent, personal data, user uploads, European Accessibility Act, security.txt, status page, footer
  checklist. Observed palettes in `blueprints/colour-schemes.md`.
- Rules `TY-26`, `TY-27`, `CL-22`, `CL-23`, `PE-23` to `PE-26`, `PG-23` (585 rules). The workflow gains a
  legal intake question, pairing, licence and colour restraint checks, legal pages in the outline and
  consent, security.txt and upload tests at launch.

## 4.0.0 (2026-11-18)

- Licence: ProUI is a paid skill sold on Agensi ($9.99); no open licence on GitHub (`LICENSE.md`).

- Renamed from XSlop to ProUI: repository, skill name (`proui`), commands ("ProUI critique"), project folder (`proui/`), scanner (`scripts/proui-scan.mjs`, `proui-ignore` comments). "XSlop" still works as a trigger word.
- README and SKILL.md describe ProUI as a playbook for beautiful websites, not only a list of rules.

## 3.4.1 (2026-11-18)

- ProUI logo and banner (`assets/`); README shows the ProUI banner. The skill is published on Agensi as ProUI.

## 3.4.0 (2026-11-18)

- XSlop fx (`effects/fx/`): 11 effects written from scratch in plain HTML, CSS and JS, covering the useful
  ideas of the free Skiper UI set without a library or credit line, with a demo page.
- Motion briefs (`effects/briefs/`): 20 detailed briefs for signature motion components, written in our own
  words after studying the free Annnimate starter pack (no code from it included). Linked from the recipes.

## 3.3.0 (2026-11-18)

- Skiper UI catalogue: the 37 free components with install names and dependencies (attribution required,
  source not included).
- Motion recipes: 133 GSAP build prompts in our own words for studio-style motion (text, scroll sections,
  galleries, menus, buttons, UI components, shaders), studied from Annnimate. Shared build prompt with
  reduced-motion, accessibility and performance rules.
- Studio kit (GSAP) in `effects/kits.md`; rules `EF-23` (credit libraries) and `EF-24` (no copying paid
  components).

## 3.2.0 (2026-11-18)

- Blueprints (`blueprints/`): sitemaps per kind of site, the landing page order and what comes after it, a
  section catalogue with a component per effect level, tiered pricing for services and products, contact
  pages for companies and local businesses, slim, standard and fat footers, a colour-scheme method with
  contrast-checked starter palettes, and a type-pairing method with free starter pairings.
- Page Structure Rulebook (`PG`).
- Motion Primitives: all 33 components saved in `effects/kits/motion-primitives/` with their MIT licence, and a
  catalogue.
- Aceternity UI: catalogue of the 114 free components with registry install names (source not included).
- Effect kits (`effects/kits.md`): one family of components per site, and an effect budget ("a few" means two).
  New rules `EF-20` to `EF-22`.
- Workflow: the Design system stage uses the colour and type methods and picks a kit; the Structure stage
  builds from the blueprints; intake follow-ups for the number of effects, pricing model and contacts.

## 3.1.1 (2026-11-18)

- 21st.dev 3D catalogue rebuilt from the live collection page: all 169 components with author, licence,
  dependencies and rendering technology.
- React Bits catalogue checked against the live index: 217 components.

## 3.1.0 (2026-11-18)

- Effects library (`effects/`): effect levels, presets per style and request, install guide, a catalogue of
  every React Bits component and a catalogue of 3D components from 21st.dev, built from JSON by
  `scripts/build-effects.mjs`. Components are installed per project from their registries, not copied.
- Effects and 3D Rulebook (`EF`).
- Intake questions at the start of every workflow (`templates/workflow/INTAKE.md`): kind of site, feel,
  effect level, colours, action, technology, content, languages.
- `XSlop effects` command; workflow diagram and README updated.

## 3.0.0 (2026-11-17)

- Rulebooks: every subject has its own folder in `rules/` with a `README.md` (Do and Don't tables, how to
  check, sources) built from a `rulebook.json` data file by `scripts/build-rulebooks.mjs`.
- Rules are split into positive (Do) and negative (Don't), with SOFT and HARD RULE labels.
- New rulebooks: Images and Media (`IM`), Navigation (`NV`), Forms and Checkout (`FO`), Localisation (`LO`).
- Many new rules from research: WCAG 2.2 criteria, the European Accessibility Act, Baymard checkout research,
  NN/g navigation and carousel findings, Google Search Essentials and spam policies, Core Web Vitals.
- Rulebooks are named by subject (SEO Rulebook, Performance Rulebook) instead of by rule count.
- Simpler main README with contents, ID explanation, rulebook table, workflow diagram, websites and tools.
- A README in every folder; source checklists moved to `references/source-checklists.md`.
- `scripts/check-rules.mjs` replaced by `scripts/build-rulebooks.mjs --check`.

## 2.0.0 (2026-11-17)

- Restructured into folders: `rules/` (design, interaction, product, production), `modes/`, `commands/`,
  `workflow/`, `templates/` (context, workflow, reports, github), `references/`, `scripts/`.
- 351 rules in 18 groups, up from 167 in 8. New groups: Typography (`TY`), Colour (`CL`), Gradients and
  backgrounds (`GR`), Layout and spacing (`LY`), Components and interaction (`IX`), Accessibility (`AX`),
  Platform conventions (`PL`), Dashboards and product UI (`DB`), Copy and UX writing (`CP`), GitHub workflow
  (`GH`). New slop rules `SL-49` to `SL-72`.
- New hard rules: `SL-43`, `SL-44`, `SL-49`, `CP-14` join `SL-17`.
- Visitor modes: persuade, operate, read, experience.
- Twenty commands, including critique (heuristics, personas, P0–P3) and audit (five scored dimensions).
- `PRODUCT.md` and `DESIGN.md` context templates.
- End-to-end GitHub workflow with CI, Lighthouse CI, axe, link check, Pages deploy, Dependabot and templates.
- `scripts/xslop-scan.mjs` pattern scanner and `scripts/check-rules.mjs` repository check.
- References: Apple HIG, Fluent 2, Impeccable, OpenDesign, critique rubric.
- Toolkit: gradient tools, shapes and backgrounds, design tools by stage (minitools.design and more).
- Recipes: OKLCH gradients, dashboard shell, metrics, tables, skeletons.
- Recipes no longer use numbered headings (`SL-17`).

## 1.x

- Core rulebook (`SL`, `DC`, `MO`, `ST`, `PE`, `SEO`, `PF`, `SEC`), workflow with checkpoints, style keywords,
  personal style, inspiration, toolkit and recipes packs.
