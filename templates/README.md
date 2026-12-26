<img src="cover.jpg" alt="Templates: brief, decisions and report files" width="100%">

[Back to ProUI](../README.md) · [Workflow](../workflow/README.md) · [Commands](../commands/README.md)

**Files the agent copies into a project and fills in.** They turn a conversation into a record: what the site is, what was decided and why, what a review found. Because the record lives in the project, any later session can continue from it.

- [context/](context/): Files: [PRODUCT.md](context/PRODUCT.md) (who it is for, what must stay true), [DESIGN.md](context/DESIGN.md) (the visual system as built) · Filled in by: `ProUI init`, `ProUI document`, the workflow
- [workflow/](workflow/): Files: [INTAKE.md](workflow/INTAKE.md), [BRIEF.md](workflow/BRIEF.md), [DIRECTIONS.md](workflow/DIRECTIONS.md), [DECISIONS.md](workflow/DECISIONS.md) · Filled in by: the intake questions, the brief, the direction checkpoint and the running record
- [reports/](reports/): Files: [CRITIQUE.md](reports/CRITIQUE.md), [AUDIT.md](reports/AUDIT.md) · Filled in by: `ProUI critique`, `ProUI audit`
- [github/](github/README.md): Files: CI, quality and Pages workflows, Lighthouse budgets, Dependabot, PR and issue templates, dotfiles, `security.txt` · Filled in by: `ProUI ship`
- [brand-guidelines/](brand-guidelines/README.md): Files: a 17-page brand book at 16:9 in one HTML file (light and dark, prints to PDF) · Filled in by: the Design system stage or the handoff, when the client needs the brand written down

## Where they end up

```text
your-project/
├── PRODUCT.md
├── DESIGN.md
└── proui/
    ├── BRIEF.md
    ├── RESEARCH.md
    ├── research/           screenshots for you to see, not committed
    └── DECISIONS.md        the running record; ProUI continue starts here
```
