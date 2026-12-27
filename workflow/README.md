<img src="cover.jpg" alt="The chain: twelve steps from a wish to a live site" width="100%">

[Back to ProUI](../README.md) · [Scripts](../scripts/README.md) · [The template it fills in](../templates/workflow/DECISIONS.md)

# The chain

**Twelve short steps. Each one starts from what the step before left behind.** An agent doesn't read a repository by itself: it sees `SKILL.md` and then only what something sends it to. So one script leads it, prints the step it is on, and doesn't hand out the next one before this one is proven.

```bash
node <proui>/scripts/proui.mjs start          # a new site or a redesign
node <proui>/scripts/proui.mjs start small     # one component, a fix, a restyle
```

## The steps

**Decide, together with the person**
1. [Ask](01-ask.md): what it is, for whom, the one main action → the brief
2. [Look](02-look.md): real references → the direction · *the person chooses*
3. [System](03-system.md): type, colour, spacing → the tokens · *the person chooses*
4. [Outline](04-outline.md): pages, sections, content → the plan · *the person agrees*

**Make**

5. [First screen](05-first-screen.md): one screen, finished → the standard for the rest · *the person agrees*
6. [Build](06-build.md): every page and every state

**Check**

7. [Eyes](07-eyes.md): does it look made by a person?
8. [Words](08-words.md): is it said well, and is it true?
9. [Hands](09-hands.md): does it survive real people?
10. [Ready](10-ready.md): found, fast, safe, legal

**Hand over**

11. [Last look](11-last-look.md): tidy, and everything verified again
12. [Live](12-live.md): published, opened, reported

A small job has [its own page](small.md).

## What the script does

- `next`: prints the step you are on
- `rules SL TY`: prints rulebooks by their prefix
- `find dropdown`: searches all of ProUI and says which file to open
- `done <step> "what was checked and how"`: closes a step, if the proof is there
- `ask <step> "question"`: waits for the person. The only way to stop early
- `status`: where the work is · `check`: the only way to say it is finished

`start` makes a `proui/` folder in the project: the brief, the decisions, and a copy of the script and the steps, so a later session can go on without looking for ProUI. It touches nothing else.

**Optional guard, only in Claude Code.** `guard` shows a Stop hook that keeps Claude Code from finishing while a step is open. It changes `.claude/settings.json`, so it writes nothing by itself: show the person the change, and only after their yes run `guard --agreed`. `guard off` removes it. Never suggest it twice.

## The browser check

`node <proui>/scripts/proui-verify.mjs <url>` opens every page at 360, 390, 768, 1024, 1440 and 1920 px and fails on: sideways scroll, broken, stretched or blurry pictures, layout that jumps, text that can't be read on what is behind it, cut text, small targets, content that never appears, errors. It remembers the code it saw. Change a line and the old report doesn't count.

A script finds a broken page, not an ugly one, so the screenshots are opened every time. It doesn't see pages behind a sign-in, closed menus or a real phone. If a finding is intended, mark the element with `data-proui-ok="contrast"` (or `images`, `touch`, `reveal`) and write why into `DECISIONS.md`.

## No shell in this session

The same steps, on paper: open each file, do it, and tick it in the reply with a sentence of proof. Say which ones could not be checked.

## Also here
- [GITHUB.md](GITHUB.md): the repository, checks and deploy
- [PRACTICE.md](PRACTICE.md): training your eye, the grey and the blur test
