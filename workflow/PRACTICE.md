[The chain](README.md) · [Critique rubric](../look/references/critique-rubric.md)

# Practice

**Better sites come from a trained eye, not only from rules.** These habits build that eye between projects, and
two of them double as checks an agent can run on any page before calling it done. They follow a video by
lnunesdesigns ([source](#source)); the ProUI links and checks are ours.

## Six habits

### Keep a reference album
Screenshot every design that makes you stop scrolling and drop it into one album. Over months it becomes a
reference bank, so you never start from a blank page. Tag each shot with what you liked (type, spacing, an
interaction), not only where it came from. ProUI's versions of this are [pins](../look/references/pins.md) and the
[site studies](../look/inspiration/site-studies/).

### Rebuild sites without looking
Pick a site you admire and rebuild its hero from memory, then compare. The gaps show which decisions you had not
understood; you are learning *why* it works instead of copying it. Then rebuild it again in your own style.

### Notice design away from screens
Photograph typography, packaging, architecture and signs. Real-world type and layout are full of ideas that have not
been flattened into templates yet, which is exactly what keeps work from looking generated (`SL` rules).

### Fifteen-minute heroes
Give yourself a random business and design its hero section in fifteen minutes. Speed forces decisions and builds a
library of ideas you can reach for later. Rotate through the [hero patterns](../pages/landing/HEROES.md), including the
[five memorable ones](../pages/landing/HEROES.md#five-heroes-people-remember).

### The greyscale test
Turn a finished design completely grey. Without colour you see whether the hierarchy holds up on its own: size,
weight, spacing and contrast. If two things now look equally important, one of them needs to change, not get a
brighter colour (`CL-09`, `DC` rules).

### The blur test
Blur the page until you cannot read the text. If you do not know where to look first, the visual hierarchy needs
work. The main action should still be obvious as a shape (`IX-31`,
[clickability](../look/references/clickability.md)).

## The two tests as checks

An agent can run both on every page during the design passes:

```js
// in the browser console or a Playwright script
document.documentElement.style.filter = 'grayscale(1)';            // greyscale test
document.documentElement.style.filter = 'grayscale(1) blur(6px)';  // blur test
```

Take a screenshot of each and answer two questions in the report: what is the first thing the eye lands on, and is
the main action findable. If either answer is wrong, fix hierarchy before polish.

## Source

lnunesdesigns on Instagram, [10/10 designing habits you pick up to become a better designer](https://www.instagram.com/p/DgV7466xu7Z/).
The habits follow the video; the wording, links and checks are ProUI's.
