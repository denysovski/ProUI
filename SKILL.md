---
name: proui
description: ProUI, the playbook for beautiful websites. Use it for almost any frontend or visual web task - building, redesigning, styling, fixing, critiquing or auditing a website, landing page, portfolio, e-shop, web app, dashboard, single page or component in HTML, CSS, JS, React, Next.js, Astro, Svelte, Vue or Tailwind; choosing fonts, colours, gradients, buttons, layout, copy or images; adding animations, effects, 3D, scroll or page transitions; SEO, accessibility, speed or security of a site. Also when the user names ProUI, a ProUI command (critique, audit, polish, ship), a rule ID or a style keyword such as MODERN SWISS, or says no slop or make it not look vibecoded. Holds site blueprints, colour and type methods, effect kits, 73 plain effects and app navigations, 63 motion briefs, references, a workflow with locked gates and a browser check and 780 rules.
---

# ProUI

ProUI is a playbook for making beautiful websites and web apps with ease: blueprints for what to build,
methods for colour and type, ready effect kits, a workflow from brief to launch, and rulebooks that keep the
result looking and behaving like a finished product made by a careful person. Every rule has an ID (`SEO-05`: the SEO Rulebook's
rule 05). Each rule is a **Do** (what to do) or a **Don't** (what never ships); some are SOFT (allowed
deliberately and sparingly) or HARD RULE (never switched back on).

## First, before any code: open the gates

This part is not optional and is not replaced by "I followed the workflow" (`PE-34`, HARD RULE).

1. **Several pages, a new site or a redesign:** run `node <this folder>/scripts/proui-gate.mjs init --hook` in the project. **One component, a fix, a restyle:** `init small`.
2. Do what the script says is next. Read the files it names, then close the gate with `pass <gate> "what was checked and how"`. The gates open in order and want proof; the checkpoints wait for the person (`ask`).
3. After every larger change, and always at the end, run `node proui/tools/proui-verify.mjs <url>` against the running site and fix every hard finding: sideways overflow, images that are broken, stretched or blurry, text that cannot be read on what is behind it, cut text, tiny targets, jumps, errors. **Then open the screenshots at 390 and 1440 px and look at every page.**
4. Say "done" only after `proui-gate.mjs check` prints `ALL … GATES CLOSED`, and paste that line into the report. If something could not be checked, say which gate and why, first.

"Decide yourself" from the person removes the questions, never the gates. No shell in this session: keep the same list in the reply and tick it with proof ([workflow/GATES.md](workflow/GATES.md)).

## ProUI is an add-on layer

ProUI was called XSlop before; "XSlop" and "ProUI" mean the same thing in requests and commands.

Load it next to the project's own context: its brief, `PRODUCT.md`, `DESIGN.md`, brand guidelines, README,
CLAUDE.md / AGENTS.md and existing code. Order of precedence:

- The user's explicit instructions in the conversation.
- The project's own rules and existing design system.
- ProUI.

If a project's brand deliberately uses something ProUI lists as a don't, keep it, use it consistently, and
apply ProUI everywhere else, except for hard rules. When joining an existing project, read its code and docs
first, then use ProUI to judge and improve, not to restyle it on your own initiative.

## Map

