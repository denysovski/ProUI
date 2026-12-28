[SEO](README.md) · [Launch](LAUNCH.md) · [AI answers](AI-ANSWERS.md) · [SEO Rulebook](../../rules/seo/README.md)

# How search works

**Four stages: the crawler finds the page, renders it, stores it in the index, and ranks it for a question.** A
page that fails one stage never reaches the next, so fix them in order.

## 1. Discovery and crawling

A crawler (Googlebot, Bingbot, and the bots of AI assistants) finds URLs through links from pages it already
knows, through your sitemap, and through what you submit in Search Console. It then asks your server for each URL.

What the site needs:

- a `sitemap.xml` with every real page and honest `lastmod` dates (`SEO-01`, `SEO-24`)
- a `robots.txt` that does not block pages, CSS or JavaScript you want indexed (`SEO-02`)
- links to every page from at least one other page; a page nothing links to is an orphan (`SEO-29`)
- fast, reliable answers: a server that times out or returns errors gets crawled less

New domains are crawled slowly. A brand-new site may wait days or weeks for its first visit unless it is submitted
and linked from somewhere the crawler already visits (see [LAUNCH.md](LAUNCH.md)).

## 2. Rendering

The crawler reads the HTML. Google can run JavaScript later in a second wave, many AI crawlers do not run it at
all. Content that only appears after JavaScript runs is found late or never.

What the site needs:

- the main text, links, title and headings in the HTML the server sends (`SEO-17`): static export, server
  rendering or prerendering, not an empty `<div id="root">`
- real `<a href>` links, not click handlers
- images with `alt` and descriptive file names (`AX-07`, `SEO-20`)

## 3. Indexing

The engine decides whether the page is worth storing and which URL is the main one.

What the site needs:

- no stray `noindex` left from staging (`SEO-03`), a `canonical` on every page (`SEO-04`)
- one page per topic, not five near-copies (`SEO-26`, `SEO-28`)
- a unique title and description per page (`SEO-05`, `SEO-06`), one H1 and a logical heading order (`SEO-07`, `SEO-08`)
- real 404 status for missing pages and 301 redirects for moved ones (`SEO-18`, `SEO-19`)

"Crawled, currently not indexed" in Search Console usually means the page looked thin or duplicate. More words do
not fix it; a clearer, more useful page does.

## 4. Ranking

For each search, the engine orders indexed pages by how well they answer the question and how much it trusts them.

What helps, in rough order:

1. **The page answers the question** better than the others, in the first lines (`SEO-33`).
2. **Trust**: links and mentions from real sites in your field, a real company and author behind the page
   (`SEO-22`), consistent name, address and phone for local businesses (`SEO-32`).
3. **Experience**: fast on phones (Core Web Vitals, see the [Performance Rulebook](../../rules/performance/README.md)),
   HTTPS (`SEC-01`), no pop-ups covering the content (`IX-26`).
4. **Structure**: internal links that show which pages matter (`SEO-11`), schema that explains what a page is
   (`SEO-10`), breadcrumbs (`SEO-21`).

What hurts: keyword stuffing and hidden text (`SEO-27`), doorway pages (`SEO-28`), bought links, and spam on other
people's sites (`SEO-36`). These can get a whole domain demoted.

## What SEO is not

- It is not a plugin. Plugins write meta tags; they do not make a page worth ranking.
- It is not fast. A new site on a new domain usually needs three to six months to rank for anything competitive.
- It is not only Google. Bing feeds ChatGPT search and DuckDuckGo; AI assistants read pages directly
  ([AI-ANSWERS.md](AI-ANSWERS.md)).
