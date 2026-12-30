# How to: the map and the trails

**`map.yml`** draws the map on the home page.

- Each area has a position (`x`, `y` in a 1200 × 760 box). Move an area by changing those numbers.
- `route` is its place on the main study route (the orange line). Areas without one are strands.
- `next` lists topics coming up, shown as dashed rings. An area with no cards yet but a `next` list shows its first topic in place of the plain area marker. Take a topic out once its hub card exists, because the card then shows up in its place.
- Cards appear on the map by themselves: hubs inside their area, idea cards round their hub.
- An area's first idea card goes on the right of its hub. If something is in the way there, add `cards_first: left` to the area and its cards swap sides.
- A bridge card is a lit path between two topics, with a diamond halfway along. It takes the place of the plain link between them. The two topics come from the card's `joins` field (see `_cards/README.md`).
- A thinker card is a star and a landmark card is a square. Each sits where its own `map` field says, and its lines come from its `joins` field. They light up when someone points at the mark, or taps it on a phone (`assets/js/map.js`).

**`trails.yml`** holds the suggested routes. The Trails page lists them all. The home page doesn't list them: its route finder (`assets/js/route-finder.js`) shows the ones whose words best match what a visitor types, under any matching cards.

- Give each trail `keywords`: words people might type for it, such as a subject ("psychology") or an interest ("fake news"). The finder also searches the title, blurb and step names.

- Each step is either `card: straw-man` (a card) or `topic:` and `area:` (one still to come).
- A `topic:` step shows as "planned", and turns into a link by itself once a card with exactly that title exists.

**Card search** needs no upkeep. The same box on the home page searches every card, front and back. Jekyll builds its list of words (`search.json`, from the file of that name in the top folder) from the cards each time the site builds, so a new card can be found as soon as it's published.
