[Effects](README.md) · [Briefs](../briefs/README.md) · [Kits](../kits.md)

# Prompts for every effect

One line for each of the eighty-five. Replace what is in `<angle brackets>`, and put this ending under it once:

```text
Use the ready code in motion/effects/fx/<folder>/ (markup and options are at the top of its files).
Colours, type, radius and spacing from the project's tokens; real content only.
Count it against the effect budget (EF-20), except feedback and navigation.
Check it by mouse, by touch at 390 px, by keyboard, and with reduced motion.
```

An effect with a [brief](../briefs/README.md) has a longer prompt there, for building it in GSAP or React.

## Effects

- [`settle-menu`](settle-menu/): Give <site> a small bar at the bottom with <name> and Menu that opens into <4 to 6 links>: width first, height 120 ms later, then the links 60 ms apart. Closes in 300 ms. Links at 44 px, no icons, no subtitles.
- [`icon-morph`](icon-morph/): When <save> is pressed, let the icon flow from <bookmark> into <check>, feel <spring>, 300 ms, also backwards and when pressed again half way.
- [`button-reactions`](button-reactions/): Give the buttons of <site or app> one hover reaction, <sweep>, everywhere. Where a button does work, let it show the real result: <load, copied, cart, send>. Connect each to its promise through xb:run; a failure shakes and says what went wrong. No other reactions on the site.
- [`size-finder`](size-finder/): Put "Find my size" next to the sizes and in the header of <shop>. Use the shop's own size tables <tables>, one per brand and kind. After "Save my size": size chosen beforehand, pieces in stock in it first, a switch "Only in my size". Say that height and weight stay on the device.
- [`ribbed-glass`](ribbed-glass/): Fill <the hero> with a glow behind ribbed glass in five colours of <hue>, from nearly black to a bright core. The core stays under a tenth of the area and away from the headline; the text stands on the dark side. Once per page.
- [`real-glass`](real-glass/): Put <player, booking panel or bottom bar> on real glass over <photo, film or gradient>. Light from <top left> as in the picture, flat and readable in the middle, bent only at the rim, a hint of colour there. White words pass at the lightest spot. Nothing else on the page is glass; Safari and Firefox get the frosted version over living pages.
- [`gradient-field`](gradient-field/): Fill <hero, one card or the end of the page> with a <corner> field in the hue of <brand colour>, darkest first, light from <top right>, still. Colour under a third of the area, words on the calm side, contrast checked at the lightest spot.
- [`progressive-blur`](progressive-blur/): Put a progressive blur along the bottom edge of <photo or scroll area> so the caption on it stays readable. Band about 40 % of the height, strongest blur 12 px, no dark box behind the text.
- [`scroll-fade`](scroll-fade/): Let <scrolling list, tabs or carousel> fade out softly at the edges where more content follows, and end sharp where nothing does.
- [`expand-panels`](expand-panels/): Show <4 to 6 projects or rooms> as a row of tall photo panels. The one under the pointer or focus widens and its title rises. Each panel is a link; on phones they stack.
- [`stack-scroll`](stack-scroll/): Let <3 to 5 cards, or whole sections> stack while scrolling: each holds, the next slides over it, the covered one shrinks and dims. Cards use data-xfx-stack, sections data-xfx-sstack.
- [`coverflow`](coverflow/): Show <5 to 12 covers or products> as a snap carousel with a slight 3D tilt on the sides. Swipe, arrow buttons and keys all work, and it stays usable without JavaScript.
- [`theme-toggle`](theme-toggle/): Add a light and dark switch to <header>. The new theme opens in a circle from the button. It follows the system on the first visit and remembers the choice.
- [`roll-link`](roll-link/): On the links in <main navigation or footer>, let the letters roll up one after another on hover and focus, with a copy coming from below. Screen readers get the whole word once.
- [`gooey`](gooey/): Let <the shapes behind a menu, tabs or a loader> melt together where they touch. The filter goes on a background layer only; text and icons stay sharp above it.
- [`scroll-draw`](scroll-draw/): Draw <the line illustration or connector> as its section passes, from data-start 0.85 to data-end 0.25. The drawing explains something: a route, a process, a plan.
- [`progress-ring`](progress-ring/): Add a small ring to <long article> that fills with reading progress and returns to the top on click.
- [`count-up`](count-up/): Count <2 to 4 real numbers with a source> up once when they come into view. The final value is in the HTML and formatted for the language of the page.
- [`filter-swap`](filter-swap/): When <chips or tabs> filter <the grid>, the shown items fade out and drop 14 px, the set swaps at 260 ms and the new ones rise 45 ms apart. Nothing grows, flies or shuffles.
- [`petal-loader`](petal-loader/): Cover <the heavy 3D first screen> with a loader made of the brand's simple shapes, filled one by one in the accent. Hide it only after every stage of the scene has rendered once. Not for ordinary pages.
- [`dock-menu`](dock-menu/): Build the navigation of <site> as a dark pill at the bottom centre that grows into a frosted panel, 640 ms, links 50 ms apart, while the page steps back. Escape closes it and focus stays inside.
- [`recede-hero`](recede-hero/): Let the hero of <page> sink at 0.15 of the scroll under a growing shade while the next, light section slides over it.
- [`blur-lines`](blur-lines/): Bring in <headline or statement> out of a real blur: every word sharpens and rises half a line, each line a beat after the one above. `xfxLines(el, text)` plays it again.
- [`hover-members`](hover-members/): Show <the team or the works> as a row of cards over one giant word. The whole panel is the target: the card under the pointer opens and the word becomes its name; tap and keyboard do the same. Never more than two words at a time, so quick movement cannot pile them up.
- [`word-split`](word-split/): Put a small photo between <word one> and <word two>. On scroll it grows until it fills the screen and <a short sentence> arrives on it. One photo from the beginning to the end.
- [`scroll-fill`](scroll-fill/): Fill <one statement of 15 to 40 words> from grey to ink, word by word, as it crosses the screen. The grey must be readable too.
- [`card-expand`](card-expand/): Let <the dark section> arrive as an inset rounded card and square off to the full width as it scrolls in; its headline rises at the end.
- [`focus-words`](focus-words/): Move four corner brackets from word to word through <short statement> while scrolling. The framed word stays sharp, the rest softens but stays readable.
- [`focus-pull`](focus-pull/): Behind <3 to 5 menu words> runs one muted film. Hovering or focusing a word blurs the film like a camera losing focus.
- [`underline-swap`](underline-swap/): On text links in <place>, the underline leaves to the right and comes back from the left on hover and focus. At rest it is visible.
- [`hide-header`](hide-header/): Hide the header of <site> on the way down and return it on the way up. It always shows near the top and while something in it has focus.
- [`tunnel`](tunnel/): Fly through a tunnel of <round or square> rings between <chapter one> and <chapter two> while the section is pinned for 3 screens. The heading is real text.
- [`image-tunnel`](image-tunnel/): Hang <8 to 24 projects> on the four walls of a tunnel that scrolling flies through. They stay a normal list of links in the HTML; reduced motion shows a grid.
- [`genie-scroll`](genie-scroll/): End <section> by pinching it to a point and pulling it in, like a window going to the dock. data-target sets where the point is.
- [`press`](press/): Give every button, card and row of <app> a pressed state on pointer-down. Likes, saves and toggles change at once and roll back with a message when the request fails.
- [`skeleton`](skeleton/): While <orders, feed or table> loads, show grey blocks in the real layout, only after 150 ms. On a refresh keep the last data on screen.
- [`page-transitions`](page-transitions/): Give <multi-page site> one transition: <fade, slide, window, card, wipe, columns or smoke>, under 900 ms. Browsers that can't do it simply change the page.
- [`gooey-preloader`](gooey-preloader/): Before <heavy first screen>, let blobs merge into one disc while a counter steps to 100, then grow the disc over the hero. It waits for the real load and starts the hero on xfx:loaded.
- [`bubble-tabs`](bubble-tabs/): Show <3 to 5 topics> as tabs whose words are circles that really push each other. Shared circles travel, the pointer moves through them, and one can be thrown. They always fit the box and rest when they lie still.
- [`image-tabs`](image-tabs/): Show <3 to 5 services or rooms> as tabs beside one large photo. On a change the frame pulls back to 90 %, cuts and the next photo settles from 110 %.
- [`alternating-timeline`](alternating-timeline/): Tell <the history or process> on a centre line that follows the scroll. Entries alternate sides and each plays its own reveal once. One column on phones.
- [`timeline-steps`](timeline-steps/): Explain <3 to 6 steps> with a photo that stays beside them. Each step wipes its own photo in on a diagonal and never stops half way. Steps have names, not numbers.
- [`hover-index`](hover-index/): List <8 to 20 projects> in large type on dark. Rows light up by their distance from the pointer and a card in the corner wipes to the photo. Focus does the same.
- [`floating-navbar`](floating-navbar/): Let the full-width header of <site> close into a centred pill after 120 px and fold the brand to its first letter.
- [`gooey-menu`](gooey-menu/): Put a round button in the corner of <mobile site or app> that fans out <3 to 5 actions>. The shapes melt together on the way, the icons stay sharp, Escape closes it.
- [`goo-accordion`](goo-accordion/): Show <4 to 8 questions> where the answer fills with water: a stream runs out of the question, splashes, rises with waves and comes to rest behind the words. Real buttons with aria-expanded; set the two colours in data-water.
- [`morph`](morph/): Let <a card, a row or a bento tile> grow into its detail and shrink back to the same place. The dialog is a real <dialog>, Escape closes it.
- [`infinite-grid`](infinite-grid/): Show <15 or more pictures> on a wall that can be dragged in every direction without an end, also by swipe and arrow keys. A drag never opens a link.
- [`orbit-gallery`](orbit-gallery/): Turn <8 to 12 photos> in a ring around <headline> with scroll and drag. Photos stay upright.
- [`zoom-text`](zoom-text/): Enlarge <one word> while scrolling until the camera flies through the hole of one of its letters (data-letter: a, b, d, e, g, o, p, q) into <next section>. Choose a typeface with open holes.
- [`image-handoff`](image-handoff/): Let <one photo> rise under the hero, fill the screen and land in its real place in <next section> while the text arrives from both sides.
- [`gradient-reveal`](gradient-reveal/): Before <dark section>, let a soft banded hill rise and swell until its dark core fills the screen. Three colours from the palette.
- [`horizontal-case`](horizontal-case/): Turn the scroll of <one case study> into a sideways walk through text and photos of different sizes. On phones it is a normal column.
- [`dial`](dial/): Set <months or people> on a big ring that clicks round one step per scroll stop. data-mode year or portrait. Clicking an item jumps to it.
- [`shape-stretch`](shape-stretch/): Show <3 to 5 categories> as simple shapes that stretch tall and open onto photos when the row comes into view.
- [`linked-panels`](linked-panels/): Join <3 to 4 cards> into one soft shape. The hovered one makes room; a hard pull snaps the neck and it grows back.
- [`rebus`](rebus/): Set <a sentence> as a rebus in centred lines: heavy words, small photos, icons and one outlined word. The full sentence is in aria-label.
- [`glass`](glass/): Put <booking box or navigation> on frosted glass over <photo or video>. Text passes contrast at the lightest and darkest spot; without blur support the panel is solid.
- [`lift`](lift/): Give every clickable card on <page> the quiet hover: at most 1 % larger and a deeper shadow in 0.3 s. Cards that lead nowhere don't move.
- [`quick-modal`](quick-modal/): Build <the dialog> as a real <dialog> that comes in 240 ms and leaves in 130 ms. Escape, a click outside and Cancel close it, and focus returns to the button.
- [`photo-bend`](photo-bend/): Open <photo> from its own place to full size with a slight bend on the way. Escape and a click close it.
- [`blur-slide`](blur-slide/): Move between <the steps of a short setup>: the next one slides in with a little blur, back goes the other way. The address changes with each step.
- [`rim-glow`](rim-glow/): Give <the one main button> a soft light inside its edge that slowly moves between two neighbouring brand colours. No other button gets it.
- [`snap-slider`](snap-slider/): Let people choose <rooms, guests or a size> with a slider whose knob is drawn to every stop and glides into it when it is let go. Labels stand under the stops. A real range input is underneath.
- [`word-stream`](word-stream/): Show <the assistant's answer> word by word as it arrives, each fading in. Screen readers get the finished text once.
- [`travel-tip`](travel-tip/): Give <the toolbar> one shared tooltip that slides to the button you are on. 350 ms before the first, none after that.
- [`dot-loader`](dot-loader/): For <a wait of unknown length>, show sixteen dots lighting up as <sweep, spiral, ripple, rain, wave, clock, close or snake>, or one of the soft shapes <ring, bars, bounce, orbit, echo, tile>. A known length gets a progress bar.
- [`gap-reorder`](gap-reorder/): Let people reorder <the list> by dragging: the row lifts, the others make room, and the first and last place are reachable. Arrow keys on the handle do the same, and the new order is saved.
- [`gravity-dissolve`](gravity-dissolve/): When <a photo> is deleted, let it break into grains that fall faster and faster, under a second, then offer Undo.

