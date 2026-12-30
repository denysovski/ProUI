# Motion Rulebook

[All rulebooks](../README.md) · Prefix `MO` · Interaction · 42 rules

**Timing, easing and choreography that make an interface feel fast and physical.**

```text
Apply the Motion Rulebook (MO) to this page.
Review this page against MO-01 to MO-06.
Why does MO-01 matter here?
```

## Do · 35

What a finished, professional site does.

- `MO-01` **Ease-out for entrances.** Things that appear start fast and settle softly: `--ease-land` (`cubic-bezier(.19, 1, .22, 1)`) from `motion/easing/ease.css`.
- `MO-02` **Dropdowns at 150–250 ms.** Menus, selects and tooltips open quickly (`--t-quick`).
- `MO-03` **Stagger list rows by about 30 ms.** Each row starts slightly after the previous one. Cap the total stagger so long lists do not crawl.
- `MO-05` **Stretch moving knobs about 12 %.** A toggle knob or slider thumb stretches in its direction of travel while moving, then settles.
- `MO-06` **Stagger details as they settle.** The container arrives first, then its title, then the smaller details.
- `MO-07` **Arcs for object movement.** Objects travelling across the screen follow a slight curve, not a straight line.
- `MO-08` **Pulse to confirm success.** A short scale pulse (about 1 → 1.06 → 1) when something succeeds.
- `MO-09` **A curve of its own for moves.** An element already on screen that changes place or size uses `--ease-lead` (`cubic-bezier(.2, 0, 0, 1)`): it leaves at once and stops softly. An even ease-in-out is only for loops and for movement tied to scrolling.
- `MO-11` **Enter from the trigger, leave to it.** Set `transform-origin` to the button that opened it, so the popover grows out of it and on close shrinks back towards it.
- `MO-15` **Exits are shorter than entrances.** Everyday things close about 20 % faster than they open. A signature movement (over 500 ms) closes in about half its time and in the opposite order: contents, height, width (`--t-out`).
- `MO-16` **Overlap old and new states.** Crossfade between states so there is never an empty frame.
- `MO-17` **Masks for reveals and colour changes.** Reveal content or swap a colour with a moving `clip-path` mask rather than a plain fade.
- `MO-18` **Crossfade icons with blur.** When an icon changes (menu to close, copy to check), crossfade with a small blur (about 2–4 px) and a slight scale. When both icons are lines, let one flow into the other instead (`MO-46`).
- `MO-19` **Rubber band past bounds.** Dragging or scrolling past an edge moves with increasing resistance, then springs back.
- `MO-20` **Reuse the same `layoutId`.** In Framer Motion (or a FLIP technique elsewhere), give the same element the same `layoutId` in both places so it travels between them: a card into its detail view, the underline of the active tab.
- `MO-21` **Native page transitions.** Use the View Transitions API for page and state transitions where it is supported, with an instant fallback.
- `MO-22` **Scroll-driven animation in CSS.** Prefer CSS scroll-driven animations (`animation-timeline`) over scroll listeners, with a static fallback.
- `MO-23` **Animate only transform and opacity.** Moving things use `transform` and `opacity`; filter and clip-path only for short, bounded moments. Never animate `width`, `height`, `top`, `left`, `margin` or `padding` in a loop: they force layout on every frame. The one exception is a panel that opens once (`MO-37`); a big one is uncovered with `clip-path` (`motion/effects/fx/settle-menu/`).
- `MO-29` **One transition for filtering: fade out, swap, rise in.** <sub>HARD RULE</sub> When chips, tabs or categories filter a grid or list, the shown items fade out and drop about 14 px (opacity 450 ms, transform 600 ms), the set swaps after about 260 ms, then the new items fade in rising 14 px, about 45 ms apart. Use this and nothing else for filtering: no growing cards, clip-path reveals, scaling or shuffling layouts. Ready code: `motion/effects/fx/filter-swap/`.
- `MO-30` **An intro loader only when the first screen is heavy.** <sub>HARD RULE</sub> Show a full-screen loader only when the first screen cannot work without something heavy: a 3D scene, compiled shaders, a large model or video that drives the page. An ordinary page paints its content at once, with no loader. While it shows, lock scrolling, keep the real page underneath, and give up after about 12 s: unlock and show the page as it is rather than waiting forever. It fades out over about 600 ms into a frame that is already rendered, never into a blank or half-built scene.
- `MO-31` **A loader shaped like the brand, not a spinner.** <sub>SOFT</sub> Build the loader from a few simple shapes taken from the brand or the subject (circles of a flower, a house, the logo's parts) and fill them one by one in the accent colour; skip the generic rotating ring. No outlines: an empty shape is the ink at about 7 % opacity, a full one is the accent. The fill flows in one direction (for example clockwise), each shape filling from the side of the previous one and emptying toward the next, in a 2.4–3 s loop with about 170 ms between shapes. It may be large on desktop (up to about 800 px wide, never taller than the screen) and about 76 px on phones. With reduced motion it shows the full shape without moving. Ready code: `motion/effects/fx/petal-loader/`.
- `MO-32` **Warm up the scene behind the loader.** <sub>HARD RULE</sub> Use the loader time to play every stage of a scroll-driven scene once, out of sight: each material, light, shadow and effect variant is compiled and uploaded before the visitor can scroll, so the first scroll never stutters. Then jump back to where the page really is and start the intro from there. Do not replace the live scene with still images or a video of it while it warms up; visitors notice the swap.
- `MO-34` **Appear from 0.95 to 0.97, never from nothing.** Cards, dialogs, sheets and toasts that appear start at about `scale(0.97)` and opacity 0 and settle at 1; small popovers and tooltips from 0.95. Starting from `scale(0)` looks like a jump cut and draws a moving outline.
- `MO-35` **Shake a wrong password.** A rejected password or code shakes the field once (translateX 0, −10, 10, −6, 6, −3, 0 px over about 360 ms) as well as turning it red with a message. With reduced motion, only the colour and the message change.
- `MO-36` **Steps slide the way you are going.** In a stepper, wizard or multi-step form, the next step slides in from the right and the previous one leaves to the left; going back reverses it. A plain crossfade hides which way the person moved.
- `MO-37` **Accordions open to their real height.** Accordions and other panels that open once: animate disclosure panels to `height: auto` with `:root { interpolate-size: allow-keywords }` (or `calc-size()`), so nobody measures heights in JavaScript or hard-codes a max-height. Browsers without it open instantly, which is a fine fallback.
- `MO-38` **No transitions during a theme switch.** While the colour theme changes, turn transitions off for one frame (`.theme-switching * { transition: none !important }`), so a hundred elements do not fade at different speeds.
- `MO-39` **Only the first tooltip waits.** The first tooltip opens after a short delay (about 400–600 ms); while one is open or was just closed, moving to the next control shows its tooltip at once, without the delay or the entrance animation.
- `MO-40` **Hand the release velocity to a spring.** When a dragged or flicked element is let go (a sheet, a card, a carousel), animate it to rest with a spring that starts from the release velocity (for example `animate(y, 0, { type: "spring", duration: 0.5, bounce: 0, velocity })`), not a fixed-duration transition that ignores how hard it was thrown (`IN-12`, `MO-19`).
- `MO-41` **The more often, the less motion.** Motion is inversely proportional to how often something is used: a once-a-session moment can animate, a command used fifty times a day (keyboard shortcuts, list navigation, a frequently opened menu) appears instantly. Respond in under 400 ms either way (`IN-01`). In dashboards and tools that means 150–250 ms for changes and no page-load choreography. `data-tempo="app"` sets it for the whole tool.
- `MO-42` **The interactions nobody adds unless asked.** Ten small moves separate a finished product from a generated one: a photo that bends as it opens, a next page that slides in with a little blur, a rim glow on the one main button, a slider that snaps to the nearest stop, a window that closes faster than it opens, an answer that fades in word by word, one tooltip that travels between buttons, dot-matrix loaders, a list that opens a gap while you drag, and a deleted photo that falls apart. The fast-exit window is the default everywhere; from the rest pick two or three that fit the job, never all. Code: `motion/effects/fx/` and `premium-demo.html`.
- `MO-43` **One easing model for the whole project.** <sub>HARD RULE</sub> Every new project copies `motion/easing/ease.css` in the system step and moves only by its names: `--ease-lead`, `--ease-follow`, `--ease-land`, `--ease-leave`, `--ease-spring` and the `--t-` times. An existing brand with its own curves puts them into these names. Guide and demo: `motion/easing/README.md`.
- `MO-44` **Two sides, two curves, one beat apart.** A shape that grows in both directions starts with one side (`--ease-lead`), and the other follows about 18 % of the movement later with its own curve (`--ease-follow`): 120 ms in 650. Both at once looks like a zoom. Ready code: `motion/effects/fx/settle-menu/`.
- `MO-45` **Contents land last.** Text, links and buttons inside something that opens start two beats after it, 60 ms apart, six steps at most, on `--ease-land`. They are readable after a third of their time and can be clicked from the first moment (`MO-26`). On closing they go first, all together.
- `MO-46` **Icons flow, they don't swap.** When a pressed icon changes its meaning (save to saved, menu to close, play to pause), its lines move into the new shape in about 300 ms without a bounce, also when pressed again half way. The design names three things: this icon, that icon, this feel. Ready code: `motion/effects/fx/icon-morph/`.

## Don't · 7

What never ships.

- `MO-13` **Bounce on everyday UI.** No springy overshoot on menus, dialogs, toggles or tabs; everyday UI settles without bouncing (`IN-13`). Save bounce for rare playful moments.
- `MO-24` **Scroll hijacking.** Never take over the scroll wheel or trackpad to move the page in fixed steps, change its speed, or lock it until an animation ends.
- `MO-26` **Motion that blocks input.** The user can click, scroll and type while something animates. No intro sequence holds the page hostage.
- `MO-27` **Parallax on text.** Text never moves at a different speed than the page. Parallax, if any, is for background imagery and stops for reduced motion.
- `MO-28` **Endless decorative loops.** No looping animation on content that people read or use (rotating badges, pulsing buttons, floating cards).
- `MO-33` **Clipping a moving fill with an SVG clipPath.** <sub>SOFT</sub> A CSS transform animation inside an SVG `clipPath` can be moved to the compositor and drawn outside the clip in Chrome. For a fill that slides into a shape, use an HTML element with `border-radius` and `overflow: hidden` around the moving element, which clips reliably, or animate SVG attributes instead of CSS transforms.
- `MO-47` **Default curves and `transition: all`.** `ease`, `ease-in-out`, a bare duration, Tailwind's `transition-all` or a new `cubic-bezier` in every component: they start slowly, stop hard and none matches the next. Name the properties and use the model (`MO-43`). Colour and opacity under 200 ms may stay plain, `linear` is for loops and scroll.

## Related anti-slop rules

Don'ts from the [Anti-Slop Rulebook](../anti-slop/README.md) that belong to this subject.

- `SL-35` Everything fades in on scroll
- `SL-68` Marquee filler
- `SL-78` Pulsing dots, blinking cursors and the "coming soon" costume
- `SL-72` Content hidden at rest

## Kept in one place

These numbers said the same as another rule. They still work in prompts and lead to the rule that holds now; check it together with this rulebook.

- `MO-04` → `IN-02` A visible pressed state on every control
- `MO-10` → `MO-34` Appear from 0.95 to 0.97, never from nothing
- `MO-12` → `MO-11` Enter from the trigger, leave to it
- `MO-14` → `IN-12` Motion that follows the finger
- `MO-25` → `MO-23` Animate only transform and opacity

## How to check

- Record the signature moment; check the performance panel for long frames.
- Turn on reduced motion and check every animation has a calm alternative.

## Sources

- [Apple HIG: Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- [MDN: View Transitions API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)

---

Previous: [Instant Feedback Rulebook](../instant/README.md) · Next: [Accessibility Rulebook](../accessibility/README.md)

<sub>Generated from `rulebook.json` by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>
