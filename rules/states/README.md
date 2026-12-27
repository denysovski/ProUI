<img src="cover.jpg" alt="States Rulebook: Every situation the interface has to handle, not only the happy path." width="100%">

[All rulebooks](../README.md) · Prefix `ST` · Interaction · 22 rules

**Every situation the interface has to handle, not only the happy path.**

```text
Apply the States Rulebook (ST) to this page.
Review this page against ST-01 to ST-06.
Why does ST-01 matter here?
```

## Do · 21

What a finished, professional site does.

- `ST-01` **Empty state.** Before there is any data, explain what this place is for and give one clear action ("Create your first project").
- `ST-02` **Loading state.** Every action and every data region has one: skeletons in the final layout (`IN-03`), a busy button (`IN-06`), progress where the duration is known (`IN-11`).
- `ST-03` **Error state.** Say what happened in plain words and give a way out: retry, go back, contact support. Never only "Something went wrong".
- `ST-05` **Slow network.** Show incremental progress and partial content. A spinner that never changes looks frozen; after a few seconds, say that it is still working.
- `ST-06` **No results is never a dead end.** <sub>HARD RULE</sub> A search without a match repeats what was typed ("No results for snaekers"), offers the likely word as a link ("Did you mean sneakers?"), shows the closest matches and the nearest categories to tap, and keeps the search field ready to edit. When one correction is nearly certain, show its results at once and say so. Works for typos, swapped letters, missing accents and other word forms. Blueprint and code: [blueprints/no-results.md](../../blueprints/no-results.md).
- `ST-07` **Permission denied.** Explain why access is blocked and how to get it ("Ask an admin", "Allow camera in browser settings").
- `ST-08` **Session expiry.** Save drafts and form input before signing the user out, and restore them after they sign back in.
- `ST-09` **Form validation.** Errors appear inline at the exact field, in plain words, after the user leaves the field or submits, never on every keystroke. Focus moves to the first error. Correct tab order, Enter submits, visible focus rings.
- `ST-10` **Success state.** After a form, an order or a saved change, name the result and offer the next step: "Order 4821 is placed. We will email you when it ships." with "Track your order".
- `ST-11` **Stale data says so.** When data might be old, show when it was last updated and offer a refresh.
- `ST-12` **Partial content.** When one part of a page or one dashboard widget fails, the rest keeps working: show what loaded and explain what did not, with a retry for that part only.
- `ST-13` **Concurrent edits.** When two people can edit the same thing, detect conflicts and let the user choose what to keep instead of silently overwriting.
- `ST-14` **First run.** The very first visit to a product area has a short orientation or a useful default, which can be skipped and never comes back unasked.
- `ST-15` **Maintenance and rate limits.** Planned downtime and rate limits get their own friendly page or message with a time when it will work again.
- `ST-17` **Every request has a timeout and a way out.** <sub>HARD RULE</sub> Every request, in the browser and on the server, has a timeout (10–15 s for normal calls), after which the screen shows what happened and a retry. Reads (GET) retry quietly once or twice with exponential backoff before any error shows; writes retry only with an idempotency key (`SEC-31`). After about 3 s of waiting, say that it is still working (`ST-05`). Use one shared request helper (`production/RESILIENCE.md`). The error offers one clear action: try again, keep a copy, or continue offline.
- `ST-18` **Unexpected answers do not crash the screen.** Before parsing a response, check the status and the `content-type`. Hotel and airport Wi-Fi, proxies and error pages answer with HTML, so `res.json()` throws "Unexpected token <". Show a message that names the likely cause ("Your network is asking you to sign in") and a retry, never a crash or a blank screen.
- `ST-19` **The payment result survives a lost connection.** <sub>HARD RULE</sub> After paying, the order status comes from the server (the provider's webhook), not from the browser finishing the redirect. If the connection drops, the success page checks the order again on reconnect and shows the real result. Never show "Payment failed, try again" when the outcome is unknown: say it is being confirmed, so nobody pays twice.
- `ST-20` **Links to deleted things land on a clear page.** Shared links, push notifications, emails, bookmarks and search results can point at something that was deleted. They open a page that says so ("This post was deleted") with a way back, keep replies and threads in place with a placeholder, and never crash on missing data.
- `ST-21` **Deleting is designed, not an afterthought.** <sub>HARD RULE</sub> For every thing a user can delete, decide before building what happens to everything that points at it (shares, replies, team members, subscriptions, saved cards, caches, reports), whether it can be undone, and how a large delete runs. Cancel subscriptions before deleting accounts, require a replacement before removing the card in use, soft-delete with undo, run big deletes as resumable background jobs, and make deletes idempotent (`production/RESILIENCE.md`).
- `ST-22` **Real life interrupts, nothing is lost.** <sub>HARD RULE</sub> A call during payment, a message over the pay button, Face ID that fails, a swipe back in the middle of a sign-up, leaving for the 2FA code, switching apps during an upload, the system closing the app, a time limit, headphones that die, an alarm during a recording, Low Power Mode, a dead battery during a save, and coming back three days later: each one ends with the work kept and one clear next step. Typed values are saved as a draft while typing (never passwords, card numbers or codes) and come back after a reload. All thirteen are tried one by one before launch ([production/REAL-LIFE.md](../../production/REAL-LIFE.md)).
- `ST-23` **Sold out leads somewhere.** A sold-out product keeps its page and replaces the buy button with "Notify me when it is back" (one email field, one purpose, no newsletter tick) and the closest things that are in stock. "Go back" is not an answer.

## Don't · 1

What never ships.

- `ST-16` **Blank screens.** A page is never empty white while it loads, fails or has no data. Every wait and every failure shows something useful.

## Kept in one place

These numbers said the same as another rule. They still work in prompts and lead to the rule that holds now; check it together with this rulebook.

- `ST-04` → `IN-09` Say when you are offline, then carry on

## How to check

- Throttle the network, go offline, empty the data, send bad input, and screenshot each state.

## Sources

- [NN/g: Error message guidelines](https://www.nngroup.com/articles/error-message-guidelines/)

---

Previous: [Forms and Checkout Rulebook](../forms/README.md) · Next: [Instant Feedback Rulebook](../instant/README.md)

<sub>Generated from `rulebook.json` by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>
