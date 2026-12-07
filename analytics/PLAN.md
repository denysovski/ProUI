# Measurement plan

[Back to analytics](README.md)

Measure the few things that decide whether the site works for the business. Everything else is noise that nobody
will open twice.

## Questions to ask (intake round 5, or when analytics is requested)

| Question | Options | Default |
| --- | --- | --- |
| What counts as success on this site? | form sent, call, booking, purchase, sign-up, download | the site's one action from round 2 |
| Measure at all? | yes, with consent · no analytics | yes, with consent |
| Which tool? | GA4 · Plausible or Umami · GA4 + Clarity | GA4 (free, ties to Google Ads later); add Clarity when the owner wants to see where people click |
| Will ads run (Google Ads, Meta)? | yes · not now | not now: ad storage stays denied |
| Who reads the numbers? | owner, agency, nobody yet | owner: keep reports to the four in REPORTS.md |

Write the answers into `proui/DECISIONS.md` under **Analytics**.

## Picking the tool

| Tool | Good for | Cookies and consent | Cost |
| --- | --- | --- | --- |
| Google Analytics 4 | events, funnels, device split, later Google Ads conversions | needs consent in the EU | free |
| Microsoft Clarity | heatmaps, scroll maps, session recordings: *where* people look and click | needs consent in the EEA, UK and Switzerland (Consent v2) | free |
| Plausible | one simple dashboard, custom events, no cookies | cookieless; check local law, many EU lawyers still advise a notice | paid or self-hosted |
| Umami | the same, self-hosted | cookieless | free self-hosted |

GA4 alone answers "how many sent the form, on which device". Clarity answers "where did they get stuck". Small sites
rarely need more than these two.

## The plan template

Copy into the project and fill in:

```markdown
## Analytics
- Success: form sent (generate_lead), phone call (click_phone)
- Tool: GA4 G-XXXXXXX, Clarity xxxxxxx (consent required, Consent v2)
- Key events in GA4: generate_lead, click_phone
- Sections measured: hero, services, about, reviews, contact (ids on <section>)
- Forms: #contactForm via Formspree (fetch) → lead counted on OK response
- Consent: banner key cookiePreferences.analytics, Reject button, nothing pre-ticked
- Reports the owner reads: see analytics/REPORTS.md (four)
- Verified: [date] fresh browser, no request before consent; events in DebugView
```

## What not to measure

- Personal data in events: never the name, e-mail, phone typed into a form, or the message. Only the form's name,
  the last field touched and how long it took.
- Every click on every element. Pick the clicks that mean intent (call, e-mail, map, booking, contact page).
- Anything before consent. The kit keeps early events in the page's memory and sends them only if the visitor
  agrees on that page; otherwise they are dropped.
