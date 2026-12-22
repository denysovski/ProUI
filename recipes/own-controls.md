[Back to recipes](README.md)

# Own controls (`IX-33`)

The browser gives the behaviour, the project draws the look. Every recipe keeps the original `<input>` or `<select>`
in the page: it holds the value, sends `input` and `change`, and goes into the form.

## What to replace

| The browser draws | Make instead |
| --- | --- |
| arrows in `type="number"` | two buttons with your chevron |
| calendar of `type="date"` | a text field and your calendar |
| `type="color"` | shade field, hue bar, hex field, ready colours |
| open `<select>` | a listbox; a search line above 24 options |
| `<datalist>` | a listbox under the field |
| `title="…"` | `data-tip` and one shared bubble |
| "Choose file" | a label styled as a button, the input hidden inside |
| checkbox, radio, range | `appearance: none` and your own drawing |
| textarea grip | `resize: none; field-sizing: content` with a max height |
| scrollbar | your own thumb, drawn by script over the content: `::-webkit-scrollbar` does not exist in Firefox, where Windows shows arrows. Hide the native one with `scrollbar-width: none` only after the script has started. It takes no width, so panels never jump when they start to scroll |
| validation bubbles | `novalidate` and your own messages |
| `alert`, `confirm`, `prompt` | your dialog |

## No text cursor where nothing can be typed

```css
html { caret-color: transparent; }
input, textarea { caret-color: var(--accent); }
button, [role="listbox"], [role="listbox"] *, label > span { user-select: none; }
button, button *, [role="option"], [role="option"] * { cursor: pointer; }
```

## The visible part follows the input

Scripts set `input.value` too, so listen to the property, not only to events:

```js
const VALUE = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
const follow = (input, sync) => Object.defineProperty(input, 'value', {
  configurable: true,
  get() { return VALUE.get.call(this); },
  set(v) { VALUE.set.call(this, v); sync(); },
});
const fire = (el) => ['input', 'change'].forEach((n) => el.dispatchEvent(new Event(n, { bubbles: true })));
```

## Number arrows

```css
input[type="number"] { appearance: textfield; }
input[type="number"]::-webkit-inner-spin-button, input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
```

```js
function stepper(input, up, down) {
  const step = (d) => {
    const lo = input.min === '' ? -Infinity : +input.min, hi = input.max === '' ? Infinity : +input.max;
    const v = Math.min(hi, Math.max(lo, (+input.value || 0) + d * (+input.step || 1)));
    if (String(v) !== input.value) { input.value = v; fire(input); }
  };
  let timer;
  const stop = () => clearTimeout(timer);
  [[up, 1], [down, -1]].forEach(([b, d]) => {
    // held down, it keeps counting
    b.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      e.preventDefault(); step(d); stop();
      const again = (wait) => { timer = setTimeout(() => { step(d); again(60); }, wait); };
      again(420);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((n) => b.addEventListener(n, stop));
    b.addEventListener('click', (e) => { if (e.detail === 0) step(d); }); // keyboard and screen readers
  });
}
```

## Calendar

- The date can still be typed; the button opens the calendar. The value stays ISO in a hidden input.
- Days are buttons in a 7-column grid, one of them with `tabindex="0"`. Arrows move by a day and a week, Page Up and
  Page Down by a month, with Shift by a year, Enter picks, Escape closes and returns the focus.
- Month and weekday names come from `Intl.DateTimeFormat`; the week starts as people in that country expect.
- Today has a ring, the chosen day a fill; "Today" and "Clear" sit below.

## Every popover

Placed by `IX-29`: inside the window, flipped when there is no room, following its field on scroll, closed on Escape,
outside press and resize, with the focus back on the control.

## Windows (`<dialog>`)

One function opens every window. The close button, Escape and a click beside it all play the same closing animation,
then `close()` and `remove()`. Lists, calendars and tooltips opened inside a window are appended to that `<dialog>`;
in `<body>` they would stay underneath it.

## Check

Click every control with a mouse, use every one with the keyboard only, look at them on a phone, and run
`node scripts/proui-scan.mjs <dir>`: each `IX-33` finding is either replaced or enhanced by a script.