| Need | Read |
| --- | --- |
| The list of rulebooks and how IDs work | `rules/README.md` |
| One rulebook (Do and Don't tables, how to check, sources) | `rules/<rulebook>/README.md` |
| The questions to ask before anything else | `templates/workflow/INTAKE.md` |
| Modern effects, 3D, shaders, animated components | `effects/` (levels, kits and budget, presets, install, catalogues for Motion Primitives, Aceternity, Skiper UI (all 106 indexed), React Bits, 21st.dev, Annnimate (168 animations described), 133 GSAP motion recipes, 63 motion briefs including WebGL, liquid glass, page transitions, gooey and morphing patterns, and `effects/fx/` with 73 ready effects in plain HTML, CSS and JS: tunnels, genie scroll, page transitions, gooey preloader, bubble tabs, morphing dialog, infinite grid, dial, rebus headline, glass) |
| Sitemaps, landing page order, sections, pricing, contact, footers | `blueprints/` |
| Landing pages that look like premium templates: anatomy, hero patterns, page types, product pages | `landing/` |
| Never making people wait: pressed states, skeletons, optimistic actions, offline queue | `rules/instant/README.md`, `recipes/instant.md`, `effects/fx/press/`, `effects/fx/skeleton/` |
| Honest persuasion: proof, anchors, decoys, FOMO only when true, what never ships | `psychology/`, `rules/psychology/README.md` |
| Being found: how search works, domain first, Search Console, AI answers | `seo/` |
| Measuring what visitors do: sent forms, phone taps, time per section, mobile vs desktop, consent-first GA4 and Clarity | `analytics/` (`PLAN.md`, `EVENTS.md`, `CONSENT.md`, `REPORTS.md`, `kit/proui-analytics.js`), `commands/analytics.md` |
| Code quality: interview, the ladder, tests where the risk is, reviewing generated code | `production/CODE.md`, `rules/code/README.md` |
| Choosing colours and typefaces | `blueprints/colour-schemes.md`, `colors/README.md` (palettes, tuned replacements for pure colours), `blueprints/type-pairing.md`, `typography/README.md` (pairing, free alternatives, licences) |
| Cookies, privacy, personal data, uploads, security.txt, status page, footer legal links | `blueprints/legal-and-trust.md` |
| What the visitor came to do | `modes/` (persuade, operate, read, experience) |
| A short command (critique, audit, polish, ship…) | `commands/README.md` and the command's file |
| The gates that cannot be skipped, and the browser check | `workflow/GATES.md`, `scripts/proui-gate.mjs`, `scripts/proui-verify.mjs` (`PE-34`) |
| Search without a match, sold out | `blueprints/no-results.md` (`ST-06`, `ST-23`) |
| Calls, dead batteries, Face ID and ten more interruptions | `production/REAL-LIFE.md` (`ST-22`) |
| Contact without a form, one question at a time | `blueprints/conversational-contact.md` (`FO-19`) |
| Card hover, ten premium interactions, ten app navigations | `effects/fx/README.md` (Premium set, App navigation set; `IX-34`, `MO-42`, `NV-17`) |
| Jakob, Hick, Fitts and six more laws on a screen | `references/ui-laws.md` (`PS-28`) |
| Building a new site step by step | `workflow/WORKFLOW.md` |
| Putting it on GitHub and deploying | `workflow/GITHUB.md`, `templates/github/` |
| Project context files | `templates/context/PRODUCT.md`, `templates/context/DESIGN.md` |
| Brief, direction board, decisions record | `templates/workflow/` |
| Critique and audit report formats | `templates/reports/`, `references/critique-rubric.md` |
| Inspiration sources and how to analyse them | `inspiration/` (galleries, and `inspiration/site-studies/` with 25 studied sites, build prompts and their animations; `unanim.md` is the deepest study of a brand identity; `details-so.md`: 56 studio-grade sites by the moments they are known for, copy patterns, timings, prompts) |
| Which source for which question: whole sites, one section, motion, components, gradients | `inspiration/sources.md` (Details.so, Unsection, Supahero, Backgrounds Supply, Gradient Lab) |
| Making a gradient: mixing without a grey middle, mesh, grain, library pictures, moving gradients | `toolkit/gradient-making.md`, `GR-17` to `GR-22` |
| Libraries, gradients, shapes, design tools | `toolkit/` (`toolkit/ui-libraries.md`: Motion, Kokonut UI, Bklit UI, React Three Fiber, ShaderGradient, liquid glass, liquid chrome logos, used only when asked) |
| Code for motion, components, gradients, dashboards | `recipes/` |
| Own number arrows, calendar, colour picker, select, suggestions, tooltips and file buttons instead of the browser's | `recipes/own-controls.md` (`IX-33`) |
| Dropdowns, selects, popovers and tooltips that stay inside the window and on top | `recipes/dropdowns.md` (`IX-29`, `IX-30`) |
| Style keywords and modifiers named in a prompt | `style/STYLES.md` |
| "Framer", "Framer Motion", "component page", section IDs `F-01`…`F-80` | `style/framer/` (the FRAMER style, 80 sections with prompts, Framer Motion recipes, a live gallery) |
| Sound for hover and click, only when the user says Yes | `sounds/` (off by default; the ProUI set or Bencho) |
| Building for the repository owner (denysovski) | `style/MY-STYLE.md`, `style/PINS.md` |
| The current look: layout, gradients, fonts, how much text, buttons, motion, speed; ready components in `references/components.css` | `references/modern-look.md`, `references/buttons.md`, `references/swiss-modern.md` (`MODERN SWISS`) |
| Fresh visual references: latest pins, 58 studied templates | `references/pins.md`, `references/lexington.md` |
| Apple HIG, Fluent 2, Impeccable, OpenDesign | `references/` |
| A mechanical scan of a project | `node scripts/proui-scan.mjs <dir>` (`commands/scan.md`) |
| Security: attacks, checklist, test levels, the 50 vibe-coded holes, self-tests, scanner | `security/README.md`, `security/CHECKLIST.md`, `security/LEVELS.md`, `security/VIBE-CODED-50.md`, `node scripts/proui-security-scan.mjs <dir> --build <build dir>` |
| A shop's cart or a fashion lookbook | `blueprints/cart.md`, `blueprints/lookbook.md` |
| A portfolio: pages, case studies, the project list | `blueprints/portfolio.md` |
| Services or projects lists that do not look generated | `blueprints/service-lists.md` (ten patterns) |
| Heroes people remember: Split, Full-bleed, Orbit, Gallery, Wordmark | `landing/HEROES.md#five-heroes-people-remember` |
| Making controls look clickable (filled main button, underlined links, current tab) | `references/clickability.md` (`IX-31`, `IX-32`) |
| Training the eye; greyscale and blur tests | `workflow/PRACTICE.md` |
| The clean studio look: soft grey canvas, white panels, stat rows, service cards, captioned grids (`QUIET STUDIO`) | `references/quiet-components.md`, `references/components.css` |
| A rebus headline / "rebus design": words, small photos, icons and an outlined word in centred lines | `effects/fx/rebus/` (ready CSS and JS), `effects/briefs/rebus-headline.md` |
| Pen-test level attacks and the security plan | `security/attacks/advanced.md` (`AT-90` to `AT-109`), `security/PLAN.md` |
| Sign in with Google (or any OAuth) safely: no e-mail as key, minimal scopes | `recipes/google-sign-in.md` |
| Testing what real people do before launch (19 break tests) | `production/BREAK-TESTS.md` (`PE-33`) |
| Checking contrast before choosing colours and fonts | `colors/contrast.md`, `node scripts/proui-contrast.mjs <palette.json \| styles.css \| fg bg>` |
| Tables on phones | `blueprints/tables-on-phones.md` (`LY-26`) |
| Text cut off anywhere: causes, fixes and the browser check (`TY-28`) | `production/CUT-TEXT.md`, `scripts/proui-cut-text.js` |
| Bad networks, deleting things, production concepts, cleanup | `production/RESILIENCE.md`, `production/CONCEPTS.md`, `production/CLEANUP.md` |
| A brand book for the client | `templates/brand-guidelines/` |

## Rulebooks

| Rulebook | Prefix | File |
| --- | --- | --- |
| Anti-Slop Rulebook | `SL` | `rules/anti-slop/README.md` |
| Design Craft Rulebook | `DC` | `rules/craft/README.md` |
| Typography Rulebook | `TY` | `rules/typography/README.md` |
| Colour Rulebook | `CL` | `rules/color/README.md` |
| Gradients and Backgrounds Rulebook | `GR` | `rules/gradients/README.md` |
| Effects and 3D Rulebook | `EF` | `rules/effects/README.md` |
| Layout and Spacing Rulebook | `LY` | `rules/layout/README.md` |
| Page Structure Rulebook | `PG` | `rules/structure/README.md` |
| Images and Media Rulebook | `IM` | `rules/images/README.md` |
| Navigation Rulebook | `NV` | `rules/navigation/README.md` |
| Components and Interaction Rulebook | `IX` | `rules/components/README.md` |
| Forms and Checkout Rulebook | `FO` | `rules/forms/README.md` |
| States Rulebook | `ST` | `rules/states/README.md` |
| Motion Rulebook | `MO` | `rules/motion/README.md` |
| Accessibility Rulebook | `AX` | `rules/accessibility/README.md` |
| Platform Conventions Rulebook | `PL` | `rules/platform/README.md` |
| Dashboards and Product UI Rulebook | `DB` | `rules/dashboards/README.md` |
| Copy and UX Writing Rulebook | `CP` | `rules/copy/README.md` |
| Instant Feedback Rulebook | `IN` | `rules/instant/README.md` |
| Persuasion and Psychology Rulebook | `PS` | `rules/psychology/README.md` |
| Commerce and Ads Rulebook | `CM` | `rules/commerce/README.md` |
| Code Quality Rulebook | `CQ` | `rules/code/README.md` |
| Localisation Rulebook | `LO` | `rules/localization/README.md` |
| Launch Essentials Rulebook | `PE` | `rules/launch/README.md` |
| SEO Rulebook | `SEO` | `rules/seo/README.md` |
| Performance Rulebook | `PF` | `rules/performance/README.md` |
| Security Rulebook | `SEC` | `rules/security/README.md` |
| GitHub Workflow Rulebook | `GH` | `rules/github/README.md` |

## Small tasks

ProUI loads for most frontend work, not only new sites. For a small job (one component, a fix, a restyle, a
section, a question about fonts or colours) skip the intake and the checkpoints and use `init small`: open only the rulebooks and
references that touch the change, apply them, and name the rule IDs that shaped it in one line, and finish with the browser check. Run the full
workflow only for a new site, a redesign, or when the user asks for it.

## Default behaviour

When the user asks for a website (or says "use ProUI") without further instructions:

- Ask the intake questions first (`templates/workflow/INTAKE.md`), in up to six rounds: the kind of site and its
  feel, the practical side, screens and offline, effects and sound, being found and selling, safety and quality.
  Skip only what the request already answers, or everything if the user says "decide yourself".
- Never make people wait: every control answers on press, screens open with content or a skeleton, likes and saves
  are optimistic, and work survives a lost connection when the app is used on the move (`IN`).
- No eyebrow labels, no subtext under every label, no cursor glows, no dashes as punctuation (`SL-16`, `SL-79`,
  `SL-34`, `SL-37`).
- Everything visible is made by hand: no control is left as the browser draws it (`IX-33`, HARD RULE).
- Heavy visual tools (React Three Fiber, liquid glass, ShaderGradient, liquid chrome logos) and sound only when the
  user chose them in the intake.
- "Modern web" or "3D effects" means: ask the effect level, pick one kit from `effects/kits.md` and take
  every effect from it, never more than the level and the effect budget allow (`EF-01`, `EF-20`, `EF-21`).
  "A few" or "a couple" of effects or 3D models means two at most on the whole site.
- Build the structure from `blueprints/`: the sitemap for the kind of site, the landing page order, then
  pricing (packages for services), contact and the footer size that fits the amount of information (`PG`).
- Choose colours and type with the methods in `blueprints/colour-schemes.md` and `blueprints/type-pairing.md`,
  and run the contrast check (`colors/contrast.md`) on every text pair before showing palettes;
  test the pair on a specimen and confirm licences (`TY-26`, `TY-27`); keep colour restrained (`CL-22`, `CL-23`).
- Add the legal and trust pages the site needs and consent before tracking (`blueprints/legal-and-trust.md`, `PE-23` to `PE-26`).
- Decide the mode of each surface (`modes/README.md`) and lead with the rulebooks that matter most for it
  (table in `rules/README.md`).
- Apply every rulebook that applies: do every Do, avoid every Don't.
- For a new site, follow `workflow/WORKFLOW.md`, which starts with the intake questions and stops at four checkpoints for the user's choices.

## Overrides

- `ProUI, but keep SL-25` or `keep mono fonts`: that soft pattern is allowed, used deliberately, not everywhere.
- `ProUI, skip PE-10` or `no cookie banner`: do not do that rule.
- `ProUI only SEO and PF`: apply only those rulebooks.
- `ProUI <command>`: run a command from `commands/`.

The user's explicit words win, with two limits. Hard rules cannot be switched back on (listed in
`rules/README.md`: decorative counting, fake testimonials, placeholder business info, side-stripe borders,
invented claims). And if an override conflicts with a law or basic accessibility, do what was asked and
mention the risk in one line.

