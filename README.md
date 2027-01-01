<div align="center">

<img src="assets/proui-cover.png" alt="ProUI: a skill for Claude and other coding agents. Websites that look made by a designer: BONE, BrandIt, HMOTA and CourtSy. 694 rules in 28 rulebooks" width="100%">

**The playbook for beautiful websites, for AI coding agents.**

[See it live](https://denysovski.github.io/ProUI/) · [Get ProUI on Agensi](https://agensi.io/skills/proui) · [Contents](#contents) · [How it works](#how-it-works) · [Quick start](#quick-start) · [Licence](#licence)

</div>

---

ProUI is a skill for Claude Code, Codex and Cursor. It makes the agent work like a designer: questions first,
real references, a direction you choose, a design system, then the build and four checks. One script leads it step
by step, so nothing gets skipped.

> [!NOTE]
> ProUI is an add-on. Your instructions come first, then your project's own rules, then ProUI.

## Contents

Seven folders, each answers one question.

### [workflow](workflow/README.md): what do I do now?

The way from a wish to a live site. The agent walks through it; you decide at the marked places.

- **[Twelve steps](workflow/README.md)**: ask, look, system, outline, first screen, build, four checks, last look, live
- **[Modes](workflow/modes/README.md)**: what the visitor came for: to be convinced, to work, to read, to experience. Changes what matters on the page
- **[Commands](workflow/commands/README.md)**: 22 short orders for a finished site, such as `critique`, `audit`, `polish`, `ship`
- **[Templates](workflow/templates/README.md)**: papers to fill in: brief, decisions, brand guidelines, GitHub files, reports

### [pages](pages/README.md): what do I build?

- **[Blueprints](pages/blueprints/README.md)**: plans of pages: sitemap, sections, pricing, contact, portfolio, cart, size finder, app settings, footer, legal pages. They say what belongs on a page and in which order, so that it makes sense before it looks good
- **[Landing](pages/landing/README.md)**: only the page that sells: how the best are built, nineteen first screens, ten kinds
- **[Ready landing pages](pages/landing/templates/README.md)**: six whole moving pages: health, software, studio, shop, app, event

### [look](look/README.md): how does it look?

- **[Style](look/style/README.md)**: named directions such as `MODERN SWISS`. One word sets type, colour, spacing and motion together
- **[Typography](look/typography/README.md)**: which typefaces, which pairs, how large, what is free
- **[Colours](look/colors/README.md)**: ready palettes, contrast, replacements for the colours that look generated
- **[References](look/references/README.md)**: the rules of good taste in decisions: the current look, buttons, Apple, Fluent, Saas UI
- **[Inspiration](look/inspiration/README.md)**: where to look and what to learn there, with studies of real sites

### [motion](motion/README.md): what moves?

- **[Effects](motion/effects/README.md)**: how much is enough, and which effects belong together
- **[Easing](motion/easing/README.md)**: one way of moving for every project. Fast at first, softly at the end, one side leads and the other follows a beat later. One file to copy, with a demo
- **[Ready effects](motion/effects/fx/README.md)**: 85 plain effects and app navigations without a library, thirty-six button reactions, a size finder, ribbed glass, real glass, nine gradients
- **[Live showcase](https://denysovski.github.io/ProUI/)**: all of them running in the browser, each with its prompt
- **[Motion briefs](motion/effects/briefs/README.md)**: 63 briefs for one big moment
- **[Sounds](motion/sounds/README.md)**: off unless you say yes

### [code](code/README.md): does it work with real people?

- **[Recipes](code/recipes/README.md)**: tested pieces: menus, forms, instant answers, sign-in, and an [app kit](code/recipes/app-kit/) for web apps
- **[Toolkit](code/toolkit/README.md)**: libraries and when each is worth it, and a [gradient studio](code/toolkit/gradient-studio.html)
- **[Slow, and you can't tell yet](code/production/SLOW-APP.md)**: five mistakes nobody feels with one user, each with a measured fix and what has to stay safe
- **[Production](code/production/README.md)**: bad signal, a call in the middle of paying, [a thousand users at once](code/production/SCALE.md), tidying up
- **[Security](code/security/README.md)**: what attackers try, and what must be closed before launch

### [grow](grow/README.md): do people find it and trust it?

- **[SEO](grow/seo/README.md)**: being found by search and by AI tools
- **[Psychology](grow/psychology/README.md)**: honest persuasion, no false countdowns
- **[Analytics](grow/analytics/README.md)**: what visitors really do, after consent

### [rules](rules/README.md): what must hold?

694 rules in 28 rulebooks. Each is one Do or Don't with a fixed number, so you can name it, skip it or check it.

Beside them: [scripts](scripts/README.md) lead the agent and check the result, [MAP.md](MAP.md) finds everything by need, [CHANGELOG.md](CHANGELOG.md) says what is new.

## How it works

An agent doesn't read a repository by itself. It sees [SKILL.md](SKILL.md) and then only what it is sent to. That is why
ProUI has one script that prints the current step, names the files to read, and gives out the next step only when this one
is proven.

**Decide, with you**
1. [Ask](workflow/01-ask.md): what it is, for whom, the one main action
2. [Look](workflow/02-look.md): real references, three or four directions as pictures · *you choose*
3. [System](workflow/03-system.md): fonts, colours, spacing · *you choose*
4. [Outline](workflow/04-outline.md): pages and sections · *you agree*

**Make**

5. [First screen](workflow/05-first-screen.md): one screen, finished · *you agree*
6. [Build](workflow/06-build.md): every page and every state

**Check**

7. [Eyes](workflow/07-eyes.md): does it look made by a person?
8. [Words](workflow/08-words.md): is it said well, and is it true?
9. [Hands](workflow/09-hands.md): does it survive real people?
10. [Ready](workflow/10-ready.md): found, fast, safe, legal

**Hand over**

11. [Last look](workflow/11-last-look.md): tidy, and everything verified again
12. [Live](workflow/12-live.md): published, opened, reported

A small change has [one page](workflow/small.md) instead of twelve. Decisions stay in `proui/DECISIONS.md`, and
`ProUI continue` picks up where you stopped. Rules have fixed IDs (`ST-02` = States, rule 2), so you can name, skip or
review them. A HARD RULE can't be switched off.

## Quick start

Buy ProUI on [Agensi](https://agensi.io/skills/proui), install it in your agent (Claude Code:
`~/.claude/skills/proui/`), then ask:

```text
Build a website for a coffee shop using ProUI.
ProUI, direction MODERN SWISS: site for a timber house builder.
Use ProUI, but keep SL-25. Skip PE-23.
ProUI critique
```

```bash
node ~/.claude/skills/proui/scripts/proui.mjs find dropdown         # what ProUI knows about it
node ~/.claude/skills/proui/scripts/proui-scan.mjs ./src           # slop and hard rules
node ~/.claude/skills/proui/scripts/proui-security-scan.mjs ./src  # security
node ~/.claude/skills/proui/scripts/load-test.mjs http://localhost:3000/  # how many people it carries
```

## Licence

> [!IMPORTANT]
> ProUI is **not free to use**. The repository is public so you can see what it contains. A licence is sold on
> [Agensi](https://agensi.io/skills/proui) for $4.99. Copying, sharing or reselling needs the author's written
> permission. Terms: [LICENSE.md](LICENSE.md). Third-party parts keep their own licences ([NOTICE](NOTICE)).

## Credits

Inspired by [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus, and by
[Ponytail](https://github.com/DietrichGebert/ponytail), [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills),
[Matt Pocock's skills](https://github.com/mattpocock/skills), [Condom](https://github.com/murphyaidanbusiness-ux/condom) and
[Emil Kowalski's apple-design](https://github.com/emilkowalski/skills). Ideas studied from Annnimate, Skiper UI, Lexington Themes,
Motion, Kokonut UI, Bklit UI, Saas UI and award sites are written in our own words; nothing is copied. Pinterest pins are linked,
not copied. Full list: [NOTICE](NOTICE).
