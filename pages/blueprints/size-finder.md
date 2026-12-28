[Blueprints](README.md) · [Cart](cart.md) · [No results](no-results.md) · [Commerce Rulebook](../../rules/commerce/README.md)

# A shop that knows your size

> People leave a clothes shop because they don't know which size to take, or because their size is gone and they find out at the end. Both have the same cure: ask once, remember it, and show first what fits. After a video by wennyvisual (December 2026). Ready code: [size finder](../../motion/effects/fx/size-finder/) and a whole shop with it, [shop.html](../landing/templates/shop.html). Rules: `CM-16` to `CM-19`.

## The flow

1. **The way in** is next to the sizes, and once in the header: "Find my size". Not a pop-up, not before people look around.
2. **A drawer from the right over a blurred page.** People stay on the product. On a phone it is a sheet from the bottom.
3. **Height and weight.** Two sliders with plus and minus. A drawn figure stands by a ruler and grows taller and wider with the numbers, and the size is there from the first second: "Your size so far: M".
4. **Shape,** three choices for chest, stomach and hips, "Average" chosen beforehand. "Not sure? Leave it at average."
5. **Fit:** close, as designed, relaxed. The figure puts the garment on.
6. **The result:** one size, all sizes to tap, and how each would sit at chest, waist and hips from snug to roomy. If it is between two sizes, say so.
7. **"Save my size"**, one button.

## What the shop does with it

- **Header and product page:** "Your size: L" instead of the question; tap to change it.
- **The size is chosen beforehand** on every product, if it is in stock. If not, nothing is chosen and the closest one is offered.
- **The list puts pieces in my size first,** then those where a close size is in stock, then the rest, sold out last. One line under each says why: "In your size L", "Your size L, last 2", "L sold out, XL is close".
- **A switch "Only in my size".** Off by default: people also like to look.
- **Recommendations, cart add-ons and e-mails** offer only pieces that are in stock in that size.
- **"Tell me when L is back"** on a sold out piece ([sold out](no-results.md#sold-out)).

## Save the body, not the letter

An L is not an L in every brand, and trousers are not a shirt. Save height, weight, shape and fit, and let each size table give its own answer. That is what `sizeFor(chart)` in the code does. One table per brand and kind of clothes:

```js
xfxSizes({ charts: {
  tops:     { label: 'Womenswear', cut: 'women', sizes: { S: [87, 69, 95], M: [93, 75, 101], L: [100, 83, 108] } }, // chest, waist, hips of the BODY in cm
  trousers: { label: 'Womenswear', cut: 'women', weight: [0, 1, 1], sizes: { 38: [0, 72, 98], 40: [0, 76, 102] } },   // the chest does not count
} });
```

```html
<article data-product data-chart="tops" data-stock="S:3 M:0 L:5">…<span data-size-note></span></article>
```

## How good is the guess

Height and weight give a rough average; the answers about shape bring it closer. It is a **guide**, and the screen says so: "Fabric and cut can change it a little". Three things make it honest and better:

- the real size table with centimetres is one tap away, always;
- outside the table it says "Our sizes may not fit you well", not the largest size;
- from the first returns on, replace `estimate()` with what you learned: a return reason "too small" for this piece moves its table.

No percentage of certainty unless it is measured. "98 % match" that nobody counted is an invented number (`PS-02`).

## Weight is a personal thing

- Say **before the first question** that it stays on the device, and keep it there. Sent to a server it becomes personal data about the body: consent, a purpose, a way to delete it ([legal](legal-and-trust.md)).
- Words without judgement: "relaxed", "fuller". Never "overweight", "problem areas", "slim down".
- The figure is a plain drawing without a face, and it changes calmly. No red, no warning, no comment on the number.
- People can skip it: a tape measure, the table, or "I know my size" are as good.
- No BMI on the screen, and nothing for children this way: for them use height and age from the shop's table.

## A better shop around it

What the new clothes shops do, and what makes the list pleasant ([shop.html](../landing/templates/shop.html) shows it):

- **Filters as chips in view,** not behind a button: kinds with a small drawing, colours with a dot, how many are in each. They scroll sideways on a phone.
- **Four pieces in a row, two on a phone,** pictures 4:5 on a calm background from one family of tints, small gaps, no frames or shadows.
- **Under a picture only name, price and the size line.** Everything else is one tap away.
- **On the piece:** price, sizes, one button, then delivery, returns and care in three lines.
- **An empty result names the way out:** "Clear the filters".

## Check it

- [ ] Height and weight reach by finger, by keyboard and as numbers a screen reader says ("182 cm").
- [ ] Saved, reloaded: the size is still there, chosen on the product and first in the list.
- [ ] A piece that is gone in my size is not chosen quietly in another one.
- [ ] Centimetres and inches; the table is one tap away.
- [ ] Private window: everything works until it closes.
