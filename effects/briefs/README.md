<img src="cover.jpg" alt="Motion briefs: a timeline with keyframes for stacking cards" width="100%">

[Effects library](../README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md)

**Sixty-three briefs for motion that has to be right the first time.** Each brief describes one signature component in full: structure, timeline, options, accessibility and mobile behaviour, written in our own words. The set follows the free Annnimate starter pack, which the repository owner studied; no code from it is included. Build each one with GSAP from its brief. In December 2026 thirty-three briefs were added from a study of Annnimate component pages (page transitions, tabs, timelines, morphing UI, dials, galleries), plus a rebus headline and glass panels; most have ready plain-JS code in [fx](../fx/README.md). Ten briefs cover WebGL and physics signature effects studied on award-winning sites (Lando Norris, Lusion, igloo, Offbrand, Metalab, Mana) and the tools that make them: React Three Fiber, liquid glass, ShaderGradient and liquid chrome logos.

Use a brief when the effect is the signature moment of a page. For everything else, the one-line [motion recipes](../catalog/motion-recipes.md) are enough.

## The briefs

| Brief | Level | Tools | Use in |
| --- | --- | --- | --- |
| [3D tunnel vision](canvas-tunnel.md) | Immersive | Canvas 2D (see `effects/fx/tunnel/`) or three.js for textured walls, GSAP ScrollTrigger | agencies, portfolios, launches, chapter openers |
| [Accordion with line reveal](accordion.md) | Subtle | GSAP, SplitText | FAQ, product details, specs |
| [Alternating timeline](alternating-timeline.md) | Subtle | scroll position for the line only, IntersectionObserver or ScrollTrigger callbacks for entries | company history, process, roadmaps, case-study chapters |
| [ASCII overlay on media](ascii-overlay.md) | Modern | GSAP, three.js, ScrollTrigger | tech, data, gaming, editorial heroes |
| [Bento focus](bento-focus.md) | Subtle | CSS grid + FLIP | feature grids, galleries, dashboards, product details |
| [Bubble tabs](bubble-tabs.md) | Modern | a small packing simulation in JS, Web Animations or GSAP, WAI tabs pattern | services, disciplines, team skills, product categories |
| [Card expand](card-expand.md) | Modern | sticky section, clip-path inset with round mapped 1:1 to scroll | chapter changes, dark feature sections, footers |
| [Card transition](card-transition.md) | Modern | View Transitions API (cross-document) with CSS keyframes, or GSAP with SplitText for titles | studios, product sites, case-study navigation |
| [Columns transition](columns-transition.md) | Modern | a cover with column elements, Web Animations or GSAP | fashion, events, portfolios |
| [Curtain column slider](curtain-slider.md) | Modern | GSAP | full-screen heroes, chapters, case study openers |
| [Diagonal stepping gallery](diagonal-gallery.md) | Modern | GSAP, ScrollTrigger | collections, case studies, timelines |
| [Echo headline](echo-headline.md) | Immersive | GSAP, ScrollTrigger | one big word in a campaign or brand page |
| [Edge carousel](edge-carousel.md) | Immersive | three.js or OGL: render the row to a texture, a post-process shader bends the edges; GSAP for drift and drag | product ranges, records, flavours, avatars |
| [Elastic divider line](elastic-divider.md) | Subtle | GSAP | between sections on playful or editorial sites |
| [Fade transition](fade-transition.md) | Subtle | View Transitions API, one CSS rule | any site; the safest default |
| [Feature dialog rising from a tile](feature-dialog.md) | Subtle | GSAP | feature details, product quick view, "learn more" without leaving the page |
| [Fluid simulation under the pointer](fluid-cursor-hero.md) | Immersive | three.js or OGL, a WebGL fluid solver (stable fluids), React Three Fiber optional | athlete, music and fashion heroes, one per site |
| [Focus tiles](focus-tiles.md) | Immersive | three.js or raw WebGL: one shader draws the video, tiles, frames and lines | tech, AI, science, sports analysis heroes |
| [Full-screen interface hero](fullscreen-webgl-hero.md) | Immersive | React Three Fiber, drei, a custom shader or ShaderGradient | design studios, product companies, flagship launches |
| [Genie scroll](genie-scroll.md) | Modern | GSAP ScrollTrigger, CSS clip-path or a WebGL plane for the true curve (see `effects/fx/genie-scroll/`) | chapter changes, product reveals, the end of a story section |
| [Glass panels (glassmorphism)](glassmorphism.md) | Modern | CSS backdrop-filter; liquid-glass libraries only when asked (see the liquid glass brief) | floating navigation, booking widgets over photos, stat cards on heroes, app-like widgets, media controls |
| [Gooey menu](gooey-menu.md) | Modern | SVG goo filter on a background layer, CSS transitions | mobile-first sites, contact shortcuts, share menus |
| [Gooey preloader](gooey-preloader.md) | Modern | SVG goo filter (feGaussianBlur + feColorMatrix), Web Animations or GSAP with CustomEase | studios, launches, portfolios with a heavy first screen |
| [Gradient reveal](gradient-reveal.md) | Modern | 2D canvas (no WebGL), scroll progress | sustainability, wellness, nature brands, a chapter change into a dark section |
| [Header that folds into a pill](floating-navbar.md) | Subtle | GSAP, ScrollTrigger | most marketing sites at Subtle level and above |
| [Horizontal case study](horizontal-case-study.md) | Modern | pinned section, scroll-scrubbed translateX, clip-path wipes, SplitText or line spans | case studies, campaigns, product stories |
| [Image handoff](image-handoff.md) | Modern | sticky section, clip-path inset with round, scroll progress (ScrollTrigger or plain JS) | architecture, hospitality, product stories |
| [Image tabs](image-tabs.md) | Modern | Web Animations or GSAP, WAI tabs | services, features, rooms, menus |
| [Images flying toward the viewer](image-fly-in.md) | Immersive | GSAP, ScrollTrigger, SplitText | campaign heroes, launches, portfolios with strong photography |
| [Infinite draggable grid](infinite-draggable-grid.md) | Modern | pointer events with momentum (or GSAP Draggable + Inertia), modulo positioning | galleries, product walls, archives, moodboards |
| [Line and word reveal](text-reveal.md) | Subtle | GSAP, ScrollTrigger, SplitText | hero headlines, section titles, statements |
| [Linked panels](linked-panels.md) | Modern | an outline redrawn every frame (SVG path) or an SVG goo filter on a background layer | process steps, pricing tiers, tags, FAQ groups |
| [Liquid chrome logo](liquid-metal-logo.md) | Modern | paper-design liquid-logo (open source), Paper Shaders, or a custom WebGL shader | brand reveals, launch pages, loaders, one hero mark |
| [Liquid glass panel](liquid-glass.md) | Modern | liquidGL (naughtyduk/liquidGL), liquid-glass-js (dashersw), liquid-glass-react (rdev) or an SVG displacement filter | floating navigation, media controls, one hero card over a photo |
| [Magnetic tag cloud](magnetic-tag-cloud.md) | Modern | GSAP, Draggable | skills, services, topics, playful about pages |
| [Morphing accordion](morphing-accordion.md) | Modern | SVG goo filter on a background layer, height animation, buttons with aria-expanded | FAQ, pricing details, specs |
| [Morphing dialog](morphing-dialog.md) | Subtle | native <dialog>, FLIP with shared ids (GSAP Flip, Motion layoutId or plain WAAPI) | product cards, team members, case studies, recipes |
| [Morphing list](morphing-list.md) | Subtle | FLIP (Web Animations or GSAP Flip), or the View Transitions API with view-transition-name | work indexes, menus, changelogs, job lists |
| [Orbit gallery](orbit-gallery.md) | Modern | scroll progress plus Draggable/Inertia (or plain pointer events), springs | portfolios, studios, product collections, events |
| [Particle morph](particle-morph.md) | Immersive | three.js (Points, GPU buffers), GSAP ScrollTrigger, React Three Fiber optional | launches, tech and product reveals, music |
| [Physics playground](physics-playground.md) | Immersive | Matter.js or Rapier, three.js for 3D, React Three Fiber optional | studios, playful brands, about pages, 404 pages |
| [Portrait ring](portrait-ring.md) | Modern | pinned section, stepped scroll, CSS transitions | team pages, athletes, speakers, artists |
| [Pricing with rolling prices](pricing.md) | Subtle | GSAP | SaaS and subscription pricing |
| [Process rail with a travelling bead](process-rail.md) | Modern | GSAP, ScrollTrigger, MotionPathPlugin, DrawSVGPlugin | how it works, onboarding, service process |
| [Products that orbit and swap](orbit-swap.md) | Modern | GSAP, Flip plugin, or Motion layout animations | drinks, cosmetics, small product ranges, menus |
| [Proximity work index](hover-index.md) | Modern | GSAP | portfolio and studio work lists |
| [Rebus headline](rebus-headline.md) | Modern | CSS flex-wrap lines, inline images sized in em, optional pop-in | music, events, festivals, playlists, menus, categories, culture sites |
| [Rotating word wheel](rotating-words.md) | Modern | GSAP, ScrollTrigger | hero lines like "We design ___", services, audiences |
| [Shader gradient background](shader-gradient.md) | Modern | ShaderGradient (ruucm/shadergradient) for React or Framer, or a hand-written fragment shader | product launches, apps, music, one hero per site |
| [Shape stretch](shape-stretch.md) | Modern | SVG clipPath or clip-path: path() rebuilt per frame, IntersectionObserver or ScrollTrigger | categories, materials, team, product lines |
| [Shrinking row slider](scale-slider.md) | Modern | GSAP, Draggable, InertiaPlugin | collections, lookbooks, project galleries |
| [Slide over transition](slide-over-transition.md) | Subtle | View Transitions API with CSS keyframes | apps, documentation, product sites, any site that wants a calm transition |
| [Smoke transition](smoke-transition.md) | Immersive | a cover with an SVG or CSS mask (feTurbulence for a ragged edge), Web Animations or GSAP | creative studios, fashion, music, launches |
| [Split-flap board](split-flap-board.md) | Modern | GSAP | launch dates, scores, departures, playful headlines |
| [Stacking cards](stacking-cards.md) | Modern | GSAP, ScrollTrigger | product lines, services, chapters, case studies |
| [Team roster](team-roster.md) | Subtle | CSS scroll-snap, a filter transition, details or a button-driven overlay | agencies, clubs, schools, companies with teams |
| [Timeline steps](timeline-steps.md) | Subtle | sticky CSS, IntersectionObserver, clip-path transitions | process, how it works, onboarding, product tours |
| [Two-colour text scramble](dual-scramble.md) | Subtle | GSAP, ScrambleTextPlugin, ScrollTrigger | tech brands, codes, numbers, data readouts |
| [Two-panel drawer menu](multi-level-drawer-menu.md) | Subtle | GSAP | shops, sports, editorial sites with deep categories |
| [Window transition](window-transition.md) | Modern | View Transitions API with CSS keyframes, or GSAP + SplitText for titles | editorial sites, studios, architecture |
| [Wipe transition](wipe-transition.md) | Subtle | a cover element with Web Animations or GSAP; View Transitions API for same-document routers | agencies, portfolios, any multi-page site with one transition style |
| [Year dial](year-dial.md) | Modern | pinned section, stepped scroll progress, CSS transition with overshoot or a spring | events calendars, seasonal menus, annual reports, collections |
| [Zoom through text](zoom-through-text.md) | Immersive | pinned section, transform-origin set to a letter gap, scroll scrub | studio intros, launches, chapter openers |

