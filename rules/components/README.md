<img src="cover.jpg" alt="Components and Interaction Rulebook: Controls, overlays, feedback and behaviour that feel familiar and trustworthy." width="100%">

[All rulebooks](../README.md) · Prefix `IX` · Interaction · 34 rules

**Controls, overlays, feedback and behaviour that feel familiar and trustworthy.**

```text
Apply the Components and Interaction Rulebook (IX) to this page.
Review this page against IX-01 to IX-05.
Why does IX-01 matter here?
```

## Do · 25

What a finished, professional site does.

| ID | Rule | Details |
| --- | --- | --- |
| `IX-01` | **Every control has all its states** | Default, hover, focus-visible, active/pressed, disabled, loading, error, and selected where it applies. A control without a focus style is unfinished. |
| `IX-02` | **Standard behaviour, own look** | Start from the right element (`<button>`, `<a>`, `<input>`, `<select>`, `<dialog>`) for its meaning, value and keyboard behaviour, and draw everything the visitor sees yourself (`IX-33`). A control you make works like the standard one: same keys, focus, roles and form value. |
| `IX-03` | **Buttons look like buttons, links look like links** | Buttons for actions, links for navigation. Links in text are underlined or otherwise clearly distinct without relying only on colour. |
| `IX-04` | **One button vocabulary** | Primary, secondary, tertiary (text) and destructive, the same shapes and sizes everywhere. If "Save" looks different on two screens, one is wrong. |
| `IX-05` | **Target size** | Touch targets at least 44 × 44 px (24 × 24 px is the WCAG AA floor; aim for 44), with space between neighbours. Small icons get padding to reach it. |
| `IX-06` | **Hover is a bonus** | Nothing important only appears on hover; touch screens have no hover. Hover effects never move the element away from the pointer or shift its neighbours. |
| `IX-07` | **Modal is the last choice** | Prefer inline editing, expanding sections, a side sheet or a new page. Use a modal only for a focused task that must be finished or cancelled before going on. |
| `IX-08` | **Dialogs done right** | `<dialog>` or an accessible equivalent: focus moves in, stays trapped, Escape closes, focus returns to the trigger, background is inert, a visible close button and a clear title. |
| `IX-09` | **Overlays escape their container** | Dropdowns and popovers use the popover API, `<dialog>`, `position: fixed` or a portal so `overflow: hidden` parents do not clip them. |
| `IX-10` | **Toasts for confirmation, not for errors that need action** | Toasts disappear; anything the user must fix stays on the screen next to the cause (`ST-09`). |
| `IX-11` | **Labels above fields, always visible** | Placeholders are examples, not labels. |
| `IX-12` | **The right input** | `type="email"`, `tel`, `number` only for real numbers, `autocomplete` attributes and `inputmode`, so the right phone keyboard opens. The arrows, calendar and colour picker are your own (`IX-33`). |
| `IX-13` | **Forgiving input** | Accept spaces in phone numbers and card numbers, trim whitespace, accept both decimal separators where the locale needs it. |
| `IX-14` | **Preserve input** | Never clear a form after an error. Autosave long forms and drafts (`ST-08`). |
| `IX-15` | **Undo over confirm** | For reversible actions (archive, remove from cart), act immediately and offer undo. Confirm only destructive, irreversible ones, and name what will be lost. |
| `IX-16` | **Immediate feedback** | Every action responds within about 100 ms (pressed state, spinner on the button, optimistic update) and confirms its result (`DC-20`, `ST-10`). |
| `IX-17` | **Keyboard and shortcuts** | Everything works with the keyboard in a logical order; frequent actions in apps get shortcuts (for example `/` for search, `⌘K` for a command menu) shown in tooltips or menus. |
| `IX-18` | **Touch gestures have a fallback** | Swipe, drag and long-press always have a visible button alternative; drag surfaces set `touch-action` and clean up when a gesture is interrupted. |
| `IX-19` | **Sticky actions on long forms and pages** | On long forms and product pages, the main action stays reachable (a sticky footer bar on phones) without covering content. |
| `IX-20` | **Confirm destructive actions by name** | Irreversible actions say exactly what will be lost and use a specific button label ("Delete 3 invoices"), not "OK". |
| `IX-27` | **Fewer choices, in groups** | Each decision point offers few options (Hick's law): one primary action, at most one secondary, the rest behind "More". Longer lists are grouped into chunks of about five to seven with headings (Miller's law), and the usual place for things is kept (Jakob's law: people expect your site to work like the ones they already use). |
| `IX-28` | **Toasts wait while you read them** | A toast's timer pauses while the pointer is over it, while it has focus and while the tab is hidden, and restarts when the person comes back, so nobody misses a message that disappeared in another tab (`IX-10`). |
| `IX-29` | **Dropdowns stay inside the window and on top** <sub>HARD RULE</sub> | Every dropdown, menu, select list, popover, date picker and tooltip opens fully inside the visible window on every screen size: it flips above or to the other side when there is no room, its width is capped at the window minus 16 px on each side, and a long list scrolls inside the menu (`max-height: calc(100dvh - 32px)`, `overflow-y: auto`) instead of running off the page. It renders on the top layer (popover API or `<dialog>`), or in a portal with a z-index from the shared scale above headers, sticky bars, cards and video, so nothing on the page ever covers it. On phones under 480 px a long menu becomes a bottom sheet. Test every dropdown at 360 px wide, at the bottom and the right edge of the screen, and inside a scrolled container (`IX-30`). |
| `IX-31` | **Make what is clickable look clickable** | The main action is a filled button, links in text are underlined, and the current tab or page is marked by more than colour. Flat, borderless controls make people slower: in Nielsen Norman Group's eyetracking study, pages with weak clickability signifiers took 22% longer to scan. See [references/clickability.md](../../references/clickability.md). |
| `IX-34` | **Hover lifts, it does not jump** <sub>HARD RULE</sub> | A card or a photo answers the pointer quietly: at most `scale(1.01)` on the card, `transform .3s cubic-bezier(0,0,.5,1)` in and out, with the shadow going from `2px 4px 12px rgba(0,0,0,.08)` to `2px 4px 16px rgba(0,0,0,.16)`; on dark pages the edge gets lighter instead. A photo inside never zooms on its own; a plain photo gets a border that fades in and out. No `scale(1.03)` and more, no 8 px jumps, no tilt on ordinary cards. The curve makes it feel instant: after one frame it is 10 % there, ease-in-out only 0.6 %. Code: `effects/fx/lift/`. |

## Don't · 9

What never ships.

| ID | Avoid | Details |
| --- | --- | --- |
| `IX-21` | **Auto-rotating carousels** | No hero carousel that changes slides on its own. People miss the content and lose control; show the most important item, or let people move the carousel themselves with visible controls. |
| `IX-22` | **Disabled buttons without a reason** | A disabled button says why (helper text or a tooltip), or stays enabled and explains what is missing when pressed. |
| `IX-23` | **Essential information only in tooltips** | Tooltips are for hints. Anything needed to complete a task is visible on the page. |
| `IX-24` | **Infinite scroll that hides the footer** | Infinite lists offer "Load more" or pagination when the footer, contact or legal links live below them. |
| `IX-25` | **Custom cursors in working interfaces** | The system cursor stays in product UI and forms. Custom cursors are a style choice for portfolios and experiences only. |
| `IX-26` | **Pop-ups on arrival** | No newsletter, discount or chat pop-up on page load or within the first scroll. Offer it inline or after a clear sign of interest. |
| `IX-30` | **Menus that spill out or hide under content** <sub>HARD RULE</sub> | No dropdown that causes horizontal scrolling, gets cut off by the edge of the window or an `overflow: hidden` parent, or opens underneath a sticky header, a card, a map or a later section because of a stacking context (`transform`, `filter`, `opacity` or `z-index` on a parent). Fix the cause (move it to the top layer), never raise z-index to 9999 by hand (`IX-29`). |
| `IX-32` | **Ghost buttons for the main action** | No outline-only or text-only button for the one thing the page wants people to do, and no link styled exactly like body text. A softer second action may be an outline button; the primary one is filled. Hiding an option (Refuse, Cancel, Unsubscribe) by making it look like plain text is a dark pattern (`PS` rules). |
| `IX-33` | **Browser-drawn controls** <sub>HARD RULE</sub> | Nothing on screen is drawn by the browser. Number arrows, date and colour pickers, select lists, `<datalist>` suggestions, `title` tooltips, file buttons, checkboxes, scrollbars, the textarea grip, validation bubbles and `alert`/`confirm`/`prompt` are all made for the project, from its own tokens and icons. The original input keeps the value and events. No text cursor and no selectable text in buttons, lists and labels. See [recipes/own-controls.md](../../recipes/own-controls.md). |

## Related anti-slop rules

Don'ts from the [Anti-Slop Rulebook](../anti-slop/README.md) that belong to this subject.

| ID | Avoid |
| --- | --- |
| `SL-19` | Untouched component library |
| `SL-34` | A glow that follows the cursor |
| `SL-46` | Broken third-party embeds |
| `SL-48` | Keyboard-unfriendly forms |

## How to check

- Tab through every control and check every state.
- Trigger every overlay: focus moves in, Escape closes, focus returns.

## Sources

- [NN/g: Auto-forwarding carousels](https://www.nngroup.com/articles/auto-forwarding/)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)

---

Previous: [Navigation Rulebook](../navigation/README.md) · Next: [Forms and Checkout Rulebook](../forms/README.md)

<sub>Generated from `rulebook.json` by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>
