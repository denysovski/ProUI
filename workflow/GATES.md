[Workflow](README.md) · [The stages in full](WORKFLOW.md) · [Scripts](../scripts/README.md)

# Gates: the part nobody may skip

> The workflow used to be advice, and advice gets skipped when the page looks finished. Now it is a row of locked doors. Each opens only after the one before it is closed with proof, and a script checks the proof. Rule: `PE-34`, HARD RULE.

## Start

New site, redesign or anything with several pages, before the first line of code:

```bash
node <proui>/scripts/proui-gate.mjs init --hook
```

A small job (one component, a fix, a restyle):

```bash
node <proui>/scripts/proui-gate.mjs init small
```

`init` puts the tools into `proui/tools/` of the project. `--hook` also adds a Stop hook to `.claude/settings.json`: Claude Code then asks the gate script before it finishes and is sent back to work while a gate is open. Tell the person in one line that the hook was added; they can delete it there.

## Work

```bash
node proui/tools/proui-gate.mjs status        # where the work is, and what to read next
node proui/tools/proui-gate.mjs pass images "all 14 images load, AVIF with srcset, checked at 6 widths, IM-01 to IM-16"
node proui/tools/proui-gate.mjs na motion "a printable form, nothing moves"
node proui/tools/proui-gate.mjs ask direction "BLACK COAL or EDITORIAL CREAM?"
node proui/tools/proui-gate.mjs check         # the only way to say done
```

For every gate: read the rulebooks it names (really open them, one at a time), fix the site, then close it with a sentence that says what was checked. `ask` is the only way to stop early, and only for a decision that belongs to the person.

## The doors, in order

1. **intake**: the questions are answered in `proui/DECISIONS.md` (at least eight).
2. **brief**: `proui/BRIEF.md` is written.
3. **research**: six real references opened in a browser, with links and what to take from each, in `proui/RESEARCH.md`.
4. **direction**, **type-colour**, **outline**, **first-screen**: the four checkpoints where the person chooses. The first screen must already pass the browser check.
5. **build**: every page, every state, real content.
6. **craft, type, responsive, images, copy, components, states, real-life, motion, access, found, safe, launch, cleanup**: one pass each. `responsive` needs a clean report at all six widths.
7. **final-check**: the whole site again, after the last change.
8. **deploy**: live, opened and looked at.

Gates with proof cannot be marked "does not apply".

## The browser check

```bash
node proui/tools/proui-verify.mjs http://localhost:3000
```

It opens every page it finds at 360, 390, 768, 1024, 1440 and 1920 px, scrolls like a person, and fails on the things agents miss most:

- **overflow**: anything that sticks out sideways,
- **images**: broken, stretched, blurry or without alt text, and layout that jumps while they load,
- **readable**: text over photos, video and gradients, measured on the real pixels behind the letters,
- **cut text** (`TY-28`), **touch** targets, form text under 16 px, content that never appears, console errors, failed requests.

The report remembers a fingerprint of the code. Change one line and the old report no longer counts.

**Then look.** A script finds a broken page, not an ugly one. Open the screenshots in `proui/verify/` at 390 and 1440 px, every page, and write down what you see before you close the gate. When a finding is really intended, mark the element: `data-proui-ok="contrast"` (also `images`, `touch`, `reveal`), and say why in `DECISIONS.md`.

What it cannot see: pages behind a sign-in (sign in with a test account in your own Playwright script and run the same checks), menus and dialogs that are closed, dragging, real phones. Check those by hand.

## Without a shell

In a chat without tools the same doors exist on paper: copy the list into the reply, tick each with its sentence of proof, and say plainly which could not be checked.

## The report to the person

Paste the line that `check` printed, then: the live link, what was skipped on request, what still needs their content. If a gate stayed open, name it first.
