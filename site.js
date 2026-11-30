/* Oliva Energy: menu op kleine schermen */
(function () {
  var en = document.documentElement.lang === 'en';
  var OPEN = en ? 'Open menu' : 'Menu openen', DICHT = en ? 'Close menu' : 'Menu sluiten';
  var knop = document.querySelector('.menu-knop');
  var menu = document.getElementById('menu');
  if (!knop || !menu) return;
  function sluit() { menu.classList.remove('open'); knop.setAttribute('aria-expanded', 'false'); knop.setAttribute('aria-label', OPEN); }
  knop.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    knop.setAttribute('aria-expanded', String(open));
    knop.setAttribute('aria-label', open ? DICHT : OPEN);
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) sluit(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) { sluit(); knop.focus(); } });
})();
