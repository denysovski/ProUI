[Production](README.md) · [Break tests](BREAK-TESTS.md) · [Resilience](RESILIENCE.md) · [States Rulebook](../rules/states/README.md)

# Real life: thirteen interruptions

> Your app works at the desk. Then the user's mum calls just as they tap Pay. Each case below says what happens, what must be true afterwards, how to build it on the web, and how to test it. After a video by Ryan Naghibzadeh (December 2026). Rule: `ST-22`, HARD RULE.

The promise behind all thirteen: **nothing typed is lost, nothing is paid twice, and the person sees one clear next step.**

## Money

**A call arrives at Pay.** The app goes to the background while the payment runs; in a bad build the card is charged and no order exists. The server creates the order before the payment starts, with an idempotency key, and the payment provider's webhook decides the result, not the browser. On return (`visibilitychange`, `pageshow`) the page asks the server for the order and shows what is true: "Paid, order 1042" or "Not paid, nothing was charged". Never "try again" while the state is unknown (`ST-19`, `SEC-31`).
*Test:* start a test payment, switch apps for a minute, come back. Then kill the tab in the middle and open the site again.

**A message drops over the Pay button.** A banner covers the top of the screen and the thumb hits it. Keep the pay button away from the top 120 px, at the bottom by the thumb, and let the page wait calmly: no timer that empties the cart, no payment window that closes itself.
*Test:* send yourself a message during checkout, open it, come back; the cart and the form are as they were.

**Face ID fails.** Wet hands, a mask, a dark room. After the first failure offer the other ways at once: device passcode, password, a code by email, another card. A passkey or wallet button is never the only door.
*Test:* cancel the biometric prompt twice. There is still a way to finish.

## Typing

**A swipe back in the middle of a sign-up.** The gesture returns to step one and everything is empty. Every step has its own address, so back means one step back, and every field is saved while typing.
*Test:* fill three steps, swipe back twice, go forward. Everything is there.

**Leaving for the 2FA code.** The person opens the messages, comes back, and the page has reloaded or the code expired. The step survives a reload, the old code stays valid for ten minutes, one field with `inputmode="numeric" autocomplete="one-time-code"` lets the phone fill it in, pasting works, and "Send a new code" does not cancel the one on its way.
*Test:* wait three minutes in another app, come back, paste the code.

**The system closes the app in the background.** Phones throw away tabs that wait. On return the person sees the same place, not the home page: route in the address, scroll position and open panels restored, draft restored.
*Test:* in Chrome open `chrome://discards`, discard the tab, return to it.

**Three days later.** The tab is still open, the price changed, the item is gone, the session ended. When the page becomes visible after more than an hour, refresh prices and stock quietly and say what changed ("The price is now 1 290 Kč"). Signing in again keeps the cart and the draft.
*Test:* change the price in the database while the checkout is open, return to the tab.

## Files and sound

**Switching apps during an upload.** Uploads stop in the background. Send files in chunks, remember which are finished, continue on return, and show each file with its own state. "Keep this page open" is an honest note when nothing better is possible, and leaving asks first (`beforeunload`) only while something is really running.
*Test:* upload twelve photos, switch apps after the fourth, come back. It continues from the fifth.

**The headphones die.** The video goes on aloud in a quiet room. Pause when the output disappears: `navigator.mediaDevices.addEventListener('devicechange', …)` where the browser allows it, and pause on `visibilitychange`. Never start with sound.
*Test:* play a video, take the headphones off or turn Bluetooth off.

**An alarm during a recording.** The microphone or camera is taken away and forty-one seconds are gone. Save the recording in pieces (`MediaRecorder.start(1000)` into IndexedDB), listen for `track.onended` and `onmute`, and offer "Keep the 41 seconds" and "Continue".
*Test:* record, set an alarm for one minute, dismiss it.

## The device

**A time limit locks the app.** Screen Time covers the page while a message is half written. The draft is there tomorrow, and a sent message is either sent or visibly waiting, never silently lost.
*Test:* write an offer, close the browser without sending, open it again.

**Low Power Mode.** Animations drop to 30 frames, video does not autoplay, background refresh stops. Nothing may depend on autoplay: every video has a poster and a play button, animation time comes from the clock and not from counting frames, and data refreshes when the page is opened, with "Updated 2 h ago" beside it.
*Test:* turn Low Power Mode on (iPhone: Settings, Battery) and go through the main path.

**The battery dies at 1 % during a save.** The save is either whole or did not happen. Write the draft locally first, send it, and clear it only after the server confirms. On the server one change is one transaction.
*Test:* go offline and close the tab the moment you press Save. After reopening the draft is offered.

## The draft helper

```js
// keeps what people type; put data-draft="signup" on the form. Passwords, cards and codes are never stored.
const NEVER = /password|cc-|one-time-code/;
document.querySelectorAll('form[data-draft]').forEach((form) => {
  const key = 'draft:' + form.dataset.draft, safe = (el) => el.name && el.type !== 'file' && el.type !== 'password' && !NEVER.test(el.autocomplete);
  const read = () => { try { return JSON.parse(localStorage.getItem(key)) || null; } catch { return null; } };
  const old = read(), fresh = old && Date.now() - old.at < 7 * 864e5;
  if (fresh) for (const el of form.elements) if (safe(el) && el.name in old.v) /checkbox|radio/.test(el.type) ? (el.checked = old.v[el.name].includes(el.value)) : (el.value = old.v[el.name][0] ?? '');
  const save = () => { const v = {}; for (const el of form.elements) if (safe(el)) { v[el.name] ??= []; if (!/checkbox|radio/.test(el.type) || el.checked) v[el.name].push(el.value); } try { localStorage.setItem(key, JSON.stringify({ at: Date.now(), v })); } catch { /* private window: the page still works */ } };
  form.addEventListener('input', save); form.addEventListener('change', save);
  addEventListener('pagehide', save); // the last chance on a phone; unload is not reliable there
  form.addEventListener('draft:sent', () => localStorage.removeItem(key)); // dispatch it after the server said yes
});
```

A draft on a shared computer is somebody's data: keep it a week at most, clear it after sending and on sign-out, and mention it in the privacy page (`PE-23`).

## Before launch

Go through all thirteen on a real phone, one by one, and write the result of each into `proui/DECISIONS.md` under States. The gate `real-life` stays closed until that list exists.
