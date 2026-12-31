[Motion](../README.md) · [Rules `MO`](../../rules/motion/README.md) · [Demo](demo.html) · [Live](https://denysovski.github.io/ProUI/#easing-curves) · [`ease.css`](ease.css) · [`ease.js`](ease.js)

# Easing: the Settle model

**Fast at first, softly at the end, and never everything at once.** Every new project moves this way unless its brand already has its own (`MO-43`, HARD RULE).

Studied frame by frame from two videos of December 2026: a menu by kopp, whose small bar opens into a whole panel, and Aricons, where one icon flows into another. The code is new and was tried in a browser.

## The three parts

1. **Lead.** The shape starts with one side only. A bar gets wider.
2. **Follow.** The other side starts **one beat later** with a curve of its own. The bar gets taller. The beat is about 18 % of the movement: 120 ms in 650.
3. **Land.** The contents come last, 60 ms apart, on a long soft curve. They can be read after a third of their time; the rest is only the landing.

Closing is the way back: contents go at once, then the height, then the width, in **about half the time**.

## The curves

- `--ease-lead` `cubic-bezier(.2, 0, 0, 1)`: the first side, and everything that changes place. Half way after 20 % of the time, 90 % after 54 %.
- `--ease-follow` `cubic-bezier(.3, .65, .05, 1)`: the second side. 90 % after 41 %, so it catches up with the first.
- `--ease-land` `cubic-bezier(.19, 1, .22, 1)`: contents and every entrance. Half way after 11 %, 90 % after 31 %.
- `--ease-leave` `cubic-bezier(.4, 0, .2, 1)`: everything that goes away.
- `--ease-spring`: icons, switches and things let go by a finger. A spring that never swings past its goal.

The browser's own `ease` has done 9 % of the way after a tenth of the time; `--ease-land` has done 48 %. That is the difference people call "premium": it answers at once and stops without a bump.

## The tempo

How often something is seen decides how long it takes (`MO-41`).

- `--t-tap` 120 ms: pressed, hover
- `--t-quick` 200 ms: menus, tooltips, tabs
- `--t-move` 380 ms: dialogs, sheets, accordions
- `--t-signature` 650 ms: one movement on a website that people remember. One.
- `--t-land` 1000 ms: contents after a signature
- `--t-out` 300 ms: closing

In a dashboard or a tool put `data-tempo="app"` on `<html>`: the same curves, everything under 420 ms.

## Put it into a project

1. Copy `ease.css` into the project and load it before the other styles. For GSAP, Motion or canvas copy `ease.js` too.
2. Use only the names. No other `cubic-bezier`, no `ease`, no `transition: all` (`MO-47`).
3. The effects in `motion/effects/fx/` read the same names, so they join by themselves.
4. The brand has its own curves? Put them into the names and keep the rhythm.

```css
.sheet { transition: transform var(--t-out) var(--ease-leave); }
.sheet.is-open { transition: transform var(--t-move) var(--ease-lead); }
```

```html
<div class="land is-open"><h2>Your order</h2><p>Two shirts</p><a href="/orders">All orders</a></div>
```

```js
import { settle, css, fn, tempo } from './ease.js';
settle(panel, { width: ['240px', '480px'], height: ['56px', '560px'] });              // lead, then follow
gsap.to('.card', { y: 0, duration: tempo.move / 1000, ease: fn('land') });            // GSAP
card.animate({ opacity: [0, 1] }, { duration: tempo.quick, easing: css('land') });    // browser
```

## Two sides without a stutter

`width` and `height` lay the page out again on every frame. For a big panel give it its final size and uncover it with `clip-path`, driven by two registered properties, each with its own curve. That is how the ready menu does it:

- [`settle-menu`](../effects/fx/settle-menu/): the bar that opens into the whole menu
- [`icon-morph`](../effects/fx/icon-morph/): one icon flows into another; three choices: this icon, that icon, this feel

`settle()` on `width` and `height` is fine for one small box that opens once (`MO-37`).

## What the menu video says about design

Nine steps, and only the eighth moves. Before you animate a generated menu: take away the label above it, the subtitles, the badge, the second button and the icons; make the bar and the panel one thing; a typeface with character, links at 44 px; much more room; 32 px corners; dark frosted glass. When one link is pointed at, the others step back.

## Check it

- Record the movement and go through it frame by frame. The second side starts later, the contents last, nothing overshoots.
- Click again half way: it turns round from where it is, without a jump.
- Slow the processor four times: still smooth.
- Reduced motion on: everything is simply there. `ease.css` does that for all names.
- `node <proui>/scripts/proui-scan.mjs src` names curves that are not from the model.

## Prompt

```text
Use the ProUI Settle model (motion/easing/README.md). Copy ease.css and use only its names.
<The menu> opens from <the bar>: width first with --ease-lead, height 120 ms later with --ease-follow,
then the links with --ease-land, 60 ms apart. It closes in 300 ms in the opposite order and can be
turned round half way. No width or height animation on big panels, uncover them with clip-path.
```
