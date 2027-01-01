[ProUI](../README.md) · [Open it live](https://denysovski.github.io/ProUI/)

# Live showcase

Every effect of ProUI running on one page: hybrids, navigation, text, buttons, scroll, photos, glass, forms, components, loading, movement and whole pages. It is built from the same files the guides use, so it never shows an older version.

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

## Why it stays fast

- **Nothing plays by itself.** A tile is a still picture over a wireframe. Its demo is loaded when the mouse rests on it, one at a time, and taken away again after the mouse has left. While the page scrolls, nothing starts.
- **Buttons are part of the page** and move only under the mouse too.
- **A demo opens in a window** with the picture first and the demo after the movement. Only transform and opacity move.
- Rows are planned in `build.mjs`, so the grid has no holes.

## The still pictures

`python3 showcase/posters.py` takes them all, `python3 showcase/posters.py my-effect` one. It plays the demo and keeps the fullest calm moment. `still: 1800` in a demo means: do not play, wait 1.8 s, take it; `still: 1500 40%` scrolls down so far first. Take a new one after every change of a demo and commit it.

## Typefaces and code

- `font: Gloock` gives a demo its own headline typeface. The list is in `build.mjs`, the files are in `fonts/`.
- The window shows the prompt and the real HTML, CSS and JavaScript of the demo. The build writes them to `code/`; scripts that only move a demo here (`window.demo`) are left out.

Photos come from Unsplash, the chrome, stone and ice objects were rendered for BrandIt. `showcase/img/credits.json` says who took them; the footer thanks everybody whose photo is really used, and the build stops when a name is missing. In a demo, `@nature-01` is the photo and `@nature-01-s` a small square of it.

`node showcase/build.mjs` builds the site into `_site/` and says which line is missing.
