[Blueprints](README.md) · [App kit](../../code/recipes/app-kit/) · [Saas UI study](../../look/references/saas-ui.md) · [Dashboards Rulebook](../../rules/dashboards/README.md)

# Which part for which job, in a web app

An app is made of about forty parts. Most mistakes are the right part in the wrong place: a dialog where a panel belongs, a toast for something that must not be missed. Look up the job, take the part. Learned from [Saas UI](https://saas-ui.dev) and the apps it is modelled on. Those marked **kit** are ready in the [app kit](../../code/recipes/app-kit/).

## The frame

- **Every screen:** the *shell* (**kit**): menu left, page right. The page does not scroll, its parts do.
- **Five or more places to go:** a *sidebar* (**kit**), 220 to 320 px, groups with small headings, places 28 to 32 px high, the account at the bottom. It hides with one button and becomes a drawer on phones.
- **Two to five places on a phone:** a *bottom bar* ([app navigation](../../motion/effects/fx/app-nav/)).
- **The head of a page** (**kit**): title left, one filled button right. Second row: filters and view, smaller.
- **A list and its detail:** a *split page* (**kit**): the list stays, the detail opens beside it. On a phone it slides over with a way back.
- **Help, notes, activity beside the work:** an *aside* on the right that can be closed.
- **Getting anywhere by typing:** a *command palette* (**kit**) on Ctrl or Cmd + K, with places, actions and records in one list.

## Lists of things

- **Compare many rows by their values:** a *table* (**kit**). Numbers right and in even digits, the name is the button that opens the row.
- **Rows with a picture and two lines:** a *list*. Cards only when the picture decides.
- **Work that moves through stages:** a *board*. With a list view beside it, and moving by keyboard.
- **Folders in folders:** a *tree*. More than three levels means the structure is wrong.
- **What happened and when:** a *timeline* (**kit**, in the detail).
- **Narrowing a list:** *filter chips* (**kit**): `Status` `is any of` `2 statuses` `×`. Each part is a button. The filter is in the address, so the view can be sent and saved.
- **Doing something with several rows:** an *action bar* (**kit**) at the bottom, "3 selected", at most four actions.
- **Nothing there:** an *empty state* (**kit**). Three different ones: never had any, nothing matches, no permission.
- **More than about 200 rows:** pages or loading on the way down, and draw only the rows in view.

## Changing things

- **On or off, valid at once:** a *switch* (**kit**). In a form with Save: a *checkbox*.
- **One of two to five:** *segments* (**kit**) or radio buttons, all visible. **One of six to fifteen:** a select. **One of more:** a select with search.
- **Several of many:** a field with chips and search.
- **A number in a known range where feeling matters:** a slider with the number beside it. **An exact number:** a field with own arrows.
- **One short text in place:** click to edit, Enter saves, Escape returns.
- **One to three fields:** a *dialog*. **More, or while looking at the page behind:** a *side panel*. **A whole process:** its own page with *steps*.
- **Settings:** rows with a name and the value it has now left, the control right (**kit**). The whole page, what belongs on it and what needs the password again: [settings.md](settings.md), ready in [settings.html](../../code/recipes/app-kit/settings.html).
- **The person's own account** (email, receipts, devices, leaving): the same page, reached from their name or picture.

## Saying things

- **"It worked", and it can be undone:** a *toast* (**kit**) with Undo. At most three, one place, it waits while the pointer is on it.
- **A field is wrong:** under the field, in words that say how to fix it. Never a toast.
- **The whole page has a problem:** a *banner* at the top of the content that stays.
- **Before something that cannot be undone:** a *question* (**kit**) whose button says the verb: "Delete 5". Can it be undone? Then don't ask, offer Undo.
- **It takes time:** under a second nothing; up to ten seconds the button or a skeleton; longer a progress with a number, and people can leave.
- **A term nobody knows:** a small question mark that opens on tap, not only on hover.
- **State of a thing:** a *tag* (**kit**) with a word, never only a colour.

## Numbers

- **One number and its direction:** a *stat* (**kit**) with a small line and a sentence that says compared to what.
- **A course in time:** a line. **Comparing kinds:** bars, sorted. **Parts of a whole:** one bar in pieces, up to five. **Exact values:** a table. A pie only for two or three parts.

## Sizes that work

- **Control heights:** 24, 28, 32, 40, 48 px. 32 is the app's normal, 28 in bars, 40 to 44 for fingers.
- **Text:** 14 px in the app, 13 px in tables' heads and bars, 12 px for hints, 16 px in fields on phones.
- **Corners:** 6 to 8 px on controls, 10 px on panels, 14 px on dialogs. The inner one is smaller than the outer one.
- **Time:** 50 ms for a menu, 150 ms for colour, 200 ms to open a dialog and 100 ms to close it, 400 ms for the sidebar.
- **Layers:** content 1, sticky head 10, drawer 30; menus, dialogs and toasts in the browser's top layer.

## A prompt

```text
Build the <customers> area of <app> with the ProUI app kit (code/recipes/app-kit/).
Two seeds: base <grey with a tint of the brand>, accent <brand colour>. Everything else follows from them.
Sidebar with <places>, a page with <columns>, filters by <fields> kept in the address, a detail beside the list,
an action bar with <actions>, Undo instead of a question where it can be undone.
All states: first use, no match, loading, error, no permission, 1 row, 1000 rows, a name of 60 characters.
```
