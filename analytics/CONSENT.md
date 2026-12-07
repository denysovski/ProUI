# Consent

[Back to analytics](README.md)

## The law in one paragraph

In the EU, analytics cookies need the visitor's prior, active consent (ePrivacy Directive). The Czech Republic
switched from opt-out to opt-in on 1 January 2022 with the amendment of the Electronic Communications Act
(127/2005 Sb., § 89 odst. 3). Only cookies needed for the site to work are exempt. Consent must be informed,
freely given and as easy to refuse as to give, so: no pre-ticked switch, a Reject button on the first layer, and
a link in the footer to change the choice later.

## How the kit does it (basic consent mode)

| Moment | What happens |
| --- | --- |
| Page loads | `gtag('consent','default')` sets all four types (`ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage`) to `denied`. The GA4 and Clarity scripts are **not loaded**. Events are kept in memory only. |
| Visitor accepts analytics | `analytics_storage` → `granted`, GA4 and Clarity load, `clarity('consentv2', { analytics_Storage: 'granted', ad_Storage: 'denied' })`, events kept on this page are sent. |
| Visitor rejects | nothing loads, nothing is sent, the memory queue is dropped with the page. |
| Visitor withdraws later | consent update to `denied`, `ga-disable-<ID>` set, Clarity told `denied`, `_ga*`, `_clck`, `_clsk` cookies removed. |

**Why basic, not advanced.** In advanced consent mode Google tags load before consent and send cookieless pings so
GA4 can model the missing visitors. Czech and many EU regulators read "no access to the device before consent"
strictly, so the kit does not load anything before the choice. The modelled numbers are lost; the site stays clean.

Ad storage stays `denied` even after consent, because the banner asks about analytics only. When ads come, add a
separate marketing choice and update `ad_storage`, `ad_user_data` and `ad_personalization` from it.

## Connecting a banner

The kit reads `localStorage[consentKey]` (default `cookiePreferences`, JSON with `analytics: true|false`) and
listens to the banner's buttons by id (`saveCookieBtn`, `allowAllBtn`, `analyticsToggle`, `cookieModalOverlay`,
`cookieBtnFixed`, all configurable). It also:

- removes a pre-ticked state from the analytics switch until the visitor has chosen;
- adds a **Reject** button next to Accept when the banner has none;
- reacts to `dispatchEvent(new CustomEvent('proui:consent'))` from any other banner, or to a `consent()` function in
  the config that returns true or false.

## Check before launch

1. Fresh private window, network panel open: no request to `googletagmanager.com` or `clarity.ms` before a choice.
2. Reject: still none. Accept: `gtag/js` loads and `collect` requests start.
3. Footer link reopens the banner; switching analytics off removes `_ga` cookies.
4. The privacy page names the tools, what they measure and how to withdraw (`PE-08`).
