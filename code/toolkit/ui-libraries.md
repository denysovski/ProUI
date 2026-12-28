# UI libraries and visual effect tools

[Toolkit](README.md) · [Effects library](../../motion/effects/README.md) · [Briefs](../../motion/effects/briefs/README.md) · [Install](../../motion/effects/install.md)

**Component libraries and effect tools ProUI may install, and when each one earns its place.** Nothing here is
copied into ProUI. Install from the author's registry or package, restyle to the project tokens (`SL-19`), keep the
licence line, and count every visible effect against the budget (`EF-20`). The heavy visual tools at the end are
used only when the user asks for them in the intake (round 4 of [INTAKE.md](../../workflow/templates/workflow/INTAKE.md)).

## Motion and components

- [Motion](https://motion.dev) (formerly Framer Motion): layout animations, shared-element transitions, springs, gestures, exit animations, scroll-linked values in React, Vue or plain JS · Install: `npm i motion@15.0.3` · Licence: MIT
- [Kokonut UI](https://kokonutui.com) by Dorian Baffier: animated cards, AI chat inputs, buttons and small interactive blocks built with Tailwind, shadcn/ui and Motion · Adding one: from its page ([install guide](../../motion/effects/install.md)) · Licence: MIT
- [Bklit UI](https://ui.bklit.com): composable React charts (line, area, bar, pie, radar, maps) that animate in and read well; good for dashboards and stat sections · Adding one: from its page ([install guide](../../motion/effects/install.md)) · Licence: charts MIT; Bklit Studio is proprietary
- [Motion Primitives](https://motion-primitives.com): text effects, morphing dialogs, transitions; already used in the ProUI catalog · Adding one: from its page ([install guide](../../motion/effects/install.md)) · Licence: MIT

How ProUI uses Motion: springs for anything the finger moves (`IN-12`, `IN-13`), `layout` and `layoutId` for
shared-element transitions (the [orbit swap brief](../../motion/effects/briefs/orbit-swap.md)), `AnimatePresence` for exits,
`useReducedMotion` for the reduced version. Read [motion.dev/docs](https://motion.dev/docs) for the current API before
writing code; it changes between major versions.

How ProUI uses Kokonut and Bklit: pick one component, install it, then change colours, radius, font and motion to
the tokens. A Kokonut card or a Bklit chart in its demo colours is a tell (`SL-19`). Bklit charts follow the
[Dashboards Rulebook](../../rules/dashboards/README.md): real data, labelled axes, no decorative 3D.

## 3D and WebGL (only when asked)

- [React Three Fiber](https://github.com/pmndrs/react-three-fiber) with [drei](https://github.com/pmndrs/drei): 3D scenes as React components: product viewers, particle morphs, physics, full-screen interfaces · Install: `npm i three@0.188.0 @react-three/fiber@9.8.2 @react-three/drei@10.7.9` · Licence: MIT
- [Rapier](https://rapier.rs) / [Matter.js](https://brm.io/matter-js/): physics playgrounds in 3D or 2D · Install: `npm i @react-three/rapier@2.2.0` or `npm i matter-js@0.20.0` · Licence: Apache-2.0 / MIT
- [ShaderGradient](https://github.com/ruucm/shadergradient): grainy 3D gradients from brand colours, tuned in the editor at shadergradient.co · Install: `npm i @shadergradient/react@2.4.25` · Licence: MIT

Briefs: [fluid simulation hero](../../motion/effects/briefs/fluid-cursor-hero.md), [physics playground](../../motion/effects/briefs/physics-playground.md),
[particle morph](../../motion/effects/briefs/particle-morph.md), [3D tunnel](../../motion/effects/briefs/canvas-tunnel.md),
[full-screen interface](../../motion/effects/briefs/fullscreen-webgl-hero.md), [shader gradient](../../motion/effects/briefs/shader-gradient.md).

## Liquid glass and liquid metal (only when asked)

- [liquidGL](https://github.com/naughtyduk/liquidGL) by NaughtyDuk: turns a fixed-position element into a refracting WebGL glass pane; `npm i liquid-gl@3.0.0` · Licence: check the repo
- [liquid-glass-js](https://github.com/dashersw/liquid-glass-js) by Armağan Amcalar: plain-JavaScript liquid glass panels and buttons · Licence: check the repo
- [liquid-glass-react](https://github.com/rdev/liquid-glass-react): the same idea as a React component · Licence: MIT
- [shuding/liquid-glass](https://github.com/shuding/liquid-glass): the SVG-filter version, small and dependency free · Licence: check the repo
- [liquid-logo](https://github.com/paper-design/liquid-logo) by Paper: turns a logo into flowing liquid chrome with Paper Shaders · Licence: check the repo before shipping

Briefs: [liquid glass panel](../../motion/effects/briefs/liquid-glass.md), [liquid chrome logo](../../motion/effects/briefs/liquid-metal-logo.md).
Glass sits only over imagery and keeps text contrast (`SL-04`, `AX`); a chrome logo is one mark per site.

## Sound (only on an explicit yes)

[Bencho](https://bencho.dev) by Lorenzo Cabra: small interface sounds for clicks, toggles and success. ProUI adds
sound only when the user answers "Yes" to the sound question; the default is silence. Rules and setup are in
[motion/sounds/](../../motion/sounds/README.md).

## Before installing anything

1. Is the effect in the brief or the intake answer? If not, do not install it (`CQ-03`).
2. Does the platform or plain CSS already do it? Prefer that (`CQ-03`).
3. Check bundle size, licence, last commit and open security issues.
4. Restyle to tokens, add the reduced-motion version, test on a mid-range phone.
