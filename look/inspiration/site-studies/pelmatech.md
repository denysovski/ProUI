[Site studies](README.md) · [Ribbed glass](../../../motion/effects/fx/ribbed-glass/) · [Template](../../../pages/landing/templates/health.html) · [Making gradients](../../../code/toolkit/gradient-making.md)

# Pelmatech: a glow behind ribbed glass

One hero for a health app, "Your Personal Health Companion", saved from a picture in December 2026. Medical sites are white and blue; this one is hot. Ready to use as [health.html](../../../pages/landing/templates/health.html) (an invented brand) and as the effect [ribbed-glass](../../../motion/effects/fx/ribbed-glass/).

## The idea

A person in front of a glowing light, seen through ribbed glass. You feel warmth and a body, and you see no stock photo of a runner. **One picture carries everything; the rest is white, small and out of the way.**

## Colours, read from the picture

- `#210204` nearly black red, the figure and the edges
- `#6f0008` to `#7d0a10` the field, about half of the area
- `#c70617` to `#d11d24` red in the light
- `#e2511e` to `#f0642b` the edge of the glow, a thin zone
- `#fcb029` to `#fcc21e` the core, under a tenth of the area
- White for text and one button

Dark, red, orange, yellow in this order is the order of glowing metal, so the eye believes it. The core is small. Twice as much yellow and it is a sunset poster.

## Layout, at 1440 px

- **Top:** logo left, a frosted bar with four places in the middle, a white square button and the menu right.
- **Right, under the bar:** a frosted card with real information: the address and two classes with day, level and times. It says "this exists and you can come" before a word of advertising.
- **Bottom left:** the headline, two lines, light weight, tight, about 7 % of the width. Under it two short lines.
- **Bottom right, on the same line:** one white button and one text link.
- **Lowest row:** five short facts with thin icons, evenly spread. No boxes.
- The middle stays empty. The light needs the room.

## Why the type works on such a picture

It sits where the picture is darkest, the glow is above and to the right of it. Weight 400 is enough because the size is large and the field dark. Small text gets a calm area under it: a gradient of the field's own colour from below, never a black box.

## Details

- Glass is the field's red at about 40 % with a strong blur and a light hairline, so it belongs to the picture. Grey glass on red looks dirty.
- Corners go from round to less round: button and bar 16 to 24 px, inner cards 16.
- Exactly one filled white button. The second white thing is the clock, the way to the class times.

## Take it over, not as a copy

```text
Landing page for <a service about the body or energy>, in the ember look (look/inspiration/site-studies/pelmatech.md).
Hero: xfx-ribs with five colours of <the brand's hue> from nearly black to a bright core, the core under a tenth
of the area and away from the headline. Frosted bar in the middle, one frosted card with <real times, address or
the next free date>, headline of 4 to 6 words bottom left, one white button bottom right, five facts in the last row.
Below: one calm light section, then dark again. The glow returns once, in the last call to action.
```

Other hues that work with the same order from dark to bright: deep blue to ice, moss to lime, plum to rose, all in the [gradient studio](../../../code/toolkit/gradient-studio.html).
