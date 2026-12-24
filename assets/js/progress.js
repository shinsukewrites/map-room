/* The Map Room: mark the cards whose field task a visitor has ticked done.
   The card page saves each task in this browser's localStorage, under
   mapRoom.task.<slug>, as {"notes": "...", "done": true, "at": "..."}.
   Nothing leaves the browser; another browser or device starts fresh. */
(function () {
  var store;
  try { store = window.localStorage; } catch (e) { return; }
  if (!store) return;
  function isDone(slug) {
    try { var v = JSON.parse(store.getItem('mapRoom.task.' + slug)); return !!(v && v.done); } catch (e) { return false; }
  }
  var NS = 'http://www.w3.org/2000/svg';
  function el(name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  var count = 0;
  // On the map: a completed stamp, an orange ring with a tick.
  document.querySelectorAll('.map-svg .node[data-slug]').forEach(function (a) {
    if (!isDone(a.getAttribute('data-slug'))) return;
    count++;
    var c = a.querySelector('circle');
    var x = +c.getAttribute('cx'), y = +c.getAttribute('cy');
    var hub = a.classList.contains('hub-node');
    a.classList.add('done');
    if (hub) { x += 18; y -= 18; a.appendChild(el('circle', { cx: x, cy: y, r: 9, fill: '#F5A23A', stroke: '#14213D', 'stroke-width': 2 })); }
    else a.insertBefore(el('circle', { cx: x, cy: y, r: 13, 'class': 'done-ring' }), c);
    a.appendChild(el('path', { d: 'M' + (x - 4) + ' ' + y + 'l3 3l5 -6', 'class': 'done-tick' }));
    var t = a.querySelector('title');
    if (t) t.textContent += ' (field task done)';
  });
  // On the All cards page: a small stamp on the tile.
  document.querySelectorAll('.tile[data-slug]').forEach(function (tile) {
    if (!isDone(tile.getAttribute('data-slug'))) return;
    count++;
    var s = document.createElement('span');
    s.className = 'tile-done';
    s.textContent = 'Field task done ✓';
    tile.appendChild(s);
  });
  var key = document.querySelector('.map-key .key-done');
  if (key && count) key.hidden = false;

  // On the All cards page: one button that clears every card's notes and tick.
  // It takes two taps, and touches only this site's field task entries.
  var box = document.querySelector('.clear-all');
  if (!box) return;
  var btn = box.querySelector('button');
  var said = document.querySelector('.clear-all-said');
  var sure = false;
  function saved() {
    return Object.keys(store).filter(function (k) { return k.indexOf('mapRoom.task.') === 0; });
  }
  function ask(on) {
    sure = on;
    btn.textContent = on ? 'Tap again to clear every card' : 'Clear all my notes and ticks';
  }
  function show() { box.hidden = !saved().length; ask(false); }
  show();
  // Coming back with the Back button can show this page as it was before.
  window.addEventListener('pageshow', function (e) { if (e.persisted) { said.textContent = ''; show(); } });
  btn.addEventListener('blur', function () { ask(false); });
  btn.addEventListener('click', function () {
    if (!sure) { ask(true); return; }
    saved().forEach(function (k) { store.removeItem(k); });
    document.querySelectorAll('.tile-done').forEach(function (s) { s.remove(); });
    show();
    said.textContent = 'Cleared. No notes or ticks are left in this browser.';
  });
})();
