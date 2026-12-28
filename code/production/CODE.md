[Production](README.md) · [Code Quality Rulebook](../../rules/code/README.md) · [Cleanup](CLEANUP.md) · [Security](../security/README.md)

# Code quality

**Less code, written after thinking, tested where it can break.** ProUI's code rules are its own, written after
studying five open skill sets for coding agents. They are credited at the end; no text or code was copied.

## Before writing code

1. **Interview first** (`CQ-02`). For anything bigger than a small fix, ask the questions that change the design:
   who uses it, what must never happen, what already exists, what "done" looks like. Write the answers down.
2. **Think before coding** (`CQ-01`). State the assumptions. When there are two readings of the request, say both
   and pick one, or ask.
3. **Climb the ladder and stop at the first rung that works** (`CQ-03`):

1. Does this need to exist at all?
2. Does the platform already do it (HTML, CSS, the browser, the framework)?
3. Does the project already have it?
4. Is there a small, well-kept library?
5. write it, in the fewest lines that stay readable.

## While writing

- **Simple first** (`CQ-04`): no abstraction until the third copy, no options nobody asked for (`CQ-04`).
- **Surgical changes** (`CQ-05`): touch only what the task needs; leave unrelated code as it was.
- **Goal-driven** (`CQ-06`): define how you will know it works before you build it, then check it.
- **Vertical slices** (`CQ-08`): one thin path that works end to end (data, API, screen), then widen it.
- **Names that explain** (`CQ-09`), **delete as you go** (`CQ-10`), **no silent catch-alls** (`CQ-16`).

## Tests where the risk is (`CQ-07`)

Test money, permissions, data loss, dates and time zones, parsing and anything that broke before. Do not test
that a button renders. One end-to-end test of the main path is worth more than fifty snapshots.

## Reviewing generated code (`CQ-11`)

Read every line the agent wrote before it ships, in this order:

1. **Security** first: the [CHECKLIST](../security/CHECKLIST.md) and the [fifty](../security/VIBE-CODED-50.md). Never cut a
   check to make code shorter (`CQ-12`).
2. **Does it do what was asked**, and nothing else?
3. **Can it be half as long?** Remove dead branches, duplicated helpers (`CQ-15`), wrappers around the
   platform (`CQ-03`) and code for cases that cannot happen.
4. **Taste**: does the interface follow the design rules, or did the agent ship its first idea (`SL-80`)?

The [cleanup pass](CLEANUP.md) then removes what the project collected along the way.

## Inspired by

- [Ponytail](https://github.com/DietrichGebert/ponytail): Author: Dietrich Gebert · What ProUI took as inspiration: the ladder: stop at the first rung, cut code in half
- [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills): Author: Forrest Chang, from Andrej Karpathy's notes · What ProUI took as inspiration: think before coding, simplicity, surgical changes, goal-driven work
- [skills](https://github.com/mattpocock/skills): Author: Matt Pocock · What ProUI took as inspiration: interview before building, vertical slices, tests where they matter
- [Impeccable](https://github.com/pbakaus/impeccable): Author: Paul Bakaus · What ProUI took as inspiration: UI taste: reviewing generated interfaces like a designer
- [Condom](https://github.com/murphyaidanbusiness-ux/condom): Author: murphyaidanbusiness-ux · What ProUI took as inspiration: security review of agent-written code before it ships

Check each project's licence before reusing anything from it; ProUI links to them and wrote its own rules.
