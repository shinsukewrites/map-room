# How to: build and preview the site

**See the site on your own computer**

You need Ruby. In this folder, run once: `bundle config set --local path vendor/bundle` then `bundle install`. After that, `bundle exec jekyll serve` and open http://localhost:4000/map-room/.

**Make the card pictures for the feed**

You need Node and Google Chrome. Build the site first (`bundle exec jekyll build`), run `npm install` once, then `node tools/render-cards.mjs straw-man` for one card, or with no name for all of them. The pictures go in `assets/cards/`.

**Publishing**

Merging a pull request into `main` publishes it. GitHub Pages rebuilds the site in a minute or two.
