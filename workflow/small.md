# A small job

One component, a fix, a restyle, one section. No questions, no research, no choices to approve.

**Starts from:** the code around the change. **Leaves behind:** the change, checked.

## Do
1. Look at the page before you touch it: its tokens, its components, its way of moving (does it have `ease.css`? use its names; if not, use the project's own). The new thing has to look as if it had always been there.
2. Find what ProUI knows about it: `find <word>`, or `rules <PREFIX>`. One or two rulebooks, no more.
3. Make the change. Only this change. If you see something else that is broken, mention it.
4. Try it by mouse, by keyboard and at 390 px. Its empty, loading and error state too, if it has them.
5. Run `node <proui>/scripts/proui-verify.mjs <url> --pages <the changed page> --quick`, open the screenshots.

## Close it
`done change "what changed, and the rule IDs that shaped it"`, then `done last-look "pages and widths checked"`, then `check`.

If a small job turns out to be a new page or a new look, say so and `start` the full chain.
