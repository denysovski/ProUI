[ProUI](../README.md) · [Open it live](https://denysovski.github.io/ProUI/)

# Live showcase

Every effect of ProUI running on one page: hybrids, navigation, text, buttons, scroll, galleries, glass, forms, components, loading and movement. It is built from the same files the guides use, so it never shows an older version.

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

- `z: 1.5`: drawn so much larger in its tile. `rect: 1`: it places something by the position in the window. `sharp: 1`: full pixel density, for letters on a canvas. `knob: top`: the play button stands at the top.

## How the page behaves

- **A tile is an empty box until it is on the screen.** Then its demo is put straight into the page, without an iframe, and once it is well away again it is taken out with all its timers and listeners (`shell/mount.js`). Two to four live at a time, so the page costs the same with ten demos or with a hundred. No loader, no script between the wheel and the scrolling.
- **Two requests and the typefaces.** The build puts all styles into the page and all scripts into `app.js`. Prompts and code are loaded when a window opens. One number (`{{v}}`) stands on everything; a page held from an older version fetches itself again.
- **Weak devices get less.** When a third of the frames come late while scrolling, `.lite` switches off the movement around the demos and lets one live at a time. With data saving on, nothing is loaded ahead.
- **How a demo becomes a piece of the page:** the build writes `m/<name>.js` with its HTML, CSS and script. They run in a shadow root. `vh` and `vw` become the size of the tile, `document` and `window` are the tile, and `backdrop-filter` is left out.
- **Lenis moves the wheel** (`vendor/lenis.min.js`, MIT): one instance for the page and, through `allowNestedScroll: 'smooth'`, for everything that scrolls in a demo. It is off for fingers, for `.lite` and for reduced motion. To scroll from code use `goTo`, never `scrollTo`, otherwise a wheel that is still running out pulls the page back.
- **Only simple things play here.** A demo with `off:` at the top (gradients, shaders, page transitions, goo) stays in the repository but not on the page.
- **Every tile can be tried.** A press or a drag belongs to the demo and it stops moving by itself for a moment. The play button starts it again.
- **A demo that lives from scrolling keeps the wheel**, also at its end. On a phone the button `Scroll it yourself` does the same. App bars stand twice: one plays, one is yours.
- **Only the line under a tile opens its window**, with the prompt and the code.
- Rows are planned in `build.mjs`, so the grid has no holes.

## Typefaces and code

- `font: Gloock` gives a demo its own headline typeface. The list is in `build.mjs`, the files are in `fonts/`.
- The window shows the prompt and the real HTML, CSS and JavaScript of the demo. The build writes them to `code/`; scripts that only move a demo here (`window.demo`) are left out.

There are no photographs. In a demo, `@plate-1` to `@plate-12` are plain panels in blue, grey and black from `showcase/img/`.

`node showcase/build.mjs` builds the site into `_site/` and says which line is missing.
