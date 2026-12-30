# ProUI animate

Plan motion before adding it. Load `motion/easing/README.md`, `rules/motion/README.md` and `code/recipes/RECIPES.md`.

Write a short motion plan:

- **Focal moment:** the one sequence that deserves authorship, if any, and why it belongs to this product.
- **Continuity:** layout or navigation changes that need explaining (shared elements, `MO-20`).
- **Feedback:** controls that need acknowledgement (`IN-02`, `MO-08`, `DC-20`).
- **Budget:** what is expensive, how often it runs, its reduced-motion version (`EF-05`, `AX-12`).

Easing: the Settle model and only its names (`MO-43`). One side leads, the other follows a beat later, contents land last (`MO-44`, `MO-45`); icons flow into each other (`MO-46`).

Timing: `--t-tap` 120 ms feedback, `--t-quick` 200 ms state changes, `--t-move` 380 ms overlays and view changes, `--t-signature` 650 ms only for
one deliberate focal movement. Exits faster than entrances (`MO-15`). No bounce on everyday UI (`MO-13`).
Content is visible before any animation runs (`SL-72`).
