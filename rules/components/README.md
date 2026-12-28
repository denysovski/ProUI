# Components and Interaction Rulebook

[All rulebooks](../README.md) · Prefix `IX` · Interaction · 24 rules

**Controls, overlays, feedback and behaviour that feel familiar and trustworthy.**

```text
Apply the Components and Interaction Rulebook (IX) to this page.
Review this page against IX-01 to IX-06.
Why does IX-01 matter here?
```

## Do · 17

What a finished, professional site does.

- `IX-01` **Every control has all its states.** Default, hover, focus-visible, active/pressed, disabled, loading, error, and selected where it applies. A control without a focus style is unfinished.
- `IX-02` **Standard behaviour, own look.** Start from the right element (`<button>`, `<a>`, `<input>`, `<select>`, `<dialog>`) for its meaning, value and keyboard behaviour, and draw everything the visitor sees yourself (`IX-33`). A control you make works like the standard one: same keys, focus, roles and form value.
- `IX-04` **One button vocabulary.** Primary, secondary, tertiary (text) and destructive, the same shapes and sizes everywhere. If "Save" looks different on two screens, one is wrong.
- `IX-05` **Target size.** Touch targets at least 44 × 44 px with space between neighbours; never below the WCAG 2.2 AA floor of 24 × 24 px. Small icons get padding to reach it.
- `IX-06` **Hover is a bonus.** Nothing important only appears on hover; touch screens have no hover. Hover effects never move the element away from the pointer or shift its neighbours.
- `IX-07` **Modal is the last choice.** Prefer editing in place, expanding sections, a side sheet or a new page, so the context stays. Use a modal only for a focused task that must be finished or cancelled before going on.
- `IX-08` **Dialogs done right.** `<dialog>` or an accessible equivalent: focus moves in, stays trapped, Escape closes, focus returns to the trigger, background is inert, a visible close button and a clear title.
- `IX-10` **Toasts for confirmation, not for errors that need action.** Toasts disappear; anything the user must fix stays on the screen next to the cause (`ST-09`).
- `IX-13` **Forgiving input.** Accept spaces in phone numbers and card numbers, trim whitespace, accept both decimal separators where the locale needs it.
- `IX-15` **Undo over confirm.** For reversible actions (archive, remove from cart), act immediately and offer undo. Confirm only irreversible ones: say exactly what will be lost and name it on the button ("Delete 3 invoices"), not "OK".
- `IX-17` **Keyboard and shortcuts.** Everything works with the keyboard in a logical order; frequent actions in apps get shortcuts (for example `/` for search, `⌘K` for a command menu) shown in tooltips or menus.
- `IX-27` **Fewer choices, in groups.** Each decision point offers few options (Hick's law): one primary action, at most one secondary, the rest behind "More". Longer lists are grouped into chunks of about five to seven with headings (Miller's law), and the usual place for things is kept (Jakob's law: people expect your site to work like the ones they already use).
- `IX-28` **Toasts wait while you read them.** A toast's timer pauses while the pointer is over it, while it has focus and while the tab is hidden, and restarts when the person comes back, so nobody misses a message that disappeared in another tab (`IX-10`).
- `IX-29` **Dropdowns stay inside the window and on top.** <sub>HARD RULE</sub> Every dropdown, menu, select list, popover, date picker and tooltip opens fully inside the visible window on every screen size: it flips above or to the other side when there is no room, its width is capped at the window minus 16 px on each side, and a long list scrolls inside the menu (`max-height: calc(100dvh - 32px)`, `overflow-y: auto`) instead of running off the page. It renders on the top layer (popover API or `<dialog>`), or in a portal with a z-index from the shared scale above headers, sticky bars, cards and video, so nothing on the page ever covers it. On phones under 480 px a long menu becomes a bottom sheet. Test every dropdown at 360 px wide, at the bottom and the right edge of the screen, and inside a scrolled container. When something still covers or clips it, fix the cause (a parent with `transform`, `filter`, `opacity` or `overflow: hidden`) by moving it to the top layer, never with z-index 9999.
- `IX-31` **Make what is clickable look clickable.** The main action is a filled button, links in text are underlined, and the current tab or page is marked by more than colour. Flat, borderless controls make people slower: in Nielsen Norman Group's eyetracking study, pages with weak clickability signifiers took 22% longer to scan. See [look/references/clickability.md](../../look/references/clickability.md). A card that links has a hover and focus state and a clear target; a static card does not pretend to be clickable. Buttons are for actions, links for going somewhere.
- `IX-34` **Hover lifts, it does not jump.** <sub>HARD RULE</sub> A card or a photo answers the pointer quietly: at most `scale(1.01)` on the card, `transform .3s cubic-bezier(0,0,.5,1)` in and out, with the shadow going from `2px 4px 12px rgba(0,0,0,.08)` to `2px 4px 16px rgba(0,0,0,.16)`; on dark pages the edge gets lighter instead. A photo inside never zooms on its own; a plain photo gets a border that fades in and out. No `scale(1.03)` and more, no 8 px jumps, no tilt on ordinary cards. The curve makes it feel instant: after one frame it is 10 % there, ease-in-out only 0.6 %. Code: `motion/effects/fx/lift/`.
- `IX-35` **One reaction for hover, one for each result.** A site picks one hover reaction for its main button and keeps it everywhere. Besides that a button answers what really happened: loading, copied, added, sent, failed. A result shows only after it is true, and the button waits for the promise. Thirty-six ready ones: `motion/effects/fx/button-reactions/`.

## Don't · 7

What never ships.

- `IX-21` **Auto-rotating carousels.** No hero carousel that changes slides on its own. People miss the content and lose control; show the most important item, or let people move the carousel themselves with visible controls.
- `IX-22` **Disabled buttons without a reason.** A disabled button says why (helper text or a tooltip), or stays enabled and explains what is missing when pressed.
- `IX-23` **Essential information only in tooltips.** Tooltips are for hints. Anything needed to complete a task is visible on the page.
- `IX-24` **Infinite scroll that hides the footer.** Infinite lists offer "Load more" or pagination when the footer, contact or legal links live below them.
- `IX-26` **Pop-ups on arrival.** No newsletter, discount or chat pop-up on page load or within the first scroll; Google also penalises one that covers the content after a search. Offer it inline or after a clear sign of interest. Legal banners (cookies, age checks) are the exception.
- `IX-32` **Ghost buttons for the main action.** No outline-only or text-only button for the one thing the page wants people to do, and no link styled exactly like body text. A softer second action may be an outline button; the primary one is filled. Hiding an option (Refuse, Cancel, Unsubscribe) by making it look like plain text is a dark pattern (`PS` rules).
- `IX-33` **Browser-drawn controls.** <sub>HARD RULE</sub> Nothing on screen is drawn by the browser. Number arrows, date and colour pickers, select lists, `<datalist>` suggestions, `title` tooltips, file buttons, checkboxes, scrollbars, the textarea grip, validation bubbles and `alert`/`confirm`/`prompt` are all made for the project, from its own tokens and icons. The original input keeps the value and events. No text cursor and no selectable text in buttons, lists and labels. See [code/recipes/own-controls.md](../../code/recipes/own-controls.md).

## Related anti-slop rules

Don'ts from the [Anti-Slop Rulebook](../anti-slop/README.md) that belong to this subject.

- `SL-19` Untouched component library
- `SL-34` A glow that follows the cursor
- `SL-46` Broken third-party embeds

## Kept in one place

These numbers said the same as another rule. They still work in prompts and lead to the rule that holds now; check it together with this rulebook.

- `IX-03` → `IX-31` Make what is clickable look clickable
- `IX-09` → `IX-29` Dropdowns stay inside the window and on top
- `IX-11` → `FO-02` A label above every field, always visible
- `IX-12` → `FO-04` Autocomplete and the right keyboard
- `IX-14` → `FO-07` Nothing typed is ever cleared
- `IX-16` → `IN-01` Every press answers within 100 ms
- `IX-18` → `AX-18` Alternatives to dragging and gestures
- `IX-19` → `PE-03` The main action stays within reach on phones
- `IX-20` → `IX-15` Undo over confirm
- `IX-25` → `EF-15` Cursor replacements in working UI
- `IX-30` → `IX-29` Dropdowns stay inside the window and on top

## How to check

- Tab through every control and check every state.
- Trigger every overlay: focus moves in, Escape closes, focus returns.

## Sources

- [NN/g: Auto-forwarding carousels](https://www.nngroup.com/articles/auto-forwarding/)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)

---

Previous: [Navigation Rulebook](../navigation/README.md) · Next: [Forms and Checkout Rulebook](../forms/README.md)

<sub>Generated from `rulebook.json` by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>
