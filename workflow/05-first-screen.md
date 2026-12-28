# First screen

**Starts from:** the tokens and the outline.
**Leaves behind:** a working project with the first screen and the section after it. The rest of the site copies its quality.

## Read
- `pages/landing/HEROES.md`: the pattern you chose
- `look/references/buttons.md` and `look/references/clickability.md`
- `code/toolkit/TOOLKIT.md`, only if the project has no stack yet

## Do
1. Set up the project, put in the tokens, load the fonts from your own server.
2. Build the navigation, the first screen and the next section **completely**: real words, real pictures, every width, hover, focus, motion.
3. The three things that go wrong here most:
   - **Words on a picture.** Measured on the brightest spot behind them, at every width.
   - **Pictures that jump or pop in.** Width and height set, the first one loaded early, the rest lazy, nothing hidden that waits for a script.
   - **Phones.** 360 px wide, no sideways scroll, no button under another one.
4. Run `node <proui>/scripts/proui-verify.mjs <url>` and fix everything it calls a must.
5. Open the screenshots at 390 and 1440 px and look.

## Stop and ask
Send the screenshots, and the link if there is one. *"Keep going, or change something first?"* → `ask first-screen "…"`

## Close it
`done first-screen "what was checked, at which widths"`. The script wants a clean report that fits the current code.
