# Footers

> Three footer sizes and when each fits. Visitors scroll to the footer on purpose to find contact details, company information and links they missed, so it is navigation, not decoration.

[Blueprints](README.md) · [Navigation Rulebook](../../rules/navigation/README.md) (`PG-23`)

## Pick the size from the amount of information

- **Slim**: When: one-page sites, portfolios, apps · Contents: name or logo, contact email, two or three legal links, copyright line, social links
- **Standard**: When: small business, service, small shop (up to about 15 pages) · Contents: brand column with a sentence and contact; two or three link columns; legal row
- **Fat**: When: companies, SaaS, shops and anything with many pages or audiences · Contents: everything below, grouped into four to six columns

## Fat footer anatomy

```text
| Brand: logo, one sentence      | Products   | Solutions  | Resources | Company   | Contact          |
| Newsletter (what you get,      | link       | link       | Docs      | About     | phone, email     |
| how often), social links       | link       | link       | Blog      | Careers   | address, hours   |
|                                | link       | link       | Help      | Press     | "Contact us" ->  |
|------------------------------------------------------------------------------------------------------|
| Language / region switch | Payment and trust badges (shops) | Certifications (B2B)                     |
|------------------------------------------------------------------------------------------------------|
| © 2026 Legal name · Reg. no. · VAT   Privacy · Terms · Cookies · Cookie settings · Accessibility    |
```

- **Columns with headings** that match the header navigation's names (`NV-13`), four to seven links each.
  Show first- and second-level pages only; the full list goes into a sitemap page linked from the footer.
- **Contact** in its own column or the brand column: real phone, email, address, hours.
- **Legal row** last: legal name, registration and VAT numbers where required, privacy, terms, cookie settings,
  accessibility statement, "Report security issues" (`PE-08`, `PE-09`, `AX-24`, `PE-16`, `PE-24`).
- **Status and trust** for products: Status, Security or Trust Center, subprocessors (`PG-23`). The full
  checklist by site type, with the groups seen on Cloudflare, Rox, Heron and xAI, is in
  [legal-and-trust.md](legal-and-trust.md#footer-checklist-from-the-studied-sites).
- **Newsletter** only with a promise: what it contains and how often.
- **Trust elements** that are real: payment methods, certifications, awards.
- **Mobile:** columns become collapsible groups or two columns; contact and legal stay open; tap targets 44 px.

## Avoid

- A footer that repeats the header and nothing else.
- Dozens of unsorted links, keyword lists for SEO, tag clouds.
- Tiny low-contrast text: footer text meets the same contrast as body text (`CL-09`).
- Animated or effect-heavy footers: one restrained effect at most (see below); a large brand wordmark is allowed in the Modern level.
- "Back to top" as the only content.

## Designed footers

A footer can have a point of view and still be navigation. Pick **one** idea, keep the legal row plain, and
never let the idea hide a link (`PG-23`, `DC-10`, `EF-20`). Patterns seen on current studio and product sites:

- **Giant wordmark**: the brand name set across the full width at 25 to 50 vw, weight 400 to 500, tight tracking, sitting under a small link row · Fits: studios, portfolios, agencies · Watch out: never clip the letters (`TY-28`, `TY-29`); one line, `nowrap` only with a size that fits
- **Footer reveal**: the page slides up and the footer is already underneath, sticky for one screen · Fits: one-page sites, brands with few links · Watch out: keep it complete at rest and without motion (`MO`); no scroll hijacking
- **Two-tone**: a hard colour change from page to footer, ink to paper or the reverse, one accent · Fits: any, especially in `BLACK COAL` or `EDITORIAL CREAM` · Watch out: text contrast on both grounds (`CL-09`)
- **Ruled rows**: links in rows between hairlines, label left and value right, like a spec sheet · Fits: services, B2B, editorial · Watch out: enough row height for 44 px taps (`NV`)
- **Crop marks and tiny meta**: small corner marks, a coordinate, a version, a live local time in 11 to 12 px · Fits: studios, print-minded brands · Watch out: the time is real and updates; meta text is not the only place for contact
- **Sentence invitation**: one big sentence is the call to action, see [conversational-contact.md](conversational-contact.md) · Fits: services sold by conversation · Watch out: a real person and a true answer time

How to write a footer prompt so it is not generic:

1. Name the pattern and the one effect, not "a modern footer".
2. Give the real content: the brand name for the wordmark, true contact details, the legal row.
3. Give the type: a face and weight, the wordmark size in `vw`, tracking, and where the small meta text sits (pick the face from [UNCUT.wtf](../../look/typography/README.md#uncutwtf-the-indie-catalogue) when the brand needs a voice).
4. Give the colour roles, the two grounds and the contrast pairs (`CL-04`, `CL-09`).
5. State what stays plain: legal row, links, focus styles, reduced motion.
6. Ask for the states: hover and focus on links, mobile order, 360 px width, no clipped letters.
