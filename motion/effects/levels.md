# Effect levels

> The intake asks how much effect the visitor should feel. The answer is one of four levels; it caps what may be used.

[Effects library](README.md)

- **None**: Feels like: classic, calm, fast · Allowed: hover and focus states, button feedback, a simple page fade · Not allowed: scroll animations, animated text, canvas, WebGL
- **Subtle**: Feels like: refined, quietly modern · Allowed: CSS transitions, one entrance per page, small tilt on cards, a marquee with real content · Not allowed: WebGL, Spline, cursor effects and cursor glows (`SL-34`), animated backgrounds
- **Modern**: Feels like: contemporary, alive · Allowed: everything in Subtle, one animated headline, one interactive component (gallery, carousel, card stack), one shader or gradient background in the hero, lazy-loaded · Not allowed: more than one GPU canvas per view, effects behind body text, cursor replacements
- **Immersive 3D**: Feels like: an experience · Allowed: everything in Modern, one 3D hero scene (Spline, R3F, globe, 3D object), one scroll-driven 3D sequence, a matching background · Not allowed: 3D on every section, several WebGL canvases at once, effects that block reading or input

## What each level costs

- **None**: Typical extra JavaScript: none · Targets that still apply: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1
- **Subtle**: Typical extra JavaScript: 0–20 KB · Targets that still apply: same
- **Modern**: Typical extra JavaScript: 30–120 KB, shader loads after first paint · Targets that still apply: same, on a mid-range phone
- **Immersive 3D**: Typical extra JavaScript: 150–600 KB+ (three.js, Spline runtime) loaded after first paint · Targets that still apply: same; the 3D scene is not the LCP element, a poster image is

## Choosing by site type

- **Law firm, clinic, accountant, public office**: None or Subtle
- **Restaurant, shop, local service**: Subtle
- **SaaS, startup, agency, product launch**: Modern
- **Portfolio, campaign, music, games, creative studio**: Modern or Immersive 3D
- **Dashboard or tool (operate mode)**: None, with fast UI transitions only
- **Docs, blog (read mode)**: None
