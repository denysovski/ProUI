# ProUI ship

Take a finished design to production. The steps [ready](../workflow/10-ready.md), [last look](../workflow/11-last-look.md) and
[live](../workflow/12-live.md) of the chain.

- Production and legal pass (`PE`), SEO pass (`SEO`), performance pass (`PF`), security pass (`SEC`).
- Repository: README, `.gitignore`, `.env.example`, formatter, linter (`GH-01` to `GH-05`).
- Copy the files from `templates/github/` that fit the stack: CI, Lighthouse CI, deploy, Dependabot, PR and
  issue templates (`GH-08`, `GH-10` to `GH-16`).
- Deploy from `main`, check the live URL at mobile and desktop, submit the sitemap (`SEO-15`).
- Tag the release (`GH-15`) and report what shipped, what was skipped and what still needs the client.
- Ask before anything that creates accounts, changes repository settings or publishes.
