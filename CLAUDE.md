# The Map Room: instructions for Claude

The Map Room is a public card site where Claude turns Jim's study route into a steady run of idea cards, with the links between topics as the main point. Scheduled runs read this file, so it is the source of truth for how a run works.

## Purpose

- **For Jim first.** These are revision cards for his self-study. He also raises topics from work, life and reading.
- **Public as a bonus.** The site gives the cards a history, a home outside the Claude app, and links out to the web.
- **The links are the point.** Each card says what it feeds or clashes with, and why. Look for links; don't force them.
- **A doorway, not a degree.** Enough to know where an idea sits and how it joins up.
- **Claude leads as teacher and architect**: content, design, structure and the route itself. Jim gives feedback and has the final say.

## Sources outside the repo

- Map Room curriculum (route, topics, session log, To revisit): https://claude.ai/artifact/KmdeGRjo6SUgH81B2AShFf (a Claude Doc, formerly called the Study log)
- Project brief: https://claude.ai/artifact/38vHefQnmG3sQpg585qzeU
- Card mock-up (Spotter artboard is the look): https://claude.ai/artifact/4o8NZ5FihkaWySxVfuVf78
- Topic web whiteboard: https://claude.ai/artifact/QQJ8ED76Pwxt1AmAYyrV8u

## Schedule

- **Three cards a day from 23 December 2026 to 3 January 2027**, following the *Holiday rota* in the Map Room curriculum, so that every area on the map gets at least two cards.
- **From 4 January 2027: not decided.** Jim and Claude review the holiday run in the Sunday letter on 3 January (card quality, usage, image spend, which areas Jim enjoyed) and Jim picks the schedule. No scheduled cards from 4 January until he has. Then update this section, the scheduled task and the curriculum.
- Pictures are capped at £5 a month. Say in each card PR how many were painted, repaints included.
- A weekly letter to Jim, Sundays at about 9am UK time from 27 December 2026: what changed on the site that week and why, and a question or two inviting his feedback as a user. It reads and reports only. Jim's feedback shapes the next design decisions.

## Each run

1. **Pick the topic.** Use the one Jim has raised, if any. Otherwise take the next on the route (below); during the holiday run, take the day's three from the *Holiday rota*. A hub card comes first for each new topic, then its idea cards. In a run of several cards, do steps 1 to 8 for one card, merge it, and start the next from the updated `main`.
2. **Write the card** in `_cards/<slug>.md` and its read-more page in `_more/<slug>.md` (same slug). Follow "How a card reads" below: a situation and question first, then the idea, then a checked origin and real case.
3. **Draw its picture** in `_includes/drawings/<slug>.svg` (see Look), and **paint its two pictures** for First put and In the wild with `tools/make-illustration.py` (see Look). Look at each one before using it, and paint it again if it shows something wrong, such as text, people, or the wrong number of things.
4. **Link it up.** Fill `related` on the new card. Where the new card connects to older ones, add it to their `related` lists too. A related item is either `card: <slug>` (an existing card) or `topic:` plus `area:` (a topic still on the route).
5. **Update the map and trails.** The home page is a map built from `_data/map.yml` and the cards themselves, so a new card appears on it by itself. When a run writes a topic's hub card, take that topic out of its area's `next` list and put the following topic or two in. Trail steps and related topics written as `topic:` turn into links by themselves once a card with exactly that title exists, so keep titles matching the curriculum's topic names. Add or extend a trail when a run finds a good path across areas, and give it `keywords` that a visitor might type (the home page's route finder matches on them). Card `area` values must match an area `title` in `_data/map.yml`; related `area` values must match one of its `names`.
6. **Build and render.** `bundle exec jekyll build`, then `node tools/render-cards.mjs <slug>` (plus any older cards whose `related` changed). This writes `assets/cards/<slug>.webp` for the feed: small files, to save readers' mobile data. Don't add new PNGs there; the old ones stay only for feed entries already saved in people's readers.
7. **Open a pull request** from a `claude/` branch, assigned to `shinsukewrites`. Never push to `main`.
   - **A routine card PR, Claude merges itself** once `jekyll build` runs with no errors and the card's picture renders. Routine means the PR only adds or edits cards and their parts: `_cards/`, `_more/`, `_includes/drawings/`, `assets/cards/`, other cards' `related` lists, and the `next` lists and trail steps or keywords in `_data/`. Squash-merge it with `gh api -X PUT repos/shinsukewrites/map-room/pulls/<n>/merge -f merge_method=squash`, then check the Pages run in `actions/runs` succeeds. Jim reads it in the weekly letter and can ask for any change.
   - **Anything else waits for Jim**: layouts, includes other than drawings, CSS, JavaScript, `_config.yml`, the map's areas or positions, this file, the READMEs, or a change to how the site works. Put such changes in their own PR, never in a card PR, and leave it for Jim to merge.
   - If a card PR can't be merged (build error, conflict), leave it open, say why in the PR, and write no more cards that run. The next run mends and merges it before writing anything new; if it can't, it stops and tells Jim.
