[SEO](README.md) · [How search works](HOW-SEARCH-WORKS.md) · [AI answers](AI-ANSWERS.md) · [Launch Essentials](../rules/launch/README.md)

# Launch steps

**Buy the domain first, then everything else.** The domain is the one SEO decision that is expensive to change
later, so ProUI asks about it in the intake and treats it as step one (`SEO-30`).

## Why the domain comes first

Search engines build trust per domain. Every link, mention and month of history belongs to the address it points to.

**GitHub Pages, Vercel, Netlify and other free subdomains are fine for previews, weak for being found:**

- `name.github.io/project` sits on a subdomain shared with millions of other sites, so it starts with no trust of
  its own, and project pages live in a sub-folder of someone's user site.
- GitHub Pages has no server: no custom redirects, no headers, no real 404 per path, no server rendering. Single-page
  apps on Pages often serve every route as the same HTML, which indexes badly.
- In Search Console you cannot add a Domain property for `github.io`; only a URL-prefix property with an HTML file or
  meta tag, which covers less.
- Indexing is slow. Many Pages sites wait weeks for the first crawl and get only the home page indexed.
- Links people make to the free address stay on that address. GitHub redirects to a custom domain only while the repo
  keeps it configured; links from social posts and other sites keep pointing at the old URL.

So: buy the domain before launch (around 10 to 20 EUR a year for `.com`, `.cz`, `.eu`), point it at the host, and
share only that address from day one. GitHub Pages with a custom domain is a good free host for a static site; the
custom domain is what matters.

## The launch list

- **1. Domain bought and connected**: at a registrar (Cloudflare, Porkbun, Namecheap, or a local one like Wedos or Forpsi for `.cz`); DNS to the host · Rule: `SEO-30`
- **2. HTTPS and one canonical address**: `https://` with or without `www`, the other one redirects with 301 · Rule: `SEO-14`, `SEO-04`
- **3. Staging blocked, production open**: remove `noindex` and `Disallow: /` from production; keep previews private (`SEC-42`) · Rule: `SEO-03`
- **4. Sitemap and robots.txt**: `/sitemap.xml` listed in `/robots.txt` · Rule: `SEO-01`, `SEO-02`
- **5. Google Search Console**: add a Domain property (DNS record), submit the sitemap, inspect the home page and request indexing · Rule: `SEO-15`, `SEO-31`
- **6. Bing Webmaster Tools**: import from Search Console in one click, submit the sitemap; Bing also feeds ChatGPT search, DuckDuckGo and Copilot · Rule: `SEO-31`
- **7. Google Business Profile**: for any business with a place or a service area: same name, address and phone as on the site, real photos, categories · Rule: `SEO-32`, `SEO-23`
- **8. First links**: the company's own profiles (LinkedIn, Instagram, GitHub), directories of your field, partners, suppliers, a local chamber or association · Rule: `SEO-34`
- **9. Analytics without slowing the site**: a light, privacy-friendly tool (Plausible, Umami, Fathom) or GA4 with consent · Rule: `PE`, `PF` rules
- **10. llms.txt**: a short summary of the site for AI tools · Rule: `SEO-16`

## The first 90 days

- **Week 1:** check Search Console for errors; request indexing for the five most important pages.
- **Weeks 2 to 4:** look at "Pages" in Search Console. Fix "Discovered, not indexed" (often weak internal links) and
  "Crawled, not indexed" (often thin or duplicate pages).
- **Month 2:** look at the queries you appear for. Improve titles and first paragraphs of pages that show but are not
  clicked. Write the pages people search for that you do not have yet (`SEO-35`).
- **Month 3:** ask partners and customers for links and reviews; add case studies and real numbers.

## What ProUI cannot do for you

Buy the domain, verify ownership, create the Business Profile, or earn links. The handoff lists these as owner
tasks with the links above.
