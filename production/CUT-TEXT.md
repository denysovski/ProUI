# Cut-off text

[Back to ProUI](../README.md) · [Production](README.md) · Rule `TY-28` (HARD RULE)

**No letter, digit or word on the site is ever clipped.** Not at 360 px, not at 1920 px, not at 200 % zoom, not in the
middle of a loader, not in an open menu. A cut glyph is the first thing people notice and the last thing a builder
sees, because it hides in states and widths nobody looked at.

## Where it comes from

| Cause | What it looks like | Fix |
| --- | --- | --- |
| Tight tracking inside a mask | The last letter of a big heading loses its right edge (`overflow: hidden` on a line or word reveal, `letter-spacing: -.05em`) | Pad the mask on the right by about the tracking and pull it back: `padding-right: .08em; margin-right: -.08em` |
| Rolling counters and odometers | The last digit of a big number is sliced (`2048` shows as `204` and half an `8`) | The same padding on the clipping column; check the final number, not only the start |
| Line-height masks | Descenders (g, j, p, q, y) or accents (Á, Č, Ř) cut at the bottom or top, a sliver of the next line showing before the reveal | Line height that fits the font (`TY-29`): `padding-bottom: .22em; margin-bottom: -.22em` on the mask, start the reveal at `translateY(130%)` or more, and test with words like "library" and "Řízení" |
| Labels around a centred object | Callouts beside a card run off the screen on a phone | On narrow screens move them above and below the object, held to the screen edges, and let the label wrap (never the number) |
| Fixed heights and widths | A translated or zoomed label is cut by its box (`LY-20`) | Let boxes grow with their text |
| `white-space: nowrap` with `overflow: hidden` | A name or title stops mid-word | Wrap it, or add `text-overflow: ellipsis` and the full text in a tooltip or on the next page |
| Fixed bars | A heading slides under a sticky header or a cookie bar | `scroll-margin-top` on anchors, padding equal to the bar |

Allowed: a sideways row (carousel, scroller, horizontal section) where the next item peeks in on purpose, and a
pannable board. Mark such a container with `data-proui-cut-ok` so the check skips it, and nothing else.

## The check

[`scripts/proui-cut-text.js`](../scripts/proui-cut-text.js) walks every visible text node, measures its ink box
(allowing for tight tracking and italics) and compares it with every clipping ancestor and the window. It returns
and logs each piece of text that is partly hidden, with the element, what cut it, the side and by how many pixels.

**In the browser:** open DevTools, paste the file into the console, read the table. Do it again after scrolling to
each section, with the loader on screen, with every menu, dialog and accordion open.

**With Playwright**, every page, every width, scrolling through:

```js
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const check = readFileSync('scripts/proui-cut-text.js', 'utf8');
const pages = ['/', '/about', '/pricing'];
const browser = await chromium.launch();
for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  for (const path of pages) {
    await page.goto('http://localhost:3000' + path, { waitUntil: 'networkidle' });
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 700) {
      await page.evaluate((y) => scrollTo(0, y), y);
      await page.waitForTimeout(1500); // let reveals finish: a line still under its mask is not a cut
      const found = await page.evaluate(check);
      if (found.length) console.log(width, path, y, found);
    }
  }
  await page.close();
}
await browser.close();
```

Then once more at 200 % zoom (`deviceScaleFactor` does not zoom; set the viewport to half the width instead, or zoom
by hand in the browser). Zero findings is the only pass.

**Loaders and counters** need their own pass: they live for two or three seconds. Throttle the network so the loader
stays up, and run the check at its last frame, where the widest number sits.
