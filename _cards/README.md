# How to: card fronts

Each file here is one card's front. The file name is the card's slug and its web address: `straw-man.md` becomes `/cards/straw-man/`.

**To make a card by hand**

1. Copy the nearest card of the same kind (a hub or an idea card) and rename it.
2. Change every field. `number` is the next one up across the whole site. `date` must not be in the future, or the card won't show.
3. Add its read-more page in `_more/` with the same file name, and a drawing in `_includes/drawings/` with the same name.
4. Under `related`, `card:` links to a card that exists (use its slug); `topic:` and `area:` name one still to come.
5. Open a pull request. Claude can check it before you merge.

**How the front reads**

The card opens on the situation (`specimen`) and a `question`. One tap shows all the rest, in this order: the drawing, `definition` and `why`; then `first_put` and `in_the_wild`, each with its picture and a "Find out more" link (`first_put_link`, `in_the_wild_link`); then `counter`, `related`, and the `field_task`, which opens with its own tap. Write `why` and `counter` so they still make sense with the two stories between them. "Read more" turns the card over to its page in `_more/`. Only put a real case in `in_the_wild` if you can link to a reliable page about it. For the links, prefer the inspiring source (the original text, a recording, a national archive or official record) and use Wikipedia when there's nothing better. Check every link opens before you merge.

**Bridge cards.** Set `kind: bridge`, leave out `hub`, and name the two topics in `joins`, using card slugs: `joins: [logic-and-argument, shapes-of-stories]`. An idea card's slug counts as its topic. The map draws a lit path between them; without two different written topics the card isn't on the map. If the path or its name sits on top of something, set `bend`: how far the path curves, as a percentage of its length (12 if left out; a minus number curves it the other way). The name always sits on the outside of the curve.

**Which card is it?**

- **Bridge:** one link between two topics. Make one when you can say in one sentence what passes from one to the other. Not for two topics that only feel alike.
- **Thinker:** one person whose ideas run through several topics. Make one when their ideas touch at least three topics on the map. Someone known here for one idea stays in that card's First put.
- **Landmark:** one named thing that somebody made: a book, invention, artwork, piece of music, building or vehicle. Make one when it has a name and a date, and it changed what people thought or did. Not for a theory (an idea card) or a whole class of things: the Spitfire, but not "aircraft".

**Thinker and landmark cards.** Set `kind: thinker` or `kind: landmark`, and leave out `hub`, `why`, `counter`, `first_put`, `in_the_wild`, `related` and `confidence`. They open with the same tap, then differ:

- `aka` holds the dates, such as `1934–2024` or `"2011"` (a lone year needs quotes). On a landmark, `made` says what it is, such as `Book`.
- `claims` is a list. Each has a `claim`, a `text` line, its own `confidence`, and one link: `card:` (a slug), `topic:` (a card still to come), or `link:` with `link_text:`. `claims_note` adds a line underneath.
- A landmark can also have `answer` (the answer to its question) and `changed` (what it changed).
- `lines` is a list of groups. Each has a `label` and its `items`: `card:`, `topic:`, or `name:` with `link:`, and a few words in `how`. An orange dot is a card here, a dashed dot is one to come, and a hollow dot is a page on another site.
- `map: [725, 352]` is where the star or square sits, in the map's 1200 × 760 box. Without it, the card isn't on the map. Look at the map after building, and move it if it covers something. If its lines cross the wrong topic, set `bend`, as for a bridge (10 if left out).
- `joins` lists what its lines on the map run to: card slugs (an idea card counts as its topic), or an area's name for a dashed line. The lines show only when a visitor points at the mark or taps it.
- `drawing_credit` is the picture credit. A portrait must be public domain or openly licensed, and goes in `assets/portraits/`. `_includes/drawings/README.md` says how to put one in a drawing.
- These cards may be longer than the others, and their fronts print on two A4 pages. Check that with the "Front, A4" button.

**Headings.** “Why it fails” and “Counter-move” are the defaults, and they suit fallacies only. For any other idea, set `why_label` and `counter_label` to words that fit, such as “Where it helps and misleads” and “Use it”.

**Pictures.** Every card has two painted pictures, `first_put_image` and `in_the_wild_image`, each with an `_image_alt`. `tools/README.md` says how to paint one.

**Field task notes.** On the page, "Try it: field task" opens the task, with a notes box and a tick under it. They're saved in the visitor's own browser only (localStorage, key `mapRoom.task.<slug>`), and a ticked task shows as a stamp on the card, on the map and on All cards. Nothing is sent anywhere, and another browser starts fresh. "Clear notes and tick" in the box clears one card; "Clear all my notes and ticks" on All cards, shown only when something is saved, clears every card.

**Decks.** The All cards page (`cards/index.html`) groups cards into one deck per hub, using each card's `kind` and `hub`. Get those two fields right and a new card lands in its deck by itself.

The full list of fields is in `CLAUDE.md`, under Card fields.
