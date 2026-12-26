# Gradients: tools and how to use them

Rules: `rules/gradients/README.md` (`GR`). Code: `recipes/gradients.md`. How to make one: [gradient-making.md](gradient-making.md).

## Tools

- **Gradient Lab (Backgrounds Supply)**: URL: https://www.backgrounds.supply/gradient-lab · Use it for: free animated shader gradients: 70+ looks, about 200 presets, OKLab/OKLCH blend, grain, dither, ACES tone; exports PNG, MP4/WebM up to 4K or a live embed; settings in the URL (`GR-20`)
- **Backgrounds Supply**: URL: https://www.backgrounds.supply · Use it for: paid library of about 2,500 finished backgrounds in 70 collections (silk, chrome, grain, halftone, aurora, glass, smoke, ASCII, animated); 16:9 PNG about 3K; commercial use, no resale (`GR-21`)
- **Learn UI gradient generator**: URL: https://www.learnui.design/tools/gradient-generator.html · Use it for: gradients without the grey middle: 8 interpolation spaces, 6 of them perceptual, easing for conic gradients (`GR-18`)
- **Balsa UI Gradient Studio**: URL: https://balsa-ui.com/tools/gradient-studio · Use it for: building multi-stop and mesh-style gradients and copying the CSS; Balsa UI is an open-code component system for Vue and React built for agents
- **Pryzm Studio**: URL: https://pryzm.design/studio · Use it for: backgrounds that blend three layers (a gradient, an optional photo, an optional pattern) into one image, exported in high resolution for heroes, decks and OG images
- **ShaderGradient**: URL: https://shadergradient.co · Use it for: animated 3D mesh gradients as code, GIF or images; for one hero moment only (`PF-21`)
- **OKLCH colour picker**: URL: https://oklch.com · Use it for: picking stops in OKLCH and checking they stay in gamut (`CL-05`, `GR-05`)
- **minitools.design gradients filter**: URL: https://minitools.design · Use it for: a directory with many more gradient tools: Background Studio (soft mesh previewed in product screens), Gradientool, Gradlab (multi-point mesh, CSS/SVG export), mmeshy, Zoxilsi Studio (WebGL mesh with code), Sfumato, Colir, Gradient Lab, Gradient Builder, Ramps Studio (colour ramps and semantic tokens)

## How the agent uses them

- The agent cannot drive these tools by itself unless a browser is connected. In the workflow it either
  writes the gradient in CSS (`recipes/gradients.md`) or, at the type-and-colour checkpoint, suggests a tool
  and the settings to try, and the user exports and drops the file in `public/`.
- Take stops from the palette tokens (`GR-04`); interpolate in OKLCH (`GR-05`).
- Export photo-like gradients as AVIF/WebP at the size used, not as giant PNGs (`PF-01`).
- Check text contrast over the lightest and darkest point (`GR-09`).
- Make a dark variant (`GR-10`).
