---
name: proui
description: ProUI, the playbook for beautiful websites. Use it for almost any frontend or visual web task - building, redesigning, styling, fixing, critiquing or auditing a website, landing page, portfolio, e-shop, web app, dashboard, single page or component in HTML, CSS, JS, React, Next.js, Astro, Svelte, Vue or Tailwind; choosing fonts, colours, gradients, buttons, layout, copy or images; adding animations, effects, 3D, scroll or page transitions; SEO, accessibility, speed or security of a site. Also when the user names ProUI, a ProUI command (critique, audit, polish, ship), a rule ID or a style keyword such as MODERN SWISS, or says no slop or make it not look vibecoded. Holds site blueprints, colour and type methods, effect kits, 85 plain effects and app navigations, 63 motion briefs, references, a twelve-step chain led by a script and a browser check and 694 rules.
---

# ProUI

ProUI makes you work like a careful designer: ask, look, decide with the person, build, then check with your own eyes. You don't have to know this folder. **One script leads you through it and prints what to read and do next.**

## Start here, before any code

A new site, several pages or a redesign, in the project's folder:

```bash
node <this folder>/scripts/proui.mjs start
```

One component, a fix, a restyle, one section:

```bash
node <this folder>/scripts/proui.mjs start small
```

Then, until it says you are finished:

1. **Read the step it printed**, all of it, and open the files it names (`read <file>`, `rules <PREFIX>`).
2. **Do it.**
3. **Close it:** `done <step> "what was checked and how"`. If the proof is missing, it says what. If not, it prints the next step.
4. **Ask** where the step says so: `ask <step> "question"`, and stop until the person answers.

Say "done" to the person only after `check` prints `ALL … STEPS CLOSED`, and give them that line (`PE-34`, HARD RULE). "Decide yourself" takes away the questions, never the steps.

A question about a font, a colour or a rule doesn't need the chain. Answer it, with `find` and `rules`.

## The chain

**Decide:** [ask](workflow/01-ask.md) → [look](workflow/02-look.md) → [system](workflow/03-system.md) → [outline](workflow/04-outline.md)
**Make:** [first screen](workflow/05-first-screen.md) → [build](workflow/06-build.md)
**Check:** [eyes](workflow/07-eyes.md) → [words](workflow/08-words.md) → [hands](workflow/09-hands.md) → [ready](workflow/10-ready.md)
**Hand over:** [last look](workflow/11-last-look.md) → [live](workflow/12-live.md)

Each step starts from what the one before left behind. A small job has [one page](workflow/small.md). **No shell in this session?** Open these files one after another and tick each in your reply with a sentence of proof ([how the chain works](workflow/README.md)).

## Whose word counts

1. What the person says in this conversation.
2. The project's own rules, brand and code. Join them, don't restyle them.
3. ProUI.

A brand may use something ProUI advises against; keep it and use it well. Two limits: a HARD RULE never comes back (invented reviews and claims, placeholder business data, decorative counting, side stripes; the list is in `rules/README.md`), and if a wish collides with the law or basic accessibility, do it and say the risk in one line.

`keep SL-25` allows a soft rule · `skip PE-23` leaves one out · `only SEO and PF` uses just those · `ProUI <command>` runs one from `workflow/commands/README.md`. XSlop is the old name of ProUI.

## Always, in every step

- **Look at it.** After every larger change run `node <this folder>/scripts/proui-verify.mjs <url>`, fix what it calls a must, and open the screenshots at 390 and 1440 px.
- **Nothing invented.** Missing content is asked for or marked, never made up.
- **Readable on every picture, still while loading, whole on every phone.** These three go wrong most.
- **Nothing generated-looking.** No eyebrow above every heading, no text under every label, no glow following the cursor, no long dashes as decoration (`SL-16`, `SL-79`, `SL-34`, `SL-37`), no control left as the browser draws it (`IX-33`).
- **Effects are chosen, not sprinkled.** One kit, never more than the person allowed. 3D, liquid glass, shaders and sound only when they said yes.
- **One way of moving.** Every new project gets `motion/easing/ease.css`, and nothing moves by any other curve: fast at first, softly at the end, one side leads, the other follows a beat later, contents land last (`MO-43`, HARD RULE). A brand with its own motion keeps it.
- **Fast from the first user.** Text is zipped, many rows are saved in one go, the same page is built once (`code/production/SLOW-APP.md`).
- **Every control answers at once**, and nothing typed is ever lost.
- **Show pictures, then ask.** Three or four options, called by what they are, with the one you would take and why.
- **Ask before** installing anything, changing settings outside the project's `proui/` folder, publishing, paying, deleting, creating accounts or repositories.

## Finding things

```bash
node <this folder>/scripts/proui.mjs find dropdown phone   # which file knows about it
node <this folder>/scripts/proui.mjs rules SL TY           # rulebooks by prefix; without one, the list
node <this folder>/scripts/proui.mjs read code/recipes/dropdowns.md
```

- **What to build:** `pages/blueprints/` (plans), `pages/landing/` and six ready pages in `pages/landing/templates/`, `workflow/modes/`
- **How it looks:** `look/style/`, `look/typography/`, `look/colors/`, `look/references/`, `look/inspiration/`
- **What moves:** `motion/effects/` (85 ready ones in `fx/`), `motion/easing/` (how all of it moves), `motion/sounds/`
- **What it is built from:** `code/recipes/` (with `app-kit/` for web apps), `code/toolkit/`
- **What sells and gets found:** `grow/psychology/`, `grow/seo/`, `grow/analytics/`
- **What keeps it alive:** `code/production/` (slow without knowing: `SLOW-APP.md`, many users: `SCALE.md`), `code/security/`
- **What must hold:** `rules/`, 694 rules with fixed IDs (`SEO-05` is rule 5 of the SEO rulebook)
- **What you fill in:** `workflow/templates/`, `workflow/commands/`

Everything by need: [MAP.md](MAP.md). For the owner of this repository (denysovski), read `look/style/MY-STYLE.md` as well.
