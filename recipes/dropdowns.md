# Dropdowns that always fit

[Recipes](README.md) · [Components Rulebook](../rules/components/README.md) · `IX-09` · `IX-29` · `IX-30`

**Every menu opens fully inside the window and above everything else, on every screen.** Three layers of
safety: the top layer, a position that flips, and a size that never exceeds the window.

## 1. A shared z-index scale

```css
:root {
  --z-base: 0; --z-raised: 10; --z-sticky: 100; --z-header: 200;
  --z-dropdown: 1000; --z-overlay: 1100; --z-modal: 1200; --z-toast: 1300; --z-cover: 1400; /* page covers and preloaders */
}
```

Use only these values. A dropdown that renders in a portal uses `--z-dropdown`; one on the top layer needs none.

## 2. The top layer: popover API (recommended)

```html
<button popovertarget="menu-sort" aria-haspopup="menu" aria-expanded="false" class="dd-trigger">Sort</button>
<div id="menu-sort" popover class="dd-menu" role="menu">
  <button role="menuitem">Newest</button>
  <button role="menuitem">Price, low to high</button>
</div>
```

`popover` puts the menu on the browser's top layer: no parent `overflow`, `transform` or `z-index` can clip or
cover it, Escape and outside clicks close it, and focus returns to the trigger. Supported in all current browsers.

## 3. Position that flips (CSS anchor positioning, with a JS fallback)

```css
.dd-trigger { anchor-name: --dd; }
.dd-menu {
  position: fixed; position-anchor: --dd; inset: auto;
  top: anchor(bottom); left: anchor(left); margin-top: 6px;
  position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;
  /* never larger than the window */
  max-width: min(320px, calc(100vw - 32px));
  max-height: calc(100dvh - 32px);
  overflow-y: auto; overscroll-behavior: contain;
  margin: 6px 0 0; padding: 6px; border: 1px solid var(--line); border-radius: 12px;
  background: var(--surface); box-shadow: 0 12px 32px rgb(0 0 0 / .14);
}
```

Fallback for browsers without anchor positioning (check with `CSS.supports('anchor-name: --a')`):

```js
// Place a fixed-position menu next to its trigger and keep it inside the window.
export function placeMenu(trigger, menu, gap = 6, edge = 16) {
  const t = trigger.getBoundingClientRect(), m = menu.getBoundingClientRect();
  const vw = innerWidth, vh = innerHeight;
  let top = t.bottom + gap;
  if (top + m.height > vh - edge && t.top - gap - m.height > edge) top = t.top - gap - m.height; // flip up
  let left = t.left;
  if (left + m.width > vw - edge) left = t.right - m.width;                                       // align right edge
  left = Math.max(edge, Math.min(left, vw - edge - m.width));                                       // clamp
  top = Math.max(edge, Math.min(top, vh - edge - m.height));
  Object.assign(menu.style, { position: 'fixed', top: `${top}px`, left: `${left}px`, margin: 0 });
}
// Re-place on open, on resize and on scroll of any ancestor.
```

## 4. Bottom sheet on small phones

```css
@media (max-width: 480px) {
  .dd-menu.is-long, .dd-menu[data-sheet] {
    position: fixed; inset: auto 0 0 0; top: auto; left: 0;
    width: 100%; max-width: none; max-height: 70dvh;
    border-radius: 16px 16px 0 0; padding-bottom: max(12px, env(safe-area-inset-bottom));
  }
}
```

## 5. Test list

- 360 px wide, trigger at the right edge and the bottom of the screen: the menu flips and stays inside.
- Inside a card with `overflow: hidden`, inside a transformed parent, under a sticky header: nothing covers it.
- A list of 40 items: it scrolls inside the menu, the page does not scroll behind it.
- Keyboard: Enter or Space opens, arrows move, Escape closes and focus returns to the trigger.
- No horizontal scrollbar appears on the page while the menu is open.
