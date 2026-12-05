# Window transition

> The next page opens from a thin window strip at the bottom of the screen while the old page moves past the viewer and dims.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Modern | View Transitions API with CSS keyframes, or GSAP + SplitText for titles | editorial sites, studios, architecture | annnimate.com |

Ready code: [`effects/fx/page-transitions`](../fx/page-transitions/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

Two snapshots and no cover colour: both pages carry the motion and are built as one timeline that ends on the same frame.

## Motion

- The new page starts as a strip about 7vh tall anchored at the bottom (clip-path inset) and grows to full screen while its content settles up 6 %.
- The old page moves up 18 %, scales to 1.04 and dims to 45 %.
- Titles rise as part of the same move. About 800 ms, cubic-bezier(.7,0,.2,1).

## Options

- duration, title enter point

## Accessibility and reduced motion

- Reduced motion: none.

## Mobile

Same; the strip is at least 48 px.

## Performance

- Snapshots only; nothing to clean up.

## Prompt

```text
Build the "Window transition" effect for <section> of <site>, following effects/briefs/window-transition.md.
html[data-vt="window"]: ::view-transition-old(root) { animation: past .8s cubic-bezier(.7,0,.2,1) both } @keyframes past { to { transform: translateY(-18%) scale(1.04); filter: brightness(.45) } }
::view-transition-new(root) { animation: window .8s cubic-bezier(.7,0,.2,1) both } @keyframes window { from { clip-path: inset(calc(100% - 7vh) 0 0 0); transform: translateY(6%) } }
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