## Hybrids

- [`ribbed-light`](ribbed-light/): Use ribbed-light from motion/effects/fx/ribbed-light/ as the background of <page>: shape <arc, wave, crown, horizon, rise or rings>, five colours from the darkest to the lightest of <brand>, data-rise on the first screen, data-dim .5 where text stands on it. Never redraw it while scrolling.
- [`glass-tabs`](glass-tabs/): Use glass-tabs from motion/effects/fx/glass-tabs/ for <two to five views> over <photo or gradient>. Connect every tab to its panel with aria-controls.
- [`glass-stack`](glass-stack/): Use glass-stack from motion/effects/fx/glass-stack/ for <notices>. Newest first, five at most, every one can be removed, nothing that needs an answer disappears by itself.
- [`live-pill`](live-pill/): Use live-pill from motion/effects/fx/live-pill/ for <upload, payment or booking>. Connect progress() to the real progress; if it fails, show a state that says what to do.
- [`rib-swap`](rib-swap/): Use rib-swap from motion/effects/fx/rib-swap/ for <three to six panels or photos>. Any element works as a panel. Start it from buttons or a press, with real alt texts for photos.
- [`glass-compare`](glass-compare/): Use glass-compare from motion/effects/fx/glass-compare/ for <before> and <after>: two images, or two elements with data-side="before" and "after", for example a wireframe and the finished screen. One white line with an arrow on each side; only the line can be dragged, so keep both pictures dark or coloured where it stands.

