# Performance Rulebook

[All rulebooks](../README.md) · Prefix `PF` · Production · 39 rules

**Fast loading, smooth interaction and stable layout, measured with Core Web Vitals.**

```text
Apply the Performance Rulebook (PF) to this page.
Review this page against PF-01 to PF-05.
Why does PF-01 matter here?
```

## Do · 32

What a finished, professional site does.

- `PF-01` **Images in modern formats and the right size.** AVIF or WebP with a fallback, `srcset` and `sizes` on every content image, served at the size it is shown (dimensions: `LY-17`).
- `PF-02` **Lazy loading.** Images, iframes and heavy sections below the fold load lazily (`loading="lazy"`). Nothing in the first viewport does, above all not the largest image (`PF-22`).
- `PF-03` **Core Web Vitals.** Good LCP (under 2.5 s), INP (under 200 ms) and CLS (under 0.1).
- `PF-04` **Code splitting.** Load only the JavaScript the current page needs.
- `PF-05` **Minify JS and CSS.** Production builds minify JavaScript and CSS; any modern bundler does this when configured for production.
- `PF-06` **Defer non-critical scripts.** Analytics, chat and embeds load with `defer`, `async` or after interaction.
- `PF-07` **Remove unused dependencies.** Uninstall packages nothing imports, and replace heavy libraries used for one small function with a few lines of code or a lighter alternative.
- `PF-09` **Debounce input handlers.** Search-as-you-type waits about 250–300 ms after the last keystroke.
- `PF-10` **Paginate or virtualise long lists.** Lists of more than about 50–100 items are paginated, loaded in batches, or virtualised so only visible rows are rendered.
- `PF-11` **Use a CDN.** Static files are served from a CDN close to visitors.
- `PF-12` **Cache API responses.** API responses are cached on the client and the server wherever the data allows.
- `PF-13` **Build the same page once.** A page that is the same for everybody is built once and handed out from the server or the edge, and built again when its content changes, also when fifty people come at the same moment. Never a page with somebody's name in it (`PF-36`). How: `code/production/SLOW-APP.md`.
- `PF-14` **Cache expensive queries.** Expensive queries (statistics, rankings) are cached and refreshed on a schedule instead of computed per request.
- `PF-15` **Index the database.** Columns used for lookups, filters and sorting have database indexes.
- `PF-17` **Compress everything the server sends as text.** HTML, JSON, CSS, JS and SVG over about 1.4 kB go out with Brotli or gzip. Hosts do it for files, your own server and API usually don't: check `content-encoding`. APIs return only the fields that are needed. No compression where a secret stands next to what the visitor typed (`SEC-55`).
- `PF-18` **Database connection pooling.** Servers reuse a pool of database connections instead of opening a new one per request; serverless functions use the provider's pooler.
- `PF-19` **Load balancing.** When traffic needs more than one server, a load balancer spreads it and health checks remove broken instances.
- `PF-20` **Lighthouse audit.** Run Lighthouse before launch on every page type, on mobile, and fix what it flags.
- `PF-22` **Prioritise the LCP image.** The largest image above the fold is a real `<img>` in the HTML with `fetchpriority="high"`, never lazy-loaded.
- `PF-23` **Preconnect to critical origins.** `<link rel="preconnect">` for the one or two third-party origins needed above the fold (fonts, image CDN).
- `PF-24` **Long cache for hashed assets.** Fingerprinted files get `Cache-Control: public, max-age=31536000, immutable`; HTML is revalidated.
- `PF-25` **Critical CSS first.** CSS needed for the first screen is inlined or loaded first; the rest does not block rendering.
- `PF-26` **A performance budget.** Agree limits (for example under about 170 KB of compressed JavaScript for the first load, LCP under 2.5 s on a mid-range phone) and check them in CI (`GH-11`).
- `PF-27` **Keep the back/forward cache working.** No `unload` handlers and no `Cache-Control: no-store` on normal pages, so Back is instant.
- `PF-28` **Break up long tasks.** JavaScript work over about 50 ms is split up or moved to a worker so input stays responsive (INP under 200 ms).
- `PF-29` **Skip off-screen rendering.** `content-visibility: auto` with `contain-intrinsic-size` on long pages with heavy sections below the fold.
- `PF-34` **Render 3D on demand.** <sub>HARD RULE</sub> A WebGL scene on a page draws only when something changes: render on demand (`frameloop="demand"` in React Three Fiber) and request a frame from scroll, pointer and running animations. Cap the pixel ratio at 2 (1 is enough below 768 px for heavy scenes), load the 3D code as its own chunk and prefetch it as soon as the page starts. Draw the shadow map by hand (`shadowMap.autoUpdate = false`) while the scene or the light changes, and keep drawing it for about 24 frames after the last change, because parts updated a frame late would otherwise freeze a stale shadow.
- `PF-35` **Load test before launch.** Before a site with a server goes live, run `node scripts/load-test.mjs` against a copy with real amounts of data, up to three times the busiest hour you expect. 95 % of requests stay under 800 ms and under 1 % fail. Look at the slowest five percent, never at the average. Only your own site, never a stranger's (`code/production/SCALE.md`).
- `PF-37` **Slow work goes into a job.** Everything that can take longer than about a second (PDF, import, e-mail, pictures, AI) is saved as a job and answered at once. A worker does it, repeats it with growing pauses, and running twice does no harm. The screen shows waiting, working, ready and failed. A table in the existing database is enough.
- `PF-38` **Index what you filter and sort by.** Every query that people wait for has an index that starts with the filtered columns and ends with the sorted one, foreign keys included. Check with `explain analyze`: no `Seq Scan` on a table over about 10 000 rows.
- `PF-39` **Save many things in one go.** No `await` in a loop that writes or reads row by row. Many rows go in one request, one insert and one transaction, over about 1 000 in batches. A thousand rows: 4.3 s one by one, 6 ms together (`code/production/SLOW-APP.md`). Reading row by row is `PF-16`.
- `PF-40` **Measure first, then fix the slowest step.** Before anything is made faster, write down where the time goes (Network panel, `Server-Timing`, `explain analyze`). Repair only the biggest part, measure again, and write both numbers into the report. Ten small optimisations around one slow picture change nothing.

