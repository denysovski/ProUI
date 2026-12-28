[References](README.md) · [Modern look](modern-look.md) · [Demo](buttons.html) · [CSS](buttons.css) · [Components Rulebook](../../rules/components/README.md)

# Buttons

**One button system for every site: pills, two sizes, one main action per view, states included.** Distilled
from the latest pins, the Lexington templates and the reference designs; the code in
[buttons.css](buttons.css) is ProUI's own. Open [buttons.html](buttons.html) to see every variant and state.

## The set

- **Primary with arrow chip**: the one main action of a view: book, buy, start, contact · Looks like: dark pill, label, a white circle inset 5 px with an arrow that slides 3 px on hover
- **Accent**: the main action when the brand has a bright accent (lime, yellow, orange) · Looks like: accent pill, dark label; only one accent button per screen
- **Plain**: secondary actions in forms and dialogs · Looks like: dark pill without the chip
- **Outline**: a second action next to a primary · Looks like: transparent, 1 px inner line, darkens on hover
- **Text link with arrow**: the quiet second action: "How it works", "Read the case" · Looks like: underlined text that wipes away on hover
- **White on photo**: the main action over imagery · Looks like: white pill, dark chip
- **Glass on photo**: a secondary action over imagery · Looks like: 16 % white, 14 px blur, hairline border; never the main action
- **Icon**: search, close, menu, play · Looks like: 48 px circle, always with `aria-label`
- **Segmented**: two to four exclusive choices (monthly / yearly) · Looks like: pill track, the chosen option is a white pill

## Sizes and spacing

- **Height**: 48 px default, 38 px small; 44 px is the minimum touch size
- **Padding**: 22 px each side (16 px small); with a chip: 22 px left, 5 px right
- **Radius**: full pill (999 px); square brands use 10 to 12 px everywhere instead, never mixed
- **Type**: 15 px, weight 500, letter spacing about -0.005 em, sentence case
- **Gap between buttons**: 12 to 16 px; a text link sits 20 to 24 px after the button

## States (all required, `IX-01`)

- **Hover:** a shade lighter or darker, the arrow moves 3 px. No glow, no gradient (`SL-34`, `GR-15`).
- **Pressed:** `scale(.97)` at once, eases back on release (`IN-02`).
- **Focus:** 2 px outline 3 px away in the ink colour.
- **Loading:** label hidden, small spinner, same width, cannot be pressed twice (`IN-06`, `IN-23`).
- **Disabled:** 40 % opacity and a reason nearby; prefer keeping the button enabled and explaining on press.

## Words

- A verb and the thing: "Book a call", "Get the guide", "Start free trial". Never "Submit", "Click here", "Learn more" alone.
- Two to four words. The same action has the same words everywhere (`CP-08`).
- The main action repeats at the end of the page with the same label.

## Placement

- Hero: one primary with chip, optionally one text link; under the support sentence, left aligned with it.
- Cards: the whole card is the link; no button inside unless there are two actions.
- Phones: primary buttons can be full width at the bottom of a form or a product page (`.block-sm`), and the
  buy button stays reachable (`PE-03`).
