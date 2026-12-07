# Setting up and reading the numbers

[Back to analytics](README.md)

## Google Analytics 4

1. analytics.google.com → Admin → Create property → Web stream for the site's domain. Copy the **Measurement ID**
   (`G-…`). It is public and safe in the client.
2. Put it in the kit config (`ga4`) and deploy.
3. Admin → Data display → Events: after the first real events arrive, mark `generate_lead` and `click_phone` as
   **key events** (GA4's name for conversions).
4. Admin → Custom definitions → Create custom dimension (event scope) for `device_type`, `section`, `page`,
   `form_name`, `last_field`, `link_text`; custom metric `seconds` (unit: seconds) and `percent`.
5. Admin → Data streams → Enhanced measurement: keep page views and outbound clicks, switch **form interactions**
   off (the kit's `generate_lead` is the accurate one; GA4's automatic `form_submit` also counts failed sends).

## Microsoft Clarity (optional)

1. clarity.microsoft.com → New project → copy the project ID into the kit config (`clarity`).
2. Settings → Setup: confirm cookie consent is required (Clarity enables it by default for EEA, UK and Swiss
   visitors). The kit sends Consent v2.
3. Heatmaps → choose a page → Click, Scroll and Attention maps; filter by device.

## The four reports to open

| Question | Where |
| --- | --- |
| How many leads and calls, phone vs computer? | Reports → Engagement → Events → `generate_lead`, `click_phone`; add comparison *Device category* |
| Where do people give up on the form? | Explore → Free form: event `form_abandon`, rows `last_field`, columns `device_type` |
| Which sections hold attention? | Explore → Free form: event `section_time`, rows `section`, values `seconds` (sum and average), columns `device_type` |
| How far do people read? | Explore → event `scroll_depth`, rows `percent`, columns `device_type`; in Clarity the scroll map shows the same per page |

A lead rate worth tracking is `generate_lead` ÷ sessions, per device and per landing page.

## Verifying

- Open the site with `?debug_analytics`: every event prints in the console with its parameters and goes to GA4
  DebugView (Admin → DebugView) once consent is given.
- Send the real form once, tap the phone link on a phone: both appear in DebugView within seconds and in
  standard reports within a day.
- Automated: a Playwright test can block `googletagmanager.com` with a stub, accept the banner and read
  `window.dataLayer` and `window.__prouiEvents` (see `kit/README.md`).
