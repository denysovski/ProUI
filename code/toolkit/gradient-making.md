# Making gradients

[Toolkit](README.md) · [Gradient tools](gradients.md) · [Rules `GR`](../../rules/gradients/README.md) · [Code](../recipes/gradients.md) · [Where to look](../../look/inspiration/sources.md)

How to make a gradient that looks designed, not generated: which kind to use, how to mix the colours, how to
add texture, how to move it, and how to ship it fast. Researched in December 2026 from Backgrounds Supply and
its Gradient Lab, Learn UI Design's gradient and mesh tools, and the gradients on the sites studied in
[details-so.md](../../look/inspiration/site-studies/details-so.md).

## 1. Decide what the gradient is for

- **Separate a section, warm up a plain page**: Kind: a CSS wash: one or two radial gradients from the palette · Made with: CSS (`code/recipes/gradients.md`) · Example: a soft orange light behind a product shot
- **Carry the brand across hero, one feature and the OG image**: Kind: one signature gradient, reused (`GR-02`) · Made with: CSS mesh of layered radials, or one exported image · Example: the same blue-to-ink field in three places
- **A painterly or photographic surface: silk, smoke, chrome, aurora, glass, halftone**: Kind: a picture · Made with: a library (Backgrounds Supply) or a generator (Gradient Lab, ShaderGradient), exported once · Example: a silk background behind a pricing card
- **A living background for one moment**: Kind: an animated shader or a video · Made with: Gradient Lab embed or MP4/WebM, ShaderGradient · Example: a slow mesh behind a launch headline
- **Text or a border that glows**: Kind: usually nothing · Made with: (`SL-28`)

If none of the jobs fits, use the plain background (`GR-01`, `GR-02`).

## 2. Mix colours without a grey middle

- **The grey dead zone.** A straight line between two far-apart hues (orange and blue, pink and green) in sRGB
  passes through grey or mud in the middle. Fix it one of three ways (`GR-18`):
  1. Mix in a perceptual space: `linear-gradient(in oklch, …)` or `in oklab`. OKLCH keeps chroma, OKLab is
     the safe neutral choice when OKLCH bends hue too far.
  2. Add a middle stop with real chroma (orange → pink → blue instead of orange → blue).
  3. Go the long way round the wheel: `in oklch longer hue` when the short path crosses grey.
- **Perceptual spaces band less.** LCH, OKLCH, OKHSV and OKHSL change lightness evenly, so you see fewer
  light and dark stripes. HSL is not perceptual: it gives a bright spike in pinks and cyans.
- **Few stops.** Two or three, rarely four (`GR-06`). More stops do not make it richer, they make it busier.
- **Ease the stops.** A gradient eased like a curve (more steps near the ends, fewer in the middle) looks
  smoother than evenly spaced stops; generators call it easing, bias or sharpness.
- **Move the centre off the canvas.** A radial centred in a corner (`at 100% 0%`) or a conic centred just
  outside the frame spreads the colour across the whole surface and hides the seam.

```css
/* a warm signature field: two lights from the palette, mixed in OKLCH */
.hero {
  background:
    radial-gradient(60% 80% at 100% 0%, oklch(78% 0.16 55 / .9), transparent 70%),
    radial-gradient(70% 90% at 0% 100%, oklch(62% 0.19 25 / .8), transparent 70%),
    var(--bg);
}
/* a long-hue sweep that never turns grey */
.band { background: linear-gradient(90deg in oklch longer hue, oklch(70% .17 40), oklch(65% .15 260)); }
```

## 3. Mesh gradients

A mesh is several soft colour blobs blended together. On the web, build it from 3–5 layered radial gradients
(`GR-07`), each with its own size and position, on a dark or light base. Rules that hold across the studied
sites:

- One dominant colour (about 60 % of the area), one supporting, one small hot spot. Equal blobs look like a
  screensaver.
- Keep the area behind the headline calm: put the hot spot away from the text, or under the visual.
- On dark pages, let the blobs fall to near-black at the edges; on light pages, fade to the paper colour,
  never to pure white.
- Vary the mesh per product or feature by swapping the hue and keeping the shape; it reads as a family.

## 4. Glow behind ribbed glass

The gradient most asked for at the end of 2026: a blurred light seen through a sheet of ribbed glass. After a tutorial by lusi.uxui, checked on [Pelmatech](../../look/inspiration/site-studies/pelmatech.md). By hand, in Figma:

