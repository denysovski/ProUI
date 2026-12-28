# Build

**Starts from:** the approved first screen and the outline.
**Leaves behind:** every page, in every state, with real content. Not yet perfect; the next four steps are for that.

## Read, when you get to it
- a menu, select or tooltip: `code/recipes/dropdowns.md`, `code/recipes/own-controls.md`
- movement: `motion/effects/fx/README.md` (ready plain effects) with a prompt for each in `motion/effects/fx/PROMPTS.md`, `code/recipes/RECIPES.md`
- a form or contact: `rules FO`
- a dashboard: `code/recipes/dashboard.md`
- search or a shop: `pages/blueprints/no-results.md`
- anything else: `node <proui>/scripts/proui.mjs find <word>`

## Do
1. Page by page, in the order of the outline. Reuse the parts of the first screen; two nearly equal cards are one card.
2. Build the state along with the thing: empty, loading, error, long text, no network. Later nobody does it.
3. Every control answers within 100 ms, and none is left as the browser draws it.
4. Secrets only on the server. Prices and permissions are decided there too.
5. Run `proui-verify.mjs` after every page. It is quicker than finding it at the end.
6. Send a picture when a page is finished. Ask only about things that are really the person's call.

## Close it
`done build "the pages and the states that exist"`.
