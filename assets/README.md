[Back to ProUI](../README.md)

**One picture, one logo.** The guides carry no pictures: an agent reads words, and a person finds the thing faster without them. What is left is drawn by us from HTML, so the text and the numbers in it can be changed and rendered again.

- `proui-cover.png`: the picture at the top of the main README, also used on the marketplace. Host Grotesk, near-black, four sites built with ProUI (BONE, BrandIt, HMOTA, CourtSy) · Source: [src/proui-cover.html](src/proui-cover.html), its four pictures are in `showcase/`
- `proui-logo.svg`, `proui-logo.png`: the logo, "UI" with a blue cursor

The font sheets in [look/typography/specimens](../look/typography/specimens/) are not decoration: a font cannot be chosen from a description. The guides link them instead of showing them.

```bash
# render the cover again; the counts are read from the repository
python3 assets/src/render.py <node_modules>
```
