# proui-analytics.js

[Back to analytics](../README.md)

One script, no dependencies, about 9 KB. It loads nothing until the visitor accepts analytics, then measures the
events in [EVENTS.md](../EVENTS.md) and sends them to GA4 and, optionally, Clarity.

## Install

```html
<script>window.ProUIAnalytics = { ga4: 'G-XXXXXXXXXX', clarity: '' };</script>
<script defer src="/proui-analytics.js"></script>
```

Load it after the cookie banner's script. Leave an ID empty to switch that tool off.

## Options

- `ga4`: `''` · What it is: GA4 Measurement ID
- `clarity`: `''` · What it is: Clarity project ID
- `consentKey`: `'cookiePreferences'` · What it is: localStorage key with `{ "analytics": true }`
- `consent`: none · What it is: a function returning true or false, instead of `consentKey`
- `leadEndpoints`: Formspree, Getform, Web3Forms, `/api/contact` · What it is: `fetch` URLs whose OK answer counts as a lead
- `sections`: `section[id], [data-track-section], footer` · What it is: what `section_time` measures
- `cta`, `ctaText`: contact and booking links · What it is: which links count as `cta_click`
- `banner`: ids `saveCookieBtn`, `allowAllBtn`, `analyticsToggle`, `cookieModalOverlay`, `cookieBtnFixed`, `rejectLabel: 'Reject'` · What it is: the banner the kit attaches to

## In the HTML

- `<section id="pricing">` or `data-track-section="pricing"`: a readable name in `section_time`.
- `<form data-track-lead="submit">`: a form that posts by page navigation (no fetch) counts when sent.
- `<a data-track-cta>`: count any link as a call to action.
- `window.prouiTrack(name, params)`: your own events.

## Test

```py
ctx.route(lambda u: 'googletagmanager.com' in u, lambda r: r.fulfill(status=200, body='', content_type='text/javascript'))
ctx.add_init_script("window.ProUIAnalytics = { ga4: 'G-TEST' }")
page.goto(url); assert no gtag request yet
page.click('#allowAllBtn'); page.click('a[href^="tel:"]')
events = page.evaluate("window.__prouiEvents.map(e => e.name)")   # ['click_phone', ...]
sent   = page.evaluate("dataLayer.filter(a => a[0] === 'event').map(a => a[1])")
```

First used on kristynadvorackova.cz (December 2026).
