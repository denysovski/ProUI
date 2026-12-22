<img src="cover.jpg" alt="Code Quality Rulebook: Less code, clearer code: think before writing, reuse what exists, change only what the task needs, prove it works with tests, and never cut validation, security or accessibility to save lines." width="100%">

[All rulebooks](../README.md) · Prefix `CQ` · Production · 16 rules

**Less code, clearer code: think before writing, reuse what exists, change only what the task needs, prove it works with tests, and never cut validation, security or accessibility to save lines.**

```text
Apply the Code Quality Rulebook (CQ) to this page.
Review this page against CQ-01 to CQ-05.
Why does CQ-01 matter here?
```

## Do · 11

What a finished, professional site does.

| ID | Rule | Details |
| --- | --- | --- |
| `CQ-01` | **Think before coding** | State the assumptions, the inputs and the expected result before writing code. When something is unclear, ask one precise question instead of guessing. Name the trade-off when there is one. |
| `CQ-02` | **Interview first on anything big** | For a new feature or page, ask the questions that change the build (who, what data, which states, what happens on failure) before the first line. A wrong guess costs more than a question. |
| `CQ-03` | **Stop at the first rung that holds** | Before writing a component, climb the ladder and stop at the first step that solves it: change nothing; use the platform for behaviour (`<dialog>`, `<details>`, form elements, CSS), with visible controls drawn by you (`IX-33`); reuse something already in the project; use the standard library; add one small dependency that is maintained; only then write new code. |
| `CQ-04` | **Simplicity first** | The least code that fully solves the task: no abstraction for one use, no option nobody asked for, no "future-proof" layer. Three similar lines are better than a premature helper. |
| `CQ-05` | **Surgical changes** | Touch only what the task needs. No drive-by reformatting, renaming or refactoring inside a feature change; open a separate change for those. Small diffs are easy to review and to revert. |
| `CQ-06` | **Goal-driven loops** | Define what "done" looks like as a check that can pass or fail (a test, a screenshot, a curl), then loop until it passes. Weak goals like "make it work" lead to endless fixes. |
| `CQ-07` | **Tests where the risk is** | Every piece of risky logic ships with a test: money, permissions, dates, parsing, anything that deletes. Write the failing test first when fixing a bug. Do not test framework code or trivial markup. |
| `CQ-08` | **Vertical slices** | Build a feature end to end in thin slices (one screen, one endpoint, one test, working) instead of all the UI first and all the API later. Each slice can ship. |
| `CQ-09` | **Names say what things are** | Variables, functions and files named after what they hold or do in the project's own words. A good name removes the need for a comment. |
| `CQ-10` | **Delete as you go** | Remove dead code, unused imports, components, packages, flags and console logs as soon as they are unused; the final cleanup pass proves it (`PE-32`). |
| `CQ-11` | **Review generated code like a stranger's** <sub>HARD RULE</sub> | Read every line an agent wrote as if from an unknown contributor: what it does, what breaks, what is missing. Run it, test it, and check it against the Security Rulebook before it ships. |

## Don't · 5

What never ships.

| ID | Avoid | Details |
| --- | --- | --- |
| `CQ-12` | **Cutting safety to save lines** <sub>HARD RULE</sub> | Removing validation, error handling, security checks, accessibility or tests to make code shorter. These are never bloat. |
| `CQ-13` | **Rebuilding what the platform has** | A 400-line date picker, a custom select, a hand-made modal, a scroll library for smooth scrolling, when the browser or an existing dependency does it. |
| `CQ-14` | **Speculative generality** | Config systems, plugin layers, factories and generic wrappers for needs that do not exist yet. |
| `CQ-15` | **Copy-paste duplication** | The same logic in three places with small differences. Extract it on the third use, not the second. |
| `CQ-16` | **Silent catch-alls** | `catch {}` that swallows errors, `any` types to quiet the compiler, disabled lint rules without a reason in a comment. |

## How to check

- Before merging, read the diff: every changed line traces back to the task. Anything else is a separate change.
- Run the cleanup pass and the tests; compare lines added against the size of the feature.
- For each new component or helper, search the project and the platform for one that already does the job.

## Sources

- [Ponytail by DietrichGebert: write only what the task needs](https://github.com/DietrichGebert/ponytail)
- [Karpathy-inspired guidelines (Forrest Chang)](https://github.com/multica-ai/andrej-karpathy-skills)
- [Matt Pocock: Skills for real engineers](https://github.com/mattpocock/skills)
- [Impeccable by Paul Bakaus](https://github.com/pbakaus/impeccable)
- [Condom: wrap it before you ship](https://github.com/murphyaidanbusiness-ux/condom)

---

Previous: [Security Rulebook](../security/README.md) · Next: [GitHub Workflow Rulebook](../github/README.md)

<sub>Generated from `rulebook.json` by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>
