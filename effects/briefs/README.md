<img src="cover.jpg" alt="Motion briefs: a timeline with keyframes for stacking cards" width="100%">

[Effects library](../README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md)

**Sixty-three briefs for motion that has to be right the first time.** Each brief describes one signature component in full: structure, timeline, options, accessibility and mobile behaviour, written in our own words. The set follows the free Annnimate starter pack, which the repository owner studied; no code from it is included. Build each one with GSAP from its brief. In December 2026 thirty-three briefs were added from a study of Annnimate component pages (page transitions, tabs, timelines, morphing UI, dials, galleries), plus a rebus headline and glass panels; most have ready plain-JS code in [fx](../fx/README.md). Ten briefs cover WebGL and physics signature effects studied on award-winning sites (Lando Norris, Lusion, igloo, Offbrand, Metalab, Mana) and the tools that make them: React Three Fiber, liquid glass, ShaderGradient and liquid chrome logos.

Use a brief when the effect is the signature moment of a page. For everything else, the one-line [motion recipes](../catalog/motion-recipes.md) are enough.

## The briefs

- [3D tunnel vision](canvas-tunnel.md): Level: Immersive · Tools: Canvas 2D (see `effects/fx/tunnel/`) or three.js for textured walls, GSAP ScrollTrigger · Use in: agencies, portfolios, launches, chapter openers
- [Accordion with line reveal](accordion.md): Level: Subtle · Tools: GSAP, SplitText · Use in: FAQ, product details, specs
- [Alternating timeline](alternating-timeline.md): Level: Subtle · Tools: scroll position for the line only, IntersectionObserver or ScrollTrigger callbacks for entries · Use in: company history, process, roadmaps, case-study chapters
- [ASCII overlay on media](ascii-overlay.md): Level: Modern · Tools: GSAP, three.js, ScrollTrigger · Use in: tech, data, gaming, editorial heroes
- [Bento focus](bento-focus.md): Level: Subtle · Tools: CSS grid + FLIP · Use in: feature grids, galleries, dashboards, product details
- [Bubble tabs](bubble-tabs.md): Level: Modern · Tools: a small packing simulation in JS, Web Animations or GSAP, WAI tabs pattern · Use in: services, disciplines, team skills, product categories
- [Card expand](card-expand.md): Level: Modern · Tools: sticky section, clip-path inset with round mapped 1:1 to scroll · Use in: chapter changes, dark feature sections, footers
- [Card transition](card-transition.md): Level: Modern · Tools: View Transitions API (cross-document) with CSS keyframes, or GSAP with SplitText for titles · Use in: studios, product sites, case-study navigation
- [Columns transition](columns-transition.md): Level: Modern · Tools: a cover with column elements, Web Animations or GSAP · Use in: fashion, events, portfolios
- [Curtain column slider](curtain-slider.md): Level: Modern · Tools: GSAP · Use in: full-screen heroes, chapters, case study openers
- [Diagonal stepping gallery](diagonal-gallery.md): Level: Modern · Tools: GSAP, ScrollTrigger · Use in: collections, case studies, timelines
- [Echo headline](echo-headline.md): Level: Immersive · Tools: GSAP, ScrollTrigger · Use in: one big word in a campaign or brand page
- [Edge carousel](edge-carousel.md): Level: Immersive · Tools: three.js or OGL: render the row to a texture, a post-process shader bends the edges; GSAP for drift and drag · Use in: product ranges, records, flavours, avatars
- [Elastic divider line](elastic-divider.md): Level: Subtle · Tools: GSAP · Use in: between sections on playful or editorial sites
- [Fade transition](fade-transition.md): Level: Subtle · Tools: View Transitions API, one CSS rule · Use in: any site; the safest default
- [Feature dialog rising from a tile](feature-dialog.md): Level: Subtle · Tools: GSAP · Use in: feature details, product quick view, "learn more" without leaving the page
- [Fluid simulation under the pointer](fluid-cursor-hero.md): Level: Immersive · Tools: three.js or OGL, a WebGL fluid solver (stable fluids), React Three Fiber optional · Use in: athlete, music and fashion heroes, one per site
- [Focus tiles](focus-tiles.md): Level: Immersive · Tools: three.js or raw WebGL: one shader draws the video, tiles, frames and lines · Use in: tech, AI, science, sports analysis heroes
- [Full-screen interface hero](fullscreen-webgl-hero.md): Level: Immersive · Tools: React Three Fiber, drei, a custom shader or ShaderGradient · Use in: design studios, product companies, flagship launches
- [Genie scroll](genie-scroll.md): Level: Modern · Tools: GSAP ScrollTrigger, CSS clip-path or a WebGL plane for the true curve (see `effects/fx/genie-scroll/`) · Use in: chapter changes, product reveals, the end of a story section
- [Glass panels (glassmorphism)](glassmorphism.md): Level: Modern · Tools: CSS backdrop-filter; liquid-glass libraries only when asked (see the liquid glass brief) · Use in: floating navigation, booking widgets over photos, stat cards on heroes, app-like widgets, media controls
- [Gooey menu](gooey-menu.md): Level: Modern · Tools: SVG goo filter on a background layer, CSS transitions · Use in: mobile-first sites, contact shortcuts, share menus
- [Gooey preloader](gooey-preloader.md): Level: Modern · Tools: SVG goo filter (feGaussianBlur + feColorMatrix), Web Animations or GSAP with CustomEase · Use in: studios, launches, portfolios with a heavy first screen
- [Gradient reveal](gradient-reveal.md): Level: Modern · Tools: 2D canvas (no WebGL), scroll progress · Use in: sustainability, wellness, nature brands, a chapter change into a dark section
- [Header that folds into a pill](floating-navbar.md): Level: Subtle · Tools: GSAP, ScrollTrigger · Use in: most marketing sites at Subtle level and above
- [Horizontal case study](horizontal-case-study.md): Level: Modern · Tools: pinned section, scroll-scrubbed translateX, clip-path wipes, SplitText or line spans · Use in: case studies, campaigns, product stories
- [Image handoff](image-handoff.md): Level: Modern · Tools: sticky section, clip-path inset with round, scroll progress (ScrollTrigger or plain JS) · Use in: architecture, hospitality, product stories
- [Image tabs](image-tabs.md): Level: Modern · Tools: Web Animations or GSAP, WAI tabs · Use in: services, features, rooms, menus
- [Images flying toward the viewer](image-fly-in.md): Level: Immersive · Tools: GSAP, ScrollTrigger, SplitText · Use in: campaign heroes, launches, portfolios with strong photography
- [Infinite draggable grid](infinite-draggable-grid.md): Level: Modern · Tools: pointer events with momentum (or GSAP Draggable + Inertia), modulo positioning · Use in: galleries, product walls, archives, moodboards
- [Line and word reveal](text-reveal.md): Level: Subtle · Tools: GSAP, ScrollTrigger, SplitText · Use in: hero headlines, section titles, statements
- [Linked panels](linked-panels.md): Level: Modern · Tools: an outline redrawn every frame (SVG path) or an SVG goo filter on a background layer · Use in: process steps, pricing tiers, tags, FAQ groups
- [Liquid chrome logo](liquid-metal-logo.md): Level: Modern · Tools: paper-design liquid-logo (open source), Paper Shaders, or a custom WebGL shader · Use in: brand reveals, launch pages, loaders, one hero mark
- [Liquid glass panel](liquid-glass.md): Level: Modern · Tools: liquidGL (naughtyduk/liquidGL), liquid-glass-js (dashersw), liquid-glass-react (rdev) or an SVG displacement filter · Use in: floating navigation, media controls, one hero card over a photo
- [Magnetic tag cloud](magnetic-tag-cloud.md): Level: Modern · Tools: GSAP, Draggable · Use in: skills, services, topics, playful about pages
- [Morphing accordion](morphing-accordion.md): Level: Modern · Tools: SVG goo filter on a background layer, height animation, buttons with aria-expanded · Use in: FAQ, pricing details, specs
- [Morphing dialog](morphing-dialog.md): Level: Subtle · Tools: native <dialog>, FLIP with shared ids (GSAP Flip, Motion layoutId or plain WAAPI) · Use in: product cards, team members, case studies, recipes
- [Morphing list](morphing-list.md): Level: Subtle · Tools: FLIP (Web Animations or GSAP Flip), or the View Transitions API with view-transition-name · Use in: work indexes, menus, changelogs, job lists
- [Orbit gallery](orbit-gallery.md): Level: Modern · Tools: scroll progress plus Draggable/Inertia (or plain pointer events), springs · Use in: portfolios, studios, product collections, events
- [Particle morph](particle-morph.md): Level: Immersive · Tools: three.js (Points, GPU buffers), GSAP ScrollTrigger, React Three Fiber optional · Use in: launches, tech and product reveals, music
- [Physics playground](physics-playground.md): Level: Immersive · Tools: Matter.js or Rapier, three.js for 3D, React Three Fiber optional · Use in: studios, playful brands, about pages, 404 pages
- [Portrait ring](portrait-ring.md): Level: Modern · Tools: pinned section, stepped scroll, CSS transitions · Use in: team pages, athletes, speakers, artists
- [Pricing with rolling prices](pricing.md): Level: Subtle · Tools: GSAP · Use in: SaaS and subscription pricing
- [Process rail with a travelling bead](process-rail.md): Level: Modern · Tools: GSAP, ScrollTrigger, MotionPathPlugin, DrawSVGPlugin · Use in: how it works, onboarding, service process
- [Products that orbit and swap](orbit-swap.md): Level: Modern · Tools: GSAP, Flip plugin, or Motion layout animations · Use in: drinks, cosmetics, small product ranges, menus
- [Proximity work index](hover-index.md): Level: Modern · Tools: GSAP · Use in: portfolio and studio work lists
- [Rebus headline](rebus-headline.md): Level: Modern · Tools: CSS flex-wrap lines, inline images sized in em, optional pop-in · Use in: music, events, festivals, playlists, menus, categories, culture sites
- [Rotating word wheel](rotating-words.md): Level: Modern · Tools: GSAP, ScrollTrigger · Use in: hero lines like "We design ___", services, audiences
- [Shader gradient background](shader-gradient.md): Level: Modern · Tools: ShaderGradient (ruucm/shadergradient) for React or Framer, or a hand-written fragment shader · Use in: product launches, apps, music, one hero per site
- [Shape stretch](shape-stretch.md): Level: Modern · Tools: SVG clipPath or clip-path: path() rebuilt per frame, IntersectionObserver or ScrollTrigger · Use in: categories, materials, team, product lines
- [Shrinking row slider](scale-slider.md): Level: Modern · Tools: GSAP, Draggable, InertiaPlugin · Use in: collections, lookbooks, project galleries
- [Slide over transition](slide-over-transition.md): Level: Subtle · Tools: View Transitions API with CSS keyframes · Use in: apps, documentation, product sites, any site that wants a calm transition
- [Smoke transition](smoke-transition.md): Level: Immersive · Tools: a cover with an SVG or CSS mask (feTurbulence for a ragged edge), Web Animations or GSAP · Use in: creative studios, fashion, music, launches
- [Split-flap board](split-flap-board.md): Level: Modern · Tools: GSAP · Use in: launch dates, scores, departures, playful headlines
- [Stacking cards](stacking-cards.md): Level: Modern · Tools: GSAP, ScrollTrigger · Use in: product lines, services, chapters, case studies
- [Team roster](team-roster.md): Level: Subtle · Tools: CSS scroll-snap, a filter transition, details or a button-driven overlay · Use in: agencies, clubs, schools, companies with teams
- [Timeline steps](timeline-steps.md): Level: Subtle · Tools: sticky CSS, IntersectionObserver, clip-path transitions · Use in: process, how it works, onboarding, product tours
- [Two-colour text scramble](dual-scramble.md): Level: Subtle · Tools: GSAP, ScrambleTextPlugin, ScrollTrigger · Use in: tech brands, codes, numbers, data readouts
- [Two-panel drawer menu](multi-level-drawer-menu.md): Level: Subtle · Tools: GSAP · Use in: shops, sports, editorial sites with deep categories
- [Window transition](window-transition.md): Level: Modern · Tools: View Transitions API with CSS keyframes, or GSAP + SplitText for titles · Use in: editorial sites, studios, architecture
- [Wipe transition](wipe-transition.md): Level: Subtle · Tools: a cover element with Web Animations or GSAP; View Transitions API for same-document routers · Use in: agencies, portfolios, any multi-page site with one transition style
- [Year dial](year-dial.md): Level: Modern · Tools: pinned section, stepped scroll progress, CSS transition with overshoot or a spring · Use in: events calendars, seasonal menus, annual reports, collections
- [Zoom through text](zoom-through-text.md): Level: Immersive · Tools: pinned section, transform-origin set to a letter gap, scroll scrub · Use in: studio intros, launches, chapter openers

