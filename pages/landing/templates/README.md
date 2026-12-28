[Landing pages](../README.md) · [Page types](../TEMPLATES.md) · [Effects](../../../motion/effects/fx/README.md)

# Ready landing pages

Six whole pages in plain HTML, CSS and JavaScript, moving the way the best Framer templates do. Open one in a browser, then take it apart. Each has its own type, colours and one idea. They work from 320 to 1920 px, by keyboard and with reduced motion.

- [health.html](health.html): **the ember look.** A glow behind ribbed glass, frosted panels, a week planner that answers. For health, sport, energy, anything about the body. Host Grotesk. Study: [Pelmatech](../../../look/inspiration/site-studies/pelmatech.md)
- [saas.html](saas.html): **the product is the picture.** An inbox you can really use in the hero, a tour in three steps that stays while the page scrolls, a price switch. For software. Onest
- [studio.html](studio.html): **work first.** A name as wide as the screen, large pictures, services that unfold; the page takes the colour of the project in view. For studios, photographers, architects. Familjen Grotesk
- [shop.html](shop.html): **a shop that knows your size.** Filters in view, [size finder](../../../motion/effects/fx/size-finder/), pieces in your size first. For clothes and shoes. Instrument Sans. Plan: [size-finder.md](../../blueprints/size-finder.md)
- [app.html](app.html): **a phone that stays.** Its screens change with every step, and the background with them. For mobile apps and anything explained in four steps. Figtree
- [event.html](event.html): **loud and flat.** Three colours, huge type, a programme to filter and save, tickets that add up. For festivals, conferences, exhibitions. Bricolage Grotesque

`kit.css` and `kit.js` are shared: the reset, buttons, the phone menu, questions, and the motion. No library.

## The motion, in attributes

- `data-lines` a headline whose lines rise out of a mask · `data-in` a block that comes once (`scale`, `blur`, `left`, `right`) · `data-group="70"` one after another
- `data-drift=".1"` moves slower than the page · `data-pin="3"` a section that stays and goes through three steps; what belongs to a step has `data-at="0"`, `"1"`, `"2"`
- `data-head` a header that steps aside on the way down · `data-menu` the phone menu

Without JavaScript everything is visible.

## How to use one

1. **Take the structure and the idea, not the skin.** Two clients with the same page is two clients too many. Change type, colours and the picture first.
2. **Every word is a sample.** Names, prices, times and people are invented. Replace them all, and search for "sample" in the file.
3. **Missing proof stays missing** until it is real. There are no invented quotes or customers in the templates, and none may be added (`SL-43`, HARD RULE).
4. Drawings stand where photos belong in the shop and the studio. Put real ones there.
5. Copy `kit.css`, `kit.js` and the used effects into the project and fix the paths. Host the fonts yourself, so visitors' addresses don't go to Google (`PE-23`).
6. In React or Next.js keep the same markup, turn sections into components and call the script after the page has mounted.

```text
Use pages/landing/templates/<name>.html as the starting structure for <client, what they do>.
Keep its one idea: <the idea>. Change typefaces to <…>, colours to <…>, and every word to the real content in <file>.
List at the end what is still missing from the client.
```
