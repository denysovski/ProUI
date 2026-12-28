[Production](README.md) · [Resilience](RESILIENCE.md) · [States Rulebook](../../rules/states/README.md) · [Launch Rulebook](../../rules/launch/README.md)

# Break tests

**Nineteen things real people do that a demo never does.** Try every one on the real build before launch (`PE-33`).
Each takes a minute; together they find the bugs that make a site feel broken on day one. The list follows a video
by arshan.adili ([source](#source)); what to check and how to fix it is ProUI's.

Run them on a phone and a desktop, logged out and logged in. Write the result of each into `proui/DECISIONS.md`
(pass, fixed, or not applicable and why).

## Flow and timing

1. **Back at checkout.** Go to checkout (or the last step of any form), press the browser's back button, then forward.
   *Check:* the cart, the form values and the step are still there; nothing is charged or sent twice. *Fix:* keep
   state in the URL or storage, not only in memory (`FO`, `ST` rules).
2. **Sign up twice.** Tap the sign-up or pay button twice fast, or submit the same e-mail again later.
   *Check:* one account, one order, a clear "you already have an account" message. *Fix:* disable on press and an
   idempotency key on the server (`IN-23`).
3. **Quit onboarding.** Close the tab halfway through onboarding or a long form, come back.
   *Check:* you resume where you were, or start cleanly; no half-made account that cannot log in.
4. **Delete the account, sign up again** with the same e-mail.
   *Check:* it works, old data is really gone, no "e-mail already in use" (`RESILIENCE.md`, part 2).
5. **Two phones.** Log in on two devices, change something on one (empty the cart, edit a profile), use the other.
   *Check:* the second device does not show stale data as current or overwrite the change; it reloads or says the
   data changed (`ST` rules).

## What people type

6. **Emoji in the username** and names: 🙂, flags, skin tones, joined emoji.
   *Check:* saved and shown correctly, counted as one character, no broken layout. *Fix:* UTF-8 everywhere, count
   graphemes (`Intl.Segmenter`), not bytes.
7. **A 5,000-word bio** or any very long text in a short field: long words, long URLs, no spaces.
   *Check:* a sensible limit with a counter, text wraps (`overflow-wrap: anywhere`), cards do not stretch.
8. **Blank e-mail** and other empty or space-only fields.
   *Check:* a clear inline error next to the field, nothing saved (`FO` rules).
9. **A password with spaces** (and a very long one, and non-Latin characters).
   *Check:* accepted as typed, never silently trimmed, no maximum below 64 characters.
10. **Hide my email** (Apple's private relay and similar aliases).
    *Check:* accepted, e-mails still arrive, the account can still be recovered.

## The device

11. **Airplane mode during an upload** or a save, then back online.
    *Check:* a clear message, the work is kept, it retries or lets you retry; no spinner forever
    ([RESILIENCE.md](RESILIENCE.md), `IN` rules).
12. **Slow data.** Throttle to "Slow 4G" or "3G" in the browser tools.
    *Check:* skeletons not blank screens, buttons respond on press, nothing times out silently (`IN`, `PF` rules).
13. **Rotate the phone** mid-task, including with a modal or keyboard open.
    *Check:* layout reflows, nothing resets, the focused field stays focused.
14. **Foldables** (iPhone Fold, Galaxy Fold; around 344 px folded and a near-square unfolded width).
    *Check:* no horizontal scroll at the narrowest width, a sensible layout at the square one (`PE-04`, `LY` rules).
15. **Huge text.** Set the system text size to the largest, or zoom the browser to 200 %.
    *Check:* everything still readable and usable, nothing cut off or overlapping, buttons grow with their labels
    (`AX` rules).
16. **Dark mode** on the system.
    *Check:* either a real dark theme with checked contrast or a light theme that stays light; never half of each
    (`CL-13`, [contrast](../../look/colors/contrast.md)).
17. **A new time zone.** Change the device time zone, or test as a user far away.
    *Check:* dates, deadlines, opening hours and "today" are right; times say which zone (`CP-17`, `DB-19`).
18. **Arabic** (right-to-left), or any language you support that is not your own.
    *Check:* `dir="rtl"` mirrors the layout, logical CSS properties (`margin-inline-start`) not `left`, icons that
    point a direction are mirrored, long German or Finnish words do not break the layout (`LO` rules).
19. **Deny every permission**: location, camera, notifications, cookies.
    *Check:* the site still works, says what it cannot do and offers another way (type an address instead of
    location) (`PE-23`).

## Quick list

```text
[ ] Back during checkout        [ ] Deny every permission
[ ] Emoji in the username       [ ] Quit during onboarding
[ ] Airplane mode, then upload  [ ] Change the time zone
[ ] Make the text huge          [ ] Switch the phone to Arabic
[ ] Tap sign up twice           [ ] Log in on two phones
[ ] 5,000-word bio              [ ] Password with spaces
[ ] Blank e-mail                [ ] Hide my email
[ ] Rotate the phone            [ ] Foldable widths
[ ] Dark mode                   [ ] Slow data
[ ] Delete the account, sign up again
```

A static site without accounts, forms or a cart only needs 6 to 8 of them (long text, huge text, rotate, foldables,
dark mode, slow data, Arabic if localised, denied permissions); mark the rest not applicable.

## Source

arshan.adili on Instagram, "Make sure your app doesn't break when…" (a list of 19 tests). The list follows the
video; checks and fixes are ProUI's.
