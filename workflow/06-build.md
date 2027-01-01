# Build

**Starts from:** the approved first screen and the outline.
**Leaves behind:** every page, in every state, with real content. Not yet perfect; the next four steps are for that.

## Read, when you get to it
- a menu, select or tooltip: `code/recipes/dropdowns.md`, `code/recipes/own-controls.md`
- movement: `motion/easing/README.md` first, then `motion/effects/fx/README.md` (ready plain effects) with a prompt for each in `motion/effects/fx/PROMPTS.md`, `code/recipes/RECIPES.md`
- a form or contact: `rules FO`
- a dashboard: `code/recipes/dashboard.md`
- an app with accounts: `pages/blueprints/settings.md`, the settings are part of the build and not something for later (`DB-33`)
- anything that loads, saves or lists data: `code/production/SLOW-APP.md`, five mistakes that nobody feels with one user
- search or a shop: `pages/blueprints/no-results.md`
- anything else: `node <proui>/scripts/proui.mjs find <word>`

## Do
1. Page by page, in the order of the outline. Reuse the parts of the first screen; two nearly equal cards are one card.
2. Build the state along with the thing: empty, loading, error, long text, no network. Later nobody does it.
3. Every control answers within 100 ms, and none is left as the browser draws it.
4. Secrets only on the server. Prices and permissions are decided there too.
5. Everything moves by the names from `ease.css`: one side leads, the other follows a beat later, contents land last (`MO-43` to `MO-47`).
6. Many rows are saved in one go, a tap shows its result at once, the same page is built once (`PF-39`, `IN-05`, `PF-13`), each with its lock (`SEC-55`).
7. Run `proui-verify.mjs` after every page. It is quicker than finding it at the end.
8. Send a picture when a page is finished. Ask only about things that are really the person's call.

## Close it
`done build "the pages and the states that exist"`. The script looks for the easing names in the code; a site without any motion writes `MO-43 n/a, because …`.
