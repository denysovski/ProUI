# Annnimate catalogue

> Every animation listed on [annnimate.com/animations](https://annnimate.com/animations) in November 2026
> (168 pages), described in our own words so you can ask for the idea by name and build it with GSAP.
> Annnimate is a paid library; nothing from its code is in ProUI. The 21 free ones and 33 more studied in December 2026 have full build
> briefs in [motion/effects/briefs](../briefs/README.md).

[Effects library](../README.md) · [Motion briefs](../briefs/README.md) · [Motion recipes](motion-recipes.md) · [Plain-JS fx](../fx/README.md) · [Kits](../kits.md)

## How to use this list

- Name the idea in the prompt: *"services section as a Services Index"*, *"page change as a Curtain Transition"*.
- Count it against the effect budget (`EF-20`, `EF-21`). A page gets one signature scroll moment, one
  transition style for the whole site and as many quiet UI details as it needs.
- Level: **S** subtle, **M** modern, **I** immersive (`motion/effects/levels.md`). Shaders and WebGL are **I**.
- Every one needs a reduced-motion version and real text in the DOM (`MO`, `AX`).
- Page transitions on multi-page sites: build them on the View Transitions API with a GSAP or CSS
  timeline, and keep them under 900 ms in total (`IN-24`).

## Contents

[Page transitions](#page-transitions) · [Section transitions](#section-transitions) · [Scroll](#scroll) · [Sections](#sections) · [UI components](#ui-components) · [Menus](#menus) · [Buttons](#buttons) · [Shaders](#shaders) · [Experimental](#experimental)

## Page transitions

- **Card Transition**: the page shrinks into a card on a dark stage, a sheet rises inside it, the next page grows back to full screen · Level: M
- **Circle Transition**: two dark circles grow from the click point, then the new page opens as a hole from the same spot · Level: M
- **Columns Transition**: five columns rise one after another and leave upward like blinds (three on phones) · Level: M
- **Curtain Transition**: a panel rises from the bottom, covers the page and carries on off the top · Level: S
- **Diagonal Transition**: the next page drops in with a slanted edge that flattens on landing; the old page sinks and dims · Level: M
- **Fade Transition**: a plain cross-fade, no cover · Level: S
- **Match Cut Transition**: the page pulls back and speeds up, cuts to the next page at the smallest size, which springs forward · Level: M
- **Morph Transition**: a photo on one page moves and resizes into the same photo on the next (shared element) · Level: M
- **Reel Transition**: a dark panel wipes up and flashes a reel of images; the last one stays as the panel leaves · Level: I
- **Rows Transition**: five horizontal bands slide across, top to bottom, cover and leave on the other side · Level: M
- **Slide Over Transition**: the next page slides up over the current, which sinks, dims and drifts up behind · Level: S
- **Smoke Transition**: the new page arrives through a ragged smoke mask that billows from the click · Level: I
- **Swing Transition**: a dark square swings in around the bottom-left corner, holds, swings out round the bottom-right · Level: M
- **Window Transition**: a thin window strip at the bottom grows to full screen while the old page grows past and dims · Level: M
- **Wipe Transition**: a panel sweeps in from the left, overtakes the page and carries on out to the right · Level: S

## Section transitions

- **Card Expand**: the next section rises as an inset dark card and squares its corners as it reaches full width · Level: M
- **Color Shift**: the whole page blends background, text and grey into the next section's palette as it arrives · Level: S
- **Gradient Reveal**: a soft coloured hill rises from the bottom and swells until its dark core fills the screen · Level: M
- **Horizon Gradient**: the next dark section rises like a planet's edge with a sunrise rim, flattens and fills the screen · Level: I
- **Image Handoff**: the hero is a rounded card; a photo card rises under it and pushes the seam up, then shrinks into the next section · Level: M
- **Pixel Wipe**: a dark hero breaks into square pixels flipping to the light section below in a ragged front · Level: M
- **Section Stack**: each section holds while the next slides over it; the covered one scales down, rounds and dims · Level: S
- **Split Reveal**: the section splits down the middle and both halves swing open like doors onto the next · Level: M
- **Word Split Expand**: a small photo between two words grows to fill the screen, cutting through a few photos on the way · Level: M

## Scroll

- **Character Appear**: characters fade in one by one with no movement, in order or at random · Level: S
- **Crossover Text**: a headline changes colour exactly where photos scroll under it, so image edges slice through letters · Level: M
- [Echo Headline](../briefs/echo-headline.md): one word grows a 3D slab of fading copies of itself as you scroll · Level: I
- **Focus Text**: four corner brackets jump from word to word; the framed word stays sharp, the rest softens · Level: M
- **Folding Text**: characters fold and unfold in 3D on X or Y as you scroll · Level: M
- **Hide Header**: the header hides on the way down and returns on the way up, with zones where it always shows · Level: S
- **Inline Image Headline**: small photos tucked between words open their slots and push the words apart · Level: M
- **Mask Reveal**: content opens through a circle, oval, blob or image mask as you scroll · Level: M
- **Morph Gap**: two words part and a small shape between them morphs dot → square → diamond → bar through the palette · Level: M
- **Multi Flip**: a pile of overlapped, rotated cards flies out to grid positions (Flip) · Level: M
- **Noise Image Reveal**: an image tears open from the middle with a rough circle when it enters · Level: M
- **Paragraph Indent**: lines rise from a mask, then the first line slides right to open an indent where a small image fades in · Level: S
- **Parallax**: layers at different speeds · Level: S
- **Popping Text**: characters pop in with a random rotation and a bounce, in a staircase layout · Level: M
- [Process Rail](../briefs/process-rail.md): a bead draws a line through steps that light up as it passes · Level: M
- **Progress**: reading progress as a ring, a bar or a counter · Level: S
- **Project Wheel**: project titles sit on a big turning wheel; the one in the middle lights up and swaps the photo · Level: M
- [Rotating Words](../briefs/rotating-words.md): a wheel of words with the centred one sharp · Level: M
- **Scatter Cluster**: a pile of photo and stat cards scatters to its places and uncovers the headline · Level: M
- **Scribble Highlighter**: a hand-drawn circle or underline draws itself around one word · Level: S
- **Shape Reveal**: images open through a soft shape (pebble, arch…) that grows while the photo stays still · Level: M
- **SVG Draw Path**: a stroke draws from 0 to 100 % through the section · Level: S
- **Text Fill Wave**: a headline fills with colour line by line, with a bright accent riding the fill edge · Level: M
- **Text On Path**: words appear one by one along an invisible curve · Level: M
- **Text Reveal**: words or characters rise with a stagger · Level: S
- **Text Split Zoom**: an image grows from nothing between split words and pushes them apart · Level: M
- **Velocity Clip**: elements clip more the faster you scroll · Level: M
- **Velocity Type**: a variable font gains weight, width and slant from scroll speed, then relaxes · Level: M
- **Word Roller**: the first word of a sentence rolls through an endless list as you scroll · Level: M
- **Zoom Through Text**: a big word grows until you fly through the gap between two letters into the next section · Level: I

## Sections

- **Alternating Timeline**: a centre line draws down; entries alternate text and photo as it reaches them · Level: S
- **Arc Carousel**: round photos travel along one thin arc; the current one large, neighbours smaller · Level: M
- **Breakout Media**: a film band beside the copy grows to every edge as you scroll · Level: M
- **Capsule Hero**: two giant letters split to show a video in a rounded capsule; click to fill the screen · Level: M
- **Card File Hero**: a long file of photo cards on edge under a headline rises in a wave under the pointer · Level: M
- **Cast List**: a centred category list with four portrait cards around it; picking a category swaps all photos · Level: M
- **Column Gallery**: columns raise a slice of photo on hover; click opens them into one full-bleed picture · Level: M
- **Container Scroll**: an image lying tilted back stands up to face you and fills the grid · Level: M
- [Diagonal Gallery](../briefs/diagonal-gallery.md): a queue of photos steps along a diagonal · Level: M
- **Dock Footer**: the footer is uncovered with a parallax, then its parts rise through masks · Level: S
- **Drift Gallery**: a WebGL deck of cards drifts diagonally; drag to throw, the cursor parts the cards · Level: I
- **Feature Rail**: chapter names pinned left with a sliding indicator, content scrolls right · Level: S
- **Flip Filter**: filtering flies cards to their new spots; a toggle switches grid and list · Level: M
- **Gradient Footer**: a soft glow rises off the bottom edge under a giant brand name that fits the width · Level: S
- **Grid Chapters**: three chapters on a visible grid; pinned centre text swaps line by line, images drift at their own speeds · Level: M
- **Horizontal Case Study**: vertical scroll becomes a sideways magazine walk through a project · Level: M
- **Hover Image Headline**: letters near the cursor shrink away and product photos grow in their place · Level: I
- [Hover Index](../briefs/hover-index.md): project names brighten by distance to the cursor; a preview wipes in the corner · Level: M
- **Image Tabs**: each tab owns a photo; switching pulls the frame back and hard-cuts to the next · Level: M
- **Logo Shuffle**: a fixed hairline grid of client logos turns over one cell at a time as you scroll · Level: S
- **Network Globe**: a draggable dotted globe turns to a chosen location and draws routes · Level: I
- **Orb Process**: a ring of step names turns each step to the top around a living orb · Level: M
- **Orbit Gallery**: a ring of soft-shaped photos turns around the headline; drag to throw · Level: M
- **Parting Text**: one photo holds the centre; manifesto lines part around it like water around a stone · Level: M
- **Photo Pile**: photos land along a curve, growing as they pile up over the headline · Level: M
- **Portrait Ring**: a ring of portraits turns the next one into the top slot as you scroll · Level: M
- [Pricing](../briefs/pricing.md): prices roll digit by digit on the monthly/yearly switch · Level: S
- **Process List**: a pinned how-we-work list; each step comes forward with a line and an image · Level: S
- **Rising Cards**: a fixed headline while product cards rise over it one by one · Level: M
- **Rising Stats**: five stat cards rise and straighten into a grid; numbers roll like an odometer · Level: S
- **Score Columns**: scores sit in circles at the height of their value; the year rolls and circles move · Level: M
- **Services Index**: left side holds, right side scrolls; the centred service darkens and a thumbnail opens a gap · Level: S
- [Stacking Cards](../briefs/stacking-cards.md): cards slide up and cover the last, which shrinks and tilts away · Level: M
- **Step Wipe**: a tall section wipes between product steps; background and card clip open together · Level: M
- **Team Roster**: group chips filter a card slider; a blurred panel shows a profile · Level: S
- **Testimonial Globe**: a WebGL sphere of images with frosted testimonial cards · Level: I
- **Timeline Steps**: a sticky photo frame wipes in a new photo diagonally as each step reaches the middle · Level: S
- **Word Stream**: a long list lights up word by word with the scroll and drifts up into a blur · Level: M
- **Wipe Slider**: full-screen slides wipe open from the direction of travel; titles mask out and in · Level: M
- **Year Dial**: photos ride a big dial of months that clicks round with an elastic landing · Level: M

## UI components

- [Accordion](../briefs/accordion.md): animated height and a line-by-line text reveal · Level: S
- **Bend Slider**: a range slider whose line arcs up when you hold the knob · Level: M
- **Bento Focus**: clicking a small bento tile grows it into the big slot; the rest re-settle · Level: M
- **Bubble Tabs**: tabs swap a cluster of image and word circles; shared ones glide, others pop · Level: M
- **Card Fan**: a stack of cards fans into an arc on hover; the hovered card blooms most · Level: S
- **Circular Slider**: drag a handle round a ring to set 0–100 · Level: S
- [Curtain Slider](../briefs/curtain-slider.md): the outgoing image is cut into twelve columns that wipe away one by one · Level: M
- **Depth Stack**: a squared stack of product cards steps back in perspective on hover · Level: M
- **Detail Drawer**: the hero is the trigger; a detail panel pushes it aside with a parallax clip · Level: M
- [Dual Scramble](../briefs/dual-scramble.md): text scrambles through the accent, then resolves · Level: S
- **Expanding Strip**: tall edge-to-edge panels; the hovered one blooms wide · Level: S
- [Feature Dialog](../briefs/feature-dialog.md): a tall dialog rises from a tile with a gradient band · Level: S
- **Gooey Filter Chips**: chips fly into a tray and merge with a gooey neck; the count rolls · Level: M
- **Gooey Toast**: toasts stack joined by stretching necks; hover fans them · Level: M
- **Hoverable List**: rows fill with an organic curve from the side the cursor entered · Level: S
- **Image Follow List**: hovering list rows shows an image that follows the cursor · Level: S
- **Index Wipe**: a full-screen index; hovering wipes its photo in from the direction of travel · Level: M
- **Infinite Draggable Grid**: a looping draggable grid with momentum · Level: M
- **Infinite Parallax Slider**: a looping slider with layers at different speeds · Level: M
- **Lens Rail**: a draggable strip; the photo passing the middle grows as under a magnifier · Level: M
- **Linked Panels**: stacked cards joined by concave necks that stretch on hover and snap apart · Level: M
- [Magnetic Tag Cloud](../briefs/magnetic-tag-cloud.md): tags knocked by the cursor spring back to their spots · Level: M
- **Mask Slider**: pressing pulls masks in; moving bows them into a pillow shape · Level: M
- **Match Cut Slider**: slides change with a match cut: pull back, cut at the same size, spring forward · Level: M
- **Morphing Accordion**: answers pour out of their question pill like liquid · Level: M
- **Morphing Dialog**: a trigger morphs into the dialog (Flip on shared ids) · Level: S
- **Morphing Island**: a pinned capsule names the current section and grows into a section list · Level: S
- **Morphing List**: a clicked row grows into a detail panel; its parts travel to their new places · Level: M
- **Morphing Select**: the dropdown is born from the trigger with a gooey separation · Level: M
- **Morphing Tabs**: the highlight pill is joined to the panel by a curved neck that follows it · Level: M
- **Morphing Tooltip**: one tooltip slides and resizes between toolbar buttons · Level: S
- **Multi-Step Form**: three steps with direction-aware slides; the button morphs into a dot and a tick · Level: S
- **Photo Stack Gallery**: a stack unfolds into a strip and a large featured photo · Level: S
- **Pill Stepper**: plus and minus roll the digits up or down; holding repeats faster · Level: S
- **Radial Gallery**: a slow ring of image cards behind a hero or CTA · Level: M
- [Scale Slider](../briefs/scale-slider.md): squares shrink toward one edge; drag, throw or drift · Level: M
- **Spiral Gallery**: an endless helix of cards climbing around an axis · Level: I
- [Split Flap Board](../briefs/split-flap-board.md): station-board tiles riffle to the next result · Level: M
- **Text Morph**: characters move smoothly as you type (Flip) · Level: S
- **Text Scramble**: characters cycle through a charset before resolving · Level: S
- **Tooltip**: follows the cursor or anchors to an element · Level: S
- **Typewriter**: types, pauses and deletes a list of phrases · Level: S
- **Video Player**: custom controls; fullscreen grows the player out of its place · Level: S

## Menus

- [Floating Navbar](../briefs/floating-navbar.md): a wide header folds into a floating pill on scroll · Level: S
- **Fullscreen Slide Menu**: the page slides, turns and shrinks away while a dark overlay slides in like a turned page · Level: M
- **Mega Menu**: one dropdown that morphs height between groups, direction-aware content, hover intent · Level: S
- **Morphing Pill Menu**: a small Menu pill grows into the whole navigation panel; links cascade by letter · Level: M
- [Multi-Level Drawer Menu](../briefs/multi-level-drawer-menu.md): two drawer panels revealed by clip-path · Level: S
- **Preview Menu**: a dark panel grows from the logo; hovering a link slides a filmstrip of previews · Level: M

## Buttons

- **Jiggly Button**: squashes like jelly on press and wobbles back, poked from the side the cursor enters · Level: M

## Shaders

- [ASCII Overlay](../briefs/ascii-overlay.md): characters bloom over the bright parts of a photo · Level: I
- **ASCII Image**: a picture redrawn as characters that type themselves in · Level: I
- **Condensation**: a fogged window over media; drops run down and the cursor wipes a streak · Level: I
- **Dither Cursor Trail**: a cursor trail breaking into ordered-dither dots · Level: I
- **Dithering**: a 2-colour Bayer dither of an image or video with a reveal lens · Level: I
- **Edge Carousel**: discs never get cut at the edge: they smear into the border as a streak · Level: I
- **Focus Tiles**: small tiles scan a video and magnify their patch · Level: I
- **Fog Reveal**: a fog bank rolls up and clears onto a different photo · Level: I
- **Gooey Hover Reveal**: drawing with the cursor cuts a liquid hole through a cover · Level: I
- **Image Dissolve Scroll**: fBm noise dissolves one image into the next · Level: I
- **Image Glitch**: a photo behind CRT glass that breaks into static on hover · Level: I
- **Ink Bloom**: a cloud of brand colour bleeds off the top edge and reaches for the cursor · Level: I
- **Mesh Gradient**: up to eight colour anchors orbit; the cursor stirs them · Level: M
- **Scroll Mesh Bend**: layered photos bend like fabric on fast scroll · Level: I
- **Torn Paper Transition**: the first photo tears away to paper, the paper tears to the second · Level: I

## Experimental

- **Dappled Light**: leaf shadows on a wall around a lit patch that follows the pointer · Level: M
- [Elastic Divider](../briefs/elastic-divider.md): a divider line twangs like a string when the cursor crosses it · Level: S
- **Flip Zone**: one media element moves between zones (Flip) as you scroll · Level: M
- **Gooey Menu**: a floating button fans out child actions in a liquid blob · Level: M
- **Gooey Preloader**: blobs swirl into one disc while a counter goes to 100, then the disc opens onto the page · Level: M
- [Image Fly-In](../briefs/image-fly-in.md): images fly toward the viewer around a clear centre · Level: I
- **Image Vignette**: blur, darkening and grain grow toward the edges of a photo (CSS only) · Level: S
- **Infinite Draggable Grid**: see UI components · Level: M
- **Rectangle Text Reveal**: each line is uncovered by a rounded rectangle that shrinks away · Level: S

## Ready in plain JavaScript

Several of these ideas are now in [`motion/effects/fx`](../fx/README.md) without GSAP: Section Stack
(`stack-scroll`), Word Split Expand (`word-split`), Text Fill Wave (`scroll-fill`), Image Handoff
and Card Expand (`card-expand`), Morphing Pill Menu (`dock-menu`), Hide Header, Focus Text
(`focus-words`), and the filter idea of Flip Filter (`filter-swap`).
