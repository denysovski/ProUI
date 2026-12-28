# Sections

> Every common website section: its job, the content it needs, and the component that fits each effect level. The effect level from the intake picks the column; the kit from [motion/effects/kits.md](../../motion/effects/kits.md) keeps every pick in one visual family.

[Blueprints](README.md) · [Landing page](landing-page.md) · [Effect kits](../../motion/effects/kits.md) · [Effect levels](../../motion/effects/levels.md)

**Sources:** `MP` Motion Primitives ([catalogue](../../motion/effects/catalog/motion-primitives.md)),
`ACE` Aceternity UI (install `@aceternity/<name>`), `RB` React Bits (install `@react-bits/<Name>-TS-TW`),
`21st` 21st.dev, `SK` Skiper UI (free, credit required). For the Studio kit, every section is built from a
GSAP [motion recipe](../../motion/effects/catalog/motion-recipes.md) instead. "Plain" means HTML and CSS only: no library.

> [!IMPORTANT]
> The list gives options, not a shopping list. A page gets **one** signature effect (`EF-02`). Every other
> section uses the None or Subtle column even when the level is Modern or Immersive 3D. If the user asked for
> "a few" or "a couple" of effects, the whole site gets at most two (`EF-20`).

## Header and navigation

- **orient and offer the main action**: logo, four to six links, one button, language switch · None: plain sticky header (`LY-18`) · Subtle: MP `animated-background` for the active-link highlight · Modern: ACE `resizable-navbar` or `floating-navbar` · Immersive 3D: same as Modern; never a 3D header

## Hero

- **say what it is, for whom, and the main action**: headline with the outcome, one sentence, primary and secondary action, the real product or a photo · None: plain, strong type and a real image · Subtle: MP `text-effect` on the headline, MP `in-view` on the image · Modern: one background: ACE `aurora-background`, `background-beams`, `spotlight-new`, `lamp`, or RB `Silk`, `DarkVeil`, `Grainient`; headline with MP `text-effect` or ACE `flip-words` · Immersive 3D: one 3D scene: ACE `3d-globe` / `globe`, `hero-parallax`, `container-scroll-animation`, RB `Orb`, 21st Spline Scene; poster image as the LCP

## Proof strip (logos, ratings, numbers)

- **show quickly that others trust it**: real client logos with permission, a rating with its source, one usage number · None: static logo row · Subtle: MP `infinite-slider` with `progressive-blur` edges, pauses on reduced motion · Modern: RB `LogoLoop` or ACE `infinite-moving-cards` · Immersive 3D: same as Modern

## Services, product or features

- **show what the visitor gets**: each service or feature with a real visual, what it includes, a price or link · None: plain grid or alternating rows (`SL-09`, `SL-73`) · Subtle: MP `tilt` or `spotlight` on cards, MP `animated-group` for the entrance · Modern: ACE `bento-grid`, `glowing-effect` borders, `card-hover-effect`, `sticky-scroll-reveal` for a feature tour; RB `MagicBento`, `SpotlightCard` · Immersive 3D: ACE `3d-card`, `3d-pin`, RB `DomeGallery`, 21st 3D carousel, for one section only

## How it works

- **show that starting is easy**: three to five named steps, no numbers as decoration (`SL-17`) · None: plain row or vertical list · Subtle: MP `transition-panel` or `in-view` · Modern: ACE `timeline` or `tracing-beam` · Immersive 3D: same as Modern

## Work, gallery, case studies

- **prove quality with real work**: real photos, project name, result · None: plain grid with real image sizes (`LY-17`) · Subtle: MP `morphing-dialog` for project detail, MP `image-comparison` for before and after · Modern: ACE `focus-cards`, `apple-cards-carousel`, `layout-grid`, `compare`; RB `Masonry`, `CircularGallery` · Immersive 3D: RB `DomeGallery`, `InfiniteMenu`, ACE `3d-marquee`

## Testimonials

- **show results for people like the visitor**: three to five named quotes with role and photo, with permission (`SL-43`) · None: plain cards or one large quote · Subtle: static cards with MP `in-view`; never auto-rotating quotes (`IX-21`) · Modern: ACE `animated-testimonials` or `card-stack` · Immersive 3D: same as Modern

## Numbers and results

- **make a claim concrete**: real figures with their source and date · None: plain large numbers, tabular figures (`TY-18`) · Subtle: MP `animated-number` or `sliding-number` once in view · Modern: RB `CountUp` · Immersive 3D: same as Modern

## Pricing

- **answer "what does it cost" ([pricing.md](pricing.md))**: three packages or tiers, toggle, comparison, FAQ · None: plain cards and table · Subtle: MP `animated-background` for the billing toggle, MP `sliding-number` for the price change · Modern: ACE `glowing-effect` or `moving-border` on the recommended card only · Immersive 3D: same as Modern; no 3D on pricing

## FAQ

- **remove the last doubts**: five to eight real questions, grouped if more · None: `<details>` elements · Subtle: MP `accordion` · Modern: MP `accordion` · Immersive 3D: MP `accordion`

## Final call to action

- **convert the convinced**: one sentence, the primary action, what happens next · None: plain block in the accent colour · Subtle: MP `border-trail` or `glow-effect` on the button · Modern: ACE `vortex`, `background-gradient-animation` or `container-cover` if the hero has no background effect · Immersive 3D: same as Modern

## Contact

- **make reaching the business easy ([contact.md](contact.md))**: phone, email, address, hours, form, map · None: plain · Subtle: MP `text-morph` on the submit button for sending / sent · Modern: same as Subtle; ACE `world-map` for several offices with real locations · Immersive 3D: ACE `3d-globe` for global offices, real locations only

## Footer

- **contact, links, legal ([footer.md](footer.md))**: slim, standard or fat · None: plain · Subtle: plain · Modern: large brand wordmark, ACE `text-hover-effect` on it at most · Immersive 3D: same as Modern

## Overlays and small details

- **modal**: MP `dialog` or `morphing-dialog`; ACE `animated-modal`
- **tooltip**: ACE `animated-tooltip` for avatars; plain tooltip elsewhere
- **tabs**: MP `transition-panel` with `animated-background`
- **reading progress on articles**: MP `scroll-progress`
- **search field**: ACE `placeholders-and-vanish-input` (Modern only)
- **file upload**: ACE `file-upload`
- **loading text**: MP `text-shimmer`