## App navigations

All in [`app-nav`](app-nav/). One main pattern per app (`NV-17`).

- **Shrinks on scroll** (`data-shrink`): In <app>, fold the bottom bar to the current tab on the way down and open it again on the way up.
- **Floating pill** (`.xbar`): In <app>, float the bottom bar as a pill above the content, inside the safe area, with <3 to 5 tabs>.
- **Grows into a menu** (`.xgrow`): In <app>, let the bar itself grow into the panel for <Add or More>.
- **Swipe between tabs** (`.xpager`): In <app>, let people swipe between <tabs>; the marker follows the finger.
- **Icons that answer** (`data-pop`): In <app>, let the tapped icon hop once.
- **Search at the bottom** (`.xfind`): In <app>, put search by the thumb, above the keyboard, with the best match closest.
- **Drawer that pushes** (`.xpush`): In <app>, open <the side menu> by moving the screen aside, still visible.
- **Hold for shortcuts** (`.xhold`): In <app>, show <3 to 4 shortcuts> on a long press, right click or arrow up.
- **Title that shrinks** (`.xbig, .xtop`): In <app>, let the big title of <screen> become the small one in the bar.
- **Swipe back anywhere** (`.xback`): In <app>, go back with a clearly sideways swipe anywhere, and keep a Back button.
