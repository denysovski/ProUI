[References](README.md) · [Modern look](modern-look.md) · [Buttons](buttons.md) · [Latest pins](pins.md) · [Style keywords](../style/STYLES.md)

# Modern Swiss: nine reference designs

**Nine website and presentation designs the owner chose as the target look, analysed one by one, with the
shared system and a prompt that rebuilds it.** The designs belong to their authors and are not stored here;
only the analysis is. Use it as the style keyword `MODERN SWISS` at the direction checkpoint.

## The nine designs

1. **Sport presentation ("At the speed of ambition", "Discipline. Motion. Result.")** · What to learn: Thin-weight grotesk headlines set huge and staggered across two lines; one photo split down the middle with half in a cool blue tint; frosted, blurred sport photos as backgrounds; three big words with full stops in a row; tiny paragraphs placed exactly under one column; thin progress marks on the right edge (01, a line, 02); plus-shaped crop marks in the corners.
2. **VALTHERA, private wealth** · What to learn: Uppercase light-weight type in two sizes only: a giant wordmark and medium statements ("SWISS PRECISION. MODERN WEALTH STRATEGY."); a dark mountain world framing a light grey page; one red-orange button; services as ruled accordion rows with a small arrow; investment areas as labels on hairlines beside small photos scattered across the grid.
3. **Zenrixa, creative agency** · What to learn: A dark silhouette cut-out over a pale grey hero, its orange goggles the only colour; the headline fades from black to grey where the figure covers it; a giant wordmark behind the figure with a vertical fade; a glass bar across the bottom with three facts; a sentence in two tones (black, then grey); a row of huge pills spelling "We / Create / → / Future" with one gradient pill; a dotted globe as the only graphic.
4. **Sonder House, residences** · What to learn: Wordmark split in two around the house; uppercase statements staggered across the width ("A PLACE / THAT FEELS / RIGHT" against "/ NOT JUST / A HOUSE" in grey); photos of different sizes scattered on a white grid, each with a two-line uppercase caption; a numbered list where the title is large and the description sits small and right aligned on the same row.
5. **SILVA, mountain retreats** · What to learn: Dark page; a wordmark so large the landscape shows through and around the letters; small white info chips on the photo; centred uppercase chapter titles ("BEYOND REACH"); a three-card carousel with round arrow buttons; a 3D house in the middle of a section with four numbered callout cards around it.
6. **Parametric architecture studio** · What to learn: Pale blue-white page; headlines in two tones (black for the claim, grey for the rest); small outline pill tags on images; big rounded image cards with text on them; a large partnership paragraph instead of a heading; orange used only for one round button and one award mark.
7. **Creator portfolio (Framer template)** · What to learn: A giant cropped word behind a portrait on light grey; the intro is one sentence top left with a white pill and an orange circle button; a small white message card with an avatar on the photo; about text set large with an orange dot label; "78+" as the proof; four cards of work with dates.
8. **Elevate, architecture** · What to learn: Twilight photo with a thin grid overlay; glass navigation pills centred at the top; stats row (50+, 100+, $3.5M) inside the hero; a two-tone statement; a round dark "Learn more" button; logos in grey; three tall cards where the last one is dark and carries the contact action.
9. **Nuffo, beach houses** · What to learn: Huge white lowercase wordmark behind the house, cut by the roof; tiny uppercase meta text in all four corners (place, address, year); a glass caption card on the photo; trusted-by logos; a headline with an inline icon pill; photo cards at staggered heights with thin captions and small numbers.

## The shared system

- **Type**: One grotesk (Inter Tight, Neue Montreal, Helvetica Now, Switzer). Display at weight 300 to 500, never heavy; tracking -0.03 to -0.05 em. Uppercase for statements of up to six words.
- **Two-tone text**: The claim in ink, the continuation in 40 % grey, in the same sentence and size.
- **Wordmark**: One giant word that interacts with the photo: behind the subject, split around it, or with the photo inside it.
- **Grid**: 12 columns, small blocks pinned to columns, lots of empty ground; hairlines, crop marks and tiny meta text show the grid.
- **Captions**: Small uppercase or sentence-case two-line captions under scattered photos, aligned to the photo edge.
- **Lists**: Ruled rows: number, large title, small description right aligned, arrow at the end.
- **Proof**: Big numbers with small labels; avatars with a count; ratings in small glass or white cards on photos.
- **Buttons**: Pills; dark pill with a round arrow chip; round icon buttons for carousels; one warm accent (orange, red-orange) used once.
- **Colour**: Black, white, two greys, the photo, one accent. Dark sections framed by a light page or the reverse.
- **Surfaces**: Glass chips and bars on photos; rounded image cards (16 to 24 px); otherwise flat.
- **Motion**: Slow: words rise, photos settle, wordmarks drift slightly with scroll; carousels slide with ease; nothing bounces.

## Prompt

```text
Design and build <page> for <brand> in the MODERN SWISS style described in references/swiss-modern.md.
Type: one grotesk (<font>, fallback Inter Tight) in two weights; display 300 to 500, tracking -0.04 em,
line height 0.92; body 16 to 17 px. Uppercase only for statements of six words or fewer.
Grid: 12 columns, 24 px gutters, 120 to 160 px between sections; hairlines at 12 % ink; tiny meta text
(12 px) in the hero corners: place, year, a short tagline.
Hero: a full-bleed photograph of <subject> with a giant wordmark (<brand>) behind the subject or split around it,
a 3 to 6 word statement bottom left, one dark pill button with a round arrow chip, one small glass card on the photo
with real proof (<rating or number>).
Sections, in order: two-tone statement (ink claim, grey continuation); scattered photos of different sizes on the
grid, each with a two-line caption; ruled list of services (number, big title, small right-aligned description,
arrow); a big-number proof row; a three-card carousel with round arrow buttons; a dark closing section with the
statement repeated and the same button.
Colour: black, white, two greys, the photos, and <one accent> used once per view.
Motion: headlines rise line by line once, photos settle from scale 1.06, the wordmark drifts up to 6 % with scroll;
everything static with reduced motion. Follow ProUI rules: no labels above every heading (SL-16), no cursor glows
(SL-34), dropdowns inside the window (IX-29), real content only.
```
