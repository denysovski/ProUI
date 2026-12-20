<img src="cover.jpg" alt="Gradients and Backgrounds Rulebook: When a gradient or background pattern has a job, and how to make one that looks intentional." width="100%">

[All rulebooks](../README.md) · Prefix `GR` · Design · 22 rules

**When a gradient or background pattern has a job, and how to make one that looks intentional.**

```text
Apply the Gradients and Backgrounds Rulebook (GR) to this page.
Review this page against GR-01 to GR-05.
Why does GR-01 matter here?
```

## Do · 18

What a finished, professional site does.

| ID | Rule | Details |
| --- | --- | --- |
| `GR-01` | **A gradient needs a job** | Lighting a product, setting a time of day, carrying a brand colour across a whole surface, separating a section from the next. "The section looked empty" is not a job (`SL-02`). |
| `GR-02` | **One signature gradient per site** | Reuse it in two or three places (hero, one feature, the footer or OG image). Different gradients in every section are noise. |
| `GR-04` | **Colours from the palette** | Stops come from the colour tokens (`CL-04`), or from the hero photo. Never the purple-to-blue default (`SL-01`). |
| `GR-05` | **Interpolate in OKLCH** | `linear-gradient(in oklch, …)` avoids the grey, muddy middle that sRGB gradients get between distant hues. Close hues are safer than opposite ones. |
| `GR-06` | **Few stops, soft transitions** | Two to four stops. Use easing stops (extra stops along a curve) so there is no visible band edge. |
| `GR-07` | **Mesh gradients from layered radials** | Build soft "mesh" backgrounds from two to four overlapping `radial-gradient()` layers on a base colour, or export one from a gradient tool as an image. Keep the brightest area behind the content that matters, not dead centre by reflex (`SL-55`). |
| `GR-08` | **Fight banding** | Large smooth gradients band on 8-bit screens. Add very subtle noise (an exported noise PNG at 2–4 % opacity, or noise baked into an exported image), or export with dithering. Grain as a visible effect is a style choice (`SL-08`, `DITHER GRAIN`). |
| `GR-09` | **Check text on gradients** | Measure contrast at the lightest and darkest point behind the text, not the average. If it fails anywhere, add a scrim or move the text. |
| `GR-10` | **Both themes** | A gradient designed on light may glow on dark. Define a dark variant with lower lightness and chroma. |
| `GR-11` | **Backgrounds hold back** | A background texture or pattern sits at low contrast so it never competes with type. If you notice it before the headline, it is too strong. |
| `GR-12` | **Patterns from a real system** | Use generated patterns with a clear logic (grid, radial, flow, isometric) from a pattern tool, tuned to the palette, instead of hand-drawn random shapes (`SL-70`). |
| `GR-13` | **Export the right format** | SVG for patterns and shapes (optimised with SVGO), AVIF/WebP for photo-like gradients and mesh exports, CSS only when the gradient is simple. Animated shader gradients render only while visible and stop for reduced motion (`PF-21`). |
| `GR-14` | **Dividers with intent** | Wave or angled section dividers only when the style is organic or playful, and the same divider shape across the site. |
| `GR-17` | **Pick the source by the job** | A colour wash behind a section is CSS written from the palette (`recipes/gradients.md`). A photographic or painterly background (silk, smoke, chrome, aurora) is a picture from a library or a generator, exported once (`toolkit/gradient-making.md`). A living background is a shader, used for one moment only. Do not fake a picture with ten CSS layers or ship a shader where a still would do. |
| `GR-18` | **No grey middle** | Two far-apart hues mixed in sRGB pass through a dull grey or brown band. Mix in OKLCH or OKLab (`in oklch`), add a midpoint stop with real chroma, or take the longer way round the hue wheel when the short way crosses grey. Check the middle third of every gradient, not only its ends. |
| `GR-19` | **Grain at the size it is seen** | Grain or ordered dither hides banding and makes a flat wash feel printed. Keep it fine (about 2–4 % opacity at 1× on screen), never bake a heavy grain into a PNG that is then scaled, and test it on a phone, where coarse grain reads as dirt. |
| `GR-20` | **Animated gradients behave like video** | A moving gradient (a shader, an embed or an MP4) gets a still poster first, pauses when off screen or in a background tab, shows the still for reduced motion and on low-power devices, and never sits under body text (`GR-16`). Slow: one loop of 12–30 s; nothing that pulses. |
| `GR-21` | **Art-direct bought backgrounds** | Library backgrounds come in 16:9. Crop a separate 4:5 or 9:16 version for phones with `<picture>`, keep the brightest or busiest part away from the headline, check the licence allows the use (client site, resale of templates is usually not), and convert to AVIF/WebP at the displayed size (`GR-13`). |

## Don't · 4

What never ships.

| ID | Avoid | Details |
| --- | --- | --- |
| `GR-03` | **Gradients in text or as border glows** | No gradient-filled headlines (`SL-28`), no glowing gradient borders around cards (`SL-54`). |
| `GR-15` | **Gradients on every button** | Buttons are solid colours from the palette. A gradient button is a template tell and loses contrast at one end. |
| `GR-16` | **Animated gradients behind text** | Text never sits on a background that moves. Animate gradients only where nothing has to be read. |
| `GR-22` | **A gradient for every section** | Seven sections, seven washes. The site gets one signature gradient (`GR-02`) and the other sections live on the plain background, so the gradient still means something when it appears. |

## Related anti-slop rules

Don'ts from the [Anti-Slop Rulebook](../anti-slop/README.md) that belong to this subject.

| ID | Avoid |
| --- | --- |
| `SL-01` | Purple-to-blue gradients |
| `SL-02` | Gradient backgrounds as filler |
| `SL-03` | Glowing background orbs |
| `SL-28` | Gradient-filled headline text |
| `SL-55` | Radial halo or spotlight behind the hero |
| `SL-56` | Grid and stripe backgrounds |

## How to check

- Measure text contrast at the lightest and darkest point behind it.
- View large gradients on an 8-bit screen or a compressed screenshot for banding.

---

Previous: [Colour Rulebook](../color/README.md) · Next: [Effects and 3D Rulebook](../effects/README.md)

<sub>Generated from `rulebook.json` by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>
