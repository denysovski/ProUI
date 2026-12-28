[Blueprints](README.md) · [States Rulebook](../../rules/states/README.md) · [Navigation Rulebook](../../rules/navigation/README.md)

# No results, and sold out

> "No results found. Go back." is a closed door in a shop that has what the person wants. After a video by Nunes (December 2026). Rules: `ST-06` (HARD RULE), `ST-23`.

## What the screen says, in this order

1. **What was typed.** "No results for **snaekers**". The mistake is visible, so people spot it themselves.
2. **The likely word.** "Did you mean **sneakers**?" as a link that runs the search. When one word is nearly certain, show its results straight away under "Showing results for sneakers. Search for snaekers instead."
3. **The closest matches.** Two to four products or pages with a picture, name and price, so there is always something to tap: Air Jordan 4, a white low-top.
4. **The nearest shelves.** The categories and brands those matches belong to: Shoes, Nike, New in.
5. **A person,** when nothing helps: "Looking for something else? Write to us" with the search already filled in.

The field keeps the text and the focus stays usable. Filters that caused the emptiness are named with one tap to remove them ("No sneakers under 500 Kč. Remove the price filter").

## Sold out

The product was found but cannot be bought. The page stays: photo, name, "Sold out", and instead of the buy button **Notify me when it is back** with one email field. One purpose, no hidden newsletter (`PE-23`). Under it the closest things in stock. The video cites Omnisend's 2025 data: 6.72 % of back-in-stock emails ended in an order against 1.49 % for an average automated email, because people asked for them.

## Words

- "Nic jsme nenašli pro **tensiky**. Mysleli jste **tenisky**?"
- "Tohle zrovna nemáme. Napíšeme vám, až dorazí."
- Never "Error", never "0 results", never a sad picture alone.

## The code

A small search that forgives typos, swapped letters, missing accents and word endings. Good for up to a few thousand items in the browser; above that use the shop's search service with typo tolerance on (Postgres `pg_trgm`, Meilisearch, Typesense).

```js
// items: [{ name, words: 'nike shoes sneakers tenisky', url }]
const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function distance(a, b) { // Damerau-Levenshtein: a swap of two neighbours counts as one mistake
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { const c = a[i - 1] === b[j - 1] ? 0 : 1; d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); }
  return d[a.length][b.length];
}
function search(query, items) {
  const q = plain(query).split(/\s+/).filter(Boolean), bag = items.map((it) => ({ it, w: plain(it.name + ' ' + (it.words || '')).split(/\s+/) }));
  const exact = bag.filter((b) => q.every((t) => b.w.some((w) => w.startsWith(t)))).map((b) => b.it); if (exact.length) return { exact };
  const vocab = [...new Set(bag.flatMap((b) => b.w))].filter((w) => w.length > 2);
  const fixed = q.map((t) => { if (vocab.some((w) => w.startsWith(t))) return { w: t, d: 0 }; const best = vocab.map((w) => ({ w, d: Math.min(distance(t, w), distance(t, w.slice(0, t.length)) + 0.5) })).sort((x, y) => x.d - y.d)[0]; return best && best.d <= Math.max(1, Math.floor(t.length / 3)) ? best : { w: t, d: 99 }; });
  const good = fixed.filter((f) => f.d < 99), near = bag.map((b) => ({ it: b.it, s: good.filter((f) => b.w.some((w) => w.startsWith(f.w))).length })).filter((x) => x.s).sort((x, y) => y.s - x.s).map((x) => x.it);
  return { exact: [], didYouMean: good.length === q.length && good.some((f) => f.d) ? fixed.map((f) => f.w).join(' ') : null, sure: fixed.every((f) => f.d <= 1), near: near.slice(0, 4) };
}
```

`exact` is the normal list. Otherwise show `didYouMean` as a link, `near` as the closest matches, and when `near` is empty the most bought things and the main categories. Announce the change with `role="status"` ("No results for snaekers. Showing sneakers.").

## Check

- Type the ten most wanted things with one swapped letter, one missing letter and without accents. None ends empty.
- Look at the searches that found nothing once a month (`search_no_result` event); each is a product to add or a synonym to write.
