# Physics playground

> Objects of the brand (letters, products, shapes) fall into the screen, collide and can be thrown around with the pointer.

[Briefs](README.md) · [Motion recipes](../catalog/motion-recipes.md) · [Kits](../kits.md) · [Levels](../levels.md)

| Level | Tools | Use in | Seen on |
| --- | --- | --- | --- |
| Immersive | Matter.js or Rapier, three.js for 3D, React Three Fiber optional | studios, playful brands, about pages, 404 pages | lusion.co |

## Structure

A canvas or 3D scene with 10 to 40 bodies made from the brand: letters of the name, product shapes, logo parts. Static walls at the edges of the section. The section's real heading and copy sit in HTML beside or above the scene.

## Motion

- On entering the screen, bodies drop in with gravity and settle in under two seconds.
- Drag to pick a body up and throw it; release keeps its velocity.
- Every object has weight and friction that fit what it is (rubber bounces, metal does not).

## Options

- number and kind of bodies
- gravity and bounciness
- 2D (Matter.js) or 3D (Rapier with three.js)
- reset button

## Accessibility and reduced motion

- Scene is decorative and `aria-hidden`; nothing important lives only inside it.
- Reduced motion: bodies appear already settled, no drop.
- Keyboard users get the same content without the toy.

## Mobile

Touch drags throw objects; keep bodies large enough to grab (44 px). Limit to 15 bodies on phones.

## Performance

- Sleep bodies at rest, stop the loop when everything is asleep or off screen.
- 3D version: instanced meshes, simple colliders (spheres, boxes), shadows baked.

## Prompt

```text
Build the "Physics playground" effect for <section> of <site>, following effects/briefs/physics-playground.md.
Use Matter.js or Rapier, three.js for 3D, React Three Fiber optional. Write it from this description; do not copy demo code from the sites it was seen on.
Content: <real content>. Use the design tokens for colour, type, radius and spacing.
It is the one signature moment of the page: count it against the effect budget (EF-20).
Respect prefers-reduced-motion with the static version, pause it off screen, and clean up on unmount.
```