## Working order

- Read the brief and the project context. Decide what it is, who it is for, the mode, and the one action a
  visitor should take.
- Settle the design system first: colour strategy and roles, type scale, spacing, radii, elevation, motion.
- Build with real content. Missing content is asked for or clearly marked as a placeholder, never presented
  as real.
- Build every state, not only the filled, fast, logged-in version.
- Run the passes from `workflow/WORKFLOW.md`: design, behaviour, production.
- Put it on GitHub with CI and quality gates and deploy (`workflow/GITHUB.md`).
- Run the final checklist below before saying it is done.

## How to present options

Show pictures first. Name options by what they are ("BLACK COAL", "Satoshi + Boska"), never by position or
number. Three or four options at most, with a one-line recommendation.

## Final checklist

- `proui-gate.mjs check` prints that all gates are closed; `proui-verify.mjs` has no hard finding after the last change; the screenshots were opened (`PE-34`).
- No don'ts unless the user kept a soft one; no hard-rule violations. `node scripts/proui-scan.mjs <src>`
  reports no hard findings, and every warning was checked in context.
- One clear primary action per page and a first screen that says what this is and for whom (`DC-10`, `PE-02`).
- Greyscale and blur tests passed: the hierarchy holds without colour, the main action is findable as a shape, every
  control looks clickable (`IX-31`, `workflow/PRACTICE.md`).
