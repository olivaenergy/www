(function () {
  var KEY = 'oliva_cookie_consent';

  // Paginasoort uit de bestandsnaam, voor rapporten per soort pagina
  function paginatype() {
    if (document.querySelector('meta[name="robots"][content*="noindex"]')) return 'overig';
    var f = location.pathname.split('/').pop().replace('.html', '') || 'index';
    if (f === 'index') return 'home';
    if (f.indexOf('project-') === 0) return 'project';
    if (f.indexOf('artikel-') === 0 || f === 'kennisbank' || f === 'flexibiliteit') return 'kennisbank';
    if (f === 'beton') return 'sector';
    if (f === 'voor-installateurs') return 'partners';
    return 'overig';
  }

  function loadTracking() {
    window.dataLayer = window.dataLayer || [];
    // Toestemmingsmodus v2: de bezoeker gaf toestemming voor analytische cookies, niet voor advertentiecookies
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.dataLayer.push({ taal: document.documentElement.lang || 'nl', paginatype: paginatype() });
    (function (w, d, s, l, i) {
      w[l] = w[l] || [];
      w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      var f = d.getElementsByTagName(s)[0],
        j = d.createElement(s),
        dl = l !== 'dataLayer' ? '&l=' + l : '';
      j.async = true;
      j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
      f.parentNode.insertBefore(j, f);
    })(window, document, 'script', 'dataLayer', 'GTM-TQMBKC68');
  }

  function showBanner() {
    var style = document.createElement('style');
    style.textContent =
      '#oliva-cookie{position:fixed;left:16px;bottom:16px;width:min(540px,calc(100% - 32px));display:flex;align-items:center;gap:14px;background:#14261C;color:#EDF5E1;padding:10px 12px 10px 16px;z-index:9999;border:1px solid rgba(237,245,225,.22);}' +
      '#oliva-cookie p{margin:0;flex:1;font-family:Lato,sans-serif;font-size:.8125rem;line-height:1.4;color:#EDF5E1;}' +
      '#oliva-cookie a{color:#EDF5E1;text-decoration:underline;text-underline-offset:2px;}' +
      '.oliva-cookie-btns{display:flex;gap:6px;flex-shrink:0;}' +
      '.oliva-cookie-btns button{font-family:Lato,sans-serif;font-size:.8125rem;font-weight:700;padding:7px 11px;cursor:pointer;border-radius:0;white-space:nowrap;}' +
      '.oliva-btn-accept{background:#EDF5E1;color:#14261C;border:1px solid #EDF5E1;}' +
      '.oliva-btn-accept:hover{background:#fff;}' +
      '.oliva-btn-decline{background:transparent;color:#EDF5E1;border:1px solid rgba(237,245,225,.5);}' +
      '.oliva-btn-decline:hover{border-color:#EDF5E1;}' +
      '#oliva-cookie button:focus-visible{outline:2px solid #5D951A;outline-offset:2px;}' +
      '@media (max-width:560px){#oliva-cookie{left:8px;bottom:8px;width:calc(100% - 16px);flex-wrap:wrap;gap:8px;padding:10px 12px;}#oliva-cookie p{flex-basis:100%;}.oliva-cookie-btns{width:100%;}.oliva-cookie-btns button{flex:1;}}';
    document.head.appendChild(style);

    var banner = document.createElement('div');
    banner.id = 'oliva-cookie';
    banner.setAttribute('role', 'region');
    var T = {
      nl: ['We gebruiken analytische cookies om de site te verbeteren. Meer in ons', '/privacy.html', 'privacybeleid', 'Akkoord', 'Alleen noodzakelijk'],
      en: ['We use analytics cookies to improve the site. More in our', '/en/privacy.html', 'privacy policy', 'Accept', 'Necessary only'],
      de: ['Wir verwenden Analyse-Cookies, um die Website zu verbessern. Mehr in unserer', '/de/privacy.html', 'Datenschutzerklärung', 'Akzeptieren', 'Nur notwendige'],
      fr: ['Nous utilisons des cookies analytiques pour améliorer le site. Plus d’informations dans notre', '/fr/privacy.html', 'politique de confidentialité', 'Accepter', 'Nécessaires uniquement'],
      fi: ['Käytämme analytiikkaevästeitä sivuston parantamiseen. Lisätietoja', '/fi/privacy.html', 'tietosuojaselosteessa', 'Hyväksy', 'Vain välttämättömät']
    }[document.documentElement.lang] || null;
    if (!T) T = ['We gebruiken analytische cookies om de site te verbeteren. Meer in ons', '/privacy.html', 'privacybeleid', 'Akkoord', 'Alleen noodzakelijk'];
    banner.setAttribute('aria-label', 'Cookies');
    banner.innerHTML =
      '<p>' + T[0] + ' <a href="' + T[1] + '">' + T[2] + '</a>.</p>' +
      '<div class="oliva-cookie-btns">' +
      '<button type="button" class="oliva-btn-accept">' + T[3] + '</button>' +
      '<button type="button" class="oliva-btn-decline">' + T[4] + '</button>' +
      '</div>';
    document.body.appendChild(banner);

    banner.querySelector('.oliva-btn-accept').addEventListener('click', function () {
      localStorage.setItem(KEY, 'accepted');
      banner.remove();
      loadTracking();
    });
    banner.querySelector('.oliva-btn-decline').addEventListener('click', function () {
      localStorage.setItem(KEY, 'declined');
      banner.remove();
    });
  }

  var consent = localStorage.getItem(KEY);
  if (consent === 'accepted') {
    loadTracking();
  } else if (!consent) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', showBanner);
    } else {
      showBanner();
    }
  }
})();
