# GitHub workflow, from first commit to live site

How every ProUI site lives on GitHub. Rules: `rules/github/README.md` (`GH`). Files to copy:
`workflow/templates/github/`. The agent asks before creating a repository, changing repository settings, adding
secrets or publishing anything.

```
Create repo ─▶ Scaffold ─▶ Branch ─▶ Commit ─▶ Pull request ─▶ CI + quality gates ─▶ Preview ─▶ Merge
                                                                                               │
                         Release tag ◀── Check live site ◀── Deploy from main ◀────────────────┘
                              │
                              ▼
                  Dependabot, issues, next change
```

## Create the repository

```bash
git init -b main
gh repo create <owner>/<site-name> --private --source . --remote origin \
  --description "Website for <business>" --homepage "https://<domain>"
gh repo edit --add-topic website --add-topic <stack>
```

Private until launch unless the user wants it public. Never commit someone else's images or fonts without a
licence that allows it.

## Scaffold the repository files

- `README.md`: From: written for the project: what, live URL, install, run, build, deploy, where to edit content, stack, credits · Rule: `GH-02`
- `.gitignore`: From: `workflow/templates/github/gitignore.template` · Rule: `GH-03`
- `.env.example`: From: `workflow/templates/github/env.example.template` · Rule: `GH-04`, `SEC-04`
- `.editorconfig`: From: `workflow/templates/github/editorconfig.template` · Rule: `GH-05`
- **formatter and linter config**: From: Prettier + ESLint (or the stack's own), with `lint` and `format` scripts · Rule: `GH-05`
- `PRODUCT.md`, `DESIGN.md`, `proui/DECISIONS.md`: From: ProUI · Rule: design memory for later sessions
- `public/.well-known/security.txt`: From: `workflow/templates/github/security.txt.template` · Rule: `PE-24`

`package.json` scripts the rest of the pipeline expects: `dev`, `build`, `preview`, `lint`, `typecheck` (if
TypeScript), `test` (if any).

## Branches and commits

- `main` is always deployable (`GH-06`). Work on `feat/hero-booking`, `fix/mobile-nav`, `chore/deps`.
- Conventional commits (`GH-07`):

```
feat: add table booking form to the hero
fix: keep focus inside the menu dialog
style: align footer columns to the grid
perf: serve hero image as AVIF with srcset
docs: add deploy steps to README
```

- One logical change per commit. Never commit `.env`, build output or `node_modules`.

## Pull requests

```bash
git push -u origin feat/hero-booking
gh pr create --fill --base main
```

The PR uses `workflow/templates/github/pull_request_template.md` (`GH-08`): what changed, screenshots at 390 and
1440 px, the ProUI checks, passes touched. Review the preview URL, not only the diff.

## CI and quality gates

Copy into `.github/workflows/`:

- `ci.yml`: install with the lockfile, lint, type-check, test, build (`GH-10`).
- `quality.yml`: ProUI scan from the project's own `proui/tools/` (commit that folder; hard rules fail the build), Lighthouse CI with budgets from `lighthouserc.json`
  (performance 0.9, accessibility, best practices and SEO 0.95, CLS under 0.1), axe accessibility check on the
  built site, link check (`GH-11`).

Pushing workflow files needs a token with the `workflow` scope. If the push is refused, tell the user and let
them add the files through the GitHub web interface or a token with that scope.

## Protect main

Settings → Rules → Rulesets (or Branch protection): require a pull request, require the CI and Quality checks
to pass, block force pushes and deletion (`GH-09`). For a solo project, requiring CI is the minimum. This
changes repository settings, so the agent asks first.

## Deploy

Pick one host and keep its config in the repository (`GH-13`):

- **GitHub Pages**: Setup: `workflow/templates/github/workflows/pages.yml`; Settings → Pages → Source: GitHub Actions · Preview per PR (GH-12): no (use a separate preview host if needed)
- **Vercel**: Setup: import the repo; `vercel.json` for headers and redirects · Preview per PR (GH-12): yes
- **Netlify**: Setup: import the repo; `netlify.toml` with build command, publish dir, headers · Preview per PR (GH-12): yes
- **Cloudflare Pages**: Setup: connect the repo; `_headers` and `_redirects` files or `wrangler.toml` · Preview per PR (GH-12): yes

Security headers (`SEC-01` to `SEC-03`) go in the host's config file, not only in a meta tag. Custom domain:
DNS at the registrar, HTTPS enforced on the host (`SEC-01`).

## After deploy

- Open the live URL at 390 and 1440 px; run Lighthouse on the live site.
- Submit `sitemap.xml` in Google Search Console (`SEO-31`).
- Tag the release (`GH-15`):

```bash
git tag -a v1.0.0 -m "Launch"
git push origin v1.0.0
gh release create v1.0.0 --generate-notes
```

## Keep it healthy

- `workflow/templates/github/dependabot.yml` → `.github/dependabot.yml` for weekly npm and Actions updates (`GH-14`).
- Settings → Code security: secret scanning and push protection on; CodeQL for sites with a back end.
- The quality workflow runs `proui-security-scan.mjs --ci` and `npm audit --audit-level=high` on every push
  (`code/security/CHECKLIST.md`).
- `workflow/templates/github/ISSUE_TEMPLATE/` → `.github/ISSUE_TEMPLATE/` so the client can report bugs and changes in
  a usable shape (`GH-16`).
- `workflow/templates/github/release.yml` → `.github/release.yml` for grouped release notes.
