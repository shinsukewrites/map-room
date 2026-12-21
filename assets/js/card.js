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

  // Print: A4 or A5, with an ink saver option. Every step prints open.
  var tools = document.querySelector('.print-tools');
  if (tools) {
    tools.hidden = false;
    var page = document.createElement('style');
    document.head.appendChild(page);
    var before = shown;
    tools.querySelectorAll('[data-print]').forEach(function (b) {
      b.addEventListener('click', function () {
        var size = b.getAttribute('data-print');
        root.classList.toggle('print-a5', size === 'a5');
        root.classList.toggle('ink-saver', document.getElementById('ink-saver').checked);
        page.textContent = '@page { size: ' + (size === 'a5' ? 'A5' : 'A4') + ' portrait; margin: 9mm; }';
        before = shown;
        show(steps.length);
        window.print();
      });
    });
    window.addEventListener('afterprint', function () { show(before); });
    window.addEventListener('beforeprint', function () { if (shown < steps.length) { before = shown; show(steps.length); } });
  }
})();
