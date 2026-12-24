/* Printemini driver center: progressive enhancement for the model finder and error finder.
   Every guide is a plain HTML link; this script only filters what is already on the page. */
(function () {
  'use strict';
  var norm = function (s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); };

  var form = document.querySelector('.dv-form');
  var cards = document.getElementById('dv-cards');
  if (form && cards) {
    var brand = document.getElementById('dv-brand');
    var os = document.getElementById('dv-os');
    var q = document.getElementById('dv-q');
    var count = document.getElementById('dv-count');
    var empty = document.getElementById('dv-empty');
    var items = Array.prototype.slice.call(cards.querySelectorAll('.dv-card'));
    var total = items.length;
    cards.setAttribute('data-js', '');
    var apply = function () {
      var b = brand.value, o = os.value, k = norm(q.value), n = 0;
      items.forEach(function (li) {
        var ok = (!b || li.getAttribute('data-brand') === b) &&
                 (!o || (' ' + li.getAttribute('data-os') + ' ').indexOf(' ' + o + ' ') > -1) &&
                 (!k || li.getAttribute('data-keys').indexOf(k) > -1);
        li.hidden = !ok;
        if (ok) n++;
      });
      count.textContent = n + ' of ' + total + ' verified model guides shown';
      empty.hidden = n > 0;
    };
    brand.addEventListener('change', apply);
    os.addEventListener('change', apply);
    q.addEventListener('input', apply);
    // Exact model chosen from the list: go straight to its guide on Enter.
    form.addEventListener('submit', function (ev) {
      var k = norm(q.value);
      var visible = items.filter(function (li) { return !li.hidden; });
      if (k && visible.length === 1) { ev.preventDefault(); window.location.href = visible[0].querySelector('a').getAttribute('href'); return; }
      ev.preventDefault();
      apply();
      var first = items.filter(function (li) { return !li.hidden; })[0];
      if (first) first.querySelector('a').focus();
    });
  }

  var eq = document.getElementById('dv-err-q');
  var errs = document.getElementById('dv-errs');
  if (eq && errs) {
    var rows = Array.prototype.slice.call(errs.querySelectorAll('li'));
    var ec = document.getElementById('dv-err-count');
    eq.addEventListener('input', function () {
      var words = eq.value.toLowerCase().split(/\s+/).filter(Boolean), n = 0;
      rows.forEach(function (li) {
        var t = li.getAttribute('data-keys');
        var ok = words.every(function (w) { return t.indexOf(w) > -1; });
        li.hidden = !ok;
        if (ok) n++;
      });
      ec.textContent = words.length ? (n ? n + ' matching answers' : 'No documented answer yet. Try fewer words, or check the manufacturer’s page.') : '';
    });
  }
})();
