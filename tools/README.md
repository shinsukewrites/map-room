# How to: build and preview the site

**See the site on your own computer**

You need Ruby. In this folder, run once: `bundle config set --local path vendor/bundle` then `bundle install`. After that, `bundle exec jekyll serve` and open http://localhost:4000/map-room/.

**Make the card pictures for the feed**

You need Node and Google Chrome. Build the site first (`bundle exec jekyll build`), run `npm install` once, then `node tools/render-cards.mjs straw-man` for one card, or with no name for all of them. The pictures go in `assets/cards/` as small WebP files (about 150 KB each, to save feed readers' mobile data), with the whole front showing. The older `.png` files there are only kept so entries people's feed readers saved earlier still show; nothing new uses them. Point it at Chrome with `CHROME=/path/to/chrome` if it isn't in the usual place.

**Printing a card**

Each card page has Print buttons under the card: A4 puts the whole front on one side in two columns, flowing down the left and on into the right, the two "Both sides" buttons add the back, and Ink saver drops the navy band. The styles are at the end of `assets/css/site.css`; the buttons and the tap for the answer are in `assets/js/card.js`.

**Publishing**

Merging a pull request into `main` publishes it. GitHub Pages rebuilds the site in a minute or two. Claude merges its own routine card PRs once they build; anything that changes the design or how the site works waits for you (see CLAUDE.md, step 7).

**Painting a First put or In the wild picture**

`OPENAI_API_KEY=... python3 tools/make-illustration.py slippery-slope-first-put "Ancient Rome at dusk: a temple on a hill, its paved road sliding down a slope"` writes a 768 × 512 picture to `assets/illustrations/`. Then add `first_put_image:` and `first_put_image_alt:` to the card. Describe a scene; don't copy a real photograph, and leave people out. Look at the result before you use it: the painter can't write words, so ask for shapes or colours instead of letters (the Wason cards are dots and colours), and paint again if it gets a count wrong.
