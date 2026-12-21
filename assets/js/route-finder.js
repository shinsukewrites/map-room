// Route finder on the home page. The trails are in the page but hidden;
// this shows the ones whose words best match what the visitor types.
(function () {
  var form = document.getElementById('route-form');
  if (!form) return;
  var input = document.getElementById('route-q');
  var none = document.getElementById('route-none');
  var trails = Array.prototype.slice.call(document.querySelectorAll('#route-results .trail'));

  var SKIP = ['to', 'of', 'in', 'on', 'at', 'an', 'is', 'it', 'my', 'me', 'im', 'how', 'what', 'why', 'who',
    'the', 'and', 'or', 'for', 'more', 'about', 'with', 'want', 'like', 'some', 'study', 'studying',
    'learn', 'learning', 'read', 'reading', 'into', 'things', 'stuff'];

  function stem(w) { return w.length > 4 ? w.replace(/(ing|es|s)$/, '') : w; }

  function find() {
    var words = input.value.toLowerCase().split(/[^a-z0-9]+/).filter(function (w) {
      return w.length > 1 && SKIP.indexOf(w) < 0;
    });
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
    scored.forEach(function (x) { x.el.hidden = !(best > 0 && x.score >= best / 2 && x.score > 0); });
    none.hidden = !(words.length && best === 0);
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); find(); });
  input.addEventListener('input', function () { if (!input.value.trim()) find(); });
})();
