<img src="cover.jpg" alt="Instant Feedback Rulebook: Never make the user wait: skeletons, optimistic actions, instant touch feedback, work that survives a lost connection. The difference between a product and a vibe-coded app." width="100%">

[All rulebooks](../README.md) · Prefix `IN` · Interaction · 21 rules

**Never make the user wait: skeletons, optimistic actions, instant touch feedback, work that survives a lost connection. The difference between a product and a vibe-coded app.**

```text
Apply the Instant Feedback Rulebook (IN) to this page.
Review this page against IN-01 to IN-05.
Why does IN-01 matter here?
```

## Do · 16

What a finished, professional site does.

- `IN-01` **Every press answers within 100 ms.** <sub>HARD RULE</sub> A tap, click or key press changes something on screen in the same frame: a pressed state, a ripple of colour, the item moving. People judge speed by this first response, not by when the server finishes. Keep the work behind it off the main thread (`PF-28`). Then confirm the result (`DC-20`, `ST-10`).
- `IN-02` **A visible pressed state on every control.** Buttons, cards, rows and icons darken, shrink to about 0.97 or shift 1 px while held, with `:active` and on touch (`touch-action: manipulation`, no 300 ms delay). A control that does nothing under the finger feels broken even when it works.
- `IN-03` **Skeletons in the real layout.** While content loads, tables and charts included, show the page in its final shape: grey blocks where text and images will be, at their real sizes. Content replaces them in place, nothing jumps. A centred spinner on a blank screen hides how long the wait is and what is coming; it is the last resort, for actions without a known shape.
- `IN-04` **Screens open with something in them.** <sub>HARD RULE</sub> Never navigate to an empty screen that fills in later. Render what is known at once (the title, the layout, cached data, the item the user just tapped) and stream the rest in. Prefetch the likely next screen on hover or when its link enters the viewport.
- `IN-05` **Optimistic actions.** Likes, saves, toggles, renames, reorders, adding to a cart and sending a message appear done immediately. The request runs in the background; on failure the change rolls back with a short message and a retry. Only money, deletion of shared data and sign-in wait for the server.
- `IN-06` **Buttons never wait silently.** When an action must wait for the server (payment, sign-in, upload), the button shows progress inside itself within 100 ms, keeps its width, and cannot be pressed twice. The rest of the screen stays usable.
- `IN-07` **Show old data while new data loads.** Keep the last result on screen and refresh it in the background (stale-while-revalidate), with a quiet "Updated" or a small progress line. Clearing a list to a spinner on every refresh makes a fast app feel slow.
- `IN-08` **Work survives a lost connection.** <sub>HARD RULE</sub> Typed text, form answers, drafts and cart contents are saved locally as the user types. Actions taken offline go into a queue, show as "Waiting to send", and are sent in order when the connection returns, each with a unique key so nothing is sent twice (`IN-09`).
- `IN-09` **Say when you are offline, then carry on.** A small, calm banner says the connection is gone and what still works. Loaded content stays visible, actions that need the network are queued (`IN-08`) or disabled. It disappears by itself when the connection returns and the queue has been sent. No modal, no blocked screen.
- `IN-10` **Cache the shell for return visits.** A service worker or the framework cache keeps the app shell, fonts and last data, so a second visit opens instantly, even on a bad network. Pages that change often are revalidated, never served stale for good.
- `IN-11` **Progress for anything over a second.** Uploads, exports and long jobs show real progress (percent, the name of the current step, time left) and let the user leave the screen. Under a second, show nothing extra: a flash of spinner is worse than none.
- `IN-12` **Motion that follows the finger.** Drags, sheets, carousels and swipes move 1:1 with the pointer and keep its speed when released. Animations can be interrupted and reversed mid-way; a second tap never waits for the first animation to finish. No easing while the finger is down; animate only after release (`MO-40`).
- `IN-13` **Springs, critically damped by default.** Interface motion uses springs that settle without bouncing (or an ease-out of 150 to 300 ms). Bounce only where a physical object would bounce. Nothing animates longer than the user needs to understand what changed (`MO-01`).
- `IN-14` **Inputs that keep up.** Typing never lags: filters and search show results as you type with a short debounce, and heavy work runs after the keystroke has painted (`PF-09`, `PF-28`).
- `IN-15` **Instant navigation feel.** Links prefetch, page transitions start on press, not on load, and the back button returns to the same scroll position with content already there (`PF-27`).
- `IN-17` **Tactile extras, never required.** Sound and haptics (`navigator.vibrate`) confirm important moments such as sending or paying, only when the user turned them on (`sounds/`). Every confirmation also shows on screen.

## Don't · 5

What never ships.

- `IN-19` **Blocking the screen for background work.** A full-screen overlay or disabled page while something saves. Save in the background and let people keep working.
- `IN-20` **Refreshing away what the user did.** Reloading the page, clearing a form or jumping to the top after an action. Update the part that changed and keep focus where it was.
- `IN-22` **Fake speed.** Progress bars that move on a timer, skeletons that stay after content has arrived, "optimistic" changes that are never sent. Perceived speed must be backed by the real thing.
- `IN-23` **Double submits.** <sub>HARD RULE</sub> A slow button pressed twice creating two orders, two messages or two charges. A submit button is disabled while its request runs and says so ("Sending…", "Paying…"), then unlocks with a clear result or an error. Send an idempotency key and make the server ignore repeats (`SEC-31`). Inputs live in a real `<form>` with `onSubmit`, so Enter submits.
- `IN-24` **Animations that make people wait.** Entrance animations on every screen, page transitions longer than 400 ms in an app (900 ms on a brand site, once per navigation), or a loader shown on purpose to look busy. Motion explains a change; it never sits between the user and their content.

## Related anti-slop rules

Don'ts from the [Anti-Slop Rulebook](../anti-slop/README.md) that belong to this subject.

- `SL-81` The vibe-coded feel

## Kept in one place

These numbers said the same as another rule. They still work in prompts and lead to the rule that holds now; check it together with this rulebook.

- `IN-16` → `ST-17` Every request has a timeout and a way out
- `IN-18` → `IN-03` Skeletons in the real layout
- `IN-21` → `LY-17` Reserve space for everything that loads later

## How to check

- Throttle the network to "Slow 4G" in DevTools and click every button: each one reacts within 100 ms, before the server answers.
- Reload every screen with the cache off: no screen is ever blank; each shows its layout at once and fills in place without jumping (CLS under 0.1).
- Go offline in DevTools, submit a form and add an item, then reconnect: nothing typed is lost, queued actions are sent and confirmed.
- Tap every control on a phone: each shows a pressed state the moment the finger lands.

## Sources

- [Apple Human Interface Guidelines: Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback)
- [Emil Kowalski: apple-design skill](https://github.com/emilkowalski/skills)
- [web.dev: Interaction to Next Paint](https://web.dev/articles/inp)
- [MDN: Background Synchronization API](https://developer.mozilla.org/docs/Web/API/Background_Synchronization_API)
- [Nielsen Norman Group: Response times, the three limits](https://www.nngroup.com/articles/response-times-3-important-limits/)

---

Previous: [States Rulebook](../states/README.md) · Next: [Motion Rulebook](../motion/README.md)

<sub>Generated from `rulebook.json` by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>
