# Eleven shots: light, glass and calm interfaces

[Site studies](README.md) · [Making glass](../../../code/toolkit/glass.md) · [Making gradients](../../../code/toolkit/gradient-making.md) · [A dashboard that answers](../../../pages/blueprints/dashboard.md)

Eleven Dribbble shots, looked at one by one in December 2026. What each does with light and layers, and what to take from it. The pictures belong to their studios: open them there, learn the idea, build your own (`EF-24`).

## The shots

- **[AI learning platform](https://dribbble.com/shots/27420485), Nixtio.** A nearly black phone. Plum, magenta and orange come from one side only. The cards are dark glass with so little blur that you can still tell what is behind. The bottom bar is clear: the picture jumps at its rim. **Take:** colour from one side, one yellow for progress, the list fades out below instead of ending.
- **[Dark task widget](https://dribbble.com/shots/27157966), Outcrowd.** A blue beam falls on a card and its top edge lights up. Inside, the smaller cards are almost black with a thin line. **Take:** the light touches the card, so card and ground belong together.
- **[Health widget](https://dribbble.com/shots/26050688), Paperpillar.** A pale ground with one blue and one orange cloud. Cards in full colours, each with one very big number and a small unit. **Take:** colour as a name for a thing, number first.
- **[Prakthis e-wallet](https://dribbble.com/shots/26819546), Paperpillar.** A sky from indigo to coral. The screen is see-through above and white below. **Take:** the balance stands in the sky, the work on white. One round main button in the tab bar.
- **[Crypto wallet](https://dribbble.com/shots/27406480), Nixtio.** The gradient is only in the top panel. Below, black. **Take:** one strong place, one lime for what is active, three quiet actions and one loud.
- **[SaaS dashboard](https://dribbble.com/shots/27133503), Outcrowd.** Cards with a light line on top and a very soft shade from top to bottom. The rest of a bar is hatched. **Take:** the hatch says "still to come" without a legend.
- **[Pilates app](https://dribbble.com/shots/27534607), Paperpillar.** The photo melts into the gradient below it. **Take:** the lowest colour of the photo is the first colour of the page.
- **[Smart home on glass](https://dribbble.com/shots/26174948), Md Zia Uddin.** A dark room, out of focus, and smoky panels with a thin light edge. The active thing is a darker inset. **Take:** a tint of 25 to 35 % black, one accent.
- **[Fitness platform](https://dribbble.com/shots/27455455), Ronas IT.** A large gradient with a blurred runner on the left, white panels with the data on the right. **Take:** feeling and work have their own halves. Missed days are pale, not red.
- **[Syntarion](https://dribbble.com/shots/26792910), Dipa Inhouse.** Navy, a violet glow from the top left, dark cards one over another, progress as segments on top. **Take:** a button with a shade of its own hue, not a rainbow.
- **[Finora](https://dribbble.com/shots/27593136), One Collective.** A light grey page, white cards, a big sum with grey cents. A thin line over pale bars, and only the month under the pointer is coloured. One dark grainy card with one number. **Take:** nearly everything is quiet, so one card may shine.

## What they share

1. **One light.** Direction, colour and strength are the same for ground, card edge and button.
2. **Colour in the minority.** Between a tenth and a third of the picture. In working screens far less.
3. **Big number, small unit.** 40 to 64 px against 14 to 18 px. Cents, currency and "%" are grey.
4. **One accent has one meaning.** Active, or progress, or today. Never all three.
5. **The rest is pale or hatched** (`DB-32`).
6. **Few words.** Two or three to a label, no sentence below it.
7. **The panel has the colour of its ground** (`GR-26`).
8. **One loud thing.** One bright card, one filled button.

## What not to take

A shot is a poster, not a product. These things look good there and fail at work:

- Grey words of 11 px on glass.
- Names of three letters and sums that always fit. Try the longest name and a sum with seven digits.
- Charts without a scale or a unit.
- Icons without a word in the menu.
- No empty state, no error, no loading.
- Radii of 40 px on a table.

## Prompts

```text
Dark phone screen, light from the right.
Ground: near-black with the hue of <colour>. A smoke field (motion/effects/fx/gradient-field) at the right edge,
under a third of the screen. Dark glass cards (real-glass, tint 34 %, blur 8) in the middle, a clear bar below.
One big number with a small grey unit. One accent, only for progress. The list fades out at the bottom.
```

```text
Calm money screen in the light of Finora.
Page light grey, white cards, 1 px line, no shadow. A big sum with grey cents, a pill with the change.
Thin line over pale bars; the month under the pointer is coloured and has a small label.
One dark card with a corner gradient in the brand hue and one number. Nothing else has colour except the states.
```

```text
Screen with a sky.
A dawn field over the top 40 %, the sum and three quiet actions stand in it, the list below on white with a large top radius.
The colour of the tab bar's main button is the strongest colour of the sky.
```
