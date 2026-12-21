# How to: card fronts

Each file here is one card's front. The file name is the card's slug and its web address: `straw-man.md` becomes `/cards/straw-man/`.

**To make a card by hand**

1. Copy the nearest card of the same kind (a hub or an idea card) and rename it.
2. Change every field. `number` is the next one up across the whole site. `date` must not be in the future, or the card won't show.
3. Add its read-more page in `_more/` with the same file name, and a drawing in `_includes/drawings/` with the same name.
4. Under `related`, `card:` links to a card that exists (use its slug); `topic:` and `area:` name one still to come.
5. Open a pull request. Claude can check it before you merge.

The full list of fields is in `CLAUDE.md`, under Card fields.
