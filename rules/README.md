<img src="cover.jpg" alt="Rulebooks: 28 rulebooks of Do and Don't rules that keep a site looking designed, not generated" width="100%">

[Back to ProUI](../README.md) · 28 rulebooks · 780 rules

**Every rule ProUI applies, sorted by subject.** Each rulebook is a short list of Do and Don't rules with a fixed ID, so you can name a rule in a prompt, switch it off for one project, or point at it in a review.

## How rules are named

Every rule has an ID made of a **prefix** and a **number**:

```text
SEO-05
│   └─ number: the rule's place in its rulebook. It never changes once given,
│      so prompts, reviews and commits can refer to it. It is not a priority.
└──── prefix: the rulebook (SEO = SEO Rulebook, ST = States Rulebook, SL = Anti-Slop)
```

Each rule is either a **Do** (positive: what to do) or a **Don't** (negative: what never ships). Some carry a label:

| Label | Meaning |
| --- | --- |
| SOFT | allowed only as a deliberate, sparing part of a brand or a chosen style |
| HARD RULE | can never be switched back on, whatever the prompt says |

## Design

| Rulebook | Prefix | Rules | Covers |
| --- | --- | --- | --- |
| [Anti-Slop Rulebook](anti-slop/README.md) | `SL` | 81 | Patterns that make a website look AI-generated. Everything here is a don't; the positive counterparts live in the other rulebooks. |
| [Design Craft Rulebook](craft/README.md) | `DC` | 29 | Small decisions that separate a considered design from a template. |
| [Typography Rulebook](typography/README.md) | `TY` | 29 | Choosing faces, setting a scale, measure, leading and tracking, and loading fonts properly. |
| [Colour Rulebook](color/README.md) | `CL` | 24 | Colour strategy, roles, OKLCH, contrast and dark mode. |
| [Gradients and Backgrounds Rulebook](gradients/README.md) | `GR` | 22 | When a gradient or background pattern has a job, and how to make one that looks intentional. |
| [Effects and 3D Rulebook](effects/README.md) | `EF` | 24 | Modern effects, shaders and 3D from the effects library, used at the level the user chose and without hurting speed or access. |
| [Layout and Spacing Rulebook](layout/README.md) | `LY` | 26 | Hierarchy, spacing scale, rhythm, grid and adapting to every screen. |
| [Page Structure Rulebook](structure/README.md) | `PG` | 30 | Which pages a site needs, which sections a landing page has and in what order, and how pricing, contact and footers are built. |
| [Images and Media Rulebook](images/README.md) | `IM` | 16 | Photography, illustration, video and icons: what to use, how to prepare it, what never to ship. |

## Interaction

| Rulebook | Prefix | Rules | Covers |
| --- | --- | --- | --- |
| [Navigation Rulebook](navigation/README.md) | `NV` | 17 | Menus, wayfinding, search, footers and URLs that let people find things and know where they are. |
| [Components and Interaction Rulebook](components/README.md) | `IX` | 34 | Controls, overlays, feedback and behaviour that feel familiar and trustworthy. |
| [Forms and Checkout Rulebook](forms/README.md) | `FO` | 20 | Forms people can finish: fields, labels, validation, errors and checkout. |
| [States Rulebook](states/README.md) | `ST` | 23 | Every situation the interface has to handle, not only the happy path. |
| [Instant Feedback Rulebook](instant/README.md) | `IN` | 24 | Never make the user wait: skeletons, optimistic actions, instant touch feedback, work that survives a lost connection. The difference between a product and a vibe-coded app. |
| [Motion Rulebook](motion/README.md) | `MO` | 42 | Timing, easing and choreography that make an interface feel fast and physical. |
| [Accessibility Rulebook](accessibility/README.md) | `AX` | 28 | Usable by everyone, designed in from the start. Target: WCAG 2.2 AA. |
| [Platform Conventions Rulebook](platform/README.md) | `PL` | 14 | Principles from Apple's Human Interface Guidelines and Microsoft Fluent 2, applied to the web. |

## Product

| Rulebook | Prefix | Rules | Covers |
| --- | --- | --- | --- |
| [Dashboards and Product UI Rulebook](dashboards/README.md) | `DB` | 26 | Dashboards, admin panels, tools and settings: shell, data, charts, tables and states. |

## Content

| Rulebook | Prefix | Rules | Covers |
| --- | --- | --- | --- |
| [Copy and UX Writing Rulebook](copy/README.md) | `CP` | 22 | Words that sound like the business and help people act: headlines, buttons, errors, claims. |
| [Persuasion and Psychology Rulebook](psychology/README.md) | `PS` | 28 | How people actually decide, used honestly: social proof, anchoring, reciprocity, scarcity and the other effects that make a component worth acting on, with the line that turns each into a dark pattern. |
| [Commerce and Ads Rulebook](commerce/README.md) | `CM` | 15 | How products are shown, priced and advertised by brands that sell well: the product alone on white, the promise before the problem, the professional as the comparison, whole numbers, and the proof around them. |
| [Localisation Rulebook](localization/README.md) | `LO` | 10 | Sites in more than one language or market: language, formats, currencies and switching. |

## Production

