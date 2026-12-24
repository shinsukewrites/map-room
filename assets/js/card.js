/* The Map Room card page: step through the front, turn to the back, print.
   Without this script every step simply shows, so nothing is lost. */
(function () {
  var card = document.getElementById('card');
  if (!card) return;
  var root = document.documentElement;
  var steps = card.querySelectorAll('.step');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Open every step for the feed picture (#all), on return from the back (#front),
  // and for printing. Otherwise start on the situation.
  var openAll = /^#(all|front)$/.test(location.hash) || document.body.classList.contains('capture');
  var shown = openAll ? steps.length : 0;

  function show(n) {
    shown = n;
    steps.forEach(function (s, i) { s.hidden = i >= n; });
    card.querySelectorAll('[data-next]').forEach(function (b, i) { b.hidden = i !== n; });
  }
  show(shown);
  if (location.hash === '#front' && !still) card.classList.add('turn-in');

  card.querySelectorAll('[data-next]').forEach(function (b) {
    b.addEventListener('click', function () {
      show(shown + 1);
      var next = steps[shown - 1];
      if (next) {
        next.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
        var h = next.querySelector('h1, .label');
        if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      }
    });
  });

  // First put and In the wild: a picture that turns over to its story.
  card.querySelectorAll('.hist.has-sketch').forEach(function (box) {
    var pic = box.querySelector('.sketch');
    var text = box.querySelector('.hist-text');
    var back = box.querySelector('.back-to-sketch');
    function set(open, focus) {
      if (!still) { box.classList.remove('turning'); void box.offsetWidth; box.classList.add('turning'); }
      box.classList.toggle('open', open);
      pic.hidden = open;
      text.hidden = !open;
      back.hidden = !open;
      pic.setAttribute('aria-expanded', String(open));
      if (focus) (open ? text.querySelector('p') : pic).focus();
    }
    text.querySelector('p').setAttribute('tabindex', '-1');
    if (!openAll) { pic.hidden = false; text.hidden = true; pic.setAttribute('aria-expanded', 'false'); }
    else { pic.querySelector('.hint').hidden = true; }
    pic.addEventListener('click', function () { set(true, true); });
    back.addEventListener('click', function () { set(false, true); });
  });

  // Field task: turn the box over to write notes and tick it done. Saved only in
  // this browser (localStorage), under mapRoom.task.<slug>; the map reads it too.
  var task = card.querySelector('.field-task');
  var slug = card.getAttribute('data-slug');
  var store = null;
  try { store = window.localStorage; store.setItem('mapRoom.test', '1'); store.removeItem('mapRoom.test'); } catch (e) { store = null; }
  if (task && slug && store && location.hash !== '#all') {
    var key = 'mapRoom.task.' + slug;
    var face = task.querySelector('.task-face');
    var notes = task.querySelector('.task-notes');
    var flip = task.querySelector('.task-flip');
    var text = task.querySelector('#task-text');
    var done = task.querySelector('#task-done');
    // The stand-in keeps the card working if a browser still holds an older page.
    var clear = task.querySelector('.task-clear') || document.createElement('button');
    var sure = false;
    var saved = {};
    try { saved = JSON.parse(store.getItem(key)) || {}; } catch (e) { saved = {}; }
    text.value = saved.notes || '';
    done.checked = !!saved.done;
    function mark() {
      task.classList.toggle('done', done.checked);
      flip.textContent = done.checked ? 'Done ✓ · your notes ↻' : (text.value ? 'Your notes ↻' : 'Notes and done ↻');
      clear.hidden = !text.value && !done.checked;
      askClear(false);
    }
    // Clearing takes two taps, so a stray one can't lose someone's notes.
    function askClear(on) {
      sure = on;
      clear.textContent = on ? 'Tap again to clear' : 'Clear notes and tick';
    }
    function save() {
      if (!text.value && !done.checked) store.removeItem(key);
      else store.setItem(key, JSON.stringify({ notes: text.value, done: done.checked, at: new Date().toISOString() }));
      mark();
    }
    function turnTask(open) {
      if (!still) { task.classList.remove('turning'); void task.offsetWidth; task.classList.add('turning'); }
      face.hidden = open;
      notes.hidden = !open;
      flip.setAttribute('aria-expanded', String(open));
      (open ? text : flip).focus();
    }
    flip.hidden = false;
    mark();
    text.addEventListener('input', save);
    done.addEventListener('change', save);
    clear.addEventListener('blur', function () { askClear(false); });
    clear.addEventListener('click', function () {
      if (!sure) { askClear(true); return; }
      text.value = '';
      done.checked = false;
      save();
      text.focus();
    });
    flip.addEventListener('click', function () { turnTask(true); });
    task.querySelector('.task-back').addEventListener('click', function () { turnTask(false); });
  }

  // Read more turns the card over before going to the back.
  var turn = card.querySelector('[data-turn]');
  if (turn && !still) {
    turn.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      card.classList.add('turn-out');
      setTimeout(function () { location.href = turn.href; }, 380);
    });
  }

  // Print: the front on A4 or A5, or both sides (front and back) as two A4 pages
  // or as two A5 panels side by side on one A4 sheet, to cut out and fold.
  // The back is fetched from the read-more page when it is first needed.
  var tools = document.querySelector('.print-tools');
  if (tools) {
    tools.hidden = false;
    var page = document.createElement('style');
    document.head.appendChild(page);
    var before = shown;
    var backBox = null;
    function getBack() {
      if (backBox) return Promise.resolve(backBox);
      var link = card.querySelector('[data-turn]');
      if (!link) return Promise.reject(new Error('no back'));
      return fetch(link.href).then(function (r) { return r.text(); }).then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var back = doc.querySelector('.card-back');
        if (!back) throw new Error('no back');
        var h = back.querySelector('h1');
        if (h) { var t = document.createElement('p'); t.className = 'back-title'; t.textContent = h.textContent; h.replaceWith(t); }
        backBox = document.createElement('div');
        backBox.className = 'print-back';
        backBox.setAttribute('aria-hidden', 'true');
        backBox.appendChild(document.importNode(back, true));
        document.querySelector('.card-stage').after(backBox);
        return backBox;
      });
    }
    var sizes = { a4: 'A4 portrait', a5: 'A5 portrait', both: 'A4 portrait', twoup: 'A4 landscape' };
    tools.querySelectorAll('[data-print]').forEach(function (b) {
      b.addEventListener('click', function () {
        var size = b.getAttribute('data-print');
        var both = size === 'both' || size === 'twoup';
        root.classList.toggle('print-a5', size === 'a5' || size === 'twoup');
        root.classList.toggle('print-both', size === 'both');
        root.classList.toggle('print-twoup', size === 'twoup');
        root.classList.toggle('ink-saver', document.getElementById('ink-saver').checked);
        page.textContent = '@page { size: ' + sizes[size] + '; margin: ' + (size === 'twoup' ? '8mm' : '9mm') + '; }';
        before = shown;
        show(steps.length);
        if (!both) { window.print(); return; }
        getBack().then(function () { window.print(); }, function () {
          root.classList.remove('print-both', 'print-twoup');
          window.print();
        });
      });
    });
    window.addEventListener('afterprint', function () { show(before); });
    window.addEventListener('beforeprint', function () { if (shown < steps.length) { before = shown; show(steps.length); } });
  }
})();
