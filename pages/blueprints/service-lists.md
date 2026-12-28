[Blueprints](README.md) · [Sections](sections.md) · [Portfolio](portfolio.md) · [Effects](../../motion/effects/README.md)

# Service and project lists

**Almost every generated site lists its services and projects the same way: static rows with a title, a line of
text and an arrow.** It is readable, and it is forgettable. These ten patterns keep the same content and the same
order but give the list a moment of its own. They come from a list of ten studio sites shared by kopp
([source](#source)); the build notes are ours.

Pick **one** per site, at the effect level chosen in the intake ([levels](../../motion/effects/levels.md)). Every pattern
starts from the plain list in HTML, so it reads without JavaScript, on phones and with reduced motion
(`MO`, `AX` rules).

## The base every pattern starts from

```html
<ol class="svc">
  <li class="svc-row">
    <a href="/services/branding">
      <h3>Branding</h3>
      <p>Names, logos and the system around them.</p>
      <img src="branding.webp" alt="" width="800" height="600" loading="lazy">
    </a>
  </li>
</ol>
```

- The whole row is one link, with a visible focus style (`IX-01`).
- Images in the row are decorative (`alt=""`) unless they show something the text does not.
- No numbers in front of the names, even when the order is real (`SL-17`); the position says it.

## The ten patterns

### 1. Rows that unfold
*Seen on Graphic Hunters.* As you scroll, each row opens from a thin line into its full height, as if it were
folded. **Build:** clip each row (`clip-path: inset(0 0 100% 0)`) and open it with a scroll-linked timeline;
the content inside fades a beat later. **Fits:** studios with three to six services. **Level:** Modern.

### 2. A section that arrives on a diagonal
*Seen on Grail.* The whole list slides in at a slight angle and straightens; rows scale into place one after
another, and their images lean towards the pointer. **Build:** rotate the section a few degrees and scale rows from
0.94 on enter; a small pointer parallax on the images (`quickTo`). **Fits:** bold brands. **Level:** Modern.

### 3. Rows that grow sideways, oversized numbers
*Seen on Vooban.* Rows start narrow and widen to full width as they reach the middle of the screen, with very large
coloured numbers. **Build:** `scaleX` from 0.6 on a scroll-linked timeline with `transform-origin: left`; numbers set
in the display face at 3 to 5 times the body size. **Fits:** agencies with a clear process. **Level:** Modern.

### 4. Stacking rows
*Seen on OH Architecture.* Each row is sticky and the next one slides over it, so the list becomes a stack of
cards. **Build:** `position: sticky` with increasing `top` offsets; no JavaScript needed. See
[stack-scroll](../../motion/effects/fx/stack-scroll/) and [stacking cards](../../motion/effects/briefs/stacking-cards.md).
**Fits:** architecture, interiors, anything with strong photos. **Level:** Subtle.

### 5. Rows that open vertically with parallax images
*Seen on DHK Architects.* Rows expand in height as you scroll and reveal a project image that moves slower than
the page. **Build:** animate row height (or `grid-template-rows: 0fr → 1fr`) on enter; image `yPercent` parallax
inside an `overflow: hidden` frame. **Fits:** project lists. **Level:** Modern.

### 6. Hover turns the row dark and shows an image
*Seen on United Carriers.* Hovering a row fills it black and reveals an image that was not visible before.
**Build:** a background that wipes in from one side (`scaleX` on a pseudo-element) and an image that fades in.
On touch, the image is simply visible (`IX-06`). **Fits:** logistics, B2B, any calm brand. **Level:** Subtle.

### 7. Small details, done well
*Seen on Kaleida.* On hover the text shifts a few pixels, a button appears and the easing is soft. Nothing big
happens; it just feels finished. **Build:** a 4 to 8 px shift, opacity on the button, one ease used everywhere
(`MO-13`). **Fits:** everything; the safest choice. **Level:** Subtle.

### 8. An image that follows the pointer
*Seen on Paris by Emily.* A classic: hovering a row shows its image floating near the cursor. Common, but always
good when done well. **Build:** one image element moved with `quickTo`, swapped per row, scaled from 0.9 on enter;
hidden on touch. See [hover-index](../../motion/effects/fx/hover-index/) and [the brief](../../motion/effects/briefs/hover-index.md).
**Fits:** portfolios, photographers. **Level:** Subtle.

### 9. Collapsed rows that open on hover
*Seen on Estrela Studio.* Rows start as single lines; hovering (or focusing) one opens it to show what the service
includes. **Build:** `grid-template-rows: 0fr → 1fr` on `:hover` and `:focus-within`; on touch, a tap opens it like
an accordion ([goo-accordion](../../motion/effects/fx/goo-accordion/), [accordion](../../motion/effects/briefs/accordion.md)).
**Fits:** service lists with details. **Level:** Subtle.

### 10. Rows that show more work on hover
*Seen on Griflan.* Hovering a project row enlarges its images and reveals more of them. **Build:** a strip of three
to five thumbnails per row; on hover the strip grows and slides. See
[expand-panels](../../motion/effects/fx/expand-panels/) and [focus tiles](../../motion/effects/briefs/focus-tiles.md).
**Fits:** project lists with many images. **Level:** Modern.

## Choosing

- **Three to six services, strong brand:** unfold (1), diagonal (2) or sideways rows (3).
- **Photo-led projects:** stacking (4), vertical open (5) or more work on hover (10).
- **Calm or corporate:** dark hover (6) or small details (7).
- **Lots of detail per service:** collapsed rows (9).
- **Portfolio, one image per project:** pointer image (8).

## Every list, whatever the pattern

- The plain list works on its own: readable, in order, every row a real link.
- Hover is a bonus; on touch the same information is visible or one tap away (`IX-06`).
- One effect per list, and the same ease as the rest of the site (`EF-01`, `DC-05`).
- Images sized and lazy-loaded below the fold (`PF` rules).
- Reduced motion: rows simply appear; nothing unfolds, stacks or follows the pointer.

## Source

kopp on Instagram, [10 services sections that don't feel like AI slop](https://www.instagram.com/p/DgdsqAfKSs0/)
(Graphic Hunters, Grail, Vooban, OH Architecture, DHK Architects, United Carriers, Kaleida, Paris by Emily,
Estrela Studio, Griflan). The descriptions of each site paraphrase the post; the build notes are ProUI's.
