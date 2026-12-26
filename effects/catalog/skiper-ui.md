# Skiper UI catalogue

> All 106 components of [Skiper UI](https://skiper-ui.com/components) are in the [full index](#full-index) at the end; the 37 free ones, read from each component page, are described in detail first. Small, polished Framer Motion pieces: scroll stacks, carousels, expanding panels, toggles, progressive blur.

[Effects library](../README.md) · [Kits](../kits.md) · [Motion recipes](motion-recipes.md) · [Install guide](../install.md)

> [!IMPORTANT]
> Free Skiper UI components may be used and changed in personal and commercial projects, **with attribution to Skiper UI** (for example a credit in the footer or the colophon). Their source is not copied into ProUI. Pro components need a paid licence key; they appear only in the full index, as ideas.

## Adding one

Open the component's page, read its source, licence and dependencies there, tell the person what would be added, and after their yes follow the instructions on that page. The steps are in the [install guide](../install.md).

Components land in `components/v1/skiperNN.tsx`. Rename the file and the export to what it does in the project.

## Contents

- [Media](#media)
- [Buttons and toggles](#buttons-and-toggles)
- [Scroll](#scroll)
- [Text](#text)
- [Numbers](#numbers)
- [Backgrounds](#backgrounds)
- [Links and navigation](#links-and-navigation)
- [Surfaces](#surfaces)
- [Carousels](#carousels)
- [Galleries](#galleries)
- [Cursor](#cursor)
- [Utilities](#utilities)
- [Overlays](#overlays)
- [Forms](#forms)

## Media

- [Apple play button](https://skiper-ui.com/v1/skiper3): Play button with a soft hover morph · needs framer-motion · `@skiper-ui/skiper3`
- [Video player 001](https://skiper-ui.com/v1/skiper67): Video preview that opens into a modal player · needs framer-motion, media-chrome, lucide-react · `@skiper-ui/skiper67`

## Buttons and toggles

- [Theme toggle buttons](https://skiper-ui.com/v1/skiper4): Five animated light and dark switches · needs framer-motion, clsx · `@skiper-ui/skiper4`
- [Music toggle btn](https://skiper-ui.com/v1/skiper25): Sound on/off toggle with a vinyl motion · needs framer-motion, use-sound · `@skiper-ui/skiper25`
- [Theme toggle btn](https://skiper-ui.com/v1/skiper26): Theme switch using View Transitions (circle, blur, wipe) · needs framer-motion, next-themes, lucide-react · `@skiper-ui/skiper26`
- [Animated icons 002](https://skiper-ui.com/v1/skiper99): Set of animated icons · needs framer-motion, lucide-react · `@skiper-ui/skiper99`

## Scroll

- [Card stack scroll](https://skiper-ui.com/v1/skiper16): Cards stack and scale back as you scroll · needs framer-motion, lenis · `@skiper-ui/skiper16`
- [Card stack with gsap and rotate](https://skiper-ui.com/v1/skiper17): Scroll stack with rotation, GSAP version · needs gsap, @gsap/react, lenis · `@skiper-ui/skiper17`
- [Svg follow scroll](https://skiper-ui.com/v1/skiper19): SVG line draws itself with scroll progress · needs framer-motion · `@skiper-ui/skiper19`
- [Oliver parallax](https://skiper-ui.com/v1/skiper30): Multi-layer parallax of images · needs framer-motion, lenis · `@skiper-ui/skiper30`
- [Scroll images reveal 003](https://skiper-ui.com/v1/skiper34): Images scale and rotate into place on scroll · needs framer-motion, lenis · `@skiper-ui/skiper34`
- [Scroll with fade effect](https://skiper-ui.com/v1/skiper87): CSS-only fade at the top and bottom of a scroller · `@skiper-ui/skiper87`
- [Scroll progress 001](https://skiper-ui.com/v1/skiper89): Draggable circular reading progress with a number · needs motion, @number-flow/react · `@skiper-ui/skiper89`

## Text

- [3D perspective text](https://skiper-ui.com/v1/skiper28): Headline tilts in perspective with scroll · needs framer-motion, lenis · `@skiper-ui/skiper28`
- [Text Scroll animation](https://skiper-ui.com/v1/skiper31): Letters reveal as the section scrolls · needs framer-motion, lenis · `@skiper-ui/skiper31`

## Numbers

- [Animated number](https://skiper-ui.com/v1/skiper37): Countdown, spring and in-view number animations · needs framer-motion, @number-flow/react, react-intersection-observer · `@skiper-ui/skiper37`

## Backgrounds

- [Canvas crowd](https://skiper-ui.com/v1/skiper39): Canvas of walking illustrated people · needs gsap · `@skiper-ui/skiper39`

## Links and navigation

- [CssLink](https://skiper-ui.com/v1/skiper40): Link with a CSS-only hover animation · needs lucide-react · `@skiper-ui/skiper40`
- [Text roll navigation](https://skiper-ui.com/v1/skiper58): Menu links whose letters roll on hover · needs framer-motion · `@skiper-ui/skiper58`

## Surfaces

- [Progressive Blur](https://skiper-ui.com/v1/skiper41): Layered blur that fades toward an edge · `@skiper-ui/skiper41`
- [Apple squicircle effect](https://skiper-ui.com/v1/skiper63): Squircle corners through an SVG filter · needs lucide-react · `@skiper-ui/skiper63`
- [Gooey Effect](https://skiper-ui.com/v1/skiper64): Gooey liquid merge on any elements · needs framer-motion · `@skiper-ui/skiper64`
- [SVG clip path mask](https://skiper-ui.com/v1/skiper66): Image masked by a custom SVG shape · needs tailwindcss · `@skiper-ui/skiper66`

## Carousels

- [Perspective carousel](https://skiper-ui.com/v1/skiper47): Coverflow carousel in 3D perspective · needs swiper, framer-motion · `@skiper-ui/skiper47`
- [Card swipe carousel](https://skiper-ui.com/v1/skiper48): Stacked cards you swipe away · needs swiper, framer-motion · `@skiper-ui/skiper48`
- [Inverted perspective carousel](https://skiper-ui.com/v1/skiper49): Coverflow with reversed perspective · needs swiper, framer-motion · `@skiper-ui/skiper49`
- [Creative carousel 001](https://skiper-ui.com/v1/skiper50): Single image slider with a focus effect · needs swiper, framer-motion · `@skiper-ui/skiper50`
- [Creative carousel 002](https://skiper-ui.com/v1/skiper51): Slider with an unusual transition · needs swiper, framer-motion · `@skiper-ui/skiper51`
- [Shadcn clipPath Carousal](https://skiper-ui.com/v1/skiper54): Carousel with clip-path transitions on shadcn · needs embla-carousel-autoplay, framer-motion, lucide-react · `@skiper-ui/skiper54`

## Galleries

- [ExpandOnHover](https://skiper-ui.com/v1/skiper52): Row of panels, the hovered one expands · needs framer-motion · `@skiper-ui/skiper52`
- [ExpandOnHover vertical](https://skiper-ui.com/v1/skiper53): Column of panels, the hovered one expands · needs framer-motion · `@skiper-ui/skiper53`

## Cursor

- [Mouse follow animations](https://skiper-ui.com/v1/skiper61): Elements that follow the pointer, direct or with a spring · needs framer-motion · `@skiper-ui/skiper61`

## Utilities

- [Loop animation hook](https://skiper-ui.com/v1/skiper62): Hook for looping animations · needs framer-motion · `@skiper-ui/skiper62`
- [Breakpoint indicator](https://skiper-ui.com/v1/skiper65): Shows the current Tailwind breakpoint while developing · needs tailwindcss · `@skiper-ui/skiper65`
- [Debug Pannel](https://skiper-ui.com/v1/skiper102): Prints any object on screen while developing · needs motion · `@skiper-ui/skiper102`

## Overlays

- [Custom tooltip](https://skiper-ui.com/v1/skiper101): Tooltip on Radix with animation and arrow · needs @radix-ui/react-tooltip · `@skiper-ui/skiper101`

## Forms

- [Smooth caret input](https://skiper-ui.com/v1/skiper106): Input with an animated caret that glides between positions · needs dialkit, framer-motion · `@skiper-ui/skiper106`

## Full index

Every component on the site in December 2026 (106: 37 free, 69 Pro), in our own words, with the ProUI effect that covers the same idea. Pro components need a paid licence: treat them as ideas and build with the ProUI piece. Whatever you use, keep to the effect budget (`EF-20`), restyle instead of shipping the library look (`SL-19`), test at 360 px, and keep menus inside the window (`IX-29`).

### New releases

- [Auto scale input](https://skiper-ui.com/v1/skiper105) (Pro): text field whose type shrinks to keep long input on one line
- [Smooth caret input](https://skiper-ui.com/v1/skiper106) (free): input with a caret that glides between characters instead of jumping
- [Knockout bracket](https://skiper-ui.com/v1/skiper107) (Pro): tournament bracket where winners advance with motion

### Out of the box

- [Anime.js scrollbar](https://skiper-ui.com/v1/skiper1) (Pro): custom scroll indicator driven by Anime.js · in ProUI: [scroll-fill](../fx/scroll-fill/)
- [Dynamic island](https://skiper-ui.com/v1/skiper2) (Pro): pill that morphs into notifications and controls, like the iPhone island · in ProUI: [morph](../fx/morph/)
- [Drag and scroll things](https://skiper-ui.com/v1/skiper5) (Pro): objects you can throw around that also respond to scroll · in ProUI: [infinite-grid](../fx/infinite-grid/)
- [Tick colour list](https://skiper-ui.com/v1/skiper24) (Pro): list where each row ticks into its own colour on hover
- [Siena parallax](https://skiper-ui.com/v1/skiper29) (Pro): layered photo parallax for a travel or place story · in ProUI: [recede-hero](../fx/recede-hero/)
- [Infinite canvas](https://skiper-ui.com/v1/skiper73) (Pro): pannable endless board of images · in ProUI: [infinite-grid](../fx/infinite-grid/)
- [Apple feature block](https://skiper-ui.com/v1/skiper76) (Pro): product feature tiles that expand into detail · in ProUI: [card-expand](../fx/card-expand/)
- [Projects showcase](https://skiper-ui.com/v1/skiper80) (Pro): project list with a preview that follows the hovered row · in ProUI: [hover-index](../fx/hover-index/)
- [Expandable tabs navigation](https://skiper-ui.com/v1/skiper96) (Pro): icon tabs that open to show their label · in ProUI: [bubble-tabs](../fx/bubble-tabs/)
- [Custom tooltip](https://skiper-ui.com/v1/skiper101) (free): tooltip with a soft spring and pointer

### Minimal interactions

- [Apple play button](https://skiper-ui.com/v1/skiper3) (free): play button that morphs into pause on press · in ProUI: [press](../fx/press/)
- [Theme toggle buttons](https://skiper-ui.com/v1/skiper4) (free): set of light and dark toggles with small transitions · in ProUI: [theme-toggle](../fx/theme-toggle/)
- [Music toggle button](https://skiper-ui.com/v1/skiper25) (free): sound on and off with animated bars · in ProUI: [theme-toggle](../fx/theme-toggle/)
- [Theme toggle button](https://skiper-ui.com/v1/skiper26) (free): single theme switch with a circular reveal · in ProUI: [theme-toggle](../fx/theme-toggle/)
- [Rolling text](https://skiper-ui.com/v1/skiper27) (Pro): letters roll to new text on hover · in ProUI: [roll-link](../fx/roll-link/)
- [Animated number](https://skiper-ui.com/v1/skiper37) (free): digits roll when a value changes · in ProUI: [count-up](../fx/count-up/)
- [CSS link](https://skiper-ui.com/v1/skiper40) (free): link underline animated in pure CSS · in ProUI: [underline-swap](../fx/underline-swap/)
- [Animated icons 001](https://skiper-ui.com/v1/skiper42) (Pro): interface icons with small purposeful motion
- [Text roll navigation](https://skiper-ui.com/v1/skiper58) (free): menu links whose words roll on hover · in ProUI: [roll-link](../fx/roll-link/)
- [Mouse follow animations](https://skiper-ui.com/v1/skiper61) (free): elements that trail the pointer with a lag
- [Apple squircle effect](https://skiper-ui.com/v1/skiper63) (free): smooth continuous corners instead of plain radius
- [Gooey effect](https://skiper-ui.com/v1/skiper64) (free): blobs that merge through an SVG goo filter · in ProUI: [gooey](../fx/gooey/)
- [SVG clip path mask](https://skiper-ui.com/v1/skiper66) (free): image revealed through an animated SVG clip path · in ProUI: [shape-stretch](../fx/shape-stretch/)
- [Animated number input](https://skiper-ui.com/v1/skiper68) (Pro): stepper whose digits roll as the value changes · in ProUI: [count-up](../fx/count-up/)
- [Number flow](https://skiper-ui.com/v1/skiper69) (Pro): numbers that morph digit by digit, for prices and counters · in ProUI: [count-up](../fx/count-up/)
- [Text reveal box](https://skiper-ui.com/v1/skiper70) (Pro): text revealed by a sliding block · in ProUI: [word-split](../fx/word-split/)
- [Horizontal text reveal](https://skiper-ui.com/v1/skiper72) (Pro): line of text wiped in from the side · in ProUI: [word-split](../fx/word-split/)
- [Apple AI gradient](https://skiper-ui.com/v1/skiper86) (Pro): glowing animated border in the Apple Intelligence manner
- [Scroll with fade](https://skiper-ui.com/v1/skiper87) (free): scroll area whose edges fade out · in ProUI: [scroll-fade](../fx/scroll-fade/)
- [Animated icons 002](https://skiper-ui.com/v1/skiper99) (free): second set of small animated icons
- [Bouncy accordion](https://skiper-ui.com/v1/skiper103) (Pro): accordion that opens with a springy settle · in ProUI: [goo-accordion](../fx/goo-accordion/)

### Crazy hover

- [Hover members](https://skiper-ui.com/v1/skiper6) (Pro): team names that show a portrait on hover · in ProUI: [hover-members](../fx/hover-members/)
- [Image cursor trail](https://skiper-ui.com/v1/skiper18) (Pro): images dropped along the pointer path
- [Hover expand](https://skiper-ui.com/v1/skiper35) (Pro): tiles that widen on hover · in ProUI: [expand-panels](../fx/expand-panels/)
- [Expand on hover](https://skiper-ui.com/v1/skiper52) (free): row of panels where the hovered one grows · in ProUI: [expand-panels](../fx/expand-panels/)
- [Expand on hover, vertical](https://skiper-ui.com/v1/skiper53) (free): stacked panels where the hovered one grows · in ProUI: [expand-panels](../fx/expand-panels/)
- [Drawing cursor](https://skiper-ui.com/v1/skiper59) (Pro): pointer leaves a fading line
- [Gradient hover cards](https://skiper-ui.com/v1/skiper90) (Pro): cards that light up with a gradient under the pointer

### Preloaders

- [Nike preloader](https://skiper-ui.com/v1/skiper7) (Pro): bold images flashing before the page opens · in ProUI: [gooey-preloader](../fx/gooey-preloader/)
- [Words preloader](https://skiper-ui.com/v1/skiper8) (Pro): greetings in several languages before the page opens · in ProUI: [gooey-preloader](../fx/gooey-preloader/)
- [Stairs preloader](https://skiper-ui.com/v1/skiper9) (Pro): columns lift away in steps · in ProUI: [page-transitions](../fx/page-transitions/)
- [Double stairs preloader](https://skiper-ui.com/v1/skiper10) (Pro): two rows of columns lift away in steps · in ProUI: [page-transitions](../fx/page-transitions/)
- [Pixel preloader](https://skiper-ui.com/v1/skiper11) (Pro): screen dissolves in squares · in ProUI: [page-transitions](../fx/page-transitions/)
- [Box loading preloader](https://skiper-ui.com/v1/skiper15) (Pro): box fills, then opens into the page · in ProUI: [petal-loader](../fx/petal-loader/)

### Crazy hero

- [Liquid simulation](https://skiper-ui.com/v1/skiper12) (Pro): fluid that reacts to the pointer behind the headline
- [ASCII simulation](https://skiper-ui.com/v1/skiper14) (Pro): image rendered as moving ASCII characters
- [Interactive 3D hero](https://skiper-ui.com/v1/skiper36) (Pro): 3D object that turns with the pointer
- [Canvas crowd](https://skiper-ui.com/v1/skiper39) (free): animated crowd of illustrated people walking across

### Navigation bars

- [Nike menu](https://skiper-ui.com/v1/skiper13) (Pro): full-screen menu with big type and images · in ProUI: [dock-menu](../fx/dock-menu/)
- [Apple navbar 001](https://skiper-ui.com/v1/skiper38) (Pro): bar with dropdown panels in the Apple manner
- [Vercel navigation bar](https://skiper-ui.com/v1/skiper57) (Pro): bar with a highlight that slides between links · in ProUI: [bubble-tabs](../fx/bubble-tabs/)
- [Apple navbar 002](https://skiper-ui.com/v1/skiper75) (Pro): second Apple-style bar with a full-width panel

### Scroll effects

- [Card stack scroll](https://skiper-ui.com/v1/skiper16) (free): cards stack on each other as you scroll · in ProUI: [section-stack](../fx/section-stack/)
- [Card stack with rotation](https://skiper-ui.com/v1/skiper17) (free): stacking cards with a slight turn, built with GSAP · in ProUI: [stack-scroll](../fx/stack-scroll/)
- [SVG follows scroll](https://skiper-ui.com/v1/skiper19) (free): line drawn along a path with scroll · in ProUI: [scroll-draw](../fx/scroll-draw/)
- [3D perspective text](https://skiper-ui.com/v1/skiper28) (free): headline tilting in perspective with scroll
- [Oliver parallax](https://skiper-ui.com/v1/skiper30) (free): images moving at different speeds in a grid · in ProUI: [recede-hero](../fx/recede-hero/)
- [Text scroll animation](https://skiper-ui.com/v1/skiper31) (free): words that fill in as you scroll · in ProUI: [scroll-fill](../fx/scroll-fill/)
- [Scroll image reveal 001](https://skiper-ui.com/v1/skiper32) (Pro): images uncovered by scroll · in ProUI: [image-handoff](../fx/image-handoff/)
- [Scroll image reveal 002](https://skiper-ui.com/v1/skiper33) (Pro): second scroll uncover pattern · in ProUI: [image-handoff](../fx/image-handoff/)
- [Scroll image reveal 003](https://skiper-ui.com/v1/skiper34) (free): images grow from small to full with scroll · in ProUI: [image-tunnel](../fx/image-tunnel/)
- [Parallax image](https://skiper-ui.com/v1/skiper55) (Pro): single photo with inner parallax
- [Side scroll navigation](https://skiper-ui.com/v1/skiper60) (Pro): page index on the side that follows scroll
- [Image reveal](https://skiper-ui.com/v1/skiper71) (Pro): photo revealed by a wipe on entry · in ProUI: [image-handoff](../fx/image-handoff/)
- [Timeline calendar](https://skiper-ui.com/v1/skiper74) (Pro): dates moving past as you scroll · in ProUI: [alternating-timeline](../fx/alternating-timeline/)
- [Team showcase scroll](https://skiper-ui.com/v1/skiper79) (Pro): team members swapping as you scroll · in ProUI: [hover-members](../fx/hover-members/)
- [3D rolling text on scroll](https://skiper-ui.com/v1/skiper88) (Pro): text on a rotating drum driven by scroll
- [Scroll progress 001](https://skiper-ui.com/v1/skiper89) (free): bar that shows how far you have read · in ProUI: [progress-ring](../fx/progress-ring/)
- [Scroll progress 002](https://skiper-ui.com/v1/skiper94) (Pro): second progress style · in ProUI: [progress-ring](../fx/progress-ring/)
- [Scroll progress 003](https://skiper-ui.com/v1/skiper95) (Pro): third progress style · in ProUI: [progress-ring](../fx/progress-ring/)
- [Scroll reveal grid cards](https://skiper-ui.com/v1/skiper104) (Pro): grid cards rising in as they enter

### Web3

- [Country dialog](https://skiper-ui.com/v1/skiper20) (Pro): searchable country picker in a dialog · in ProUI: [morph](../fx/morph/)
- [Wallet](https://skiper-ui.com/v1/skiper21) (Pro): wallet panel with smooth state changes · in ProUI: [morph](../fx/morph/)
- [Token swap](https://skiper-ui.com/v1/skiper22) (Pro): swap form with animated amounts · in ProUI: [count-up](../fx/count-up/)
- [Minimal card expand](https://skiper-ui.com/v1/skiper23) (Pro): small card that opens into a detail view · in ProUI: [card-expand](../fx/card-expand/)
- [Receive button](https://skiper-ui.com/v1/skiper45) (Pro): button that turns into an address and QR panel · in ProUI: [morph](../fx/morph/)

### Rauno

- [Progressive blur](https://skiper-ui.com/v1/skiper41) (free): blur that strengthens toward an edge, for headers over content · in ProUI: [progressive-blur](../fx/progressive-blur/)
- [Scroll with blur](https://skiper-ui.com/v1/skiper44) (Pro): content blurring as it passes under the header · in ProUI: [progressive-blur](../fx/progressive-blur/)
- [Detailed sign in](https://skiper-ui.com/v1/skiper56) (Pro): sign-in form with careful micro states

### Vercel

- [Tooltip](https://skiper-ui.com/v1/skiper43) (Pro): compact tooltip with quick motion
- [Gooey menu](https://skiper-ui.com/v1/skiper46) (Pro): menu items that drip out of the trigger · in ProUI: [gooey-menu](../fx/gooey-menu/)
- [Command search](https://skiper-ui.com/v1/skiper92) (Pro): command palette with keyboard navigation
- [Vertical tooltip menu](https://skiper-ui.com/v1/skiper98) (Pro): icon rail with tooltips
- [Draggable snap button](https://skiper-ui.com/v1/skiper100) (Pro): floating button you can drag that snaps to the nearest edge

### Carousels

- [Perspective carousel](https://skiper-ui.com/v1/skiper47) (free): cards on a curved row · in ProUI: [coverflow](../fx/coverflow/)
- [Card swipe carousel](https://skiper-ui.com/v1/skiper48) (free): stack you swipe through like cards · in ProUI: [stack-scroll](../fx/stack-scroll/)
- [Inverted perspective carousel](https://skiper-ui.com/v1/skiper49) (free): curved row bending the other way · in ProUI: [coverflow](../fx/coverflow/)
- [Creative carousel 001](https://skiper-ui.com/v1/skiper50) (free): slides with a distinctive transition · in ProUI: [coverflow](../fx/coverflow/)
- [Creative carousel 002](https://skiper-ui.com/v1/skiper51) (free): second creative slide transition · in ProUI: [coverflow](../fx/coverflow/)
- [Clip-path carousel](https://skiper-ui.com/v1/skiper54) (free): slides revealed through a clip path · in ProUI: [shape-stretch](../fx/shape-stretch/)
- [Apple carousel](https://skiper-ui.com/v1/skiper77) (Pro): wide cards with a dot pager in the Apple manner
- [Browser-style carousel](https://skiper-ui.com/v1/skiper78) (Pro): carousel styled after a browser's tab stack

### Development tools

- [Loop animation hook](https://skiper-ui.com/v1/skiper62) (free): hook for running a loop that pauses off screen
- [Breakpoint indicator](https://skiper-ui.com/v1/skiper65) (free): small badge showing the active breakpoint during development
- [Debug panel](https://skiper-ui.com/v1/skiper102) (free): floating panel for tweaking values while building

### Video players

- [Video player 001](https://skiper-ui.com/v1/skiper67) (free): minimal player with custom controls
- [Video player 002](https://skiper-ui.com/v1/skiper91) (Pro): second player style
- [Video player 003](https://skiper-ui.com/v1/skiper97) (Pro): third player style

### AI input

- [AI input 001](https://skiper-ui.com/v1/skiper81) (Pro): prompt box with attachments and send
- [AI input 002](https://skiper-ui.com/v1/skiper82) (Pro): prompt box with model picker
- [AI input 003](https://skiper-ui.com/v1/skiper83) (Pro): prompt box that grows with the text
- [AI input 004](https://skiper-ui.com/v1/skiper84) (Pro): prompt box with suggestion chips
- [AI input 005](https://skiper-ui.com/v1/skiper85) (Pro): prompt box with voice input

---

<sub>Generated by `scripts/build-effects.mjs` from the JSON file next to this one. Edit the JSON, then run the script.</sub>
