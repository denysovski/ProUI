# Recipes

[Back to ProUI](../../README.md) · [Effects library](../../motion/effects/README.md) · [Motion Rulebook](../../rules/motion/README.md)

**Tested code the agent adapts to the project's tokens.** Each recipe is short, names the rules it implements (for example `MO-34` or `DB-09`), reads colours and fonts from CSS variables, and has a reduced-motion path where it moves.

- [RECIPES.md](RECIPES.md): smooth scroll, section reveals, split-text headlines, pinned gallery, magnetic button, marquee, popovers, custom select, icon swap, success pulse, toasts, light 3D hero, countdown, tracking boxes
- [gradients.md](gradients.md): OKLCH tokens and gradients, soft mesh, eased stops against banding, scrims, animated gradients that stop off screen
- [dashboard.md](dashboard.md): app shell, headline number with trend, data table, skeletons, widget errors
- [app-kit/](app-kit/): the parts of a web app, ready: shell, sidebar, filter chips, table with an action bar, list and detail, command palette, toasts with Undo, settings, light and dark from two seeds. Open [index.html](app-kit/index.html). Which part when: [app-components.md](../../pages/blueprints/app-components.md)
- [app-kit/settings.html](app-kit/settings.html): a whole settings page with all fifteen things working: profile, email waiting for its link, looks, time zones, receipts, cancelling, devices, data, help, deleting. The plan: [settings.md](../../pages/blueprints/settings.md) (`DB-33`)
- [dropdowns.md](dropdowns.md): dropdowns, menus and popovers that always open inside the window and above the page: popover API, flipping, bottom sheets (`IX-29`)
- [own-controls.md](own-controls.md): the project's own number arrows, calendar, colour picker, long select with search, suggestions, tooltips and file button, with the original input keeping the value (`IX-33`)
- [google-sign-in.md](google-sign-in.md): "Sign in with Google" done safely: `openid profile` only, accounts keyed by provider + `sub` (never e-mail), PKCE, state, nonce, a nickname on first sign-in, code for Auth.js and openid-client
- [instant.md](instant.md): pressed states, optimistic actions with rollback, an offline queue, an app shell that opens instantly, prefetching, buttons that show their work

## Recipe or effect?

- **a small, common behaviour (reveal, toast, select)**: a recipe from this folder
- **a ready visual effect with no library**: [motion/effects/fx](../../motion/effects/fx/README.md)
- **a signature motion moment**: a [motion brief](../../motion/effects/briefs/README.md)
- **a component from a library**: the [effects catalogues](../../motion/effects/README.md#catalogues)
