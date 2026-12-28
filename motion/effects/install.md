# Installing effects

> How the agent adds a catalogue component to a project.

[Effects library](README.md)

ProUI lists components from other libraries and links them. It doesn't contain their code and it never installs anything on its own.

## A component from another library

1. **Choose one** in the [catalogues](catalog/README.md) and open its page. The link is in the list.
2. **Read it there:** the source, the licence, what it depends on, when it was last changed.
3. **Tell the person** what would be added to the project: which component, from whom, which packages, how big. Wait for a yes.
4. **Follow the instructions on that page.** Use an exact version of every tool and package, never "latest", so that the same thing is installed tomorrow.
5. **Read the files that appeared** before you run them. From now on they are the project's own code: commit them on their own.

Often it is quicker and lighter to build the effect from its description: [briefs](briefs/README.md), [plain effects](fx/README.md), [motion recipes](catalog/motion-recipes.md).

## Packages from npm

Versions checked on 26 December 2026. Newer ones are fine after you read what changed; write the exact number.

```bash
npm i motion@15.0.3 clsx@2.1.1 tailwind-merge@3.7.3
npm i gsap@3.15.1 @gsap/react@2.1.2      # every plugin is free since 3.13
```

## After installing

```tsx
// load heavy effects only on the client and only when needed
import dynamic from "next/dynamic";
const DarkVeil = dynamic(() => import("@/components/DarkVeil"), { ssr: false });

export function Hero() {
  return (
    <section className="relative">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <DarkVeil />
      </div>
      <h1>Real headline from the brief</h1>
    </section>
  );
}
```

- Restyle with tokens; remove demo text and images.
- Wrap GPU effects so they render only while visible and stop for reduced motion (`EF` rules, `code/recipes/RECIPES.md`).
- Give every WebGL component a static poster or CSS gradient fallback.

## Projects without React

- Plain HTML, Astro without React, WordPress: use the effect idea, not the component. Rebuild it with the
  recipes in `code/recipes/` (GSAP, three.js, CSS), or mount a single React island only for that section.
- Spline scenes can be embedded with the `<spline-viewer>` web component without React.
- Never load React only to animate one headline.

## Licences

- **Motion Primitives**: Licence: MIT · What it means: free for any use; keep the copyright notice
- **Aceternity UI (free components)**: Licence: Aceternity licence · What it means: free in your own and client projects; do not redistribute or resell the source; Pro blocks need a paid licence
- **Skiper UI (free components)**: Licence: Skiper UI terms · What it means: free for personal and commercial use with attribution to Skiper UI; Pro components need a licence key
- **GSAP**: Licence: GSAP standard licence · What it means: free for commercial use, including all plugins, since 3.13
- **React Bits**: Licence: MIT + Commons Clause · What it means: free in any website or product, including paid ones; do not sell or redistribute the components themselves
- **21st.dev**: Licence: per component (MIT, Apache-2.0 and others) · What it means: check the component page before shipping; keep notices the licence asks for

## 21st.dev download limits

A free 21st.dev account can download two components per day (the counter resets at midnight UTC); more needs
a paid marketplace membership. So the agent picks 21st.dev components only in the system step, at most
the one or two the site really uses, and prefers React Bits (no account, no limit) when both offer a similar
effect.
