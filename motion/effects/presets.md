# Effect presets

> Ready combinations. Pick the row for the chosen style, then keep only what the effect level allows.

[Effects library](README.md) · [Kits](kits.md) · React Bits names install as `@react-bits/<Name>-TS-TW`; 21st.dev names link from the [3D catalogue](catalog/21st-3d.md).

## By style keyword

- **BLACK COAL**: Background or hero: React Bits `DarkVeil`, `Silk`, `Threads` · Text: `BlurText`, `SplitText` · Interaction: `Magnet` on one button (no `SpotlightCard`, `SL-34`) · Level needed: Modern
- **LIGHT BEAM**: Background or hero: `LightRays`, `Beams`, `LightPillar` · Text: `ShinyText` · Interaction: `StarBorder` on the primary button · Level needed: Modern
- **VOID PARTICLES**: Background or hero: `Particles`, `Antigravity`, `Galaxy`; 21st Aether Vortex, Orb Flow Background · Text: `DecryptedText` · Interaction: `ClickSpark` · Level needed: Modern or Immersive
- **CHROME OBJECT**: Background or hero: `MetallicPaint`, `LiquidChrome`; 21st Spline Scene, Lycoris Specimen, Liquid Metal · Text: `SplitText` · Interaction: `TiltedCard`, `GlareHover` · Level needed: Immersive 3D
- **DITHER GRAIN**: Background or hero: `Dither`, `PixelBlast`, `Grainient`; 21st Dither Helix Carousel, ASCII Turntable · Text: `AsciiText`, `DecryptedText` · Interaction: `PixelCard` · Level needed: Modern
- **SWISS MINIMAL**: Background or hero: none · Text: `SplitText` on the headline only · Interaction: `Magnet` on the main button · Level needed: Subtle
- **MEGA TYPE**: Background or hero: none or `Noise` · Text: `TextPressure`, `VariableProximity`, `ScrollVelocity` · Interaction: none · Level needed: Modern
- **MODERN SWISS**: Background or hero: none, the photo carries it · Text: [Blur lines](fx/blur-lines/) · Interaction: [Lift](fx/lift/), [Card expand](fx/card-expand/) once · Level needed: Subtle
- **QUIET STUDIO**: Background or hero: none, an inset photo · Text: [Blur lines](fx/blur-lines/) once · Interaction: [Lift](fx/lift/) · Level needed: Subtle
- **EMBER GLASS**: Background or hero: [Ribbed glass](fx/ribbed-glass/) · Text: lines rising from a mask, `data-lines` in the [landing kit](../../pages/landing/templates/README.md) · Interaction: [Button reactions](fx/button-reactions/) `press` · Level needed: Modern
- **FRAMER**: Background or hero: [Recede hero](fx/recede-hero/) or [Word split](fx/word-split/) · Text: [Blur lines](fx/blur-lines/) · Interaction: [Dock menu](fx/dock-menu/), one scroll scene · Level needed: Modern
- **EDITORIAL CREAM**: Background or hero: none · Text: `ScrollReveal`, `GradualBlur` · Interaction: `FadeContent` · Level needed: Subtle
- **GALLERY CLASSIC**: Background or hero: none · Text: `BlurText` · Interaction: `Masonry`, `CircularGallery` · Level needed: Subtle or Modern
- **POSTER COLLAGE**: Background or hero: `Noise` · Text: `FallingText` · Interaction: `BounceCards`, `StickerPeel` · Level needed: Modern
- **NOIR PORTRAIT**: Background or hero: `Noise` · Text: `BlurText` · Interaction: `ShapeBlur` on images · Level needed: Subtle
- **CONCRETE LIME**: Background or hero: one scroll-driven R3F scene on the first screen (white clay, `PF-34`), nothing elsewhere · Text: `SplitText` masked line reveals · Interaction: [Petal loader](fx/petal-loader/), [Filter swap](fx/filter-swap/), magnetic labels · Level needed: Immersive 3D on the first screen, Subtle below
- **PRODUCT CLEAN**: Background or hero: `SoftAurora` at low intensity · Text: `CountUp` for real numbers · Interaction: 21st 3D Stacked Website Cards Scroll, `ModelViewer` · Level needed: Modern
- **PLAYFUL POP**: Background or hero: `Ballpit` · Text: `Shuffle`, `RotatingText` · Interaction: `BounceCards`, `ClickSpark`, `Dock` · Level needed: Modern
- **RED SIGNAL**: Background or hero: `ColorBends` in the accent · Text: `GlitchText` sparingly · Interaction: `ElectricBorder` on one element · Level needed: Modern

## By request

- **"modern web"**: Modern level: one shader background in the hero (`Silk`, `DarkVeil`, `LiquidEther`), an animated headline (`SplitText`), one interactive section (`MagicBento`, `CardSwap` or a 21st 3D carousel)
- **"web with 3D effects"**: Immersive 3D level: a 3D hero (21st Spline Scene, Orbit Delivery Hero, Geometric Orb or React Bits `Orb`, `CrystalizedBall`), one 3D gallery (`DomeGallery`, `InfiniteMenu`, 21st Coverflow Carousel, Formation), a scroll-driven sequence (21st Scroll Stacking Cards, Domino Scroll Image Gallery)
- **"gradients"**: Modern level with a gradient background (`Grainient`, `SoftAurora`, `Aurora`, `GradientWaves`) restyled to the palette, plus the `GR` rules
- **"globe", "global company"**: 21st COBE Globe, Globe CDN, Globe Flights or Country Flags Globe, with real locations only
- **"AI product", "voice assistant"**: React Bits `Orb`; 21st Orb (ElevenLabs), Agentic Factory
- **"clean, classic, no effects"**: None level; no catalogue components
- **"old-school", "retro", "Y2K"**: `FaultyTerminal`, `AsciiText`, `PixelTransition`, `Dither`; keep content readable and fast

## Rules for every preset

- Every preset lives inside one kit (`kits.md`); keep the whole site in that kit (`EF-21`).
- For light motion (text, reveals, cards, accordion) use Motion Primitives first: it is the quietest of the libraries.
- Prefer Motion Primitives, Aceternity or React Bits over 21st.dev when they have a similar effect: 21st.dev downloads are limited on free accounts (`install.md`).
- When the user asked for only a few effects, take the hero column and nothing else (`EF-20`).
- Replace demo colours, radii and fonts with the project's tokens.
- Keep exactly one GPU canvas visible at a time.
- Put real content into components: real photos in galleries, real numbers in counters, real logos in loops.
