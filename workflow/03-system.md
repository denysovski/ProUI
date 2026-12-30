# System

**Starts from:** the chosen direction.
**Leaves behind:** tokens in the project's CSS: type, colour, spacing, radii, motion. After this step nobody invents a value.

## Read
- `pages/blueprints/type-pairing.md`, then `look/typography/README.md` for free fonts and licences
- `pages/blueprints/colour-schemes.md` and `look/colors/contrast.md`
- `motion/effects/kits.md`, only when the effect level is above None
- `motion/easing/README.md`: how everything will move
- `look/references/modern-look.md`

## Do
1. **Type.** The text face first, then the display face. Every language of the site must have all its letters (Czech: ě š č ř ž ů). Two or three pairings on the site's own headline.
2. **Colour.** From the subject, not from a trend. A ground, an ink, one accent for the main action, a danger colour. Define roles, not "blue-500".
3. **Contrast.** Run `node <proui>/scripts/proui-contrast.mjs` on every pair you will use, in both themes. What fails is not shown to anyone.
4. **Scale.** Type, 4 px spacing, radii, shadows.
5. **Easing.** Copy `motion/easing/ease.css` into the project and load it first (`MO-43`, HARD RULE). An app gets `data-tempo="app"`. A brand with curves of its own puts them into the same names.
6. **Effects.** One kit, and the number of effects the person allowed.

## Stop and ask
Show the pairings and palettes as one picture. *"Which one, or what should change?"* → `ask system "…"`

## Close it
`done system "fonts with licences, palette, contrast result"`. The script wants *Type and colour* filled in.