## Don't · 7

What never ships.

- `PF-08` **Unnecessary re-renders.** In React and similar: keep state local, memoise expensive parts, avoid new objects in props on every render.
- `PF-16` **N+1 queries.** Load related data in one query (JOIN, eager loading), not one query per item.
- `PF-30` **Client-rendering static pages.** Do not ship a JavaScript app to render content that never changes per visitor. Pre-render it.
- `PF-31` **Autoplaying hero video on mobile data.** Large background videos do not autoplay on small screens or with `prefers-reduced-data`; show a poster image.
- `PF-32` **Too many third-party scripts.** Every tag, widget and pixel costs performance and privacy. Remove what nobody looks at; load the rest after interaction or consent.
- `PF-33` **Huge DOM.** Avoid pages with thousands of nodes. Paginate, virtualise or simplify markup (about 1,500 nodes is a warning sign).
- `PF-36` **A shared cache with personal answers.** <sub>HARD RULE</sub> An answer that depends on who is signed in is never stored under a key without that person's id, and never sent with a public `Cache-Control`. Language, currency and role belong in the key too. One forgotten part shows a person somebody else's account.

## Kept in one place

These numbers said the same as another rule. They still work in prompts and lead to the rule that holds now; check it together with this rulebook.

- `PF-21` → `EF-05` Render only while visible

## How to check

- Lighthouse on mobile for each page type; PageSpeed Insights field data once live.
- Check bundle sizes against the budget in CI.

## Sources

- [web.dev: Web Vitals](https://web.dev/articles/vitals)
- [web.dev: Optimize LCP](https://web.dev/articles/optimize-lcp)
- [web.dev: INP](https://web.dev/articles/inp)

---

Previous: [SEO Rulebook](../seo/README.md) · Next: [Security Rulebook](../security/README.md)

<sub>Generated from `rulebook.json` by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>
