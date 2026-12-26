# ProUI workflow

The order an agent follows when it builds a new website or a larger UI piece with ProUI. It turns a short
request into a finished site through fixed stages. It **always starts with intake questions** and then **stops at
four checkpoints** to let the user choose.

> [!IMPORTANT]
> The stages below are locked doors, not advice. Start with `node scripts/proui-gate.mjs init --hook`; the script says which door is next, refuses to open them out of order and asks for proof. "Done" exists only after `proui-gate.mjs check` says so. How it works: [GATES.md](GATES.md) (`PE-34`, HARD RULE).

The agent never skips a checkpoint by guessing, unless the user explicitly says "decide yourself" or is not
available (see "When the user is not there").

```
◆ Intake questions ──▶ Brief ──▶ Research ──▶ ◆ Direction ──▶ Design system ──▶ ◆ Type and colour ──▶ Structure ──▶ ◆ Outline
                                                                                                    │
     Build the rest ◀── ◆ First screen ◀── Build the first screen ◀────────────────────────────────┘
          │
          ▼
     Design passes:     Anti-slop and craft ─▶ Type and colour ─▶ Layout and structure ─▶ Effects ─▶ Images ─▶ Navigation ─▶ Copy ─▶ Psychology and commerce***
     Behaviour passes:  Components ─▶ Forms ─▶ Product UI* ─▶ States ─▶ Instant feedback ─▶ Motion ─▶ Accessibility
     Production passes: SEO ─▶ Localisation** ─▶ Performance ─▶ Code ─▶ Security ─▶ Launch and legal
          │
          ▼
     Cleanup ──▶ Quality check ──▶ GitHub and deploy ──▶ Handoff

*  only for operate surfaces (dashboards, tools, settings)
** only for sites in more than one language or market
*** only for sites that sell, collect sign-ups or run ads

◆ = checkpoint: the agent shows options, asks, and waits for the user's choice
```

The passes run one after another on the finished pages. Each pass goes through its group of ProUI rules,
fixes what fails, verifies it, and ticks it off in `DECISIONS.md`. A pass is done only when every rule in it
is either met or recorded as not applicable with a reason.

Everything decided along the way is written into a decisions file in the project
(`proui/DECISIONS.md`, template in `templates/workflow/DECISIONS.md`), so any later session or agent can continue
exactly where the last one stopped.

---

## Stage: Intake questions

Goal: know what the user imagines, and every constraint that changes the build, before anything else. This stage
is never skipped. The agent asks with the question tool (multiple choice, the user can always type their own
answer), at most four questions at a time. Questions already answered by the request are not asked again. The
full list with options and defaults is in [`templates/workflow/INTAKE.md`](../templates/workflow/INTAKE.md).

| Round | Asks about | Asked when |
| --- | --- | --- |
| 1. The kind of site | kind, feel, effect level, light or dark | always |
| 2. The practical side | the one action, technology, content, languages and size | always |
| 3. Screens, speed and offline | main device, the screens it must be designed for, app feel and offline, accessibility level | always |
| 4. Effects, 3D and sound | effect budget, signature moment (3D, liquid glass, shader gradient, chrome logo, tunnel), hero pattern, sound (default No) | effect level above None |
| 5. Being found and selling | search and AI answers, domain, countries, proof that exists, how much persuasion, what counts as success and whether to measure it | public sites |
| 6. Safety and quality | the data the site handles, security test level, prototype or product, what matters most | always |

How the answers are used:

- **Effect level** caps the effects (`effects/levels.md`, `EF-01`). Modern and immersive 3D pick components
  from the effects library (`effects/presets.md`); React-only components need React (`effects/install.md`). Heavy
  visual tools (React Three Fiber, liquid glass, ShaderGradient, liquid chrome logos) are used only when chosen in
  round 4 ([toolkit/ui-libraries.md](../toolkit/ui-libraries.md)).
- **Feel** narrows the style keywords offered at the direction checkpoint: modern → MODERN SWISS, BLACK COAL, LIGHT BEAM,
  PRODUCT CLEAN, VOID PARTICLES, CONCRETE LIME; classic → GALLERY CLASSIC, EDITORIAL CREAM, SWISS MINIMAL; old-school →
  DITHER GRAIN, POSTER COLLAGE, RED SIGNAL; luxury → NOIR PORTRAIT, CHROME OBJECT; playful → PLAYFUL POP,
  MEGA TYPE.
