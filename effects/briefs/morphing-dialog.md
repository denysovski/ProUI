# Morphing dialog

> A card opens into a dialog: its image and title travel to their places in the dialog while the rest of the dialog fades in.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Subtle | native <dialog>, FLIP with shared ids (GSAP Flip, Motion layoutId or plain WAAPI) | product cards, team members, case studies, recipes | annnimate.com |

Ready code: [`effects/fx/morph`](../fx/morph/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

## Structure

A trigger (card) and a native modal dialog. Elements that exist in both carry the same data-flip-id; elements only in the dialog fade and scale in.

## Motion

- showModal(), then each shared element is animated from the trigger's rect to its dialog rect (560 ms).
- The sheet opens from a clipped inset to full (480 ms).
- Unique dialog content fades and rises with a 40 ms stagger.
- Closing returns focus to the trigger.

## Options

- duration, ease, backdrop blur

## Accessibility and reduced motion

- Native dialog: focus trap, Escape and the top layer for free; the dialog has a heading.
- Reduced motion: plain open.

## Mobile

Dialog width min(720px, 100vw − 32px), scrolls inside if taller than the screen (`IX-29`).

## Performance

- Measure once at open; transforms only.

## Prompt

```text
Build the "Morphing dialog" effect for <section> of <site>, following effects/briefs/morphing-dialog.md.
Trigger button[data-md="#dialogId"] containing [data-flip-id="img"] and [data-flip-id="title"]; matching ids inside <dialog class="md">.
Open: d.showModal(); for each pair animate the dialog element from translate(dx,dy) scale(sx,sy) to none, origin 0 0, 560 ms cubic-bezier(.3,.9,.2,1); sheet clip-path inset(20% 10% round 22px) → inset(0 round 22px). Backdrop click closes.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
