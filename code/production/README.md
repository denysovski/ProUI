# Production

[Back to ProUI](../../README.md) · [Code quality](CODE.md) · [Concepts](CONCEPTS.md) · [Resilience](RESILIENCE.md) · [Cleanup](CLEANUP.md) · [Security](../security/README.md)

**A site that looks finished in the demo is not finished.** It still has to survive bad Wi-Fi, a double
tap on "Pay", a deleted post that someone shared, a provider outage and a codebase full of what the agent
tried and threw away. This folder covers what happens after the design is done.

- [CONCEPTS.md](CONCEPTS.md): about 90 engineering terms ("who's gonna tell vibe coders about…") sorted into **now**, **grows** and **big**, each with what it means and what to do for a website or small app
- [SLOW-APP.md](SLOW-APP.md): **five mistakes that make an app slow before anybody notices**: nothing zipped, saving one by one, one slow step, waiting for the server, the same page built again; each with the fix, a number and what must stay safe (`PF-39`, `PF-40`, `SEC-55`)
- [SCALE.md](SCALE.md): from one user to many: load test, indexes, caching, background jobs, more servers, in this order and with tested code (`PF-35` to `PF-38`)
- [BREAK-TESTS.md](BREAK-TESTS.md): nineteen things real people do that a demo never does (back at checkout, emoji names, airplane mode, huge text, Arabic, two phones…), each with what to check and how to fix it (`PE-33`)
- [REAL-LIFE.md](REAL-LIFE.md): thirteen interruptions (a call at Pay, Face ID that fails, swipe back in a sign-up, an upload in the background, a dead battery…) with what must stay true, how to build it, how to test it, and a draft helper (`ST-22`, HARD RULE)
- [RESILIENCE.md](RESILIENCE.md): what bad networks do (11 cases) and what deleting breaks (11 cases), with fixes, a fetch helper with timeout and retry, and tests
- [CODE.md](CODE.md): the code quality pass: interview, the ladder, tests where the risk is, reviewing generated code, with credits
- [CUT-TEXT.md](CUT-TEXT.md): text that is cut off (tight tracking in reveal masks, rolling counters, labels past the screen edge, fixed boxes), the fixes, and the browser check `scripts/proui-cut-text.js` (`TY-28`, HARD RULE)
- [CLEANUP.md](CLEANUP.md): the cleanup pass at the end of every project: dead code, duplicates, unused components, overbuilt code, legacy, redundant queries, abandoned files, technical debt

## Where it plugs into the workflow

- **The hands step** checks the resilience cases (`ST-17` to `ST-21`, `IN-23`).
- **Pass: Launch and legal** checks the **now** column of the concepts (`PE-31`).
- **Pass: Code** reviews generated code with [CODE.md](CODE.md) (`CQ` rules) before the security pass.
- **Stage: Quality check** runs the cut-text check on every page and width (`TY-28`).
- **Pass: Cleanup** is the last pass before the quality check and handoff (`PE-32`).

Short commands: `ProUI pass states`, `ProUI pass cleanup`.
