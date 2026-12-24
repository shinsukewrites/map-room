# How to: read-more pages

Each file here is the page behind one card, at `/cards/<slug>/more/`. Its file name must match the card's in `_cards/`.

- Write it in Markdown with `##` headings. The page takes its title, number and badge from the card, so the file only needs `title:` in its front matter.
- On the site this is the back of the card: "Read more" on the front turns the card over to it.
- This is the academic layer: more depth, other positions, and sources at the end.
- To link to another card: `[Straw man]({{ '/cards/straw-man/' | relative_url }})`.
- Keep it to about 800 words at most, so "Print both sides" still fits the front and this back on one A4 sheet (two A5 panels). Tables are fine but keep them short.

Links to other websites open in a new tab by themselves, as long as they are written as `<a href="https://…">` or an ordinary Markdown link. Links to other cards stay in the same tab.
