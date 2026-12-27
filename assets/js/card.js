/* The Map Room card page: one tap for the answer, turn to the back, print.
   Without this script the whole card simply shows, so nothing is lost. */
(function () {
  var card = document.getElementById('card');
  if (!card) return;
  var root = document.documentElement;
  var steps = card.querySelectorAll('.step');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Show the whole card for the feed picture (#all), on return from the back (#front),
  // and for printing. Otherwise start on the situation.
  var openAll = /^#(all|front)$/.test(location.hash) || document.body.classList.contains('capture');
  var open = openAll;

  function show(on) {
    open = on;
    steps.forEach(function (s) { s.hidden = !on; });
    card.querySelectorAll('[data-next]').forEach(function (b, i) { b.hidden = on || i > 0; });
  }
  show(open);
  if (location.hash === '#front' && !still) card.classList.add('turn-in');

  var answer = card.querySelector('[data-next]');
  if (answer) {
    answer.addEventListener('click', function () {
      show(true);
      steps[0].scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
      var h = steps[0].querySelector('h1');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    });
  }

  // Field task: folded behind its button until opened, with a notes box and a done
  // tick. Saved only in this browser (localStorage), under mapRoom.task.<slug>; the
  // map reads it too. The feed picture (#all) keeps the plain task.
  var task = card.querySelector('.field-task');
  var opener = task && task.querySelector('.task-open');
  if (opener && location.hash !== '#all') {
    var fold = function (on) {
      task.classList.toggle('folded', on);
      opener.setAttribute('aria-expanded', String(!on));
    };
    task.classList.add('has-opener');
    opener.hidden = false;
    fold(true);
    opener.addEventListener('click', function () { fold(!task.classList.contains('folded')); });
  }
  var slug = card.getAttribute('data-slug');
  var store = null;
  try { store = window.localStorage; store.setItem('mapRoom.test', '1'); store.removeItem('mapRoom.test'); } catch (e) { store = null; }
  if (opener && slug && store && location.hash !== '#all') {
    var key = 'mapRoom.task.' + slug;
    var text = task.querySelector('#task-text');
    var done = task.querySelector('#task-done');
    var clear = task.querySelector('.task-clear');
    var state = task.querySelector('.task-state');
    var sure = false;
    var saved = {};
    try { saved = JSON.parse(store.getItem(key)) || {}; } catch (e) { saved = {}; }
    text.value = saved.notes || '';
    done.checked = !!saved.done;
    task.querySelector('.task-notes').hidden = false;
    // Clearing takes two taps, so a stray one can't lose someone's notes.
    var askClear = function (on) {
      sure = on;
      clear.textContent = on ? 'Tap again to clear' : 'Clear notes and tick';
    };
    var mark = function () {
      task.classList.toggle('done', done.checked);
      state.textContent = done.checked ? ' · done ✓' : (text.value ? ' · your notes' : '');
      clear.hidden = !text.value && !done.checked;
      askClear(false);
    };
    var save = function () {
      if (!text.value && !done.checked) store.removeItem(key);
      else store.setItem(key, JSON.stringify({ notes: text.value, done: done.checked, at: new Date().toISOString() }));
      mark();
    };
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
    var before = open;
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
        before = open;
        show(true);
        if (!both) { window.print(); return; }
        getBack().then(function () { window.print(); }, function () {
          root.classList.remove('print-both', 'print-twoup');
          window.print();
        });
      });
    });
    window.addEventListener('afterprint', function () { show(before); });
    window.addEventListener('beforeprint', function () { if (!open) { before = open; show(true); } });
  }
})();
