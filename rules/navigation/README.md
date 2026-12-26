<img src="cover.jpg" alt="Navigation Rulebook: Menus, wayfinding, search, footers and URLs that let people find things and know where they are." width="100%">

[All rulebooks](../README.md) · Prefix `NV` · Interaction · 17 rules

**Menus, wayfinding, search, footers and URLs that let people find things and know where they are.**

```text
Apply the Navigation Rulebook (NV) to this page.
Review this page against NV-01 to NV-05.
Why does NV-01 matter here?
```

## Do · 12

What a finished, professional site does.

| ID | Rule | Details |
| --- | --- | --- |
| `NV-01` | **Navigation visible on desktop** | On desktop, show the main sections as visible links in the header. Hidden menus are found later and used less. |
| `NV-02` | **Few, clear top-level items** | About four to seven top-level items named in the visitors' words, ordered by importance. |
| `NV-03` | **Show where people are** | The current section is marked in the navigation (`aria-current="page"`), and deeper pages show breadcrumbs. |
| `NV-04` | **Logo links home** | The logo in the header links to the home page on every page. |
| `NV-05` | **One primary action in the header** | The header carries at most one primary button (Book, Buy, Contact); everything else is a link. |
| `NV-06` | **Search for larger sites** | Sites with more than a few dozen pages or products have a search field that is visible, forgiving and fast. |
| `NV-07` | **A footer that works** | The footer repeats key links: contact, opening hours or support, legal pages, social profiles, a short sitemap. |
| `NV-08` | **Accessible mobile menu** | The mobile menu opens with a labelled button, traps focus while open, closes with Escape and returns focus to the button. |
| `NV-09` | **URLs for every state worth sharing** | Tabs, filters, search results and opened items that people may share or revisit have their own URL. |
| `NV-15` | **Every new page opens at its top** <sub>HARD RULE</sub> | A link to another page always lands at the top of that page, also between pages that share a layout (a list and its detail, one project and the next). In the Next.js App Router a root `template.tsx` does not remount when only a deeper segment changes, so run the arrival (scroll to top, reveal) in an effect keyed on the pathname. With Lenis or another smooth scroll, jump it to 0 immediately and repeat for two frames, because the new page can mount a frame later. Back and forward keep their saved position. |
| `NV-16` | **Hide-on-scroll measures distance, not frame steps** <sub>SOFT</sub> | A header that hides on the way down and returns on the way up compares the position with the point where the direction last changed, not with the previous frame: smooth-scroll libraries split a slow wheel tick into many steps of 1–3 px, and a per-frame threshold never fires. Hide after about 24 px down, show after about 12 px up, and keep it visible near the top, over a full-screen hero and while a menu is open. On phones it may stay visible all the time. |
| `NV-17` | **App navigation with one idea of its own** | The bottom bar of an app stays where people expect it (`PS-28`), and gets one considered behaviour instead of the default grey row: it shrinks on scroll, floats as a pill, grows into a menu, lets you swipe between tabs, has icons that answer the tap, puts search by the thumb, pushes the screen aside for a drawer, offers shortcuts on a long press, shrinks a big title into the top bar, or goes back with a swipe from anywhere. Pick one, two at most. Every gesture also has a button. Code for all ten: `effects/fx/app-nav/`. |

## Don't · 5

What never ships.

| ID | Avoid | Details |
| --- | --- | --- |
| `NV-10` | **Mystery-meat navigation** | No icon-only navigation without labels, and no clever names ("Explore", "Universe") instead of plain ones ("Work", "Pricing"). |
| `NV-11` | **Hover-only menus** | Menus open on click or tap and keyboard as well as hover, and do not close when the pointer slips off for a moment. |
| `NV-12` | **Mega menus without structure** | Large menus have grouped, labelled columns; never a wall of links. |
| `NV-13` | **Different navigation on every page** | The header and its order stay the same across the site. Only the current marker changes. |
| `NV-14` | **Links that open new tabs by default** | Internal links stay in the same tab. External links open in the same tab too unless leaving would lose work. |

## How to check

- Find three key pages from the home page without search, on phone and desktop.
- Tab through the header and mobile menu with the keyboard.

## Sources

- [NN/g: Hamburger menus and hidden navigation](https://www.nngroup.com/articles/hamburger-menus/)
- [NN/g: Auto-forwarding carousels](https://www.nngroup.com/articles/auto-forwarding/)

---

Previous: [Images and Media Rulebook](../images/README.md) · Next: [Components and Interaction Rulebook](../components/README.md)

<sub>Generated from `rulebook.json` by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>