- **Light, dark or colourful** sets the colour strategy question (`CL-01`, `CL-02`, `GR`).
- **Screens** become the breakpoints the layout pass verifies; **app feel** switches on the instant feedback pass
  (`IN`) and, for offline, the offline queue ([recipes/instant.md](../recipes/instant.md)).
- **Sound** stays off unless the answer is a clear Yes (`sounds/README.md`).
- **Being found** sets the SEO pass and, without a domain, puts "buy the domain" first in the launch list
  ([seo/LAUNCH.md](../seo/LAUNCH.md), `SEO-30`).
- **Success and measuring** become the measurement plan ([analytics/PLAN.md](../analytics/PLAN.md)): the key events
  (usually `generate_lead` and `click_phone`) and the tools, installed in the launch pass.
- **Proof and persuasion** decide which sections and components from [psychology/](../psychology/README.md) and
  [landing/](../landing/README.md) are built, only from real proof.
- **Data and test level** pick the security checklist level and the test level ([security/LEVELS.md](../security/LEVELS.md));
  **prototype or product** sets how deep the code and cleanup passes go.
- Everything goes into `proui/DECISIONS.md` under Intake.

If the user says "decide yourself" or is not there, the agent uses the defaults in `INTAKE.md`, writes them at the
top of the decisions file under "Assumed", and continues.

---

## Folder coverage

Every folder of ProUI has a stage that reads it, so nothing is skipped. The agent ticks each row in
`DECISIONS.md` as used or not applicable.

| Stage or pass | Reads |
| --- | --- |
| Intake | `templates/workflow/INTAKE.md` |
| Brief and research | `templates/workflow/BRIEF.md`, `inspiration/`, `references/`, `modes/` |
| Direction | `style/`, `templates/workflow/DIRECTIONS.md`, `landing/HEROES.md` |
| Design system | `typography/`, `colors/`, `toolkit/`, `templates/context/`, `templates/brand-guidelines/` |
| Structure | `blueprints/`, `landing/TEMPLATES.md`, `landing/ANATOMY.md` |
| Build | `recipes/`, `effects/` (levels, kits, fx, briefs, catalog), `toolkit/ui-libraries.md`, `sounds/` (only on Yes) |
| Design passes | `rules/` (anti-slop, craft, typography, color, gradients, layout, structure, effects, images, navigation, copy), `psychology/`, `landing/COMMERCE.md` |
| Behaviour passes | `rules/` (components, forms, dashboards, states, instant, motion, accessibility), `recipes/instant.md` |
| Production passes | `seo/`, `analytics/`, `rules/` (seo, localization, performance, code, security, launch), `production/`, `security/` |
| Quality check | `commands/`, `scripts/proui-scan.mjs`, `scripts/proui-security-scan.mjs`, `templates/reports/` |
| GitHub and deploy | `workflow/GITHUB.md`, `templates/github/`, `rules/github/` |
| Handoff | `templates/workflow/DECISIONS.md`, `assets/` for the README badge |

---

## Stage: Brief

Goal: know what to build before looking at anything.

1. Read the request, the project's own files (README, CLAUDE.md / AGENTS.md, existing code, brand
   guidelines) and `style/MY-STYLE.md` when building for the repository owner.
2. Fill in the brief (`templates/workflow/BRIEF.md`): what the site is, for whom, the one primary action, pages,
   content that exists, content that is missing, constraints (stack, hosting, deadline, languages), and any
   style keyword the user already named (`style/STYLES.md`).
3. Decide the **mode** of each surface (`modes/`): persuade, operate, read or experience. It changes which
   rules weigh most and how far the style may lead.
4. If the project has no `PRODUCT.md`, write one (`commands/init.md`); if it has one, read it and respect its
   "Must stay true" list.
5. If something essential is missing (what it is, who it is for, the primary action), ask **one short
   message** with at most three questions. Everything else gets a sensible default, written into the brief
   as an assumption.

Output: `proui/BRIEF.md` in the project.

---

## Stage: Research

Goal: find real, current designs that match the brief, so the choice is made on examples, not adjectives.

### Where to look

Search the sources that fit the brief. Always use at least four, mixing galleries and the user's own board.