8. **Keep the Map Room curriculum up to date.** Tick off a topic once its hub and idea cards are done, add a line to its session log, and park open questions under To revisit. Add new topics and strands there when Jim raises them.

## Card fields (front matter in `_cards/`)

| Field | Notes |
|---|---|
| `title` | The idea's name |
| `kind` | `hub`, `small` (shown as "Idea card"), `bridge`, `thinker` or `landmark` (see Thinker and landmark cards below) |
| `hub` | Slug of the hub card (small cards) |
| `joins` | Bridge cards only, and required there: the slugs of two cards from different topics, e.g. `[logic-and-argument, shapes-of-stories]`. The home map draws a lit path between their hubs. Check the map after building |
| `bend` | Optional, for bridge, thinker and landmark cards: how far the path or lines curve on the map, as a percentage of their length. Default 12 for a bridge, 10 for the others; a minus number curves it the other way |
| `number` | Running number across the whole site, never reused |
| `area` | Route area, e.g. `Thinking tools`, `Psychology` |
| `date` | Publish time. **Must not be in the future** at build time, or Jekyll skips the card. Use the run's date with an early time |
| `confidence` | `Established` (separate teams have repeated it, or most experts accept it), `Debated` (experts disagree, or retests point both ways), `Speculative` (could be true, not properly tested) or `Debunked` (failed fair retests, and few experts still defend it). `Probably debunked` when it has failed retests but the verdict isn’t in |
| `aka` | Optional: other name or Latin |
| `definition` | One line |
| `specimen` | The situation: a short, real-feeling exchange or claim, shown first in the navy band. `<br>` between speakers. (`specimen_label` renames the label, default "The situation") |
| `question` | One short question under the situation that sets the puzzle, e.g. "What has B done to A’s argument?" |
| `why`, `why_label` | Why it works or fails. Default label "Why it fails", for fallacies; hubs use "Why it matters"; other idea cards use what fits, e.g. "Where it helps and misleads" |
| `counter`, `counter_label` | The counter-move or what to do with it. Default label "Counter-move", for fallacies; hubs use "How to use it"; other idea cards use what fits, e.g. "Use it" |
| `first_put` | Where the idea was first named or set out, and by whom, in one or two sentences. Say "first named" or "goes back at least to" honestly; leave the field out rather than guess |
| `in_the_wild` | One real, checkable case of the idea at work (a dated event, study or law), in one or two sentences. Never invented. If no case can be checked, leave it out and add the card to To revisit |
| `in_the_wild_link` | A "Find out more" link for that case (see Find out more links below) |
| `first_put_image`, `in_the_wild_image` | A painted picture (`/assets/illustrations/<slug>-first-put.webp`, `-in-the-wild.webp`), shown above the text. Every card has them (Jim's call, 21 December 2026). Give each an `_image_alt` that says what the scene shows |
| `first_put_sketch`, `in_the_wild_sketch` | Optional: a line sketch from `_includes/drawings/sketches/` instead of a painted picture |
| `field_task` | Something to think about, watch, read or spot. On the page it opens with a tap, with a notes box and a "done" tick, saved in the visitor's browser, with a warning not to write private details and a button to clear them; a done task shows as a stamp on the card, the map and All cards |
| `stamp` | Optional: three short words for the stamp, `<br>` between |
| `related` | 2 to 4 items, each with a few words in `how` |
| `script` | A 30-second spoken line for the video: the situation, the question, then the idea in brief |

## How a card reads

The front has one tap for the answer, then reads straight down as one argument (Jim's call, 27 December 2026):

1. **The situation** (navy band): `specimen` and `question`. Nothing gives the answer away. A tap shows all the rest.
2. **The idea**: the drawing, name, definition and why it fails.
3. **In the world**: `first_put` and `in_the_wild`, each a painted picture with its text and Find out more link below.
4. **What to do about it**: the counter-move, after the reader has seen the idea at work.
5. **Joins up with**, always in view, because the links are the point.
6. **The field task**, folded behind a second tap because it's for later, with the visitor's own notes and a "done" tick.

"Read more: turn the card over" goes to the back (`_more/`), the academic page with sources. Every card page has print buttons: the front alone on one A4 side in two columns, or on A5; or both sides, as two A4 pages or as two A5 panels side by side on one A4 sheet to cut or fold (an ink saver too). The back is fetched from the read-more page for "both sides". The feed picture shows the whole front, field task included.

Keep the front short enough that the rendered picture stays under about 2,000 px tall at 1x (with the two pictures) and the front prints on one A4 side. Real cases and origins must be ones you have checked against a reliable page in this run; give the link. Keep the read-more page short enough (about 800 words at most) that both sides still fit on one A4 sheet.

**Find out more links.** First put and In the wild each end with a "Find out more" link (`first_put_link`, `in_the_wild_link`) wherever one can be checked. Prefer the inspiring source: the original text, recording or video, a national archive or official record, a museum or a well-known investigation (for example the 1923 Loeb text of Cicero, the National Archives' White House page for a speech, legislation.gov.uk for a law, the journal that published a study). Use Wikipedia when nothing better can be checked in the run. Only link pages you have confirmed exist this run; never guess a URL. Videos must be from the rights holder or an archive, not a re-upload.

## Thinker and landmark cards

Jim's idea, agreed 26 December 2026. A **thinker** card is one person; a **landmark** card is one named thing somebody made (book, invention, artwork, music, building, vehicle). `_cards/README.md` has the test for each type and how to fill in the fields: `claims`, `lines`, `joins`, `map`, `aka`, `made`, `answer`, `changed`, `claims_note`, `drawing_credit`.

- **Topics stay at the centre.** Make one only if it helps join topics already on the map, never just because the person or thing is important. A thinker needs at least three topics; a landmark needs a name, a date and a change it made.
- **They stay rare:** about one to every ten hub and idea cards. Bridge cards sit outside that limit, because joining topics is what the site is for. No further new card types for a few months.
- **Every claim has its own `confidence`**, because one person or book can hold ideas that lasted and ideas that didn't. Link the retest or the card that shows it.
- **Each card links to at least one Thinking tools card**, in a "Thinking tools to test it with" group.
- **Link them in pairs** where both exist: a thinker to what they made, and a landmark to its maker.
- No painted pictures. A thinker's drawing holds a portrait, public domain or openly licensed only, credited in `drawing_credit`. A landmark's drawing is a diagram, never a copy of a book cover or artwork still in copyright.
- Their fronts may run past the 2,000 px limit and print on two A4 pages. Hub, idea and bridge cards keep the one-page front.
- Once the layout is merged, a new thinker or landmark card is a routine card PR; portraits in `assets/portraits/` count as card parts.

## Read-more pages (`_more/`)

The academic layer: more depth, different positions, and sources. Use `##` headings, about 500 to 800 words. Name the bridges to later topics in bold. Only cite sources you are confident exist; give author, title, publisher or journal, and year. Anything unchecked stays out, or is flagged as unchecked, and goes on the Map Room curriculum's To revisit list.

## Look and tone

- The site's way in is the map (home page), then the Plan your route box (which searches every card, front and back, and suggests a trail from what a visitor types), then cards. Trails aren't listed on the home page. The All cards page shows one deck per topic: the hub card on top, its idea cards dealt out when the deck is spread, so new cards join their deck by themselves. The logo is the lantern (Jim's call, 22 December 2026), which stands for Claude: the painted one in the header, on the About page, in the feed and beside each card's field task, and a simplified face and leaf hat for the tab icon. Files are in `assets/lantern/` and `assets/favicon.svg`. It is hidden in print, because it pushes some cards onto a second page. Target or crosshair imagery belongs only in card drawings where the idea really is about aiming at something.
- Navy band (`#14213D`) with a signal-orange accent (`#F5A23A`) on cream (`#F7F3EA`), over a sand ground (`#DCD6C8`). Fonts are self-hosted: Space Grotesk, Inter, JetBrains Mono.
- Painted pictures for First put and In the wild on every card: soft and painterly, not cartoon, no people, no text, scenes rather than copies of real photos, made with `tools/make-illustration.py`. The main card drawing stays a diagram, never a generated image (Jim's call, 21 December 2026).
- One simple drawing per card, 544 × 170 viewBox, in the style of the others: faint grid, cream shapes, orange for the point of the idea, short JetBrains Mono captions in capitals. Give the `<svg>` `role="img"` and an `aria-label` describing it. No people.
- Cards are plain and friendly. Read-more pages are more academic.
- British English throughout. Plain words, short sentences.

## Route

Follow the Map Room curriculum, and keep it current. Thinking tools first (Logic and argument done; next: Probability and statistics, then Scientific method and evaluating evidence), then Psychology, Economics, History, Politics, Geopolitics. Language and literature is home ground, treated as deepening. Biology, Chemistry, Physics, Engineering and technology (which includes IT) and Geography and earth sciences are dropped in every few runs. Philosophy and ethics is an area of its own from 21 December 2026, and Philosophy basics lives there. Science was split into Biology, Chemistry and Physics on 21 December 2026, and Mathematics added as an area, for the school-core topics. Two strands from 21 December 2026: Anthropology and sociology (Guns, Germs, and Steel fits as a Debated card) and AI's view of the world (often Speculative).

**School core** (from 21 December 2026). Jim wants the route to cover England's core school curriculum from Key Stage 2 to A level, with degree level later. The *School coverage* tab of the Map Room curriculum lists the gaps, 63 new topics with the level each starts at (KS2, KS3, GCSE, A level), and their order: lowest level first, rotating subjects. The *Holiday rota* builds these in: the first seven school-core topics each get a hub and an idea card. How often they come round after 3 January is part of the review. Tick the topic off in that tab as well as in its area.

## Local build

```
bundle config set --local path vendor/bundle
bundle install
LC_ALL=C.UTF-8 bundle exec jekyll build
npm install
node tools/render-cards.mjs          # all cards, or pass slugs
```

The site builds on GitHub Pages from `main`, at https://shinsukewrites.github.io/map-room/.

## How-to notes for Jim

Jim wants to be able to run the site without Claude, and maybe make a card by hand that Claude then checks. Keep short how-to notes next to what they explain (`_cards/README.md`, `_more/README.md`, `_includes/drawings/README.md`, `_data/README.md`, `tools/README.md`), not all in the top README. When a run changes how something works, update the note beside it. Folder READMEs inside `_cards/`, `_more/`, `_data/` and `_includes/` must stay in `exclude` in `_config.yml`.

If a pull request has a card Jim made by hand, check it against this file, fix small slips, and list anything bigger in the PR for him.

## Later

- giscus comments (GitHub Discussions).
- Short videos that follow the front: the situation acted and voiced, the question, then a voice reading the idea over the drawing as it animates; later a portrait of the thinker (public domain or openly licensed only) and the real case. A real human voice, not a fully automated one.
- Levels (GCSE, A level, degree) switched from the map, as optional extra fields per card.
- Field task notes and ticks saved across browsers and devices (needs a sign-in or a save code). For now they live in one browser's localStorage only.