1. A frame in a very dark shade of the hue (`#2b1000` for orange).
2. A thick pencil squiggle, stroke about 100, round ends, in the vivid colour (`#ff4b00`).
3. Three copies, each a little higher and lighter (`#fd773c`, then towards yellow). **The order dark, vivid, light is what makes it glow.**
4. Select all, layer blur, until no edge is left.
5. A rectangle over everything, light grey at 20 %, with a glass effect: refraction 100, depth 100, frost 4.
6. Pattern refraction on it: lenticular, strength 50, softness 0, a little dispersion (4 %), angle 0° for upright ribs.

**On the web it is ready:** [ribbed-glass](../../motion/effects/fx/ribbed-glass/) draws it live from five colours, field first, core last. [gradient-studio.html](gradient-studio.html) is the same with sliders: move the glow, take a PNG in the size of a post, a slide or a share picture, or copy the HTML.

- **The core is under a tenth of the area** and away from the headline. Text sits on the dark side, with the field's own colour rising from below (`GR-09`).
- **Ribs 20 to 30 px wide.** Thinner flickers when it moves, wider looks like a blind. On phones they keep their width, so there are fewer.
- **One per page,** twice at most when the end repeats the beginning. Never behind paragraphs.
- Other materials with the same five colours: no ribs and more blur for silk, `data-lens="0"` for a plain glow, ribs of 60 px for a folded curtain.

## 5. Nine gradients, drawn by the graphics card

