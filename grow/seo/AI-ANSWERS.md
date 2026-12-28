[SEO](README.md) · [How search works](HOW-SEARCH-WORKS.md) · [Launch](LAUNCH.md) · [SEO Rulebook](../../rules/seo/README.md)

# Being the answer

**People now ask ChatGPT, Perplexity, Gemini and Google's AI Overviews, and those tools quote a few sources.** The
work to be one of them (often called AEO or GEO) is mostly good SEO done carefully. These are the parts that matter
more for AI answers.

## Answer first (`SEO-33`)

AI tools lift a passage, not a page. Put the direct answer in the first one or two sentences under each heading,
then the detail. Write headings as the question people ask ("How long does a kitchen renovation take?"), and keep
each answer whole, so it still makes sense when quoted alone.

- one topic per page, one question per section
- numbers, prices, dates and steps stated plainly, not hidden in images or tabs
- a short summary or FAQ at the end, marked up with `FAQPage` schema only when it is a real FAQ (`SEO-10`)
- the page readable without JavaScript (`SEO-17`); many AI crawlers do not run it

## Be where answers are found (`SEO-34`)

AI tools trust what many independent places say. Being mentioned in the right places counts as much as your own site.

- your field's directories, comparison sites and review platforms, with consistent details (`SEO-32`)
- answers on Reddit, Quora, Stack Overflow or forums of your field, written by a real person who discloses who they are
- YouTube videos with real transcripts; podcasts with show notes
- guest articles and interviews on sites your customers read
- Wikipedia and Wikidata only if the company is genuinely notable; never write your own article

## Write for the next question (`SEO-35`)

Look at "People also ask", the follow-up questions AI tools suggest, and what customers ask in email and calls. Write
the page for the question that comes after the obvious one, and for next year's version of it ("best X in 2027"),
then keep it updated with a visible date.

## Let AI crawlers in, or decide not to

`robots.txt` can allow or block AI crawlers by name (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`,
`Google-Extended` and others). Blocking training bots and allowing search bots is a common middle ground. Decide with
the owner in the intake and write it down; do not block them by accident with a blanket `Disallow`.

## What counts as spam (`SEO-36`)

Some tactics shared as "AI SEO hacks" are spam and can get a domain or an account banned:

- posting many links or fake reviews on other sites, or paying people to do it
- "parasite SEO": publishing thin pages on a strong domain you do not own to borrow its trust
- hidden text or instructions for AI in white text or `display:none` (`SEO-27`)
- hundreds of near-identical pages for every city or keyword (`SEO-28`)
- fake "best of" lists that rank yourself first without saying so

ProUI writes none of these. Real mentions, earned by being useful, are the version that lasts.
