# ProUI ship

Take a finished design to production. The steps [ready](../10-ready.md), [last look](../11-last-look.md) and
[live](../12-live.md) of the chain.

- Production and legal pass (`PE`), SEO pass (`SEO`), performance pass (`PF`), security pass (`SEC`).
- An app with accounts: the checklist at the end of `pages/blueprints/settings.md` (`DB-33`, `PE-35`).
- Repository: README, `.gitignore`, `.env.example`, formatter, linter (`GH-01` to `GH-05`).
- Copy the files from `workflow/templates/github/` that fit the stack: CI, Lighthouse CI, deploy, Dependabot, PR and
  issue templates (`GH-08`, `GH-10` to `GH-16`).
- Deploy from `main`, check the live URL at mobile and desktop, submit the sitemap (`SEO-31`).
- Tag the release (`GH-15`) and report what shipped, what was skipped and what still needs the client.
- Ask before anything that creates accounts, changes repository settings or publishes.
