<img src="cover.jpg" alt="Accessibility Rulebook: Usable by everyone, designed in from the start. Target: WCAG 2.2 AA." width="100%">

[All rulebooks](../README.md) · Prefix `AX` · Interaction · 27 rules

**Usable by everyone, designed in from the start. Target: WCAG 2.2 AA.**

```text
Apply the Accessibility Rulebook (AX) to this page.
Review this page against AX-01 to AX-05.
Why does AX-01 matter here?
```

## Do · 21

What a finished, professional site does.

- `AX-01` **Semantic HTML first.** Landmarks (`header`, `nav`, `main`, `footer`), real headings in order, lists as lists, tables as tables, buttons as buttons. ARIA only where HTML has no element for the job.
- `AX-02` **Language set.** `<html lang="…">` matches the language of the page, and a passage in another language carries its own `lang`.
- `AX-03` **Skip link.** A "Skip to content" link as the first focusable element.
- `AX-04` **Page titles.** Each page has a unique, descriptive `<title>`; in single-page apps it updates on route change and focus moves to the new content.
- `AX-05` **Contrast.** WCAG AA at least: text 4.5:1 (large text 3:1), UI components and focus indicators 3:1 against their neighbours. Look at muted text, dark mode, and placeholder and disabled text that carries information. How to check every pair before building: `CL-09`.
- `AX-06` **Visible focus.** A focus ring of at least 2 px in its own colour token, with 3:1 contrast against every surface it can appear on, not the accent at low opacity. Never `outline: none` without a replacement; use `:focus-visible`.
- `AX-07` **Text alternatives.** Meaningful alt text on informative images, `alt=""` on decorative ones, labels on icon-only buttons (`aria-label`), captions or transcripts for video and audio. Alt text says what the picture shows and why it is there.
- `AX-08` **Zoom and reflow.** Works at 200 % zoom and at 320 px width without horizontal scrolling; users can change text spacing without breaking the layout.
- `AX-09` **Keyboard everything.** Every interactive element reachable and usable by keyboard in a logical order, no keyboard traps, custom widgets follow the ARIA Authoring Practices keyboard patterns.
- `AX-12` **Reduced motion.** `prefers-reduced-motion: reduce` replaces movement with fades or instant changes but keeps the state change visible. Effects stop or become a still frame, animated text shows its final words at once. Do not kill all transitions to 0 ms if feedback is lost.
- `AX-14` **Respect user settings.** Colour scheme, reduced motion, text size and language set in the browser or the system are honoured, not overridden. `prefers-reduced-transparency` gets solid surfaces instead of glass, `prefers-contrast: more` gets stronger borders and text.
- `AX-15` **Announce changes.** Loading, success and errors are announced to screen readers (`aria-live`, `role="status"`, `role="alert"`), not only shown.
- `AX-16` **Test accessibility before every release.** <sub>HARD RULE</sub> Run it, do not assume it: an axe or Lighthouse accessibility audit (no serious issues, score 95+), a keyboard-only walkthrough, a screen reader pass (VoiceOver or NVDA, and VoiceOver or TalkBack on a phone) on the main flow, contrast checks and a 200 % zoom check, on desktop and on a real phone, before every handoff and release. The basics it must find in place: semantic HTML, labelled inputs, visible focus, keyboard for everything, `lang`, reduced motion.
- `AX-17` **Nothing hides behind sticky elements.** Sticky headers, footers, cookie bars and chat widgets never cover a focused element, an anchor's target or the last line of content (WCAG 2.2, 2.4.11).
- `AX-18` **Alternatives to dragging and gestures.** Everything done by dragging, swiping or a long press (sliders, sorting, maps) can also be done with single clicks or taps on a visible button (WCAG 2.2, 2.5.7). Drag surfaces set `touch-action` and clean up when a gesture is interrupted.
- `AX-19` **Consistent help.** Help, contact and chat links appear in the same place on every page (WCAG 2.2, 3.2.6).
- `AX-20` **No redundant entry.** Information the user already gave in the same process is filled in or selectable, not asked again (WCAG 2.2, 3.3.7).
- `AX-21` **Accessible sign-in.** Sign-in never requires solving a puzzle or remembering and retyping a code without help: allow paste, password managers, passkeys or email links (WCAG 2.2, 3.3.8).
- `AX-22` **Link text that makes sense alone.** Links say where they go ("Read the delivery terms"), so a list of links read out of context still works.
- `AX-23` **Headings describe their section.** Every heading tells what the section is about; screen reader users jump through headings like a table of contents.
- `AX-24` **Accessibility statement.** Sites that sell to EU consumers publish an accessibility statement and a way to report barriers, linked from the footer, as the European Accessibility Act requires since 28 June 2025.

## Don't · 6

What never ships.

- `AX-11` **Time traps.** Time limits can be extended; carousels and auto-playing media can be paused.
- `AX-13` **Flashing content.** Nothing flashes more than three times per second.
- `AX-25` **Positive tabindex.** Never use `tabindex` greater than 0. It breaks the natural focus order; fix the DOM order instead.
- `AX-26` **Blocking zoom.** Never set `maximum-scale=1` or `user-scalable=no` in the viewport meta tag.
- `AX-27` **Instructions by sense alone.** Never say "click the red button" or "see the box on the right". Refer to labels people can find in any mode.
- `AX-28` **Accessibility overlays.** Do not install overlay widgets that promise automatic compliance. They do not fix the underlying markup and often get in the way of assistive technology.

## Related anti-slop rules

Don'ts from the [Anti-Slop Rulebook](../anti-slop/README.md) that belong to this subject.

- `SL-06` Low-contrast dark mode
- `SL-72` Content hidden at rest

## Kept in one place

These numbers said the same as another rule. They still work in prompts and lead to the rule that holds now; check it together with this rulebook.

- `AX-10` → `IX-05` Target size

## How to check

- axe or Lighthouse accessibility audit.
- Keyboard-only walkthrough of the main flow; screen reader pass with VoiceOver or NVDA.
- 200 % zoom and 320 px width.

## Sources

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [European Accessibility Act (Directive 2019/882)](https://eur-lex.europa.eu/eli/dir/2019/882/oj)

---

Previous: [Motion Rulebook](../motion/README.md) · Next: [Platform Conventions Rulebook](../platform/README.md)

<sub>Generated from `rulebook.json` by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>
