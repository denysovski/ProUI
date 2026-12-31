[ProUI](../README.md) · [Open it live](https://denysovski.github.io/ProUI/)

# Live showcase

Every effect of ProUI running on one page: navigation, text, buttons, scroll, photos, glass, forms, loading, movement and whole pages. It is built from the same files the guides use, so it never shows an older version.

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
- `page`: shows a ready page of this repository instead.

`node showcase/build.mjs` builds the site into `_site/` and says which line is missing.
