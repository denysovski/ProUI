[Back to ProUI](README.md) · [The chain](workflow/README.md)

# Where everything is

The long list, for people and for the rare case when the chain doesn't send you there. Quicker: `node <proui>/scripts/proui.mjs find <word>`.

## By need

- **The list of rulebooks and how IDs work**: `rules/README.md`
- **One rulebook (Do and Don't, how to check, sources)**: `rules/<rulebook>/README.md`
- **The questions to ask before anything else**: `templates/workflow/INTAKE.md`
- **Modern effects, 3D, shaders, animated components**: `effects/` (levels, kits and budget, presets, install, catalogues for Motion Primitives, Aceternity, Skiper UI (all 106 indexed), React Bits, 21st.dev, Annnimate (168 animations described), 133 GSAP motion recipes, 63 motion briefs including WebGL, liquid glass, page transitions, gooey and morphing patterns, and `effects/fx/` with 72 ready effects in plain HTML, CSS and JS and a prompt for each (`effects/fx/PROMPTS.md`): tunnels, genie scroll, page transitions, gooey preloader, bubble tabs, morphing dialog, infinite grid, dial, rebus headline, glass)
- **Sitemaps, landing page order, sections, pricing, contact, footers**: `blueprints/`
- **Landing pages that look like premium templates: anatomy, hero patterns, page types, product pages**: `landing/`
- **Never making people wait: pressed states, skeletons, optimistic actions, offline queue**: `rules/instant/README.md`, `recipes/instant.md`, `effects/fx/press/`, `effects/fx/skeleton/`
- **Honest persuasion: proof, anchors, decoys, FOMO only when true, what never ships**: `psychology/`, `rules/psychology/README.md`
- **Being found: how search works, domain first, Search Console, AI answers**: `seo/`
- **Measuring what visitors do: sent forms, phone taps, time per section, mobile vs desktop, consent-first GA4 and Clarity**: `analytics/` (`PLAN.md`, `EVENTS.md`, `CONSENT.md`, `REPORTS.md`, `kit/proui-analytics.js`), `commands/analytics.md`
- **Code quality: interview, the ladder, tests where the risk is, reviewing generated code**: `production/CODE.md`, `rules/code/README.md`
- **Choosing colours and typefaces**: `blueprints/colour-schemes.md`, `colors/README.md` (palettes, tuned replacements for pure colours), `blueprints/type-pairing.md`, `typography/README.md` (pairing, free alternatives, licences)
- **Cookies, privacy, personal data, uploads, security.txt, status page, footer legal links**: `blueprints/legal-and-trust.md`
- **What the visitor came to do**: `modes/` (persuade, operate, read, experience)
- **A short command (critique, audit, polish, ship…)**: `commands/README.md` and the command's file
- **Search without a match, sold out**: `blueprints/no-results.md` (`ST-06`, `ST-23`)
- **Calls, dead batteries, Face ID and ten more interruptions**: `production/REAL-LIFE.md` (`ST-22`)
- **Contact without a form, one question at a time**: `blueprints/conversational-contact.md` (`FO-19`)
- **Card hover, ten premium interactions, ten app navigations**: `effects/fx/README.md` (Premium set, App navigation set; `IX-34`, `MO-42`, `NV-17`)
- **Jakob, Hick, Fitts and six more laws on a screen**: `references/ui-laws.md` (`PS-28`)
- **Putting it on GitHub and deploying**: `workflow/GITHUB.md`, `templates/github/`
- **Project context files**: `templates/context/PRODUCT.md`, `templates/context/DESIGN.md`
- **Brief, direction board, decisions record**: `templates/workflow/`
- **Critique and audit report formats**: `templates/reports/`, `references/critique-rubric.md`
- **Inspiration sources and how to analyse them**: `inspiration/` (galleries, and `inspiration/site-studies/` with 25 studied sites, build prompts and their animations; `unanim.md` is the deepest study of a brand identity; `details-so.md`: 56 studio-grade sites by the moments they are known for, copy patterns, timings, prompts)
- **Which source for which question: whole sites, one section, motion, components, gradients**: `inspiration/sources.md` (Details.so, Unsection, Supahero, Backgrounds Supply, Gradient Lab)
- **Making a gradient: mixing without a grey middle, mesh, grain, library pictures, moving gradients**: `toolkit/gradient-making.md`, `GR-17`, `GR-18`, `GR-20`, `GR-21`
- **Libraries, gradients, shapes, design tools**: `toolkit/` (`toolkit/ui-libraries.md`: Motion, Kokonut UI, Bklit UI, React Three Fiber, ShaderGradient, liquid glass, liquid chrome logos, used only when asked)
- **Code for motion, components, gradients, dashboards**: `recipes/`
- **Own number arrows, calendar, colour picker, select, suggestions, tooltips and file buttons instead of the browser's**: `recipes/own-controls.md` (`IX-33`)
- **Dropdowns, selects, popovers and tooltips that stay inside the window and on top**: `recipes/dropdowns.md` (`IX-29`)
- **Style keywords and modifiers named in a prompt**: `style/STYLES.md`
- **"Framer", "Framer Motion", "component page", section IDs `F-01`…`F-80`**: `style/framer/` (the FRAMER style, 80 sections with prompts, Framer Motion recipes, a live gallery)
- **Sound for hover and click, only when the user says Yes**: `sounds/` (off by default; the ProUI set or Bencho)
- **Building for the repository owner (denysovski)**: `style/MY-STYLE.md`, `style/PINS.md`
- **The current look: layout, gradients, fonts, how much text, buttons, motion, speed; ready components in `references/components.css`**: `references/modern-look.md`, `references/buttons.md`, `references/swiss-modern.md` (`MODERN SWISS`)
- **Fresh visual references: latest pins, 58 studied templates**: `references/pins.md`, `references/lexington.md`
- **Apple HIG, Fluent 2, Impeccable, OpenDesign**: `references/`
- **A mechanical scan of a project**: `node scripts/proui-scan.mjs <dir>` (`commands/scan.md`)
- **Security: attacks, checklist, test levels, the 50 vibe-coded holes, self-tests, scanner**: `security/README.md`, `security/CHECKLIST.md`, `security/LEVELS.md`, `security/VIBE-CODED-50.md`, `node scripts/proui-security-scan.mjs <dir> --build <build dir>`
- **A shop's cart or a fashion lookbook**: `blueprints/cart.md`, `blueprints/lookbook.md`
- **A portfolio: pages, case studies, the project list**: `blueprints/portfolio.md`
- **Services or projects lists that do not look generated**: `blueprints/service-lists.md` (ten patterns)
- **Heroes people remember: Split, Full-bleed, Orbit, Gallery, Wordmark**: `landing/HEROES.md#five-heroes-people-remember`
- **Making controls look clickable (filled main button, underlined links, current tab)**: `references/clickability.md` (`IX-31`, `IX-32`)
- **Training the eye; greyscale and blur tests**: `workflow/PRACTICE.md`
- **The clean studio look: soft grey canvas, white panels, stat rows, service cards, captioned grids (`QUIET STUDIO`)**: `references/quiet-components.md`, `references/components.css`
- **A rebus headline / "rebus design": words, small photos, icons and an outlined word in centred lines**: `effects/fx/rebus/` (ready CSS and JS), `effects/briefs/rebus-headline.md`
- **Pen-test level attacks and the security plan**: `security/attacks/advanced.md` (`AT-90` to `AT-109`), `security/PLAN.md`
- **Sign in with Google (or any OAuth) safely: no e-mail as key, minimal scopes**: `recipes/google-sign-in.md`
- **Testing what real people do before launch (19 break tests)**: `production/BREAK-TESTS.md` (`PE-33`)
- **Checking contrast before choosing colours and fonts**: `colors/contrast.md`, `node scripts/proui-contrast.mjs <palette.json | styles.css | fg bg>`
- **Tables on phones**: `blueprints/tables-on-phones.md` (`LY-26`)
- **Text cut off anywhere: causes, fixes and the browser check (`TY-28`)**: `production/CUT-TEXT.md`, `scripts/proui-cut-text.js`
- **Bad networks, deleting things, production concepts, cleanup**: `production/RESILIENCE.md`, `production/CONCEPTS.md`, `production/CLEANUP.md`
- **A brand book for the client**: `templates/brand-guidelines/`

## Rulebooks

- `SL` Anti-Slop: `rules/anti-slop/README.md`
- `DC` Design Craft: `rules/craft/README.md`
- `TY` Typography: `rules/typography/README.md`
- `CL` Colour: `rules/color/README.md`
- `GR` Gradients and Backgrounds: `rules/gradients/README.md`
- `EF` Effects and 3D: `rules/effects/README.md`
- `LY` Layout and Spacing: `rules/layout/README.md`
- `PG` Page Structure: `rules/structure/README.md`
- `IM` Images and Media: `rules/images/README.md`
- `NV` Navigation: `rules/navigation/README.md`
- `IX` Components and Interaction: `rules/components/README.md`
- `FO` Forms and Checkout: `rules/forms/README.md`
- `ST` States: `rules/states/README.md`
- `MO` Motion: `rules/motion/README.md`
- `AX` Accessibility: `rules/accessibility/README.md`
- `PL` Platform Conventions: `rules/platform/README.md`
- `DB` Dashboards and Product UI: `rules/dashboards/README.md`
- `CP` Copy and UX Writing: `rules/copy/README.md`
- `IN` Instant Feedback: `rules/instant/README.md`
- `PS` Persuasion and Psychology: `rules/psychology/README.md`
- `CM` Commerce and Ads: `rules/commerce/README.md`
- `CQ` Code Quality: `rules/code/README.md`
- `LO` Localisation: `rules/localization/README.md`
- `PE` Launch Essentials: `rules/launch/README.md`
- `SEO` SEO: `rules/seo/README.md`
- `PF` Performance: `rules/performance/README.md`
- `SEC` Security: `rules/security/README.md`
- `GH` GitHub Workflow: `rules/github/README.md`
