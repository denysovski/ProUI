[References](README.md) · [Buttons](buttons.md) · [Components rulebook](../rules/components/README.md)

# Clickability

**Clean is not the same as clear.** A page can look tidy and still cost people time, because nothing on it tells
them what they can press. This page is the reasoning behind `IX-03`, `IX-31` and `IX-32`.

## What the research found

Nielsen Norman Group tracked people's eyes on pairs of pages that were identical except for how strongly the
interactive elements were signalled. On the versions with weak signifiers (links styled like plain text, ghost
buttons, flat tabs) people looked at more elements and took on average **22% longer**, because they struggled to
find what they wanted or were not sure they had found it. Over time, flat interfaces teach people to hover and click
around uncertainly, which makes every page a little slower.

Teseria's short video on the same theme shows two billing pages side by side; on the flat one nothing looks
tappable. It also points out that some sites do this on purpose, to bury the option they would rather you did not
take (such as Refuse). That is a dark pattern (`PS` rules).

## The fix, in three moves

1. **Fill the main button.** The one action the page wants gets a solid fill in the accent colour and a clear
   label. Secondary actions may be outlined; tertiary ones are text links.
2. **Underline the links.** Links in running text are underlined (or carry another non-colour cue) so they never
   read as plain text (`AX` rules: never colour alone).
3. **Mark where people are.** The current tab, filter or page is marked by a filled pill, a bar or bold weight, not
   only a colour shift (`NV-03`, `aria-current`).

## Quick test

Squint at the page or blur a screenshot until the text is unreadable. You should still be able to point at the main
action and at every control. If you cannot, the signifiers are too weak.

```css
/* the three moves */
.btn-primary { background: var(--accent); color: var(--on-accent); }
.prose a { text-decoration: underline; text-underline-offset: .18em; text-decoration-thickness: from-font; }
.tabs [aria-selected="true"], nav [aria-current="page"] { background: var(--ink); color: var(--paper); }
```

## Sources

- Nielsen Norman Group, [Flat UI Elements Attract Less Attention and Cause Uncertainty](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/) and [Long-Term Exposure to Flat Design](https://www.nngroup.com/articles/flat-design-long-exposure/).
- teseria.dev on Instagram, [Tested, episode 4: flat buttons](https://www.instagram.com/p/Dgk8e0QR-9j/).
