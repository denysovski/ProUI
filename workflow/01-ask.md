# Ask

**Starts from:** the request and whatever is already in the project.
**Leaves behind:** `proui/DECISIONS.md` (Intake) and `proui/BRIEF.md`. Every later step reads them.

## Read
- `workflow/templates/workflow/INTAKE.md`: the questions, in rounds
- the project's own README, CLAUDE.md, brand files and code, if there are any
- `workflow/modes/README.md`: does the visitor come to be persuaded, to work, to read or to experience?

## Do
1. Cross out every question the request already answers.
2. Ask the rest with the question tool, at most four at a time. "Decide yourself" removes the questions, not the step: take the defaults and write them under *Assumed*.
3. Fill in *Intake* in `proui/DECISIONS.md` (the script put an empty one there; without it, copy `workflow/templates/workflow/DECISIONS.md`).
4. Fill in `proui/BRIEF.md` the same way: what it is, for whom, **the one thing a visitor should do**, the pages, what content exists and what is missing.
5. Prices, reviews, addresses, photos: ask for them now. They are never invented later.

## Close it
`done ask "what the site is, for whom, its one main action"`. The script counts at least 8 answers and 6 filled lines in the brief.
