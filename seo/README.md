<img src="cover.jpg" alt="SEO: a search bar, a ranked list of results and a domain name tag" width="100%">

[Back to ProUI](../README.md) · [SEO Rulebook](../rules/seo/README.md) · [Launch Essentials](../rules/launch/README.md) · [Performance](../rules/performance/README.md)

**How a site gets found, and what ProUI does about it at every stage.** Search engines and AI assistants can only
show a page they can reach, read and trust. Most of that is decided before launch: the domain, the HTML the server
sends, the titles and headings, and who links to you. The [SEO Rulebook](../rules/seo/README.md) has the rules; this
folder explains how it works and gives the launch steps.

| Guide | What it covers |
| --- | --- |
| [HOW-SEARCH-WORKS.md](HOW-SEARCH-WORKS.md) | crawling, rendering, indexing and ranking in plain words, and what each stage needs from the site |
| [LAUNCH.md](LAUNCH.md) | domain first (why GitHub Pages and free subdomains are slow to rank), Search Console, Bing, Business Profile, the first 90 days |
| [AI-ANSWERS.md](AI-ANSWERS.md) | being the source ChatGPT, Perplexity and Google's AI answers quote: answer first, be where answers are found, and what counts as spam |

## What ProUI does at each stage

| Stage | What happens | Rules |
| --- | --- | --- |
| Intake | asks whether the site needs to be found, in which countries and languages, and whether a domain is bought | `SEO-30` |
| Structure | one page per topic people search for, clean URLs, internal links, breadcrumbs | `SEO-11`, `SEO-13`, `SEO-21`, `SEO-28` |
| Build | server-rendered HTML, one H1, titles and descriptions, alt text, schema, sitemap, robots.txt | `SEO-01` to `SEO-10`, `SEO-17` |
| Copy | the answer in the first lines of each page, real authors, the questions people ask next | `SEO-22`, `SEO-33`, `SEO-35` |
| Launch | domain connected with HTTPS, Search Console and Bing verified, sitemap sent, Business Profile for local businesses | `SEO-14`, `SEO-15`, `SEO-31`, `SEO-32` |
| After launch | fix what Search Console reports, earn links and mentions, update pages that lose traffic | `SEO-34`, `SEO-18` |

Short command: `ProUI pass seo`. The scanner (`scripts/proui-scan.mjs`) checks missing titles, H1s, alt text and
`noindex` leftovers in the HTML.
