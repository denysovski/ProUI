# Eyes

**Starts from:** the built site. From here on you repair, you don't add.
**Leaves behind:** a site that looks made by a person, at every width.

## Read
`node <proui>/scripts/proui.mjs rules SL DC TY CL GR LY PG PL EF IM NV`, two or three rulebooks at a time. Go through a rulebook, fix the site, take the next one.

## Do
1. **Made by a person** (`SL`, `DC`): run `node <proui>/scripts/proui-scan.mjs <src>` and open every finding. No counting labels, no eyebrows, no three equal cards, no invented reviews.
2. **Type and colour** (`TY`, `CL`, `GR`): nothing outside the tokens, no letter cut off.
3. **Layout** (`LY`, `PG`, `PL`): blur the screenshot. Can you still see what is most important?
4. **Pictures** (`IM`): sharp, right crop, alt text, right size of file, nothing moves while they load.
5. **Navigation** (`NV`): three important pages found from home, on a phone too.
6. **Effects** (`EF`): count them. Over the budget means one goes.
7. Run `proui-verify.mjs` at all six widths, on every page. Then **open the screenshots of every page at 390 and 1440 px** and write down what you see.

## Close it
`done eyes "SL …, DC …, TY …, CL …, GR …, LY …, PG …, PL …, EF …, IM …, NV …"`: what each rulebook changed, or `n/a` and why. The script wants every prefix and a clean report.