[gradient-field](../../motion/effects/fx/gradient-field/) draws all of them from three to five colours. It mixes in OKLab, so there is no grey between far colours, and adds a trace of noise, so there are no bands. See them side by side in [glass-demo.html](../../motion/effects/fx/glass-demo.html#fields). Every one can be a still picture (`data-still`, or `xfxField(el).png(1600, 1000)`), which is the right choice for most pages.

- **mesh** · colours that flow into each other. App backgrounds, a hero with a product. One colour owns 60 %, the light one stays small. `#3a2fc0 #7a63f2 #cdb8ff #ffe3d4 #ff8f6b`
- **beam** · a cone of light from above. A launch, a dark widget. The thing it falls on stands in it, words beside it. `#020409 #0a2b66 #2f8df0 #c8ecff`
- **corner** · one light from one corner over nearly black, with visible grain. A card with one number. The number stands in the opposite corner. `#050312 #0d0a5c #2a1ad8 #8a3ff0`
- **silk** · folds like cloth. Beauty, fashion, calm products. Colours of one family only. `#1a0b12 #6a1d38 #d8637a #ffd6cf`
- **aurora** · curtains of light over a dark sky. Night, music, sleep. Never behind small text. `#04070f #0b3b4a #28b89a #d6ffd0`
- **orb** · one glowing ball with a rim. An assistant, one thing in the middle. Alone on the screen. `#0a0a12 #2b1f7a #7a5cff #ffc6e8 #ffffff`
- **horizon** · the edge of a planet at sunrise. The end of a page, a sign-in. Words above it, a button on the dark ground. `#04050a #18245e #4f7dff #ffd9b0 #ffffff`
- **smoke** · dark, with colour somewhere inside. The best ground for glass, because there is something to bend. `#0c0a10 #45235c #b0528e #f0a060`
- **dawn** · a wide sky from one colour to another. Friendly apps, travel, money. Dark words in the light half, white ones at the top. `#2836b0 #8f86ea #f4d3dc #ff9a86`

```html
<div class="xfx-field" data-xfx-field="dawn" data-colors="#2836b0 #8f86ea #f4d3dc #ff9a86" data-seed="3" data-still></div>
```

**Pick the kind by what stands on it.** One number: corner. A product: beam or mesh. A panel of glass: smoke. A form: horizon, below it. A whole phone screen: dawn. A table: none.

**Build the colours from one.** Take the brand colour as the vivid one. The ground is the same hue at 8 to 14 % lightness with a third of the chroma. The light one is 88 to 94 % light, 20 to 40° further along the wheel, towards yellow for warm and towards cyan for cold colours. A far colour (blue and orange) needs a pale one between them, never a direct step.

**What the good ones share** (from [eleven shots](../../look/inspiration/site-studies/eleven-shots.md)):

- The light comes from one side, and it is the same side in the whole picture (`GR-24`).
- Colour covers the smaller part. The rest is calm, dark or white.
- The darkest colour is never pure black. It has the hue of the light.
- In an interface the gradient sits in **one** place: the top panel, one card, the main button. Data never sits on it.
- A small gradient on a button runs from top to bottom, 6 to 10 % in lightness, same hue. A button from violet to pink is a cliché (`SL-01`).
- A chart line or arc may run from dark to vivid. The strong end is where today is.

## 6. Texture: grain, dither, halftone

- **Grain** makes a flat wash feel printed and hides banding. Keep it fine: about 2–4 % opacity at 1×
  (`GR-08`). Add it as a tiny tiled noise image or an SVG `feTurbulence` layer with `mix-blend-mode: overlay`,
  not baked heavily into a big PNG.
- **Ordered dither** is the cleanest fix for banding on large dark gradients and gives a crisp digital look.
- **Halftone** (dots that grow with the shade) suits poster, retro and print brands; keep the dots big enough
  to read as a pattern, not as noise.
- **Vignette** (a slight darkening at the edges) focuses the middle; one per page at most.

## 7. Pictures: libraries and generators

**Backgrounds Supply** is a paid library of about 2,500 backgrounds in some 70 collections (gradients, mesh,
grain, chrome, halftone, blur, aurora, glass, silk, smoke, plasma, ASCII, animated MP4s). Files are 16:9,
mostly about 3K and some 4K PNG, with commercial use for client work and websites allowed and resale as a
standalone product not allowed. It also has an AI generator that makes more in a collection's style.

**Gradient Lab** (by Backgrounds Supply) is a free browser editor for animated shader gradients:

- 70-plus looks (mesh, bands, glass, halftone, smoke, aurora, plasma, rays, prism, caustics, marble, waves,
  iridescent, light leak, thermal and more) and about 200 presets.
- Controls worth knowing because they name the craft: colour count and positions with **bias** and
  **sharpness**; the **blend space** (sRGB, linear, OKLab, OKLCH); **noise scale** and **softness** for the
  shape; **warp** and **flow speed** for motion; **brightness, contrast, saturation**; **grain**, an **ACES**
  tone curve, **exposure**, **vignette** and **ordered dither**.
- Exports a PNG, an MP4 or WebM up to 4K and 30 s, or a live iframe embed. Settings live in the URL, so a
  gradient can be shared and reproduced.

How to use them in a build:

1. Choose the look by the brand's material: silk and glass for beauty and wellness, chrome for tech and music,
   grain and halftone for print and food, aurora and mesh for software, smoke for film.
2. Recolour to the palette (pick the colours from the palette tokens, set the blend to OKLCH).
3. Export once at the displayed size. Convert PNG to AVIF or WebP (`GR-13`); a 3K hero PNG of 4 MB becomes
   about 200–400 KB.
4. Crop a 4:5 or 9:16 version for phones and serve it with `<picture>` (`GR-21`).
5. Check the headline contrast over the lightest and darkest point (`GR-09`).

## 8. Moving gradients

- An animated gradient is video: a still poster first, paused when off screen and in background tabs, a still
  for `prefers-reduced-motion` and on low-power devices (`GR-20`).
- Slow: one loop takes 12–30 seconds. A gradient that visibly shifts every second is a screensaver.
- Choose the cheapest form that looks the same: an MP4/WebM loop (about 1–3 MB for 10 s at 1080p) is cheaper
  than a live WebGL shader on phones; an iframe embed is easiest but loads a script and a canvas you do not
  control. A CSS `@property` animation of two radial positions is the lightest of all.
- Never behind body text (`EF-14`); behind a short headline only if the contrast holds at every frame.

```css
/* the lightest moving gradient: animate a registered custom property */
@property --gx { syntax: '<percentage>'; inherits: false; initial-value: 20%; }
.live { background: radial-gradient(60% 70% at var(--gx) 30%, oklch(75% .15 50), transparent 70%), var(--bg);
        animation: drift 24s ease-in-out infinite alternate; }
@keyframes drift { to { --gx: 80%; } }
@media (prefers-reduced-motion: reduce) { .live { animation: none; } }
```

## 9. Checklist

- The gradient has a job and the site has one signature gradient (`GR-01`, `GR-02`).
- Colours come from the palette and are mixed in OKLCH or OKLab, no grey middle (`GR-04`, `GR-18`).
- No visible banding on a large dark screen (grain or dither) (`GR-08`).
- Text passes contrast over every part it sits on (`GR-09`).
- Pictures are AVIF/WebP at the displayed size with a phone crop (`GR-13`, `GR-21`).
- Moving gradients have a poster, pause off screen and stop for reduced motion (`GR-20`).
- A dark variant exists if the site has a dark theme (`GR-10`).
