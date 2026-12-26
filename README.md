<div align="center">

<img src="assets/proui-cover.png" alt="ProUI: a skill for Claude and other coding agents. Websites that look made by a designer: BONE, BrandIt, HMOTA and CourtSy. 780 rules in 28 rulebooks" width="100%">

**The playbook for beautiful websites, for AI coding agents.**

[Get ProUI on Agensi](https://agensi.io/skills/proui) · [Contents](#contents) · [How it works](#how-it-works) · [Quick start](#quick-start) · [Licence](#licence)

</div>

---

ProUI is a skill for Claude Code, Codex and Cursor. It makes the agent work like a designer: questions first,
real references, a direction you choose, a design system, then the build and four checks. One script leads it step
by step, so nothing gets skipped.

> [!NOTE]
> ProUI is an add-on. Your instructions come first, then your project's own rules, then ProUI.

## Contents

<img src="assets/map.jpg" alt="A board of ProUI's main folders" width="100%">

**Start here:** [SKILL.md](SKILL.md) · [The chain](workflow/README.md) · [Map](MAP.md) · [Rules](rules/README.md) · [Modern look](references/modern-look.md)

- [`rules/`](rules/README.md): 28 rulebooks, 780 Do and Don't rules with fixed IDs
- [`workflow/`](workflow/README.md): the twelve steps from a wish to a live site, one short page each
- [`blueprints/`](blueprints/README.md): pages, sections, portfolio, service lists, pricing, contact, footers
- [`landing/`](landing/README.md): landing anatomy, 19 heroes, 10 page types
- [`style/`](style/README.md): style keywords such as `MODERN SWISS`
- [`typography/`](typography/README.md): fonts, pairings, specimens
- [`colors/`](colors/README.md): palettes as JSON and CSS variables
- [`effects/`](effects/README.md): levels, kits, 73 plain effects and app navigations, 63 briefs, catalogues
- [`references/`](references/README.md): modern look, buttons, latest pins, templates, guidelines
- [`inspiration/`](inspiration/README.md): galleries and 25 site studies
- [`psychology/`](psychology/README.md): honest persuasion
- [`seo/`](seo/README.md): being found, domain first
- [`analytics/`](analytics/README.md): what visitors actually do: leads, calls, section time, by device, after consent
- [`security/`](security/README.md): attacks, test levels, the fifty holes, scanner
- [`production/`](production/README.md): code quality, resilience, thirteen real-life interruptions, cleanup
- [`recipes/`](recipes/README.md): tested code: motion, dropdowns, offline, dashboards
- [`toolkit/`](toolkit/README.md): libraries and when each is allowed
- [`modes/`](modes/README.md): persuade, operate, read, experience
- [`commands/`](commands/README.md): 22 short commands
- [`templates/`](templates/README.md): files the agent fills in
- [`sounds/`](sounds/README.md): interface sounds, off unless you say Yes
- [`scripts/`](scripts/README.md): the guide that leads the agent, the browser check, scanners
- [`assets/`](assets/README.md): banner, covers and their sources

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
Use ProUI, but keep SL-25. Skip PE-10.
ProUI critique
```

```bash
node ~/.claude/skills/proui/scripts/proui.mjs find dropdown         # what ProUI knows about it
node ~/.claude/skills/proui/scripts/proui-scan.mjs ./src           # slop and hard rules
node ~/.claude/skills/proui/scripts/proui-security-scan.mjs ./src  # security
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
Motion, Kokonut UI, Bklit UI and award sites are written in our own words; nothing is copied. Pinterest pins are linked,
not copied. Full list: [NOTICE](NOTICE).

---

## Built with ProUI

<a href="https://denysovski.github.io/HMOTA/"><img src="assets/showcase/hmota-home.jpg" alt="HMOTA: a 3D model of an office building in white clay and concrete among translucent neighbours, lime trees and a material callout" width="100%"></a>

<a href="https://denysovski.github.io/HMOTA/mapa/"><img src="assets/showcase/hmota-map.jpg" alt="HMOTA map: a 3D relief of the Czech Republic with lime pins and a list of buildings by region" width="49%"></a>
<a href="https://denysovski.github.io/HMOTA/studio/"><img src="assets/showcase/hmota-studio.jpg" alt="HMOTA studio page: a giant Studio headline, a title block of facts and a serif statement" width="49%"></a>

**[HMOTA](https://denysovski.github.io/HMOTA/)**, the website of an invented architecture studio, was made
with this repository from the first brief to the live site. ProUI set its rules for spacing and layout,
motion and the intro loader, 3D performance, SEO, accessibility and phones; the style it defined became the
keyword [`CONCRETE LIME`](style/STYLES.md#concrete-lime), and what we learned building it is written up in
[the HMOTA study](inspiration/site-studies/hmota.md) so the next site starts from there.
[Live site](https://denysovski.github.io/HMOTA/) · [Source](https://github.com/denysovski/HMOTA)

<br>

<a href="https://denysovski.github.io/BONED/"><img src="assets/showcase/bone-home.jpg" alt="BONE: a chrome-black humanoid face on, the headline Robots that live quietly at home and the BONE mark" width="100%"></a>

<a href="https://denysovski.github.io/BONED/technology"><img src="assets/showcase/bone-technology.jpg" alt="BONE technology page: the headline Machines that learn the home, two captioned photos and circuit traces leading to a rebus line" width="49%"></a>
<a href="https://denysovski.github.io/BONED/"><img src="assets/showcase/bone-robots.jpg" alt="BONE three robots: one photo card per model with figures and a red card that leads to all robots" width="49%"></a>

**[BONE](https://denysovski.github.io/BONED/)**, a showcase for three invented home robots, was started with
ProUI: the intake, the [`MODERN SWISS`](style/STYLES.md#modern-swiss) direction, the design system, the page structure,
motion, accessibility, security and the first full build all came from this repository. The final touches,
from the pixel hover and the circuit traces to the photo crops and the page-change safeguards, were then
made in a workflow of my own, round after round of small reviewed changes on the live site.
[Live site](https://denysovski.github.io/BONED/) · [Source](https://github.com/denysovski/BONED)
