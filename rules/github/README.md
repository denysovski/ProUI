<img src="cover.jpg" alt="GitHub Workflow Rulebook: The repository, branches, commits, pull requests, CI, quality gates, deploys and releases." width="100%">

[All rulebooks](../README.md) · Prefix `GH` · Production · 18 rules

**The repository, branches, commits, pull requests, CI, quality gates, deploys and releases.**

```text
Apply the GitHub Workflow Rulebook (GH) to this page.
Review this page against GH-01 to GH-05.
Why does GH-01 matter here?
```

## Do · 18

What a finished, professional site does.

- `GH-01` **One repository per site.** Each site has its own repository with a clear name, a description, topics and the live website URL set. Every change is a commit with a meaningful message (`GH-07`).
- `GH-02` **A real README.** What the site is, the live URL, how to install, run, build and deploy (commands that actually exist in `package.json`), where content is edited, and the tech stack.
- `GH-03` **Ignore what must not be committed.** `.gitignore` for `node_modules`, build output, `.env*` (except `.env.example`), OS and editor files, logs, local caches. Large media goes to a CDN or Git LFS.
- `GH-04` **`.env.example`.** Every environment variable the project needs, with placeholder values and a comment. Real secrets live in GitHub Actions secrets or the host's secret store (`SEC-04`).
- `GH-05` **Consistent formatting.** `.editorconfig`, a formatter (Prettier or the stack's equivalent) and a linter configured in the repo and run in CI.
- `GH-06` **`main` is always deployable.** Work happens on short branches (`feat/…`, `fix/…`, `chore/…`), merged by pull request. Branches live days, not months.
- `GH-07` **Conventional commits.** `feat:`, `fix:`, `style:`, `perf:`, `refactor:`, `docs:`, `chore:`, `ci:`, with a short imperative summary. One logical change per commit.
- `GH-08` **Pull requests with a checklist.** Every PR uses the template: what changed, screenshots at mobile and desktop, ProUI steps touched, how it was tested.
- `GH-09` **Protected `main`.** Branch protection (or a ruleset): pull request required, CI must pass, no force pushes. For a solo project, at least require CI. The history of `main` is never rewritten: revert with a new commit.
- `GH-10` **CI on every push and PR.** Install with a lockfile, lint, type-check, run tests if any, build.
- `GH-11` **Quality gates.** Lighthouse CI with budgets (performance, accessibility, SEO, best practices), an accessibility check (axe or pa11y), a link checker, and `scripts/proui-scan.mjs` for slop patterns.
- `GH-12` **Preview deploys.** Each PR gets a preview URL (Vercel, Netlify, Cloudflare Pages) so changes are reviewed in a browser, not only in code.
- `GH-13` **Automated deploy from `main`.** GitHub Pages, Vercel, Netlify or Cloudflare deploy on merge; the hosting config lives in the repo (`vercel.json`, `netlify.toml`, `wrangler.toml` or the Pages workflow).
- `GH-14` **Dependency and security automation.** Dependabot (or Renovate) for npm and GitHub Actions, secret scanning and push protection on, CodeQL or another code scan for apps with a backend (`SEC-14`).
- `GH-15` **Releases.** Tag semantic versions (`v1.0.0`: major.minor.patch) at launch and at major changes, with release notes generated from the commits.
- `GH-16` **Issue and PR templates.** A bug template (steps, expected, actual, device, screenshot) and a feature template, so feedback after launch arrives in a usable shape.
- `GH-18` **A licence when the code is public.** Public repositories state a licence (MIT, Apache-2.0) or say clearly that all rights are reserved.
- `GH-19` **CODEOWNERS on team projects.** A `CODEOWNERS` file asks the right people to review changes in their area.

## Kept in one place

These numbers said the same as another rule. They still work in prompts and lead to the rule that holds now; check it together with this rulebook.

- `GH-17` → `GH-15` Releases
- `GH-20` → `GH-09` Protected `main`
- `GH-21` → `GH-03` Ignore what must not be committed
- `GH-22` → `GH-06` `main` is always deployable

## How to check

- CI and quality workflows green on the main branch; branch protection on; Dependabot running.

## Sources

- [GitHub Docs: Actions](https://docs.github.com/actions)
- [Conventional Commits](https://www.conventionalcommits.org)
- [Semantic Versioning](https://semver.org)

---

Previous: [Code Quality Rulebook](../code/README.md) · Next: [Anti-Slop Rulebook](../anti-slop/README.md)

<sub>Generated from `rulebook.json` by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>
