# ProUI document

Write `DESIGN.md` from `workflow/templates/context/DESIGN.md` for a project that already has a look.

- Extract the real system from the code: colour tokens (convert to OKLCH and name them by role, `CL-04`), type
  families and scale, spacing scale, radii, shadows/elevation, motion durations and easings, breakpoints,
  components and their states.
- Note where the code drifts from its own system (one-off values, three versions of a button) as a list of
  fixes, without fixing them.
- Record the style keyword from `look/style/STYLES.md` that fits best, and what the site does that the keyword does
  not.
- `DESIGN.md` describes what is built. When a new world is designed through the workflow, write it at the end,
  from the finished build.
