[ProUI](../README.md) · [Open it live](https://denysovski.github.io/ProUI/)

# Live showcase

Every effect of ProUI running on one page: hybrids, navigation, text, buttons, scroll, galleries, glass, forms, components, loading, movement and whole pages. It is built from the same files the guides use, so it never shows an older version.

## Add a demo

1. Make one file in `showcase/demos/`, for example `my-effect.html`. Its name becomes the link.
2. Start it with a comment and put the markup under it:

```html
<!--
title: Settle menu
group: Navigation
say: A small bar opens into the whole menu.
fx: settle-menu
size: tall
w: 440
tap: .xfx-settle-bar button | 2400
good: Portfolios and small sites.
-->
<nav class="xfx-settle">…</nav>
```

3. Push to `main`. The page is live in about a minute.

It appears first in its group. To move it, write its name into `showcase/order.txt`.

## What the lines mean

- `title`, `group`, `say`, `good`: the words. The prompt comes from [PROMPTS.md](../motion/effects/fx/PROMPTS.md), or write `prompt` yourself.
- `fx`: the folders in `motion/effects/fx/` it uses. Leave it out when the demo brings its own code.
- `size`: `small`, `normal`, `wide` or `tall`. `w` is the width the demo thinks its window has.
- How it moves by itself in the grid: `tap` presses things, `play` scrolls, `hand` shows a pointer that hovers, presses and drags, `reload` starts it again.
- `use`: other files of this repository it needs, for example `code/recipes/app-kit/app-kit.css`.
- `page`: shows a ready page of this repository instead.

- `big: 1.5`: drawn so much larger in its tile. `sharp: 1`: full pixel density, for letters on a canvas. `knob: top`: the play button stands at the top.

## How the page behaves

- **Everything is made ready behind the loader.** On a computer all demos are loaded first, five at a time, and then sleep: no frames, no timers, no CSS animation (`shell/gate.js`), and `content-visibility` keeps their layout without looking at them. Nothing is loaded while somebody scrolls. Phones and weak computers get three and load the rest on the way, at most five at once.
- **What is on the screen plays, everything else sleeps.** What happens only once, such as a loader or a counting number, waits for its first visitor.
- **Every tile can be tried.** A press or a drag belongs to the demo and it stops moving by itself for a moment. The play button starts it again.
- **A demo that lives from scrolling keeps the wheel**, also at its end, so the page never moves under it. Everywhere else the wheel moves the page, and a movement that began on the page goes on over a demo. On a phone the button `Scroll it yourself` does the same. App bars stand twice: one plays, one is yours.
- **Only the line under a tile opens its window**, with the prompt and the code.
- Rows are planned in `build.mjs`, so the grid has no holes.

## Typefaces and code

- `font: Gloock` gives a demo its own headline typeface. The list is in `build.mjs`, the files are in `fonts/`.
- The window shows the prompt and the real HTML, CSS and JavaScript of the demo. The build writes them to `code/`; scripts that only move a demo here (`window.demo`) are left out.

There are no photographs. In a demo, `@plate-1` to `@plate-12` are plain panels in blue, grey and black from `showcase/img/`.

`node showcase/build.mjs` builds the site into `_site/` and says which line is missing.
