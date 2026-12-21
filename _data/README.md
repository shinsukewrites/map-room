# How to: the map and the trails

**`map.yml`** draws the map on the home page.

- Each area has a position (`x`, `y` in a 1200 × 760 box). Move an area by changing those numbers.
- `route` is its place on the main study route (the orange line). Areas without one are strands.
- `next` lists topics coming up, shown as dashed rings. Take a topic out once its hub card exists, because the card then shows up in its place.
- Cards appear on the map by themselves: hubs inside their area, idea cards round their hub.

**`trails.yml`** holds the suggested trails on the home and Trails pages.

- Each step is either `card: straw-man` (a card) or `topic:` and `area:` (one still to come).
- A step written as `card:` with a slug that doesn't exist yet shows as "coming", and turns into a link when that card arrives.
