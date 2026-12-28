# Last look

**Starts from:** everything above, closed.
**Leaves behind:** a clean project and a report that fits the last line of code.

## Read
- `code/production/CLEANUP.md`
- `workflow/commands/critique.md`

## Do
1. **Tidy up.** Unused files, packages, styles and duplicates go, in small commits, with a build after each.
2. **Search the build** for `lorem`, `TODO`, `example.com`, `console.log`, `123 Main`.
3. **Criticise it** as if somebody else had made it, by `workflow/commands/critique.md`. Fix everything serious.
4. **Three tests with your eyes:** in grey (does the order still hold?), blurred (do you find the main action?), from the phone in your hand.
5. **Verify once more.** `proui-verify.mjs` on every page at six widths, with the menus and dialogs opened by hand, because the script doesn't see those. Any change after this means running it again.

## Close it
`done last-look "what was removed, what the critique found, the result of verify"`. The script wants a clean report of the current code.
