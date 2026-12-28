# ProUI analytics

Plan, install and verify consent-first measurement of what visitors actually do: sent forms, phone taps, time in
each section, scroll depth, split by phone and computer.

```text
ProUI analytics                       plan, install the kit, verify
ProUI analytics, GA4 G-XXXX           with the Measurement ID already known
ProUI analytics, with Clarity         add heatmaps and recordings
ProUI analytics, check                verify an existing setup only
```

Reads: [`grow/analytics/`](../../grow/analytics/README.md) (PLAN, EVENTS, CONSENT, REPORTS, kit), `rules/launch` (`PE-08`,
`PE-23`, `PE-11`), `pages/blueprints/legal-and-trust.md`.

1. **Plan.** Ask the questions in `grow/analytics/PLAN.md` (success, tool, ads, who reads). Write the plan into
   `proui/DECISIONS.md` under Analytics.
2. **Prepare the page.** Give sections `id`s people understand, find the forms and how they send (fetch to a form
   service, or a plain POST marked `data-track-lead="submit"`), find the `tel:` and `mailto:` links.
3. **Consent.** Connect the kit to the banner (`grow/analytics/CONSENT.md`): nothing pre-ticked, a Reject button,
   the footer link reopens it, the privacy page names the tools.
4. **Install.** Copy `grow/analytics/kit/proui-analytics.js`, set the IDs (or leave them empty and say so), load it with
   `defer` after the banner script on every page.
5. **Verify.** Fresh browser: no tracker request before consent; with `?debug_analytics` the events appear for a
   form send, a phone tap and a section read, on a phone-sized and a desktop window. Write what was tested.
6. **Hand over.** The owner gets the GA4 steps and the four reports from `grow/analytics/REPORTS.md` in the project
   README.

Reports: the events installed, the consent test result, what the owner still has to do (IDs, key events, custom
definitions).
