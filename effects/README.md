<img src="cover.jpg" alt="Effects library: an easing curve, an effect level slider and stacked 3D cards" width="100%">

[Back to ProUI](../README.md) · [Effects Rulebook](../rules/effects/README.md) · [Motion Rulebook](../rules/motion/README.md)

**Modern effects, used with taste.** When someone asks for a "modern web" or a "website with 3D effects", ProUI does not sprinkle animation on every section. It asks how much effect you want, picks one kit of components that look alike, and keeps to an effect budget: ask for "a couple of 3D effects" and you get two.

## Start here

- [levels.md](levels.md): the four levels, from no effects to immersive 3D, and what each allows
- [kits.md](kits.md): seven kits (Quiet, Modern dark, Modern light, Studio, Immersive, Retro, Playful) and the effect budget
- [presets.md](presets.md): ready combinations per style keyword and per kind of site
- [install.md](install.md): installing from the registries, and what to do without React

- **None**: a calm, fast site with hover and focus feedback only
- **Subtle**: gentle motion, small tilt and pressed states, no cursor glow (`SL-34`)
- **Modern**: an animated headline, gradients or one shader background, one interactive section
- **Immersive 3D**: a 3D hero scene, 3D galleries, scroll-driven sequences

## Written for ProUI

- [fx/](fx/README.md): 72 small effects and app navigations in plain HTML, CSS and JavaScript, no library, each with [a prompt](fx/PROMPTS.md) and a demo: page transitions, tunnels, morphing dialogs, timelines, dials, glass, rebus headlines and more
- [briefs/](briefs/README.md): 63 detailed build briefs with prompts, from page transitions and morphing UI to fluid heroes, particle morphs, liquid glass and chrome logos

## Catalogues

- [Motion recipes](catalog/motion-recipes.md): 133 GSAP build prompts for studio-style motion, written in our own words
- [Motion Primitives](catalog/motion-primitives.md): 33 quiet Motion components: text effects, reveals, spotlight, tilt, morphing dialogs
- [Annnimate](catalog/annnimate.md): all 168 GSAP animations of annnimate.com described in our own words, by category and level
- [Skiper UI](catalog/skiper-ui.md): 37 free components: scroll stacks, coverflow, expanding panels, theme toggles (credit Skiper UI)
- [Aceternity UI](catalog/aceternity.md): 114 free components: beams, spotlights, aurora, bento grids, 3D cards, globes
- [React Bits](catalog/react-bits.md): 217 components: shader backgrounds, cursor and reveal animations, animated text
- [21st.dev 3D](catalog/21st-3d.md): 169 community 3D components with author and licence

Each catalogue is generated from its `.json` file by `scripts/build-effects.mjs`.

## How the agent uses it

- **"How much effect?"**: Source: intake question · Result: a level
- **Feel and level**: Source: [kits.md](kits.md) · Result: one kit and an effect budget
- **Direction**: Source: [presets.md](presets.md) · Result: a preset inside that kit
- **Sections**: Source: [../blueprints/sections.md](../blueprints/sections.md) · Result: one component per section, within the budget
- **Before building**: Result: you see the picks with links and approve
- **Build**: Source: [install.md](install.md) · Result: installed from the registry, restyled to the project's tokens, checked against `EF`

## The short version

- Ask first. Never add 3D because the brief said "modern".
- One hero effect per page, one signature moment per site, everything else quiet.
- One kit per site. "A few" effects means two at most.
- Restyle every component to the project's colours, radius and type. Demo colours are a giveaway (`SL-19`).
- Heavy effects load lazily, pause off screen, cap the pixel ratio and have a static fallback.
- Everything works with reduced motion, and content works without JavaScript.

> [!IMPORTANT]
> The code in `fx/` is ProUI's own. Motion Primitives, Aceternity, React Bits, Skiper UI and 21st.dev are listed and linked; their source is not copied here.
