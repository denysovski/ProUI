# Making real glass

[Toolkit](README.md) · [Gradients](gradient-making.md) · [Eleven shots, studied](../../look/inspiration/site-studies/eleven-shots.md) · Rules: `GR-25`, `GR-26`, `SL-04`

A blurred white rectangle is not glass. It is frost. This page says what glass does to light, how to draw each part of it, and which technology to pick. **Open [glass-demo.html](../../motion/effects/fx/glass-demo.html) first**: a room with glass panels, a ball you can drag, a bar over a scrolling page.

## What glass does

Six things, in the order in which people notice them.

1. **The edge catches light.** A thin line that is bright where the light comes from, a little less bright exactly opposite, and almost gone in between. A border of the same strength all the way round is what gives cheap glass away.
2. **The rim bends the picture.** Glass has a rounded edge. There the light changes direction, so a line behind the panel jumps, stretches or turns over in the last 15 to 30 px. In the middle the glass is flat and the picture stays where it is.
3. **The rim splits colours.** Blue bends more than red. You see it as a thin coloured fringe on hard edges, and only at the rim. More than a hint looks like a broken printer.
4. **It takes the colour of the room.** Glass over an orange window is orange. The tint only makes it a little lighter or darker (`GR-26`).
5. **It may be frosted.** Blur is a choice, not the effect. Little blur for a control you look through, more for a panel you read from.
6. **It has weight.** A soft shadow, low and wide, and a trace of light inside along the lower rim.

## Which technology

- **Glass over a picture you know** (photo, film, gradient field): **WebGL**. The effect gets the picture, bends it with the real law and draws all glasses at once. It works in every browser. In [real-glass](../../motion/effects/fx/real-glass/): `data-xfx-scene`.
- **Glass over a living page** (a bar over scrolling text): **an SVG filter in `backdrop-filter`**. A small map says for every point how far the picture moves. Only Chromium browsers run it, so others get the frosted version. In real-glass: `data-lens="page"`.
- **Everything else, and always as the start: CSS.** `backdrop-filter: blur() saturate()`, a tint, a light edge from a `conic-gradient` cut out with a mask, two inner shadows. Often this is enough.

Not worth it: a photo of the page taken by a script and bent in WebGL. It is late when the page moves, and it breaks with video and fonts.

## The numbers that work

- **Control you look through** (bottom bar, play button): blur 2 to 5 px, tint 6 to 12 %, rim 18 to 24 px, thickness 30 to 40.
- **Panel with words:** blur 7 to 12 px, dark tint 30 to 40 % or light tint 45 to 60 %, rim 18 to 22 px.
- **Ball or loupe:** no blur, rim about three quarters of the radius, thickness 20 to 28. More thickness turns the picture inside out.
- **Colour split:** .3 to .6. **Saturation** of the CSS version: 1.4 to 1.6.
- **Radius:** at least the width of the rim, or the corners look folded. A glass inside a glass has the outer radius minus the padding.
- **Light:** one direction for the whole page (`--lens-light`), the same as in the picture behind.

```html
<section data-xfx-scene>
  <img data-source src="room.avif" alt="">
  <div class="xfx-lens is-dark" data-lens data-bezel="20" data-thick="34" style="--lens-blur:8px">
    <p>Living room</p><p>21.5°</p>
  </div>
</section>
<nav class="xfx-lens is-dark" data-lens="page">…</nav>
```

## How the bending is calculated

For your own shader. For every point: distance to the edge of a rounded box (`d`), then the height of the rim there, a curve from 0 at the edge to 1 where the flat part begins. Its slope gives the angle of the surface. `sin(t) = sin(i) / 1.5` is the law of refraction for glass. The ray then crosses the thickness of the glass, and where it lands is the point of the picture you draw. Do it three times with slightly different numbers and take red, green and blue from each: that is the coloured fringe.

A curve that is flat for long and falls late gives a thin sharp rim. A round one gives a drop. `1 - k^2.6` lies between and looks like a phone's controls.

## Where it belongs

Apple's own guidance keeps the material in the layer of controls and navigation that floats above the content, asks for few custom uses, and keeps the clear kind for rich pictures ([Materials](https://developer.apple.com/design/human-interface-guidelines/materials), [Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass)). Nielsen Norman Group warns about contrast first ([Glassmorphism](https://www.nngroup.com/articles/glassmorphism/)). For the web that means:

- **Yes:** a bar, a tab bar, a player, a small panel on a photo, one card on a hero, a switch while it is touched.
- **No:** tables, forms, articles, every card of a dashboard, glass on glass, glass on plain white. With nothing behind there is nothing to bend (`GR-25`).
- **At most three glasses in one view.** The demo has more, because it is a demo.

## Words on glass

- Measure against the lightest and the darkest point behind, not the average. The picture scrolls, so take the worst case (`GR-09`).
- White words: tint `rgb(14 14 18 / .34)` or darker. Dark words: at least 46 % white.
- If it fails, add tint first, then blur. A text shadow is the last resort.
- Small grey words do not work on glass. Use size and weight for the order, not a paler colour.

## Speed and safety

- One canvas for the whole scene, up to twelve glasses. It draws when something changes, not all the time, and stops off screen.
- On phones keep one blurred glass per view. Never animate the blur; move or fade the panel.
- The page version draws its map once for each size. Give the bar a fixed size.
- `prefers-reduced-transparency`: a solid panel. `prefers-contrast`: a strong tint. Both are in the CSS.
- No WebGL: the frosted version stays, because it was there from the start.

## Mistakes that give it away

- The same white border all round.
- Blur of 40 px: the picture is gone, a grey sheet stays.
- A strong rainbow.
- White glass on a white page.
- A black hard shadow. Glass lets light through, so its shadow is pale.
- A light that comes from the left on one card and from the right on the next.
- A shine that runs across every few seconds.

## Prompt

```text
Put <the player / the booking panel / the bottom bar> on real glass over <photo, film or gradient field>,
with motion/effects/fx/real-glass (read code/toolkit/glass.md first).
Light comes from <top left>, the same as in the picture. Flat and readable in the middle, bent only in the last 20 px,
a hint of colour at the rim. Tint so dark that white words pass 4.5:1 at the lightest spot.
Nothing else on the page is glass. Test in Chrome, Safari and Firefox, with reduced transparency, and at 390 px.
```
