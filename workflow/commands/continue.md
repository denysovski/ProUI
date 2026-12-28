# ProUI continue

Resume work in a project that already has `proui/DECISIONS.md`.

- Read `proui/DECISIONS.md`, `PRODUCT.md` and `DESIGN.md` if they exist, then the code.
- Say in two or three lines where the work stands: chosen direction, finished stages, open passes.
- Run `node <proui>/scripts/proui.mjs status`, then `next`, and go on with the step it prints. Do not reopen decisions that are
  recorded as approved unless the user asks.
- If the record and the code disagree, trust the code, note the difference in the record, and ask once if the
  difference changes direction.
