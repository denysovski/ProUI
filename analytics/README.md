<img src="cover.jpg" alt="Analytics: a funnel from visits to sent forms and calls, split by mobile and desktop" width="100%">

[Back to ProUI](../README.md) · [Launch Essentials](../rules/launch/README.md) · [Legal and trust](../blueprints/legal-and-trust.md) · [Performance](../rules/performance/README.md)

**Knowing what visitors actually do, without tracking anyone who said no.** A page view says someone arrived. It
does not say whether they sent the form, called, or read the part about prices. This folder turns "install
analytics" (`PE-11`) into a measurement plan: the few actions that matter for the business, counted only after
consent (`PE-10`), split by phone and computer, and checked before launch.

| Guide | What it covers |
| --- | --- |
| [PLAN.md](PLAN.md) | the questions to ask, picking the tool (GA4, Plausible, Umami, Clarity), the measurement plan template |
| [EVENTS.md](EVENTS.md) | the event dictionary: names, parameters, when each fires, which are key events |
| [CONSENT.md](CONSENT.md) | EU and Czech opt-in, Consent Mode v2 (basic, not advanced), Clarity Consent v2, withdrawing consent |
| [REPORTS.md](REPORTS.md) | setting up GA4 and Clarity, custom definitions, the reports to open, verifying before launch |
| [kit/](kit/README.md) | `proui-analytics.js`: one dependency-free script that does all of the above |

## What gets measured

| Question | Event | Mobile | Desktop |
| --- | --- | --- | --- |
| How many people sent the form? | `generate_lead` (only when the form service answered OK) | yes | yes |
| How many started and gave up, and where? | `form_start`, `form_abandon` (last field), `form_error` | yes | yes |
| How many called? | `click_phone`: on a phone a tap starts the call, so this is the call count | **main signal** | clicks only (rare, usually copied) |
| Which parts of the page do people read? | `section_time` (seconds each section was really on screen) | yes | yes |
| How far do they get? | `scroll_depth` 25 / 50 / 75 / 100 | yes | yes |
| What leads to contact? | `cta_click`, `click_email`, `click_map`, `click_social` | yes | yes |
| Where do they click and look? | Clarity heatmaps and recordings (optional) | yes | yes |

Every event carries `device_type` (mobile, tablet, desktop), `page` and `section`, so each question can be answered
for phones and computers separately.

## Where it sits in the workflow

| Stage | What happens |
| --- | --- |
| Intake, round 5 | ask what counts as success (form, call, booking, sale) and whether to measure at all ([PLAN.md](PLAN.md)) |
| Structure | give every page section an `id` (or `data-track-section`) so `section_time` has names people understand |
| Build | add the kit after the cookie banner script; mark plain-POST forms `data-track-lead="submit"` |
| Pass: Launch and legal | consent test in a fresh browser (no tracker request before the choice), events seen in `?debug_analytics` and GA4 DebugView, key events marked, privacy text names the tools |
| Handoff | the measurement plan and the GA4 steps go into `proui/DECISIONS.md` and the project README |

Short command: `ProUI analytics` runs the plan, installs the kit and verifies it. `ProUI pass launch` includes the
checks above.

## Rules this folder applies

| Rule | In short |
| --- | --- |
| `PE-10` | cookie banner: Reject as easy as Accept, nothing pre-ticked, scripts only after consent |
| `PE-11` | analytics installed, respecting consent |
| `PE-08` | the privacy policy names the tools and what they measure |
| `PF-06` | analytics loads `async`/`defer`, never blocks the first paint |
| `SEC-04` | only public IDs in the client (a GA4 Measurement ID is public; API secrets are not) |
