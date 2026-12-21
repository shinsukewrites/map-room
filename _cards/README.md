# How to: card fronts

Each file here is one card's front. The file name is the card's slug and its web address: `straw-man.md` becomes `/cards/straw-man/`.

**To make a card by hand**

1. Copy the nearest card of the same kind (a hub or an idea card) and rename it.
2. Change every field. `number` is the next one up across the whole site. `date` must not be in the future, or the card won't show.
3. Add its read-more page in `_more/` with the same file name, and a drawing in `_includes/drawings/` with the same name.
4. Under `related`, `card:` links to a card that exists (use its slug); `topic:` and `area:` name one still to come.
5. Open a pull request. Claude can check it before you merge.

**How the front reads**

The card opens on the situation (`specimen`) and a `question`. A tap shows the idea: the drawing, `definition`, `why` and `counter`. Another tap shows `first_put`, `in_the_wild` (with `in_the_wild_link`), the `field_task` and `related`. "Read more" turns the card over to its page in `_more/`. Only put a real case in `in_the_wild` if you can link to a reliable page about it.

The full list of fields is in `CLAUDE.md`, under Card fields.
