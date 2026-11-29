[Landing pages](README.md) · [Anatomy](ANATOMY.md) · [Templates](TEMPLATES.md) · [Effects](../effects/README.md)

# Hero patterns

**Fourteen ways to open a landing page, and when each one fits.** Pick one. The effect level comes from the intake
([levels](../effects/levels.md)); patterns marked Modern or Immersive need that level.

| Pattern | What it looks like | Fits | Level | Build with |
| --- | --- | --- | --- | --- |
| Product screen | headline left or centred, a large real product screenshot below or right, tilted slightly or flat | SaaS, dashboards, dev tools | Subtle | a framed screenshot, scroll tilt |
| Product alone | the physical product on plain white or one colour, big, with the promise beside it | DTC products, cosmetics, drinks | Subtle | [commerce](COMMERCE.md), `CM-01` |
| Giant wordmark | the brand name across the full width at the bottom, a photo or film above | studios, fashion, portfolios | Modern | [recede hero](../effects/fx/recede-hero/) |
| Full-bleed film | a short muted loop behind the headline, a scrim for contrast | events, hospitality, sport | Modern | `<video>` with poster, `IN-04` |
| Split statement | big statement left, small proof and button right, a lot of space | consultancies, B2B | None | the grid |
| Interactive demo | the product works inside the hero: type a prompt, drag a slider | AI tools, calculators, editors | Modern | the real component |
| Before and after | a slider comparing the result | photo, renovation, beauty, AI image tools | Subtle | a range input over two images |
| Orbit of products | products circle the hero, one swaps into the centre | small product ranges, menus | Modern | [orbit swap](../effects/briefs/orbit-swap.md) |
| Shader gradient | grainy moving gradient in brand colours behind a short headline | app launches, music | Modern | [shader gradient](../effects/briefs/shader-gradient.md) |
| Liquid glass bar | a photo hero with navigation and controls on liquid glass | lifestyle, travel, Apple-like products | Modern | [liquid glass](../effects/briefs/liquid-glass.md) |
| Chrome mark | the logo as liquid metal, alone, then the headline | launches, brand reveals | Modern | [liquid metal logo](../effects/briefs/liquid-metal-logo.md) |
| 3D object | one product or symbol in 3D that turns with scroll | hardware, games, premium tech | Immersive | React Three Fiber, [toolkit](../toolkit/ui-libraries.md) |
| Fluid image | the hero photo ripples where the pointer moves | athletes, music, fashion | Immersive | [fluid hero](../effects/briefs/fluid-cursor-hero.md) |
| Tunnel entry | the page flies through the work into the first section | agencies, portfolios | Immersive | [tunnel](../effects/fx/tunnel/), [canvas tunnel](../effects/briefs/canvas-tunnel.md) |

## Every hero, whatever the pattern

- the promise readable in under three seconds, in real HTML text
- one primary button, visible without scrolling on a phone
- the main image is the Largest Contentful Paint: preload it, size it, no lazy loading (`PF` rules)
- the effect has a still version for reduced motion and slow phones
- no label above the headline, no cursor glow, no gradient text by default (`SL-16`, `SL-34`, `SL-03`)
