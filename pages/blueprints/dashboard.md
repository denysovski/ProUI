# A dashboard that answers

[Blueprints](README.md) · [Dashboard recipes](../../code/recipes/dashboard.md) · [App kit](../../code/recipes/app-kit/) · [What good dashboards share](../../look/inspiration/dashboards.md) · Rules: `DB`, `IX-07`, `IX-08`

How to order the first screen of an app, and how its buttons, windows and movement behave, so that somebody new understands it in five seconds.

## Start with three questions

Write down what the person wants to know when they open it, in their words. Three, not ten. For invoices: **Who owes me? How much? Since when?** (`DB-30`). For a shop: What sold? What must go out today? What runs out?

Each question gets one place, in that order. What answers none of them goes to another page.

## The order

1. **The answer.** One large number with its unit, its period and a comparison. The only loud card.
2. **What needs me.** Two to five things to do now, each with its button in the row: "Remind", "Send". If there are none, one calm line says so.
3. **How it goes.** One chart, over time.
4. **What was last.** Five rows and a link to all.

On a phone it is the same order in one column. On a wide screen the answer is wider than the rest, and "What needs me" stands beside it, not below the fold.

## One way to build every card

Baymard watched people use dashboards made of cards. The cards worked when all were built alike and failed when some had a picture, some a button and some a link ([Baymard](https://baymard.com/blog/cards-dashboard-layout)). So decide it once (`DB-31`):

- Name top left, one control top right, value, then detail. Always in this order.
- One radius, one padding (20 to 24 px), one gap (12 to 16 px), one line. No shadow on things that do not float.
- Names 14 px in the text colour, details 13 to 14 px in grey. No capitals with letter-spacing (`SL-16`).
- A card you can press looks different from one you can't: arrow, pointer, a change on hover.

## Numbers and charts

- The eye reads **length and position** fastest ([Nielsen Norman Group](https://www.nngroup.com/articles/dashboards-preattentive/)). Bars and lines first. A ring only for two or three parts of one whole.
- Figures of equal width (`tabular-nums`), right-aligned in columns, currency and cents grey.
- The current month is strong, the others pale. What is still to come is hatched (`DB-32`).
- The value under the pointer or finger shows in a label, and the same values exist as text for screen readers.
- State is a word with a colour, never a colour alone: "11 days late".

## Buttons

- **One filled button in a view.** It is the thing people come to do ("New invoice"), always in the same corner.
- The second is outlined or a pale fill. The third is only words. Dangerous ones are quiet until the last step.
- 40 px high in an app, 44 px and more for fingers. In a table row 32 px, with a larger area around it.
- A shade of its own hue from top to bottom, a light line inside at the top edge, 1 px down when pressed. That is all a button needs to feel solid.
- The label is a verb and a thing: "Send invoice". While it works it keeps its width and says so.

## Which window

Take the smallest that does the job. A window that stops people must be worth it ([decision tree in Smashing Magazine](https://www.smashingmagazine.com/2026/03/modal-separate-page-ux-decision-tree/)).

- **Nothing, with Undo:** archive, mark as paid, change a state (`DB-29`).
- **A small panel at the button:** one choice, a filter, a date.
- **A sheet from the side:** look at one row or change it, while the list stays in sight. On a phone it comes from below.
- **A dialog:** a decision that can't be taken back, or up to three fields.
- **A page:** everything longer, everything with a link.

A good dialog: the title is the question ("Delete invoice 2026-014?"), one sentence says what happens, the buttons repeat the verb ("Keep it", "Delete invoice"). Never "OK" and "Cancel", never "Are you sure?". Escape and the ground behind close it, unless something typed would be lost. Never a dialog on a dialog.

## Movement

- **Pressed:** at once, 80 to 120 ms.
- **Panel at a button:** 140 to 180 ms, grows from the button.
- **Sheet and dialog:** in 220 to 280 ms, out 160 to 200 ms. The ground darkens at the same time.
- **A number that changed:** counts only when it really changed, not on every visit (`MO`).
- **A chart:** draws once, under 600 ms, on the first visit of the day.
- One curve for everything: `cubic-bezier(.2, .8, .2, 1)`. Nothing bounces in an app with money in it.
- What leaves the list slides away, and the rows below close the gap. Then people see what happened.

## Colour and gradient at work

- Grey does the work, colour gives the meaning. One accent for "yours" and "now".
- **One card may shine:** the answer. A corner field in the brand's hue (`gradient-field`, `data-still`), dark enough for white words.
- Red is for late money and lost data. Not for "minus 2 %".

## Test it

- Show it to somebody for five seconds. Ask: how much, and what would you do now?
- With no data, with one row, with 300 rows, with a name of 60 letters and a sum of seven digits.
- With the keyboard only. At 390 px. At 200 % zoom. With slow internet.

## Prompt

```text
Redesign the first screen of <app> after pages/blueprints/dashboard.md.
The three questions of <person>: <…>. Answer first and largest, then what needs them with the button in the row,
then one chart, then the last five. Every card built the same way. One filled button.
Undo instead of asking; a dialog only for what can't be undone. One card may have a still corner gradient in <hue>.
Movement under 300 ms, one curve. Check empty, one row, long names, 390 px, keyboard.
```
