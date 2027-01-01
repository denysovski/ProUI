# Ready effects

[Effects library](../README.md) · [See all of them live](https://denysovski.github.io/ProUI/) · [Demo page](demo.html) · [Skiper UI catalogue](../catalog/skiper-ui.md) · [Kits](../kits.md)

**Eighty-five small effects and app navigations, written for ProUI from scratch.** Plain HTML, CSS and JavaScript, no library and no credit line. They cover the most useful ideas of the free Skiper UI set, so a site can have them without Framer Motion or Swiper. Each one works with keyboard and touch, keeps real text in the page, and has a reduced-motion version.

**Every effect has a prompt:** [PROMPTS.md](PROMPTS.md). Copy its line, fill in the place and the content.

## The effects

- [Progressive blur](progressive-blur/): five stacked blur layers with masks, so blur ramps up toward an edge (captions over photos, scroll edges) · Files: CSS · Similar idea in: Skiper `skiper41`
- [Scroll fade](scroll-fade/): soft fade at the edges of a scroll area; with scroll-driven animations it only fades where more content exists · Files: CSS · Similar idea in: Skiper `skiper87`
- [Expanding panels](expand-panels/): row or column of image panels, the hovered or focused one widens and its title rises; stacks on phones · Files: CSS · Similar idea in: Skiper `skiper52`, `skiper53`
- [Stack scroll](stack-scroll/): sticky cards or whole sections; the covered one shrinks, rounds and dims as the next arrives (`data-xfx-stack` for cards, `data-xfx-sstack` for sections) · Files: CSS + JS · Similar idea in: Skiper `skiper16`, `skiper17`, Annnimate Section Stack
- [Coverflow](coverflow/): native scroll-snap carousel with a 3D tilt; swipe, keys and buttons · Files: CSS + JS · Similar idea in: Skiper `skiper47`, `skiper49`
- [Theme toggle](theme-toggle/): light and dark switch with a circular reveal from the button (View Transitions), remembers the choice · Files: CSS + JS · Similar idea in: Skiper `skiper4`, `skiper26`
- [Roll link](roll-link/): link letters roll up one after another on hover and focus · Files: CSS + JS · Similar idea in: Skiper `skiper58`
- [Gooey](gooey/): SVG filter that melts shapes together where they meet · Files: CSS + SVG filter · Similar idea in: Skiper `skiper64`
- [Scroll draw](scroll-draw/): SVG path draws itself as its section passes · Files: JS · Similar idea in: Skiper `skiper19`
- [Progress ring](progress-ring/): reading progress ring with a percentage, back to top on click · Files: CSS + JS · Similar idea in: Skiper `skiper89`
- [Count up](count-up/): numbers count up once in view; final values stay in the HTML, formatted for the page language · Files: CSS + JS · Similar idea in: Skiper `skiper37`
- [Filter swap](filter-swap/): the only filtering transition (`MO-29`): shown items fade out and drop 14 px, the set swaps after 260 ms, new items rise in 45 ms apart; nothing grows or shuffles · Files: CSS + JS · Similar idea in: machacekdesign.cz portfolio
- [Petal loader](petal-loader/): intro loader for a heavy first screen (`MO-30`–`MO-32`): six circles around one fill clockwise in the accent, each from the side of the previous one; no outlines, large on desktop, static with reduced motion · Files: CSS + JS · Similar idea in: HMOTA hero

## Shop, buttons and light

Added in December 2026 after three videos and one hero picture. The code is new.

- [Button reactions](button-reactions/): thirty-six answers one button can give, from press and ripple to hold, slide, copied, like, stepper and search. `data-react="sweep"` on a button; buttons that work wait for your promise and shake when it fails. Try them: [buttons-demo.html](buttons-demo.html) (`IX-35`) · Files: CSS + JS · Seen on: builtbyzeroth
- [Size finder](size-finder/): a drawer over a blurred page: height and weight, a figure that grows with them, shape, fit, one size, "Save my size". The shop then chooses it beforehand and sorts by it. Try it: [shop.html](../../../pages/landing/templates/shop.html) (`CM-16`) · Files: CSS + JS · Seen on: wennyvisual
- [Ribbed glass](ribbed-glass/): a glowing gradient behind upright glass ribs, drawn live from five colours, a CSS picture without WebGL, PNG on request. Try it: [gradient-studio.html](../../../code/toolkit/gradient-studio.html) (`GR-23`) · Files: CSS + WebGL · Seen on: Pelmatech, lusi.uxui
- [Real glass](real-glass/): glass that bends what is behind it, with a lit edge, a coloured rim and weight. WebGL over photos and gradients, an SVG filter over a living page, frosted CSS for the rest; can be dragged. See it: [glass-demo.html](glass-demo.html) (`GR-25`, `GR-26`) · Files: CSS + WebGL · Seen on: Apple, Nixtio, Md Zia Uddin
- [Gradient field](gradient-field/): nine gradients from three to five colours, mixed without a grey middle and without bands: mesh, beam, corner, silk, aurora, orb, horizon, smoke, dawn; still or moving, PNG on request (`GR-24`) · Files: CSS + WebGL · Similar idea in: Paperpillar, Outcrowd, One Collective

### The thirty-six buttons

- **Answers to a press:** `press`, `ripple`, `jelly`, `echo`
- **Follow the pointer:** `magnetic`, `tilt`, `spotlight`
- **Fill and line on hover:** `sweep`, `draw`, `shine`, `pixel`, `liquid`
- **The label moves:** `roll`, `arrow`, `flip`, `peel`, `tip`, `gooey`
- **Work and its result:** `load`, `download`, `hold`, `slide`, `copied`, `shake`, `cart`, `send`, `delete`
- **Small moments:** `like`, `bell`, `confetti`, `daynight`, `play`
- **One becomes several:** `stepper`, and the boxes `xb-split`, `xb-seek`, `xb-react`

Which one: a shop takes `sweep` and `cart`, `like`, `stepper`. An app takes `press`, `load`, `copied`, `shake`. A studio takes `roll` or `magnetic` and nothing else. `hold` and `slide` only before something that cannot be undone. `confetti` once in a customer's life, not at every order.

## Unanim set

Effects from the November 2026 study of [unanim.studio](../../../look/inspiration/site-studies/unanim.md),
the [seven reference sites](../../../look/inspiration/site-studies/reference-sites.md), Skiper UI `skiper6` and the
[Annnimate catalogue](../catalog/annnimate.md). Timings are the measured ones; the code is new. Open
[motion-demo.html](motion-demo.html) to try all of them on one page.

- [Dock menu](dock-menu/): dark pill at the bottom centre grows upward into a panel (clip-path, 650 ms, `--ease-lead`); links land 40 ms apart; the page behind recedes to 0.976 under a 35 % veil; no blur, so it does not stutter; Escape and focus trap · Files: CSS + JS · Seen on: unanim.studio
- [Recede hero](recede-hero/): hero sinks at 0.15 of the scroll, its photo drifts −7 % → 0, a black shade grows to 0.78 while the white section slides over it · Files: CSS + JS · Seen on: unanim.studio
- [Blur lines](blur-lines/): words come out of a real blur and rise half a line, each line a beat later; can be played again with other words · Files: CSS + JS · Seen on: unanim.studio
- [Hover members](hover-members/): cards across the whole panel over one giant word; the card under the pointer opens and the word becomes its name; never more than two words at once · Files: CSS + JS · Seen on: Skiper UI `skiper6`
- [Word split](word-split/): a small photo between two words grows to fill the screen, pushing the words out of it, and a sentence arrives on it · Files: CSS + JS · Seen on: Annnimate Word Split Expand
- [Scroll fill](scroll-fill/): a statement fills from grey to ink word by word with the scroll · Files: CSS + JS · Seen on: jeppesen.dev, Annnimate Text Fill Wave
- [Card expand](card-expand/): the next section arrives as an inset rounded card and squares off to full width; its headline rises at the end · Files: CSS + JS · Seen on: Annnimate Card Expand, Image Handoff
- [Focus words](focus-words/): four corner brackets glide from word to word; the rest of the text softens · Files: CSS + JS · Seen on: Annnimate Focus Text, motiveone.com brackets
- [Focus pull](focus-pull/): hovering a menu word blurs the film behind it like a camera losing focus · Files: CSS · Seen on: blurred.tv
- [Underline swap](underline-swap/): underline leaves to the right and returns from the left; optional `./` prefix · Files: CSS · Seen on: unanim.studio
- [Hide header](hide-header/): header hides on the way down, returns on the way up, always shown with focus inside · Files: CSS + JS · Seen on: most reference sites
- [Tunnel](tunnel/): 3D tunnel vision: the page flies through rings or squares while the section is pinned · Files: Canvas + JS · Seen on: offbrand.studio, outpacestudios.com
- [Image tunnel](image-tunnel/): project images sit on the four walls of a CSS 3D tunnel and pass the viewer as you scroll; a grid with reduced motion · Files: CSS 3D + JS · Seen on: Codrops tunnel demos, offbrand.studio
- [Genie scroll](genie-scroll/): the section pinches to a point and slides into it like the macOS genie effect · Files: CSS clip-path + JS · Seen on: jhey.dev, macOS
- [Press](press/): every button answers on pointer-down; optimistic toggles roll back with a message when the request fails (`IN-01`, `IN-02`, `IN-05`) · Files: CSS + JS · Seen on: Apple, Emil Kowalski apple-design
- [Skeleton](skeleton/): skeletons drawn inside the real layout, shown only after 150 ms, last data kept while refreshing (`IN-03`, `IN-07`) · Files: CSS + JS · Seen on: Linear, Vercel dashboard

Budget: the dock menu, underline swap and hide header are navigation details and do not count against
`EF-20`. The recede hero, word split, stack scroll and card expand are signature scroll moments: one
per page. Hover members is a signature section: one per site. The tunnel, image tunnel and genie scroll are
signature moments too. Press and skeleton are not effects but basic feedback: use them on every interactive page
(see [Instant Feedback](../../../rules/instant/README.md)). Open [signature-demo.html](signature-demo.html) to see the five.

Optional and off by default: [interface sounds](../../sounds/README.md) for hover and click, only when the
user asks for sound.

## Studio set

Rebuilt from studying Annnimate component pages in December 2026, written from scratch without GSAP. Open
[studio-demo.html](studio-demo.html) for all of them on one page, and [transitions-demo.html](transitions-demo.html)
for the seven page transitions. Detailed build prompts for each are in [briefs](../briefs/README.md).

- [Page transitions](page-transitions/): fade, slide over, window and card with the View Transitions API (CSS only); wipe, columns and smoke as a cover that passes; titles rise on arrival; under 900 ms (`IN-24`) · Files: CSS + JS · Similar idea in: Annnimate Wipe, Card, Window, Smoke, Slide Over, Fade, Columns
- [Gooey preloader](gooey-preloader/): blobs swirl and melt into one disc while a counter steps to 100 in four beats, the disc grows over the hero; waits for load and a minimum time, then fires `xfx:loaded` · Files: CSS + JS + SVG filter · Similar idea in: Annnimate Gooey Preloader
- [Bubble tabs](bubble-tabs/): each tab is a cluster of circles with real pushing; shared ones travel, one can be thrown; always fits the box, rests when still; WAI tabs keys · Files: CSS + JS · Similar idea in: Annnimate Bubble Tabs
- [Image tabs](image-tabs/): the frame pulls back to 90 %, hard-cuts at full speed, the next shot drifts in from 110 %; copy rises line by line; clicks mid-way continue from where the frame is · Files: CSS + JS · Similar idea in: Annnimate Image Tabs
- [Alternating timeline](alternating-timeline/): only the centre line follows the scroll; each entry plays its own reveal (text rises, photo opens, dot becomes a ring) and reverses faster; one column on phones · Files: CSS + JS · Similar idea in: Annnimate Alternating Timeline
- [Timeline steps](timeline-steps/): a sticky photo frame beside the steps; each step wipes its photo in on a diagonal on its own clock, so a photo never stops half covered · Files: CSS + JS · Similar idea in: Annnimate Timeline Steps
- [Hover index](hover-index/): a lens follows the pointer down a dark list, rows light up by distance; a fixed card wipes the next photo in from the direction of travel; keyboard moves the lens too · Files: CSS + JS · Similar idea in: Annnimate Hover Index
- [Floating navbar](floating-navbar/): full-width header that docks into a centred pill as you scroll; the brand folds to its first letter; optional hide on the way down inside one section · Files: CSS + JS · Similar idea in: Annnimate Floating Navbar
- [Gooey menu](gooey-menu/): a floating button fans out its actions on an arc, line, grid or circle while the shapes melt together; icons stay sharp; Escape closes · Files: CSS + JS + SVG filter · Similar idea in: Annnimate Gooey Menu, Skiper `skiper46`
- [Morphing accordion](goo-accordion/): the answer fills with water: a stream, splashes, waves, then calm; real buttons and regions · Files: CSS + JS, one small canvas per open answer · Similar idea in: Annnimate Morphing Accordion
- [Morph](morph/): shared-element transitions with FLIP: a card morphs into a dialog, a row grows into a detail panel, a bento tile takes the big slot; `xfxFlip()` helper · Files: CSS + JS · Similar idea in: Annnimate Morphing Dialog, Morphing List, Bento Focus
- [Infinite grid](infinite-grid/): a gallery that wraps in every direction; drag, swipe, sideways wheel or arrow keys, with momentum; a drag is never a click · Files: CSS + JS · Similar idea in: Annnimate Infinite Draggable Grid, Skiper `skiper73`
- [Orbit gallery](orbit-gallery/): a ring of soft photos turns around the headline with scroll and drag; fast turns stretch the shapes while the photos counter-stretch and stay upright · Files: CSS + JS · Similar idea in: Annnimate Orbit Gallery
- [Zoom through text](zoom-text/): a giant word grows until the camera flies through the hole of a letter into the next section; drawn as SVG, so the edge stays sharp · Files: CSS + JS · Similar idea in: Annnimate Zoom Through Text
- [Image handoff](image-handoff/): a photo card rises under the hero card, fills the frame, then lands in a real empty slot of the next section while its copy arrives from both sides · Files: CSS + JS · Similar idea in: Annnimate Image Handoff
- [Gradient reveal](gradient-reveal/): a soft banded hill rises from the page and swells until its dark core fills the screen; plain 2D canvas, leans toward the pointer · Files: Canvas + JS · Similar idea in: Annnimate Gradient Reveal
- [Horizontal case](horizontal-case/): vertical scroll walks sideways through a magazine strip; photos wipe up and settle, lines rise, a hairline shows progress; stacks on phones · Files: CSS + JS · Similar idea in: Annnimate Horizontal Case Study
- [Dial](dial/): a big ring of photos that clicks round one step per scroll stop with an elastic landing; `year` mode (months, active on the left) and `portrait` mode (active at the top in colour) · Files: CSS + JS · Similar idea in: Annnimate Year Dial, Portrait Ring
- [Shape stretch](shape-stretch/): plus, capsule, octagon and diamond shapes stretch tall and open onto photos; the outline is redrawn in pixels so corners stay round · Files: CSS + JS + SVG · Similar idea in: Annnimate Shape Stretch
- [Linked panels](linked-panels/): cards joined into one soft shape by concave necks; hover makes room, a hard pull snaps a neck and it grows back · Files: CSS + JS + SVG filter · Similar idea in: Annnimate Linked Panels
- [Rebus](rebus/): a headline of words, small photos, icons and one outlined word in centred lines, like a festival poster; pops in once, photos widen on hover · Files: CSS + JS · Similar idea in: music and festival posters
- [Glass](glass/): frosted panels that stay readable: blur and saturation behind, a light from the corner, a long soft shadow and no border; solid fallback and `prefers-reduced-transparency` · Files: CSS · Similar idea in: Dribbble glassmorphism, Apple

## Use one

Copy the folder of the effect into the project, link its CSS and load its JS at the end of `body` (or import it
in a framework component and run it after mount). Markup and options are at the top of each file.

```html
<link rel="stylesheet" href="fx/expand-panels/expand-panels.css">
<ul class="xfx-expand">
  <li><a href="/work/a"><img src="a.jpg" alt="Project A"><p class="xfx-expand-title">Project A</p></a></li>
  …
</ul>
```

The gooey effect needs this filter once per page:

```html
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <filter id="xfx-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b"/>
  <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" result="g"/>
  <feComposite in="SourceGraphic" in2="g" operator="atop"/></filter>
</svg>
```

Colours come from the page tokens (`--bg`, `--surface`, `--text`, `--accent`, `--font-display`, `--font-mono`).
Open [demo.html](demo.html) locally to see all of them; the demo uses generated gradients instead of photos.

## Hybrid set

Two ideas in one piece, added in January 2027. All of them are live at the top of [the showcase](https://denysovski.github.io/ProUI/#hybrids).

- [Ribbed light](ribbed-light/): light behind upright ribs as the background of a page or a card, from the LUNIS handbook. Six shapes, drawn once, so scrolling costs nothing · Files: CSS + JS (canvas)
- [Glass tabs](glass-tabs/): glass and the Settle model. The glass reaches for the new tab first, its back side follows a beat later · Files: CSS + JS
- [Glass stack](glass-stack/): stack scroll and toasts. Notices lie on each other and spread out on hover, focus or tap; each can be removed · Files: CSS + JS
- [Live pill](live-pill/): settle menu, icon morph and a progress line. One pill is the button, the work and the result · Files: CSS + JS
- [Rib swap](rib-swap/): ribbed glass and image tabs. The next panel or photo comes in through ribs, from the middle out · Files: CSS + JS
- [Compare](glass-compare/): two pictures or two whole screens and one white line between them that can be dragged; a real range input for the keyboard · Files: CSS + JS

## Budget and licence

Every effect here counts against the effect budget (`EF-20`) except the theme toggle, roll link and count up,
which are small interface details, and the filter swap, which is the required behaviour of any filter (`MO-29`). All of them belong to the Quiet kit and fit any other kit.

Original ProUI code under the [ProUI licence](../../../LICENSE.md): use it in projects you build with a purchased copy of ProUI. No code from Skiper UI or Annnimate.

## Premium set

The ten interactions that make a product feel finished and that an agent leaves out unless asked, after a video by Charles Liu, plus the quiet card hover measured on Apple's store by Manuel Mayrhofer (both December 2026). The code is new. Try them in [premium-demo.html](premium-demo.html). Rules: `MO-42`, `IX-34`.

- [lift](lift/): the hover for every card, 1 % and a deeper shadow in 0.3 s; dark pages get a lighter edge; `data-xfx-edge` is a border for plain photos that fades in and out. Not an effect, the default.
- [quick-modal](quick-modal/): a `<dialog>` that comes in 240 ms and leaves in 130 ms, page behind it does not scroll. Also a default.
- [photo-bend](photo-bend/): a photo opens from its own place to full size and bends a little on the way.
- [blur-slide](blur-slide/): the next step slides in with a little blur, back goes the other way. For short questions and settings.
- [rim-glow](rim-glow/): a soft light inside the edge of the one main button, slowly changing between two brand colours.
- [snap-slider](snap-slider/): the knob is drawn to every stop and glides into it; a real range input underneath.
- [word-stream](word-stream/): answers fade in word by word, also while they are still arriving.
- [travel-tip](travel-tip/): one tooltip for a group that slides to the button you are on.
- [dot-loader](dot-loader/): sixteen dots with eight orders of light (sweep, spiral, ripple, rain, wave, clock, close, snake) and six soft shapes (ring, bars, bounce, orbit, echo, tile).
- [gap-reorder](gap-reorder/): a dragged row lifts and the others make room, to the first and the last place, with arrow keys too.
- [gravity-dissolve](gravity-dissolve/): a deleted photo breaks into grains that fall faster and faster; offer Undo after it.

Pick two or three from the last nine for one product. Rim glow, gravity dissolve and photo bend count against the budget (`EF-20`); the others are behaviour.

## Settle set

Built on the [easing model](../../easing/README.md) of ProUI, after two videos of December 2026. See them move: [demo.html](../../easing/demo.html).

- [Settle menu](settle-menu/): a small bar at the bottom opens into the whole menu, wider first and taller a beat later, links land one by one, the others step back when one is pointed at (`MO-44`, `MO-45`) · Files: CSS + JS
- [Icon morph](icon-morph/): the lines of one icon flow into another in 300 ms: save to saved, menu to close, play to pause, copy to done, or your own pair of paths (`MO-46`) · Files: CSS + JS

## App navigation set

Ten ways to give an app's navigation one idea of its own while everything stays where people expect it, after a video by Arshan Adili (December 2026). One folder, [app-nav](app-nav/); the markup of each is in [app-nav-demo.html](app-nav-demo.html). Rules: `NV-17`, `PS-28`.

- **Shrinks on scroll** (`data-shrink`): the bar folds to the current tab on the way down and returns on the way up.
- **Floating pill** (`.xbar`): the base of all of them.
- **Grows into a menu** (`.xgrow`): the bar itself becomes the panel, for "Add" and "More".
- **Swipe between tabs** (`.xpager`): the marker follows the finger, not a timer.
- **Icons that answer** (`data-pop`): the tapped icon hops once.
- **Search at the bottom** (`.xfind`): by the thumb, above the keyboard, best match closest.
- **Drawer that pushes** (`.xpush`): the screen moves aside and stays visible.
- **Hold for shortcuts** (`.xhold`): long press, right click or arrow up.
- **Title that shrinks** (`.xbig`, `.xtop`): a big heading becomes the small one in the bar.
- **Swipe back anywhere** (`.xback`): only a clearly sideways drag counts, and there is always a Back button.