| Rulebook | Prefix | Rules | Covers |
| --- | --- | --- | --- |
| [Launch Essentials Rulebook](launch/README.md) | `PE` | 34 | What every real, launched website has: system pages, legal pages, contact details, monitoring. |
| [SEO Rulebook](seo/README.md) | `SEO` | 36 | Being found: technical SEO, content signals, structured data and what search engines penalise. |
| [Performance Rulebook](performance/README.md) | `PF` | 34 | Fast loading, smooth interaction and stable layout, measured with Core Web Vitals. |
| [Security Rulebook](security/README.md) | `SEC` | 54 | Protecting visitors, data, money and the budget: from headers to authentication, access control, prices and paid APIs. Attack library and checklist: security/. |
| [Code Quality Rulebook](code/README.md) | `CQ` | 16 | Less code, clearer code: think before writing, reuse what exists, change only what the task needs, prove it works with tests, and never cut validation, security or accessibility to save lines. |
| [GitHub Workflow Rulebook](github/README.md) | `GH` | 22 | The repository, branches, commits, pull requests, CI, quality gates, deploys and releases. |

## Hard rules

| ID | Never |
| --- | --- |
| `SL-17` | Decorative counting |
| `SL-43` | Fake testimonials |
| `SL-44` | Placeholder business info |
| `SL-49` | Side-stripe accent borders |
| `SL-77` | Stacked tells |
| `SL-78` | Pulsing dots and the "coming soon" costume |
| `TY-28` | Text that is cut off |
| `LY-23` | Every page works on a phone |
| `LY-24` | Air between sections on phones |
| `LY-26` | Tables on phones are rebuilt, not shrunk |
| `PG-24` | The cart is a drawer that sells |
| `PG-27` | A paid extra hidden in the checkout button |
| `NV-15` | Every new page opens at its top |
| `IX-29` | Dropdowns stay inside the window and on top |
| `IX-30` | Menus that spill out or hide under content |
| `IX-33` | Browser-drawn controls |
| `IX-34` | Hover lifts, it does not jump |
| `FO-19` | No contact form, one question at a time |
| `FO-20` | Lock the button while it sends |
| `ST-06` | No results is never a dead end |
| `ST-17` | Every request has a timeout and a way out |
| `ST-19` | The payment result survives a lost connection |
| `ST-21` | Deleting is designed, not an afterthought |
| `ST-22` | Real life interrupts, nothing is lost |
| `IN-01` | Every press answers within 100 ms |
| `IN-04` | Screens open with something in them |
| `IN-08` | Work survives a lost connection |
| `IN-23` | Double submits |
| `MO-29` | One transition for filtering: fade out, swap, rise in |
| `MO-30` | An intro loader only when the first screen is heavy |
| `MO-32` | Warm up the scene behind the loader |
| `AX-16` | Test accessibility before every release |
| `CP-14` | Invented claims, numbers or customers |
| `PS-22` | Fake scarcity and fake timers |
| `PS-23` | Invented numbers and crowds |
| `PS-25` | Sunk-cost and roach-motel traps |
| `PS-27` | Manipulating people who are vulnerable |
| `CM-14` | Fake reference prices |
| `CM-15` | Hidden costs at the last step |
| `PE-27` | Deleting an account deletes the data |
| `PE-28` | Cancelling is as easy as signing up |
| `PE-29` | Remind before a trial turns into a payment |
| `PE-30` | AI chat answers a crisis safely |
| `PE-32` | Clean up before handing over |
| `PE-34` | No finishing with an open gate |
| `SEO-36` | Spam on other people's sites |
| `PF-34` | Render 3D on demand |
| `SEC-27` | Check the owner on every object |
| `SEC-28` | Admin routes checked on the server |
| `SEC-29` | Allow-list the fields a request may set |
| `SEC-30` | The server sets every price |
| `SEC-31` | One-time things are used atomically |
| `SEC-32` | Budgets and limits on every paid API |
| `SEC-33` | AI features that trust the prompt |
| `SEC-34` | Secrets in Git, now or ever |
| `SEC-38` | Session tokens in localStorage |
| `SEC-40` | Public storage buckets |
| `SEC-41` | Source maps and debug pages in production |
| `SEC-43` | Default and shared credentials |
| `SEC-44` | Strong, unique signing secrets |
| `SEC-45` | Tenant isolation in every query |
| `SEC-47` | AI tools act with the user's permissions |
| `CQ-11` | Review generated code like a stranger's |
| `CQ-12` | Cutting safety to save lines |

## Which rulebooks lead in each mode

| Mode | Lead with | Then |
| --- | --- | --- |
| [Persuade](../modes/persuade.md) | Anti-Slop, Craft, Typography, Colour, Copy, Psychology, Commerce | everything else |
| [Operate](../modes/operate.md) | Dashboards, Components, Forms, States, Instant Feedback, Accessibility | everything else; Gradients rarely apply |
| [Read](../modes/read.md) | Typography, Layout, Navigation, Accessibility, SEO | everything else |
| [Experience](../modes/experience.md) | Anti-Slop, Effects, Motion, Images, Performance, Accessibility | everything else |

## Adding or changing a rule

```bash
# 1. edit the rulebook data
rules/<rulebook>/rulebook.json   # add an object to "rules" with the next free id

# 2. rebuild the READMEs
node scripts/build-rulebooks.mjs

# 3. validate (also runs in CI)
node scripts/build-rulebooks.mjs --check
```

A rule object:

```json
{
  "id": "SEO-30",
  "kind": "do",
  "title": "Short title",
  "text": "One or two sentences: what to do and why.",
  "level": "soft"
}
```

`kind` is `do` or `dont`; `level` is optional (`soft` or `hard`). IDs are never reused or renumbered.

---

<sub>Generated from the `rulebook.json` files by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>
