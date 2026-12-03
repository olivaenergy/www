/* Oliva Energy: menu op kleine schermen */
(function () {
  var L = { nl: ['Menu openen', 'Menu sluiten'], en: ['Open menu', 'Close menu'], de: ['Menü öffnen', 'Menü schließen'], fr: ['Ouvrir le menu', 'Fermer le menu'], fi: ['Avaa valikko', 'Sulje valikko'] }[document.documentElement.lang] || ['Menu openen', 'Menu sluiten'];
  var OPEN = L[0], DICHT = L[1];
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
