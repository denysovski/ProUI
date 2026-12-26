<img src="cover.jpg" alt="GitHub templates: passing checks on a pull request" width="100%">

[Templates](../README.md) · [GitHub guide](../../workflow/GITHUB.md) · [GitHub Workflow Rulebook](../../rules/github/README.md)

**Everything a website repository needs to check itself.** These files are copied into a project during `ProUI ship`. They assume a Node build that outputs static files to `dist/` (Vite, Astro, Eleventy, or plain HTML with a build step); change `dist` and the scripts to fit the stack.

## The files

- `workflows/ci.yml`: Copy to: `.github/workflows/ci.yml` · Does: install, lint, type-check, test, build on every push and PR (`GH-10`)
- `workflows/quality.yml`: Copy to: `.github/workflows/quality.yml` · Does: Lighthouse CI budgets, axe accessibility check, link check, ProUI scan (`GH-11`)
- `workflows/pages.yml`: Copy to: `.github/workflows/pages.yml` · Does: deploy `dist/` to GitHub Pages from `main` (`GH-13`); skip if the host is Vercel, Netlify or Cloudflare
- `lighthouserc.json`: Copy to: `lighthouserc.json` · Does: score budgets for Lighthouse CI
- `dependabot.yml`: Copy to: `.github/dependabot.yml` · Does: weekly npm and Actions updates (`GH-14`)
- `release.yml`: Copy to: `.github/release.yml` · Does: categories for generated release notes (`GH-15`)
- `pull_request_template.md`: Copy to: `.github/pull_request_template.md` · Does: PR checklist (`GH-08`)
- `ISSUE_TEMPLATE/*`: Copy to: `.github/ISSUE_TEMPLATE/` · Does: bug and feature templates (`GH-16`)
- `gitignore.template`: Copy to: `.gitignore` · Does: `GH-03`
- `editorconfig.template`: Copy to: `.editorconfig` · Does: `GH-05`
- `env.example.template`: Copy to: `.env.example` · Does: `GH-04`
- `security.txt.template`: Copy to: `public/.well-known/security.txt` · Does: `SEC-18`

## Before you copy

The project's `package.json` should have `lint`, `typecheck` (if TypeScript), `test` (if any) and `build` scripts.

`quality.yml` runs the two scanners from `proui/tools/`. `proui.mjs start` puts them there; if the project never ran it,
copy `scripts/proui-scan.mjs` and `scripts/proui-security-scan.mjs` into `proui/tools/`. Commit the folder. Nothing is downloaded.