- Tokens exist and are used; nothing off-scale (`DC-05`, `TY-05`, `LY-05`, `CL-04`).
- Type: body at least 16 px, measure 45–75 characters, real hierarchy, faces chosen for the subject.
- Colour: strategy named, contrast passes in both themes, never colour alone (`CL-09`, `CL-10`):
  `node scripts/proui-contrast.mjs` reports no AA failure, run before the type and colour checkpoint and again on the final CSS.
- Real images with alt text and dimensions; visible navigation; forms people can finish (`IM`, `NV`, `FO`).
- No browser-drawn controls left: arrows, pickers, lists, tooltips, dialogs and scrollbars are the project's own (`IX-33`).
- Every state that applies exists (`ST`); every control answers on press, no blank screens, no double submits (`IN`).
- Keyboard works end to end, focus visible and not obscured, reduced motion respected, 200 % zoom works (`AX`).
- Line heights show the whole font: descenders and accents fit inside every masked or clipped line (`TY-29`).
- No text cut off anywhere (`TY-28`, HARD RULE): `scripts/proui-cut-text.js` finds nothing on any page at 360 to
  1920 px and 200 % zoom, including loaders, counters, open menus and every reveal mask (`production/CUT-TEXT.md`).
- Tested at 360, 390, 768, 1024, 1440 and 1920 px (`PE-04`), and the break tests that apply run and recorded (`PE-33`, `production/BREAK-TESTS.md`).
- 404, legal pages, cookie consent, favicon, OG image, analytics measured after consent with leads and calls as key events (`analytics/`), real contact details (`PE`).
- Own domain, titles, descriptions, H1s, sitemap, robots, canonical, schema, llms.txt, Search Console and Bing (`SEO`).
- Persuasion only from real proof; no fake scarcity, timers or numbers (`PS`, `CM`).
- Generated code reviewed; tests where the risk is (`CQ`, `production/CODE.md`).
- Lighthouse run; Core Web Vitals green: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (`PF-03`).
- Cleanup pass done: no dead code, unused packages or duplicate logic left (`PE-32`, `production/CLEANUP.md`).
- Security headers, CSP, HTTPS, no secrets, dependency audit clean (`SEC`); `security/CHECKLIST.md` passed at the
  right level, the test level from the intake reached (`security/LEVELS.md`), the 50 gone through, `proui-security-scan.mjs` without hard findings, `proui/SECURITY.md` written.
- In a GitHub repository with README, CI, quality gates and an automated deploy (`GH`).
- No placeholder content: search the build for "lorem", "example.com", "123 Main", "TODO".

Report what was done, what was skipped on request, and anything that still needs real content from the user.
