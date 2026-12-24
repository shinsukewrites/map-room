# How to: card fronts

Each file here is one card's front. The file name is the card's slug and its web address: `straw-man.md` becomes `/cards/straw-man/`.

**To make a card by hand**

1. Copy the nearest card of the same kind (a hub or an idea card) and rename it.
2. Change every field. `number` is the next one up across the whole site. `date` must not be in the future, or the card won't show.
3. Add its read-more page in `_more/` with the same file name, and a drawing in `_includes/drawings/` with the same name.
4. Under `related`, `card:` links to a card that exists (use its slug); `topic:` and `area:` name one still to come.
5. Open a pull request. Claude can check it before you merge.

**How the front reads**

The card opens on the situation (`specimen`) and a `question`. A tap shows the idea: the drawing, `definition`, `why` and `counter`. Another tap shows `first_put` and `in_the_wild`, each with a "Find out more" link (`first_put_link`, `in_the_wild_link`), then the `field_task` and `related`. "Read more" turns the card over to its page in `_more/`. Only put a real case in `in_the_wild` if you can link to a reliable page about it. For the links, prefer the inspiring source (the original text, a recording, a national archive or official record) and use Wikipedia when there's nothing better. Check every link opens before you merge.

**Bridge cards.** Set `kind: bridge`, leave out `hub`, and name the two topics in `joins`, using card slugs: `joins: [logic-and-argument, shapes-of-stories]`. An idea card's slug counts as its topic. The map draws a lit path between them; without two different written topics the card isn't on the map. If the path or its name sits on top of something, set `bend`: how far the path curves, as a percentage of its length (12 if left out; a minus number curves it the other way). The name always sits on the outside of the curve.

**Headings.** “Why it fails” and “Counter-move” are the defaults, and they suit fallacies only. For any other idea, set `why_label` and `counter_label` to words that fit, such as “Where it helps and misleads” and “Use it”.

**Pictures.** Every card has two painted pictures, `first_put_image` and `in_the_wild_image`, each with an `_image_alt`. `tools/README.md` says how to paint one.

**Field task notes.** On the page, "Notes and done" turns the field task over to a notes box and a tick. They're saved in the visitor's own browser only (localStorage, key `mapRoom.task.<slug>`), and a ticked task shows as a stamp on the card, on the map and on All cards. Nothing is sent anywhere, and another browser starts fresh. "Clear notes and tick" in the box clears one card; "Clear all my notes and ticks" on All cards, shown only when something is saved, clears every card.

**Decks.** The All cards page (`cards/index.html`) groups cards into one deck per hub, using each card's `kind` and `hub`. Get those two fields right and a new card lands in its deck by itself.

The full list of fields is in `CLAUDE.md`, under Card fields.