| Source | Use it for | How to search |
| --- | --- | --- |
| `style/PINS.md` (the user's Pinterest board) | the user's own taste; always included | pick the themes that match the brief, open 5–10 pins |
| dark.design | dark sites by category (Agency, AI, Software, Personal…) | category filter, sort by Popular |
| recent.design | current brand, web and motion work | Design feed with the Web, Branding or Motion filter |
| saved.design | newest interface, 3D and typography work | filter by Web, Interface, 3D or Typography |
| designeer.xyz | interface craft, motion, 3D, components | category and colour filters |
| dribbble.com | concepts for 3D, scroll and product reveals | search by the brief's topic plus "website" or "3d scroll" |
| mobbin.com | how shipped apps and sites solve a specific flow, dashboards, business site sections | search the flow or section (onboarding, checkout, analytics dashboard, pricing section); needs the user's paid login, in the browser or through the Mobbin connector |
| curated.design, saaspo.com | real sites of the same industry; SaaS landing page structure | industry shelf plus style filter |
| details.so, unsection.com | one moment or one section done well: loaders, transitions, footers, pricing | filter by element or section type |
| bencho.dev, spell.sh | one live micro-interaction to copy and restyle | browse by trigger (press, drag, hover, loading) |
| `inspiration/dashboards.md` | what well-made dashboards and business sites share | read before any operate surface |
| 21st.dev, reactbits.dev, madewithgsap.com, tympanus.net/codrops | the one signature interaction | search the effect, not the industry |

Optional extra galleries when the above are thin: godly.website, awwwards.com, land-book.com, siteinspire.com,
lapa.ninja, httpster.net.

### How to collect

1. Use the browser (the built-in browser when available) to open each source, apply the filters that fit,
   and look at results visually, not only as text.
2. Keep **8 to 15 candidates**. For each one save: a screenshot of the first screen (and one more section if
   it matters), the link, and the eight-point analysis from `inspiration/INSPIRATION.md` (idea, type, colour,
   grid, hero, signature moment, motion, details).
3. Prefer a spread: different moods, at least one from the user's own board, at least one light and one
   dark option unless the brief rules one out.
4. Screenshots go into the project's `proui/research/` folder for the user to see. Do not commit other
   people's work to a public repository; keep research local or in the conversation.

Output: `proui/research/` with screenshots and `proui/RESEARCH.md` (one block per candidate).

---

## ◆ Checkpoint: Direction

Goal: the user picks the visual direction.

Group the candidates into **three or four directions** (`templates/workflow/DIRECTIONS.md`). Each direction is named
after a style keyword or a combination from `style/STYLES.md` and shows:

- two or three reference screenshots with links,
- one line on the idea, one line on why it fits the brief,
- the palette (hex swatches), the type mood (grotesk or serif, which Fontshare or UNCUT.wtf candidates),
- the signature moment (the one thing people will remember),
- what ProUI rules it relies on or switches on (soft rules only; hard rules such as `SL-17` stay off).

Send the screenshots as files or a page the user can open, then ask in one message:

> Which direction should the site take? Pick one, or combine parts ("the type of BLACK COAL with the layout
> of EDITORIAL CREAM"). You can also send your own link or image.

**Wait for the answer.** Record it in `DECISIONS.md`.

---

## Stage: Design system

Goal: turn the chosen direction into concrete tokens.

1. **Type:** follow `blueprints/type-pairing.md`: give each face a job, choose the text face first, then a
   display face for the subject. **Browse [UNCUT.wtf](https://uncut.wtf) first** (163 free indie fonts, filter
   Sans, Serif, Mono, Display), shortlist three or four, and drop any that fail the Czech line, the licence file
   or the weights you need (`typography/README.md`, steps under "UNCUT.wtf"). Propose two or three pairings that
   fit the direction and the feel: at least one with a face from UNCUT.wtf, the rest from the starter table
   (Fontshare and Google Fonts). Check `SL-59` and `TY-01` to `TY-04`. Render a
   specimen for each: the real headline, a paragraph of real copy, a button, a price or number.
   **Pairing check** (`TY-26`, `typography/README.md`): x-heights related, clear contrast between the faces,
   the text face reads at 16 px, every character of every language exists (Czech test line), weights only
   300–500 for display unless the direction asks for heavy. **Licence check** (`TY-27`): web licence
   confirmed, or a free alternative from the typography guide; no trial fonts. For an UNCUT.wtf face, save the
   designer's licence file in the repository and note the source in `DECISIONS.md`.
2. **Colour:** follow `blueprints/colour-schemes.md`: start from the subject's own colours, name the strategy
   (`CL-01`) and the light/dark reason (`CL-02`), split 60-30-10, define roles in OKLCH (`CL-04`, `CL-05`) and
   a contrast table for both themes (`CL-09`). A starter palette for the feel is a starting point, shifted
   toward the brand. **Restraint check** (`CL-22`, `CL-23`): start from a palette measured on real sites
   (`inspiration/site-studies/`, observed palettes in `blueprints/colour-schemes.md`): warm off-white or warm
   near-black ground, ink that is not pure black, secondary text by opacity, one accent for the main action.
   Reject neon, rainbow gradients and more than one loud colour.
3. **Gradient and background**, if the direction uses one: one signature gradient from the palette
   (`GR-01` to `GR-10`), built in CSS (`recipes/gradients.md`) or with a tool the user exports from
   (`toolkit/gradients.md`: Balsa UI Gradient Studio, Pryzm, ShaderGradient); patterns from Book of Shapes
   (`toolkit/shapes-and-backgrounds.md`).
4. **Scale:** type scale (`TY-05`), spacing scale on 4 px (`LY-05`), radii and elevation ramps (`PL-08`,
   `PL-09`), motion durations and easings (`DC-05`, `MO`).

5. **Effect kit:** from the feel and the effect level, pick one kit in `effects/kits.md` and write the effect
   budget into `DECISIONS.md` (`EF-20`, `EF-21`). Level None means no kit.

6. **Contrast check** (`colors/contrast.md`, `CL-09`, `AX-05`): before showing anything, list every text and UI
   pair each candidate palette will use (body, secondary, links, button labels, text on the accent, borders, focus,
   both themes) with the size and weight of the chosen faces, and run
   `node scripts/proui-contrast.mjs contrast.json`. Fix failures by moving OKLCH lightness, keep the hue. Drop any
   palette that cannot pass. Write the table into `DECISIONS.md`.

Output: a specimen page or image with the pairings side by side, the palette, its contrast table and the kit. Only
palettes that pass WCAG 2.2 AA in every pair are shown at the checkpoint.

---

## ◆ Checkpoint: Type and colour

Show the specimens and ask:

> Which type pairing and palette? Pick one, or tell me what to change (heavier headline, warmer background,
> different accent).

**Wait for the answer.** Write the final tokens into `DECISIONS.md` and into the project's CSS variables
or theme file.

---

## Stage: Structure

Goal: agree on what goes where before building it.

1. **Sitemap:** take the sitemap for the kind of site from `blueprints/site-types.md`; keep the pages the
   business can fill (`PG-01`).
2. **Landing page:** order the home page by `blueprints/landing-page.md` (promise, proof, detail, objections,
   action) and plan where the primary action repeats (`PG-02`, `PG-05`).
3. **Sections:** for each page, the sections in order, each with its job, the content it needs, the component
   from the kit for the chosen level (`blueprints/sections.md`) or a recipe (`recipes/RECIPES.md`), and which
   states apply (`ST`).
4. **Pricing:** services sold in packages get three named packages; subscriptions get a pricing page with a
   toggle and comparison table; one-price offers get one price (`blueprints/pricing.md`, `PG-08` to `PG-11`).
   Ask for real prices.
   Shops get a cart drawer with a free-gift ladder and one-click add-ons, paid extras only as an opt-in
   switch (`blueprints/cart.md`, `PG-24` to `PG-28`).
5. **Contact and footer:** a contact page or section by `blueprints/contact.md`; a slim, standard or fat footer
   by the amount of information (`blueprints/footer.md`, `PG-12` to `PG-15`, `PG-23`). List the legal and
   trust pages the site type needs from `blueprints/legal-and-trust.md`: company details, privacy, terms,
   cookie settings, accessibility statement, security contact, status page, Trust Center.
6. **Effects:** list every planned effect with its page and section and check the count against the budget
   (`EF-20`). Mark the **one signature moment** per page and the primary action of every page (`DC-10`, `PE-02`).
7. List content that is still missing (copy, photos, prices, legal details) and propose how to fill it honestly.

---

## ◆ Checkpoint: Outline

Send the outline as a short list and ask:

> Does this structure work? Anything to add, remove or reorder?

**Wait for the answer.** Record changes.

---

## Stage: Build the first screen

Goal: get the look right on the most important view before building everything.

1. Set up the project (stack from the brief), tokens, fonts, smooth scroll and motion base if the direction
   needs them (`toolkit/TOOLKIT.md`).
2. Build the home page hero and the next section completely: real copy, real or clearly marked placeholder
   images, final type and colour, responsive, with motion.
3. Run `node proui/tools/proui-verify.mjs <url>` and fix everything it calls a must (gate `first-screen`): text readable on the photo or gradient behind it, images loaded and sharp, nothing sideways at 360 to 1920 px.
4. Take screenshots at desktop (1440 or 1920 wide) and mobile (390 wide), and a short recording if motion
   matters.

---

## ◆ Checkpoint: First screen

Show the screenshots (and a live preview link if the project is deployed) and ask:

> This is the first screen. Keep going in this direction, or adjust something first?

**Wait for the answer.** Apply changes, then continue.

---

## Stage: Build the rest

Build page by page in the outline's order with the chosen style, the recipes (`recipes/RECIPES.md`) and the
toolkit (`toolkit/TOOLKIT.md`). Get every page working and looking right first; the passes below then go
through the whole site systematically. Send a short progress note with screenshots when a page is done.
Questions here only when something is genuinely the user's call (missing content, legal details, a real
trade-off); otherwise decide and note it.

---

## Passes

Run them in this order. For each pass: go through every rule of its rulebook in `rules/<rulebook>/README.md`, fix the site,
verify with the method given, and tick the pass in `DECISIONS.md` (with any rule marked not applicable and
why). Send the user one short line per finished pass.

### Pass: Slop and craft (`SL`, `DC`)

- Run `node scripts/proui-scan.mjs <src>` (`commands/scan.md`) and open every finding in context.
- Check every page against `SL-01`–`SL-81` and `DC-01`–`DC-20`; eyebrows, subtext under every label and cursor glows go (`SL-16`, `SL-79`, `SL-34`).
- Hard rules are absolute: `SL-17` (search for `01`, `02`, `/ 05`, `No.`), `SL-43`, `SL-44`, `SL-49`, `CP-14`.
- Verify: screenshots of every page at desktop and mobile, compared side by side with the chosen direction.

### Pass: Type and colour (`TY`, `CL`, `GR`)

- Run `commands/typeset.md` and `commands/colorize.md` over the whole site.
- Every face from UNCUT.wtf is self-hosted WOFF2, its licence file is in the repository, and the source is in `DECISIONS.md` (`TY-27`).
- Verify: contrast table for every pair in both themes; 200 % zoom; every shipped language renders.

### Pass: Layout and structure (`LY`, `PG`, `PL`)

- Run `commands/layout.md`: squint test, spacing scale, rhythm, grid, container queries, safe areas.
- Structure against `PG`: section order, primary action repeated, pricing, contact and footer as planned,
  no section filled with placeholders.
- Verify: a clean `proui-verify.mjs` report at 360, 390, 768, 1024, 1440 and 1920 px for every page (gate `responsive`), then open the screenshots yourself, with a blurred copy for the squint test.

### Pass: Effects (`EF`)

- Every effect matches the intake effect level; one hero effect per page; components restyled to tokens.
- Count the effects against the budget in `DECISIONS.md` (`EF-20`); all of them come from one kit (`EF-21`).
- Heavy effects lazy-loaded, paused off screen, pixel ratio capped, static fallback, reduced-motion version.
- Verify: 4× CPU throttling recording; reduced motion on; WebGL off.

### Pass: Images and navigation (`IM`, `NV`)

- Real photography with one art direction, modern formats, focal points, alt text, no stock clichés.
- Visible desktop navigation, current location marked, working footer, accessible mobile menu, shareable URLs.
- Verify: Lighthouse image audits; find three key pages from home without search on phone and desktop.

### Pass: Copy (`CP`)

- Run `commands/clarify.md` over all text, errors and buttons.
- Verify: read every button out of context; search for buzzwords, em dashes and "Oops".

### Pass: Psychology and commerce (`PS`, `CM`, sites that sell or collect sign-ups)

- Proof next to the action, real and attributed (`PS-01`, `CM-08`); one recommended plan, an honest anchor and
  decoy (`PS-03` to `PS-06`); whole-number prices in one format (`CM-05`, `CM-06`).
- Product pages: the first image alone on white (`CM-01`), shipping and returns early (`CM-09`), the buy button
  always reachable (`CM-07`). Ads and the landing hero say the same promise (`CM-11`).
- At most two persuasion techniques per screen (`PS-26`); no fake scarcity, invented numbers, confirmshaming or
  hard-to-cancel flows (`PS-22` to `PS-25`, `CM-14`, `CM-15`).
- Guides: [psychology/](../psychology/README.md), [landing/COMMERCE.md](../landing/COMMERCE.md).
- Verify: every number and review on the page traced to its source; cancel and unsubscribe tried end to end.

### Pass: Components and forms (`IX`, `FO`)

- Every control with every state; overlays by the rules; undo over confirm.
- Everything is made for this project (`IX-33`): list every native control the pages use (number arrows, date, colour,
  select, datalist, `title`, file, checkbox, scrollbar, textarea grip, browser dialogs) and replace what the browser
  draws with the project's own version ([recipes/own-controls.md](../recipes/own-controls.md)).
- Hover is a lift of 1 %, not a jump (`IX-34`, HARD RULE); photos never zoom on their own.
- The nine laws walked screen by screen (`PS-28`, [references/ui-laws.md](../references/ui-laws.md)). No classic contact form: one question at a time (`FO-19`).
- Forms in one column, labels above, autocomplete, validation after leaving a field, guest checkout, full price
  early.
- Verify: tab through every control; trigger every overlay; fill every form with keyboard and autofill.

### Pass: Product UI (`DB`, operate surfaces only)

- Run `commands/dashboard.md` review: shell, answer-first, charts, tables, filters, widget states.
- Verify: realistic data at small, normal and huge volumes; one widget forced to fail.

### Pass: States (`ST`)

- Empty, loading, error, offline, slow network, zero results, permission denied, session expiry, validation,
  success: build every one that applies to each page and component.
- Real life (`ST-22`, HARD RULE): the thirteen interruptions of [production/REAL-LIFE.md](../production/REAL-LIFE.md) tried one by one, the result of each written into `DECISIONS.md`. Search without a match and sold-out products follow [blueprints/no-results.md](../blueprints/no-results.md) (`ST-06`, `ST-23`).
- Verify: trigger each state on purpose (throttled network, offline mode, empty data, bad input) and take a
  screenshot of it.
- Resilience (`production/RESILIENCE.md`): every request has a timeout and a retry (`ST-17`), HTML instead of
  JSON is handled (`ST-18`), submit buttons lock while sending (`FO-20`), the payment result survives a lost
  connection (`ST-19`), links to deleted things land on a clear page (`ST-20`), and every delete is designed
  with the deletion checklist (`ST-21`).
- Verify: throttle to Slow 3G and go offline mid-save in DevTools; make the API return HTML; double-click
  every submit; delete shared, last, parent and paid things with two test accounts.

### Pass: Instant feedback (`IN`)

- Every control answers within 100 ms with a pressed state (`IN-01`, `IN-02`); screens open with content or a
  skeleton in the real layout, never a blank page or a lone spinner (`IN-03`, `IN-04`, `IN-18`).
- Likes, saves, toggles and reorders are optimistic with rollback (`IN-05`); buttons that wait show progress and
  cannot be pressed twice (`IN-06`, `IN-23`); old data stays while new data loads (`IN-07`).
- Apps people use on the move keep working offline and send later (`IN-08`, `IN-09`), with the shell cached (`IN-10`).
- Code: [effects/fx/press](../effects/fx/press/), [effects/fx/skeleton](../effects/fx/skeleton/), [recipes/instant.md](../recipes/instant.md).
- Verify: record a phone tapping every control at 4× CPU slowdown; go offline mid-action and come back; double-tap
  every submit; open each screen on Slow 3G.

### Pass: Motion (`MO`, motion recipes, `PF-21`)

- Durations and easings from the tokens; entrances ease-out, moves ease-in-out, exits about 20 % shorter;
  dropdowns 150–250 ms; no bounce on everyday UI; nothing replays when the user only changes an option.
- Animate only transform and opacity; no layout-triggering properties in loops; scroll effects driven by one
  loop (GSAP ticker with Lenis).
- Heavy visuals (WebGL, video, particles) render only while visible, cap pixel ratio and frame rate, and have a
  static fallback.
- `prefers-reduced-motion`: every animation has a calm alternative.
- Verify: scroll every page with the performance panel open; no long frames during scroll; record a short clip
  of the signature moment.

### Pass: Accessibility (`AX`, `DC-15`, `PE-14`, `ST-09`, `SL-48`)

- Semantic HTML, one H1, labelled controls, visible focus, logical tab order, Escape closes overlays, focus
  returns to the trigger, `lang` set, alt text, contrast AA, touch targets at least 44 px.
- Verify: full keyboard walk-through of every page and form; automated check (axe or Lighthouse
  accessibility); zoom to 200 % without broken layout.

### Pass: Localisation (`LO`, multi-language sites only)

- `lang`, `hreflang`, locale formats, language switcher in native names, everything translated.
- Verify: switch language on a deep page; check long translations.

### Pass: SEO (`SEO`, `PE-05`, `PE-06`, `seo/`)

- Domain first: the site launches on its own domain, not a free subdomain (`SEO-30`, [seo/LAUNCH.md](../seo/LAUNCH.md)).
- Answer first in every section, real authors, the next question covered (`SEO-33` to `SEO-35`); no spam tactics (`SEO-36`).

- Unique titles and descriptions, canonical URLs, heading order, alt text, structured data, sitemap.xml,
  robots.txt, no stray `noindex`, clean slugs, internal links, Open Graph and favicons, llms.txt.
- Verify: view source of every page for the head tags; validate the structured data; Lighthouse SEO score;
  check the sitemap lists every public page.

### Pass: Performance (`PF`)

- Images in modern formats with sizes and dimensions, lazy loading below the fold, code splitting, deferred
  third-party scripts, fonts preloaded and subset, unused dependencies removed, caching and compression on the
  host, database and API work where the site has a back end.
- Verify: Lighthouse on mobile for every page type; Core Web Vitals in the green (LCP under 2.5 s, INP under
  200 ms, CLS under 0.1); bundle size noted in `DECISIONS.md`.

### Pass: Code (`CQ`, `production/CODE.md`)

- Read every generated line: security first, then "does it do what was asked", then "can it be half as long"
  (`CQ-11`). Climb the ladder: platform before library before custom code (`CQ-03`, `CQ-13`).
- Tests where the risk is: money, permissions, data loss, dates, parsing (`CQ-07`); no silent catch-alls (`CQ-16`).
- Never cut a security check to save lines (`CQ-12`).
- Verify: type check, lint and tests pass; the diff of this pass is smaller, not larger.

### Pass: Security (`SEC`, `security/`)

Follow [security/CHECKLIST.md](../security/CHECKLIST.md):

1. **Pick the level.** Basic for every site; Basic + Intermediate when the site has accounts, a database,
   saved forms, an API, uploads, payments, an admin area or an AI feature. Health, finance, children's data
   or money between users: also tell the owner to book a professional review.
2. **Run the scanner:** `node <proui>/scripts/proui-security-scan.mjs . --build <build dir>`. Fix every hard
   finding; read every warning in context (`security/ATTACKS.md` has the fix for each `AT` id).
3. **Go through the checklist** (B1–B11, and I1–I24 for intermediate), then [the 50](../security/VIBE-CODED-50.md). While building, the same rules apply
   already: secret keys only on the server (`SEC-04`), owner checked on every object (`SEC-27`), admin checked
   on the server (`SEC-28`), allow-listed fields (`SEC-29`), prices from the server (`SEC-30`), atomic
   coupons (`SEC-31`), budgets on paid APIs (`SEC-32`), AI that does not trust prompts (`SEC-33`).
4. **Test at the level chosen in the intake** ([security/LEVELS.md](../security/LEVELS.md)): level 1 scan, level 2
   code review, level 3 the self-tests from [security/PROBES.md](../security/PROBES.md), only against localhost or
   staging, with two test accounts. Level 4 is a professional test the owner books (`SEC-54`).
5. **Write `proui/SECURITY.md`** from [security/REPORT.md](../security/REPORT.md) and add the owner's to-dos
   (rotate leaked keys, set provider budgets) to the handoff.

A site does not deploy with an open **must** item.

### Pass: Launch and legal (`PE`)

- Production basics (`PE-31`): the **now** column of `production/CONCEPTS.md` is in place; nothing from the
  **big** column is added to a small site.
- Accounts and money (`PE-27` to `PE-30`): deleting an account deletes the data, cancelling is as easy as
  signing up, a reminder goes out before a trial turns paid, an AI chat answers a crisis safely.
- Custom 404, primary action above the fold and sticky on mobile where it helps, breakpoints, favicon set,
  Open Graph, thank-you states, privacy policy, terms, cookie consent that loads non-essential scripts only
  after consent (`PE-23`, `PE-26`), analytics, real contact details, code in Git, `security.txt` and a status
  page where the product needs one (`PE-24`), safe handling of uploaded files (`PE-25`), accessibility
  statement (`PE-15`). Follow `blueprints/legal-and-trust.md`.
- Analytics (`PE-11`, [analytics/](../analytics/README.md)): the measurement plan installed with the kit; leads count
  only on a confirmed send, phone taps and time per section are measured, every event carries the device type.
- Verify: open every legal and system page; test cookie consent in a fresh browser (Reject on the first
  layer, same size as Accept, nothing pre-ticked, no tracker requests in the network panel before the
  choice, footer link reopens it); fetch `/.well-known/security.txt`; upload a wrong type and an oversized
  file; confirm no placeholder business data remains; with `?debug_analytics` see `generate_lead`, `click_phone`
  and `section_time` fire after Accept, on a phone-sized and a desktop window.

---

### Pass: Cleanup (`PE-32`, last)

Follow [production/CLEANUP.md](../production/CLEANUP.md) after every other pass, before the quality check:

1. Commit, then run `npx knip`, `npx depcheck`, `npx madge --orphans --extensions ts,tsx,js,jsx src` and
   `npx jscpd src --min-lines 8`.
2. Confirm each candidate by reading the code and searching for its name, and list the findings: dead code
   (unused functions, files, components, routes, APIs, variables, imports, packages), duplicate logic,
   unused UI components, overbuilt code, legacy code and old feature flags, redundant queries and API calls,
   abandoned files, and technical debt.
3. Clean in small commits by category; build, type check, lint and test after each.
4. Add the cleanup report to the handoff (removed, merged, simplified, queries saved, left for later).

Never delete files the framework loads by name, config, migrations or anything you cannot prove unused.

## Stage: Quality check

A final look at the whole site after all passes. First the gate `final-check`: `proui-verify.mjs` on every page after the last change, no hard finding. Then:

- the final checklist in `SKILL.md`, item by item,
- `commands/critique.md` (scored heuristics, personas, P0–P3) and `commands/audit.md` (five scored
  dimensions); fix every P0 and P1,
- screenshots of every page at 390, 768, 1440 and 1920 widths,
- the cut-text check (`scripts/proui-cut-text.js`, `production/CUT-TEXT.md`) on every page at 360 to 1920 px and
  200 % zoom, scrolled through after the reveals, with the loader on screen and every menu and dialog open: one
  clipped letter fails the check (`TY-28`, HARD RULE),
- a search of the build for leftovers: `lorem`, `example.com`, `TODO`, `console.log`, counting labels,
- for high-stakes work, a separate agent that did not build the site reviews it against ProUI and reports
  anything missed.

---

## Stage: GitHub and deploy

Follow `workflow/GITHUB.md` (rules `GH`): repository, README, `.gitignore`, `.env.example`, CI, quality gates
(Lighthouse CI, axe, link check, ProUI scan), deploy from `main`, Dependabot, release tag. Ask before creating
repositories, changing settings or publishing.

---

## Stage: Handoff

1. Write `DESIGN.md` from the finished build (`commands/document.md`).
2. Update the project README: what the site is, the live link, how to run it, the design decisions (link
   `DECISIONS.md`).
3. Report to the user: what was built, the link, what was skipped on request, what still needs real content.

---

## When the user is not there

If the user said "decide yourself", or a checkpoint question has gone unanswered and the session runs
unattended:

- choose the option that best matches the brief **and** `style/MY-STYLE.md`,
- write the choice and the reason at the top of `DECISIONS.md`,
- continue, but still send the options so the user can change course later.

Irreversible actions (publishing, deleting, paying, sending messages) always wait for the user.

## How to present options

- Show pictures first. Every option has a screenshot or a rendered specimen and a link.
- Name options by what they are ("BLACK COAL", "Satoshi + Boska"), not by position. No "Option 1 / 2 / 3"
  counting labels in what the user sees (`SL-17` applies to the agent's own presentations too).
- Three or four options, never ten. Mark the agent's recommendation and say why in one line.
- Keep each question to one message the user can answer in a few words.

## Short commands the user can give

| Command | What happens |
| --- | --- |
| `ProUI workflow: <request>` | runs this whole workflow |
| `ProUI workflow, direction <STYLE KEYWORD>` | skips the Direction checkpoint and uses that style (research still runs to find references for it) |
| `ProUI workflow, fast` | runs the stages but merges checkpoints into one: direction, type and outline in a single question |
| `ProUI workflow, decide yourself` | runs without stopping; every choice is recorded in `DECISIONS.md` |
| `ProUI workflow, research only` | stops after the Direction checkpoint with the direction board |
| `ProUI continue` | reads `proui/DECISIONS.md` and continues from the last recorded stage |
| `ProUI passes` | runs only the passes and the quality check on an existing site |
| `ProUI pass <name>` | runs one pass, for example `ProUI pass security` or `ProUI pass SEO` |
| `ProUI pass cleanup` | finds and removes dead code, duplicates, unused components and packages, and redundant queries (`production/CLEANUP.md`) |
