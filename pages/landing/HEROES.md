[Landing pages](README.md) · [Anatomy](ANATOMY.md) · [Templates](TEMPLATES.md) · [Effects](../../motion/effects/README.md)

# Hero patterns

**Fourteen ways to open a landing page, and when each one fits,** plus [five heroes people remember](#five-heroes-people-remember). Pick one. The effect level comes from the intake
([levels](../../motion/effects/levels.md)); patterns marked Modern or Immersive need that level.

- **Product screen**: headline left or centred, a large real product screenshot below or right, tilted slightly or flat · Fits: SaaS, dashboards, dev tools · Level: Subtle · Build with: a framed screenshot, scroll tilt
- **Product alone**: the physical product on plain white or one colour, big, with the promise beside it · Fits: DTC products, cosmetics, drinks · Level: Subtle · Build with: [commerce](COMMERCE.md), `CM-01`
- **Giant wordmark**: the brand name across the full width at the bottom, a photo or film above · Fits: studios, fashion, portfolios · Level: Modern · Build with: [recede hero](../../motion/effects/fx/recede-hero/)
- **Full-bleed film**: a short muted loop behind the headline, a scrim for contrast · Fits: events, hospitality, sport · Level: Modern · Build with: `<video>` with poster, `IN-04`
- **Split statement**: big statement left, small proof and button right, a lot of space · Fits: consultancies, B2B · Level: None · Build with: the grid
- **Interactive demo**: the product works inside the hero: type a prompt, drag a slider · Fits: AI tools, calculators, editors · Level: Modern · Build with: the real component
- **Before and after**: a slider comparing the result · Fits: photo, renovation, beauty, AI image tools · Level: Subtle · Build with: a range input over two images
- **Orbit of products**: products circle the hero, one swaps into the centre · Fits: small product ranges, menus · Level: Modern · Build with: [orbit swap](../../motion/effects/briefs/orbit-swap.md)
- **Shader gradient**: grainy moving gradient in brand colours behind a short headline · Fits: app launches, music · Level: Modern · Build with: [shader gradient](../../motion/effects/briefs/shader-gradient.md)
- **Liquid glass bar**: a photo hero with navigation and controls on liquid glass · Fits: lifestyle, travel, Apple-like products · Level: Modern · Build with: [liquid glass](../../motion/effects/briefs/liquid-glass.md)
- **Chrome mark**: the logo as liquid metal, alone, then the headline · Fits: launches, brand reveals · Level: Modern · Build with: [liquid metal logo](../../motion/effects/briefs/liquid-metal-logo.md)
- **3D object**: one product or symbol in 3D that turns with scroll · Fits: hardware, games, premium tech · Level: Immersive · Build with: React Three Fiber, [toolkit](../../code/toolkit/ui-libraries.md)
- **Fluid image**: the hero photo ripples where the pointer moves · Fits: athletes, music, fashion · Level: Immersive · Build with: [fluid hero](../../motion/effects/briefs/fluid-cursor-hero.md)
- **Tunnel entry**: the page flies through the work into the first section · Fits: agencies, portfolios · Level: Immersive · Build with: [tunnel](../../motion/effects/fx/tunnel/), [canvas tunnel](../../motion/effects/briefs/canvas-tunnel.md)

## Five heroes people remember

Most sites open the same way: headline and a button on the left, a product image on the right. It works, and nobody
remembers it. These five keep the same job (say what this is, show it, offer one button) but each has a shape you
can recognise. They come from a post by ose.builds ([source](#sources)); the build notes and phone versions are ours.
Pick by the business, not by what everyone else uses.

### Split
The headline breaks around the product: the first words on one side, the product in the middle, the rest on the
other side, as if the line were cut open to make room. **Fits:** fintech, SaaS, a single product. **Build:** a
three-column grid on one baseline; the product image sits in the middle column and may overlap the lines slightly.
**On a phone:** the headline joins into one block above the product; the split is a desktop gesture.

### Full-bleed
Giant type over one photo that runs edge to edge. The headline can arrive word by word before the image settles.
**Fits:** hardware and physical products. **Build:** one sharp image as the Largest Contentful Paint, preloaded;
the headline in real text over a scrim or in a part of the photo that is calm enough for contrast (`AX` rules).
**On a phone:** crop the photo for portrait (`object-position` or a separate crop), keep the type large.

### Orbit
The headline in the middle, photos floating around it at different sizes and depths. **Fits:** agencies, salons,
clinics, real estate: anything where people and places sell. **Build:** absolutely placed images in a fixed frame
around a centred block; a slow drift or a small pointer parallax (Modern level). See
[orbit gallery](../../motion/effects/fx/orbit-gallery/). **On a phone:** two or three photos above and below the headline,
not around it.

### Gallery
A wall of your work framing the headline, often moving slowly as a marquee or rising from below. **Fits:** AI
tools, creative studios, portfolios: the output is the proof. **Build:** a grid or two marquee rows of real work
behind or around the headline, paused on hover and for reduced motion. **On a phone:** one row of work under the
headline.

### Wordmark
The brand name huge across the screen, the product or a photo layered over the letters. **Fits:** fashion, events,
creator brands. **Build:** the name as real text sized to the width (`clamp()` or a fit-text script), the image on
top with `z-index` and a soft shadow; see [recede hero](../../motion/effects/fx/recede-hero/) and
[zoom text](../../motion/effects/fx/zoom-text/). **On a phone:** the name still fills the width; the image sits below it.

### What all five share

- The promise is still readable in under three seconds, in real text.
- One primary button, filled (`IX-31`), visible without scrolling on a phone.
- Each has a phone version designed on purpose; most visitors arrive on a phone, so the phone layout is not the
  desktop layout squeezed.

## Every hero, whatever the pattern

- the promise readable in under three seconds, in real HTML text
- one primary button, visible without scrolling on a phone
- the main image is the Largest Contentful Paint: preload it, size it, no lazy loading (`PF` rules)
- the effect has a still version for reduced motion and slow phones
- no label above the headline, no cursor glow, no gradient text by default (`SL-16`, `SL-34`, `SL-03`)

## Sources

- ose.builds on Instagram, [5 hero styles to try instead](https://www.instagram.com/p/DezxScEuE0I/) (Split,
  Full-Bleed, Orbit, Gallery, Wordmark). The pattern names and fits follow the post; build notes and phone versions
  are ProUI's.
