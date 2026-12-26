# How to: card drawings

One SVG per card, named after the card's slug. It sits in the navy band at the top of the card.

- Keep `viewBox="0 0 544 170"` and start from a copy of an existing drawing, which already has the faint grid.
- Cream (`#F7F3EA`) for the scene, signal orange (`#F5A23A`) for the point of the idea, short captions in capitals.
- Give the `<svg>` `role="img"` and an `aria-label` that says what it shows, for screen readers.
- The easiest way to check one is to open the SVG file in a browser.

**Small sketches for First put and In the wild**

`sketches/` holds optional small line sketches (`viewBox="0 0 240 120"`, navy lines, orange for the point) that a card can show in those two boxes with `first_put_sketch:` or `in_the_wild_sketch:`. Painted pictures go in `assets/illustrations/` instead; see `tools/README.md`.

**Portraits.** A thinker card's drawing can hold a photo. Save it as a small WebP in `assets/portraits/`, and point to it from an `<image>` in the drawing with `href="{{ '/assets/portraits/daniel-kahneman.webp' | relative_url }}"`. Use only public domain or openly licensed photos, and credit them in the card's `drawing_credit`.
