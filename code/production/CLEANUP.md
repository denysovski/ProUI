[Production](README.md) · [Concepts](CONCEPTS.md) · [Resilience](RESILIENCE.md)

# Cleanup pass

The last pass before handoff ([the step last look](../../workflow/11-last-look.md)). Building with an AI agent leaves
things behind: the first version of a component, a route that was replaced, a helper written twice, a
package tried once, a feature that was dropped from the brief. They cost build time, bundle size, review
time and security surface, and they confuse the next person (or agent) who reads the code.

**The rule: remove what is not used, merge what is duplicated, simplify what is overbuilt, and prove nothing
broke.** Never delete on a guess.

## 1. Find it

Run the tools, then read the code they point at. Tools give candidates, not verdicts: dynamic imports,
files used by name (Next.js `page.tsx`, `route.ts`, `middleware.ts`), config files and things used only in
production can look unused.

- **Unused files, exports, dependencies, types**: Tool: [Knip](https://knip.dev) · Command: `npx knip@6.58.0`
- **Unused and missing dependencies**: Tool: depcheck · Command: `npx depcheck@1.4.7`
- **Files nothing imports (orphans), circular imports**: Tool: madge · Command: `npx madge@8.0.0 --orphans --extensions ts,tsx,js,jsx src`
- **Duplicated code blocks**: Tool: jscpd · Command: `npx jscpd@5.4.4 src --min-lines 8`
- **Unused variables and imports**: Tool: the linter · Command: `npx eslint@10.17.0 . --rule '{"no-unused-vars":"error"}'` or `tsc --noUnusedLocals --noUnusedParameters`
- **Unused CSS**: Tool: Chrome DevTools → Coverage; PurgeCSS for plain CSS
- **What makes the bundle big**: Tool: the bundle analyser · Command: `ANALYZE=true npm run build` (Next.js `@next/bundle-analyzer`), `npx vite-bundle-visualizer@1.2.1`
- **Repeated or slow queries**: Tool: the ORM's query log, the database's slow log · Command: Prisma `log: ['query']`, `EXPLAIN ANALYZE`
- **Abandoned files**: Tool: Git history · Command: `git log -1 --format=%cr -- <file>` for files untouched since the first weeks
- **Leftovers**: Tool: search · Command: `grep -rnE "TODO

## 2. The eight things to look for

1. Dead code · Typical examples: unused functions, files, components, routes, API endpoints, variables, imports, packages · Action: delete; uninstall packages
2. Duplicate logic · Typical examples: two date formatters, three fetch wrappers, price calculation in two places · Action: keep one, import it everywhere
3. Unused UI components · Typical examples: `ButtonOld`, a modal from an abandoned flow, five card variants where two are used · Action: delete, or merge into the design system's component
4. Overly complex code · Typical examples: a state library for two values, an abstraction with one user, a custom hook wrapping one line · Action: replace with the plain version
5. Legacy code · Typical examples: the old API version, a migration shim, a feature flag that is 100 % on, a polyfill no browser needs · Action: remove the flag and the old branch
6. Redundant queries and calls · Typical examples: the same data fetched in layout and page, N+1 queries, a request in a loop, refetch on every render · Action: fetch once and pass down, batch, cache (`PF-12`)
7. Abandoned files · Typical examples: `test.tsx`, `page-copy.tsx`, `old/`, `backup/`, scratch scripts, sample data, unused images in `public/` · Action: delete; images in `public/` checked with `grep`
8. Technical debt · Typical examples: `any` types, ignored lint rules, `@ts-ignore`, copy-pasted config, missing error states · Action: fix the cheap ones now, list the rest in the handoff

Also remove: console logs and debug code, commented-out blocks (Git remembers them), unused environment
variables in `.env.example`, unused fonts and font weights (`TY`), unused icons and images, stale
`README` instructions, and features that were in an early draft but not in the final brief.

## 3. Prove nothing broke

1. Commit before cleaning, then clean in small commits by category ("Remove unused components", "Merge
   duplicate price helpers"), so any one can be reverted.
2. After each commit: `npm run build`, type check, lint, tests, and open the main pages.
3. At the end: the full quality check again (Lighthouse, axe, `proui-scan`, `proui-security-scan`), and
   compare bundle size and dependency count with before.

## 4. Report

Add a short section to the handoff:

```markdown
## Cleanup
- Removed: 14 unused files, 6 components, 3 API routes, 5 packages (−182 kB JavaScript)
- Merged: price calculation (cart + checkout) into lib/pricing.ts; 3 fetch helpers into lib/request.ts
- Simplified: replaced Zustand store for the menu with useState
- Queries: product page 9 → 2 queries (N+1 on variants)
- Left for later: typed API client (12 `any`), tests for the cart
```

## Prompt for the agent

> Analyse the entire codebase and identify:
> 1. dead code (unused functions, files, components, routes, APIs, variables, imports and dependencies),
> 2. duplicate logic that should be consolidated,
> 3. unused UI components,
> 4. overly complex implementations that can be simplified,
> 5. legacy code that is no longer needed,
> 6. redundant database queries or API calls,
> 7. files that appear abandoned or disconnected from the application,
> 8. opportunities to reduce technical debt.
>
> Run Knip, depcheck, madge `--orphans` and jscpd first, then confirm every candidate by reading the code
> and searching for its name. List findings in a table (what, where, evidence, action, risk) before deleting
> anything. Then clean in small commits by category, build and test after each, and finish with the cleanup
> report. Never delete files the framework loads by name, config, migrations, or anything you cannot prove
> unused.
