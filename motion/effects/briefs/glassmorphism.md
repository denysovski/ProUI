# Glass panels (glassmorphism)

> Frosted panels over rich imagery: blur and saturation behind, a light tint, a hairline border and a soft top highlight, with text that stays readable.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

- **Modern**: Tools: CSS backdrop-filter; liquid-glass libraries only when asked (see the liquid glass brief) · Use in: floating navigation, booking widgets over photos, stat cards on heroes, app-like widgets, media controls · Seen on: Dribbble glassmorphism tag, Apple

Ready code: [`motion/effects/fx/glass`](../fx/glass/) (plain JS, no library). Build from the brief when the project uses GSAP or React.

**The real thing:** [`real-glass`](../fx/real-glass/) bends light and needs no library; the guide is [Making real glass](../../../code/toolkit/glass.md).

## Structure

A panel over a photo, video or strong colour field, never over plain white or flat grey (it then just looks grey). One or two glass elements per screen. Layers: tint (white 12 to 20 % on dark imagery, white 60 % on light), backdrop blur 14 to 24 px with saturate 140 to 170 %, a 1 px inner border at 25 to 35 % white, an inset top highlight, a soft shadow.

## Motion

- Glass itself does not animate; panels can rise and fade in once.
- On press it can compress slightly (`IN-02`); never a glow that follows the cursor (`SL-34`).

## Options

- tint (dark, light, brand), blur, border strength, radius

## Accessibility and reduced motion

- Text on glass reaches 4.5:1 against the brightest part of the image behind it; add tint until it does.
- `prefers-reduced-transparency`: solid panel. No backdrop-filter support: solid panel.

## Mobile

Use one glass element per screen on phones; blur costs battery on low-end devices.

## Performance

- backdrop-filter is expensive on large areas: keep glass panels small, avoid stacking glass on glass, do not animate the blur radius.

## Prompt

```text
Build the "Glass panels (glassmorphism)" effect for <section> of <site>, following motion/effects/briefs/glassmorphism.md.
.glass { background: rgb(255 255 255 / .14); backdrop-filter: blur(18px) saturate(160%); border-radius: 20px;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .35), inset 0 0 0 1px rgb(255 255 255 / .32), 0 18px 50px rgb(0 0 0 / .18); color: #fff }
::before: linear-gradient(180deg, rgb(255 255 255 / .22), transparent 42%) for the top highlight.
Variants: dark tint rgb(12 12 14 / .42), light tint rgb(255 255 255 / .62) with dark text. Fallbacks for no backdrop-filter and prefers-reduced-transparency.
Use the design tokens for colour, type, radius and spacing; real content only.
Count it against the effect budget (EF-20); respect prefers-reduced-motion with the static version
described in the brief; pause work off screen and clean up listeners on unmount.
```
