[Back to ProUI](README.md) · [The chain](workflow/README.md)

# Where everything is

The long list, for people and for the rare case when the chain doesn't send you there. Quicker: `node <proui>/scripts/proui.mjs find <word>`.

## The folders

- `workflow/`: what do I do now · `pages/`: what do I build · `look/`: how does it look · `motion/`: what moves · `code/`: does it work with real people · `grow/`: do people find it and trust it · `rules/`: what must hold

## By need

- **A whole page to start from: health, software, studio, shop, app, event**: `pages/landing/templates/README.md`
- **See every effect running**: [denysovski.github.io/ProUI](https://denysovski.github.io/ProUI/)
- **Buttons: thirty-six reactions, one for hover and one for each result**: `motion/effects/fx/button-reactions/`, `motion/effects/fx/buttons-demo.html` (`IX-35`)
- **Clothes shop: find my size, remember it, show first what fits**: `pages/blueprints/size-finder.md`, `motion/effects/fx/size-finder/`, `pages/landing/templates/shop.html` (`CM-16` to `CM-19`)
- **A web app: which part for which job, and the parts ready**: `pages/blueprints/app-components.md`, `code/recipes/app-kit/`, `look/references/saas-ui.md` (`DB-27` to `DB-29`)
- **The first screen of an app: order, cards, buttons, windows, movement**: `pages/blueprints/dashboard.md` (`DB-30` to `DB-32`)
- **Settings and the account: what belongs there, what asks for the password, a ready page**: `pages/blueprints/settings.md`, `code/recipes/app-kit/settings.html` (`DB-33` to `DB-35`, `SEC-56`, `SEC-57`, `PE-35`, `CP-23`)
- **How everything moves: the easing model, one file to copy**: `motion/easing/README.md`, `motion/easing/ease.css` (`MO-43` to `MO-47`)
- **Slow, and nobody feels it yet: zip, save in one go, slowest step, show at once, build once**: `code/production/SLOW-APP.md` (`PF-13`, `PF-17`, `PF-39`, `PF-40`, `IN-05`, `SEC-55`)
- **Many users at once: load test, indexes, caching, jobs, more servers**: `code/production/SCALE.md`, `node scripts/load-test.mjs <address>` (`PF-35` to `PF-38`)
- **A glow behind ribbed glass, the red and amber health look**: `motion/effects/fx/ribbed-glass/`, `code/toolkit/gradient-studio.html`, `look/inspiration/site-studies/pelmatech.md` (`GR-23`)

- **The list of rulebooks and how IDs work**: `rules/README.md`
- **One rulebook (Do and Don't, how to check, sources)**: `rules/<rulebook>/README.md`
- **The questions to ask before anything else**: `workflow/templates/workflow/INTAKE.md`
- **Modern effects, 3D, shaders, animated components**: `motion/effects/` (levels, kits and budget, presets, install, catalogues for Motion Primitives, Aceternity, Skiper UI (all 106 indexed), React Bits, 21st.dev, Annnimate (168 animations described), 133 GSAP motion recipes, 63 motion briefs including WebGL, liquid glass, page transitions, gooey and morphing patterns, and `motion/effects/fx/` with 79 ready effects in plain HTML, CSS and JS and a prompt for each (`motion/effects/fx/PROMPTS.md`): tunnels, genie scroll, page transitions, gooey preloader, bubble tabs, morphing dialog, infinite grid, dial, rebus headline, glass)
- **Sitemaps, landing page order, sections, pricing, contact, footers**: `pages/blueprints/`
- **Landing pages that look like premium templates: anatomy, hero patterns, page types, product pages**: `pages/landing/`
- **Never making people wait: pressed states, skeletons, optimistic actions, offline queue**: `rules/instant/README.md`, `code/recipes/instant.md`, `motion/effects/fx/press/`, `motion/effects/fx/skeleton/`
- **Honest persuasion: proof, anchors, decoys, FOMO only when true, what never ships**: `grow/psychology/`, `rules/psychology/README.md`
- **Being found: how search works, domain first, Search Console, AI answers**: `grow/seo/`
- **Measuring what visitors do: sent forms, phone taps, time per section, mobile vs desktop, consent-first GA4 and Clarity**: `grow/analytics/` (`PLAN.md`, `EVENTS.md`, `CONSENT.md`, `REPORTS.md`, `kit/proui-analytics.js`), `workflow/commands/analytics.md`
- **Code quality: interview, the ladder, tests where the risk is, reviewing generated code**: `code/production/CODE.md`, `rules/code/README.md`
- **Choosing colours and typefaces**: `pages/blueprints/colour-schemes.md`, `look/colors/README.md` (palettes, tuned replacements for pure colours), `pages/blueprints/type-pairing.md`, `look/typography/README.md` (pairing, free alternatives, licences)
- **Cookies, privacy, personal data, uploads, security.txt, status page, footer legal links**: `pages/blueprints/legal-and-trust.md`
- **What the visitor came to do**: `workflow/modes/` (persuade, operate, read, experience)
- **A short command (critique, audit, polish, ship…)**: `workflow/commands/README.md` and the command's file
- **Search without a match, sold out**: `pages/blueprints/no-results.md` (`ST-06`, `ST-23`)
- **Calls, dead batteries, Face ID and ten more interruptions**: `code/production/REAL-LIFE.md` (`ST-22`)
- **Contact without a form, one question at a time**: `pages/blueprints/conversational-contact.md` (`FO-19`)
- **Card hover, ten premium interactions, ten app navigations**: `motion/effects/fx/README.md` (Premium set, App navigation set; `IX-34`, `MO-42`, `NV-17`)
- **Jakob, Hick, Fitts and six more laws on a screen**: `look/references/ui-laws.md` (`PS-28`)
- **Putting it on GitHub and deploying**: `workflow/GITHUB.md`, `workflow/templates/github/`
- **Project context files**: `workflow/templates/context/PRODUCT.md`, `workflow/templates/context/DESIGN.md`
- **Brief, direction board, decisions record**: `workflow/templates/workflow/`
- **Critique and audit report formats**: `workflow/templates/reports/`, `look/references/critique-rubric.md`
- **Inspiration sources and how to analyse them**: `look/inspiration/` (galleries, and `look/inspiration/site-studies/` with 25 studied sites, build prompts and their animations; `unanim.md` is the deepest study of a brand identity; `details-so.md`: 56 studio-grade sites by the moments they are known for, copy patterns, timings, prompts)
- **Which source for which question: whole sites, one section, motion, components, gradients**: `look/inspiration/sources.md` (Details.so, Unsection, Supahero, Backgrounds Supply, Gradient Lab)
- **Making a gradient: mixing without a grey middle, mesh, grain, library pictures, moving gradients**: `code/toolkit/gradient-making.md`, nine ready ones in `motion/effects/fx/gradient-field/`, `GR-17`, `GR-18`, `GR-20`, `GR-21`
- **Real glass: what it does to light, which technology, numbers, words on it**: `code/toolkit/glass.md`, `motion/effects/fx/real-glass/`, `GR-25`, `GR-26`
- **Libraries, gradients, shapes, design tools**: `code/toolkit/` (`code/toolkit/ui-libraries.md`: Motion, Kokonut UI, Bklit UI, React Three Fiber, ShaderGradient, liquid glass, liquid chrome logos, used only when asked)
- **Code for motion, components, gradients, dashboards**: `code/recipes/`
- **Own number arrows, calendar, colour picker, select, suggestions, tooltips and file buttons instead of the browser's**: `code/recipes/own-controls.md` (`IX-33`)
- **Dropdowns, selects, popovers and tooltips that stay inside the window and on top**: `code/recipes/dropdowns.md` (`IX-29`)
- **Style keywords and modifiers named in a prompt**: `look/style/STYLES.md`
- **"Framer", "Framer Motion", "component page", section IDs `F-01`…`F-80`**: `look/style/framer/` (the FRAMER style, 80 sections with prompts, Framer Motion recipes, a live gallery)
- **Sound for hover and click, only when the user says Yes**: `motion/sounds/` (off by default; the ProUI set or Bencho)
- **Building for the repository owner (denysovski)**: `look/style/MY-STYLE.md`, `look/style/PINS.md`
- **The current look: layout, gradients, fonts, how much text, buttons, motion, speed; ready components in `look/references/components.css`**: `look/references/modern-look.md`, `look/references/buttons.md`, `look/references/swiss-modern.md` (`MODERN SWISS`)
- **Fresh visual references: latest pins, 58 studied templates**: `look/references/pins.md`, `look/references/lexington.md`
- **Apple HIG, Fluent 2, Impeccable, OpenDesign**: `look/references/`
- **A mechanical scan of a project**: `node scripts/proui-scan.mjs <dir>` (`workflow/commands/scan.md`)
- **Security: attacks, checklist, test levels, the 50 vibe-coded holes, self-tests, scanner**: `code/security/README.md`, `code/security/CHECKLIST.md`, `code/security/LEVELS.md`, `code/security/VIBE-CODED-50.md`, `node scripts/proui-security-scan.mjs <dir> --build <build dir>`
- **A shop's cart or a fashion lookbook**: `pages/blueprints/cart.md`, `pages/blueprints/lookbook.md`
- **A portfolio: pages, case studies, the project list**: `pages/blueprints/portfolio.md`
- **Services or projects lists that do not look generated**: `pages/blueprints/service-lists.md` (ten patterns)
- **Heroes people remember: Split, Full-bleed, Orbit, Gallery, Wordmark**: `pages/landing/HEROES.md#five-heroes-people-remember`
- **Making controls look clickable (filled main button, underlined links, current tab)**: `look/references/clickability.md` (`IX-31`, `IX-32`)
- **Training the eye; greyscale and blur tests**: `workflow/PRACTICE.md`
- **The clean studio look: soft grey canvas, white panels, stat rows, service cards, captioned grids (`QUIET STUDIO`)**: `look/references/quiet-components.md`, `look/references/components.css`
- **A rebus headline / "rebus design": words, small photos, icons and an outlined word in centred lines**: `motion/effects/fx/rebus/` (ready CSS and JS), `motion/effects/briefs/rebus-headline.md`
- **Pen-test level attacks and the security plan**: `code/security/attacks/advanced.md` (`AT-90` to `AT-109`), `code/security/PLAN.md`
- **Sign in with Google (or any OAuth) safely: no e-mail as key, minimal scopes**: `code/recipes/google-sign-in.md`
- **Testing what real people do before launch (19 break tests)**: `code/production/BREAK-TESTS.md` (`PE-33`)
- **Checking contrast before choosing colours and fonts**: `look/colors/contrast.md`, `node scripts/proui-contrast.mjs <palette.json | styles.css | fg bg>`
- **Tables on phones**: `pages/blueprints/tables-on-phones.md` (`LY-26`)
- **Text cut off anywhere: causes, fixes and the browser check (`TY-28`)**: `code/production/CUT-TEXT.md`, `scripts/proui-cut-text.js`
- **Bad networks, deleting things, production concepts, cleanup**: `code/production/RESILIENCE.md`, `code/production/CONCEPTS.md`, `code/production/CLEANUP.md`
- **A brand book for the client**: `workflow/templates/brand-guidelines/`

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
