/* The Map Room: light up a thinker or landmark card's lines on the home map.
   Pointing at the mark, or reaching it with the keyboard, shows them. On a touch
   screen the first tap shows the lines and the second opens the card. */
(function () {
  var map = document.querySelector('.map-svg');
  if (!map) return;
  var lit = null;
  function show(slug) {
    lit = slug;
    map.classList.toggle('lit', !!slug);
    map.querySelectorAll('.rays').forEach(function (g) {
      g.classList.toggle('on', g.getAttribute('data-for') === slug);
    });
  }
  map.querySelectorAll('.mark-node').forEach(function (a) {
    var slug = a.getAttribute('data-slug');
    var opens = true;
    a.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') show(slug); });
    a.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') show(null); });
    // Runs before focus, so it still knows whether the lines were showing.
    a.addEventListener('pointerdown', function (e) { opens = e.pointerType !== 'touch' || lit === slug; });
    a.addEventListener('focus', function () { show(slug); });
    a.addEventListener('blur', function () { show(null); });
    a.addEventListener('click', function (e) {
      if (opens) return;
      e.preventDefault();
      opens = true;
      show(slug);
    });
  });
  // A tap anywhere else on the map puts the lines out.
  map.addEventListener('click', function (e) { if (!e.target.closest('.mark-node')) show(null); });
})();
