// Search on the home page. One box finds two things:
// - cards, from the words on their fronts and backs (search.json, fetched
//   when the box is first used);
// - trails, which are in the page but hidden until their words match.
(function () {
  var form = document.getElementById('route-form');
  if (!form) return;
  var input = document.getElementById('route-q');
  var none = document.getElementById('route-none');
  var NOTHING = none.textContent;
  var FAILED = 'The card search didn’t load. Check your connection and try again, or look through All cards.';
  var status = document.getElementById('route-status');
  var cardList = document.getElementById('card-results');
  var cardsTitle = document.getElementById('cards-title');
  var trailsTitle = document.getElementById('trails-title');
  var trails = Array.prototype.slice.call(document.querySelectorAll('#route-results .trail'));

  var MOST = 6; // cards shown at once
  // How much a match counts, by where it is on the card.
  var FIELDS = { title: 10, aka: 8, definition: 5, area: 4, idea: 3, world: 2, links: 1.5, back: 1 };

  var SKIP = ['to', 'of', 'in', 'on', 'at', 'an', 'is', 'it', 'my', 'me', 'im', 'how', 'what', 'why', 'who',
    'the', 'and', 'or', 'for', 'more', 'about', 'with', 'want', 'like', 'some', 'study', 'studying',
    'learn', 'learning', 'read', 'reading', 'into', 'things', 'stuff',
    'that', 'this', 'was', 'were', 'are', 'be', 'by', 'as', 'when', 'where', 'which', 'one', 'thing',
    'something', 'someone', 'you', 'your', 'they', 'from', 'card', 'cards', 'idea', 'called', 've', 're', 'don'];

  // Lower case, no accents, so "Godel" finds "Gödel".
  function plain(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function split(s) { return plain(s).split(/[^a-z0-9]+/).filter(Boolean); }
  function stem(w) { return w.length > 4 ? w.replace(/(ing|es|s)$/, '') : w; }

  // True when two words are one slip apart: a letter added, dropped, changed or swapped.
  function near(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    var x = a.slice(i), y = b.slice(i);
    return x.slice(1) === y.slice(1) || x === y.slice(1) || x.slice(1) === y ||
      (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
  }

  // How well a typed word matches a word on a card: 1 the same, less for a
  // different ending, 0 for no match.
  function match(typed, word) {
    if (typed === word) return 1;
    if (word === typed + 's' || typed === word + 's') return 0.9;
    var s = stem(typed);
    // Four letters or more, so "war" doesn't find "warned".
    if (s.length > 3 && word.indexOf(s) === 0) return stem(word) === s ? 0.9 : 0.5;
    return 0;
  }

  // ---- Cards ----

  var loading = null;
  function load() {
    if (!loading) {
      loading = fetch(form.getAttribute('data-index')).then(function (r) {
        if (!r.ok) throw new Error('search.json: ' + r.status);
        return r.json();
      }).then(function (cards) {
        cards.forEach(function (c) {
          c.words = {};
          Object.keys(FIELDS).forEach(function (f) {
            var seen = {};
            split(c[f]).forEach(function (w) { seen[w] = true; });
            c.words[f] = Object.keys(seen);
          });
          // "strawman" should find "Straw man".
          c.words.title.push(split(c.title).join(''));
        });
        return cards;
      });
      loading.catch(function () { loading = null; }); // try again next time
    }
    return loading;
  }

  // The best place on a card for one typed word.
  function look(card, typed, test) {
    var best = { score: 0, field: null };
    Object.keys(FIELDS).forEach(function (f) {
      card.words[f].forEach(function (w) {
        var score = FIELDS[f] * test(typed, w);
        if (score > best.score) best = { score: score, field: f, word: w };
      });
    });
    return best;
  }

  function slip(typed, word) { return word.length > 3 && near(typed, word) ? 0.6 : 0; }

  function findCards(cards, words) {
    var found = cards.map(function (c) { return { card: c, score: 0, matched: 0, hits: [] }; });
    words.forEach(function (typed) {
      var hits = cards.map(function (c) { return look(c, typed, match); });
      var count = hits.filter(function (h) { return h.score; }).length;
      // Nothing has the word as typed, so allow for a slip of the finger.
      if (!count && typed.length > 4) {
        hits = cards.map(function (c) { return look(c, typed, slip); });
        count = hits.filter(function (h) { return h.score; }).length;
      }
      // A word on few cards says more than one on nearly all of them.
      var rare = Math.log(1 + cards.length / (count || 1));
      hits.forEach(function (h, i) {
        if (!h.score) return;
        found[i].score += h.score * rare;
        found[i].matched += 1;
        found[i].hits.push(h);
      });
    });
    found.forEach(function (x) { x.score *= Math.pow(x.matched / words.length, 2); });
    found = found.filter(function (x) { return x.score > 0; });
    found.sort(function (a, b) { return b.score - a.score || a.card.number - b.card.number; });
    return found.filter(function (x) { return x.score >= found[0].score / 5; }).slice(0, MOST);
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  // The words around a match, for when the title and definition don't show it.
  function snippet(card, hit) {
    var text = card[hit.field];
    var re = /[\p{L}\p{M}\p{N}]+/gu, m;
    while ((m = re.exec(text))) if (plain(m[0]) === hit.word) break;
    if (!m) return null;
    var from = Math.max(0, m.index - 60), to = Math.min(text.length, m.index + m[0].length + 60);
    if (from) from = text.indexOf(' ', from) + 1;
    if (to < text.length) to = Math.max(text.lastIndexOf(' ', to), m.index + m[0].length);
    var p = el('p', 'found-in');
    p.append((hit.field === 'back' ? 'On the back: ' : 'On the card: ') + (from ? '…' : '') + text.slice(from, m.index),
      el('mark', '', m[0]), text.slice(m.index + m[0].length, to) + (to < text.length ? '…' : ''));
    return p;
  }

  function tile(x) {
    var c = x.card, li = el('li', 'tile' + (c.kind === 'hub' ? ' hub' : ''));
    var top = el('div', 'top');
    top.append(el('span', 'label', 'No. ' + ('00' + c.number).slice(-3)), el('span', 'label', c.area));
    var h = el('h3'), a = el('a', '', c.title);
    a.href = c.url;
    h.append(a);
    li.append(top, h, el('p', 'tile-def', c.definition));
    var hidden = x.hits.filter(function (hit) { return ['idea', 'world', 'links', 'back'].indexOf(hit.field) >= 0; });
    if (hidden.length) {
      var s = snippet(c, hidden[0]);
      if (s) li.append(s);
    }
    return li;
  }

  // ---- Trails ----

  function findTrails(words) {
    var scored = trails.map(function (t) {
      var text = ' ' + t.getAttribute('data-words') + ' ';
      var score = 0;
      words.forEach(function (w) {
        var s = stem(w);
        if (text.indexOf(' ' + w + ' ') >= 0) score += 2;
        else if (s.length > 2 && text.indexOf(' ' + s) >= 0) score += 1;
      });
      return { el: t, score: score };
    });
    var best = Math.max.apply(null, scored.map(function (x) { return x.score; }).concat(0));
    var shown = 0;
    scored.forEach(function (x) {
      x.el.hidden = !(x.score > 0 && x.score >= best / 2);
      if (!x.el.hidden) shown++;
    });
    trailsTitle.hidden = !shown;
    return shown;
  }

  // ---- The box ----

  var turn = 0; // so a slow first load can't overwrite a newer search

  function find() {
    var mine = ++turn;
    var words = split(input.value).filter(function (w, i, all) {
      return w.length > 1 && SKIP.indexOf(w) < 0 && all.indexOf(w) === i;
    });
    var routes = findTrails(words);

    function show(found, failed) {
      if (mine !== turn) return;
      none.textContent = failed ? FAILED : NOTHING;
      cardList.replaceChildren.apply(cardList, found.map(tile));
      cardsTitle.hidden = !found.length;
      none.hidden = !input.value.trim() || (!failed && found.length + routes > 0);
      status.textContent = !input.value.trim() ? '' : !none.hidden ? none.textContent :
        found.length + (found.length === 1 ? ' card' : ' cards') + ' and ' +
        routes + (routes === 1 ? ' route' : ' routes') + ' found.';
    }

    if (!words.length) { show([]); return; }
    // If the card list can't be fetched, the routes still work.
    load().then(function (cards) { show(findCards(cards, words)); }, function () { show([], true); });
  }

  // Keep the search in the address, so Back from a card returns to the results.
  function remember() {
    var q = input.value.trim();
    history.replaceState(null, '', q ? '?q=' + encodeURIComponent(q) : location.pathname);
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); remember(); find(); });
  input.addEventListener('focus', function () { load().catch(function () {}); }, { once: true });
  input.addEventListener('input', function () { if (!input.value.trim()) { remember(); find(); } });

  var asked = new URLSearchParams(location.search).get('q');
  if (asked) { input.value = asked; find(); }
})();
