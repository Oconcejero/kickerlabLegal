(function () {
  var STORAGE_KEY = 'kickerlab_cookie_consent_v1';

  function getSavedConsent() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (_err) {
      return null;
    }
  }

  function saveConsent(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (_err) {
      // Ignorar si el navegador bloquea localStorage
    }
  }

  function removeBanner() {
    var existing = document.getElementById('kl-cookie-banner');
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
  }

  function showBanner() {
    if (document.getElementById('kl-cookie-banner')) return;

    var banner = document.createElement('aside');
    banner.id = 'kl-cookie-banner';
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.setAttribute('aria-label', 'Preferencias de cookies');

    banner.innerHTML =
      '<div class="cookie-inner">' +
      '  <div class="cookie-copy">' +
      '    <strong>Cookies y privacidad</strong>' +
      '    <p>Utilizamos únicamente almacenamiento técnico necesario para recordar tus preferencias de navegación. Puedes aceptar solo las necesarias o aceptar todas. Más información en nuestra <a href="privacy.html#cookies">Política de Privacidad</a>.</p>' +
      '  </div>' +
      '  <div class="cookie-actions">' +
      '    <button type="button" class="cookie-btn cookie-btn-secondary" id="kl-cookie-necessary">Aceptar necesarias</button>' +
      '    <button type="button" class="cookie-btn cookie-btn-primary" id="kl-cookie-all">Aceptar todas</button>' +
      '  </div>' +
      '</div>';

    document.body.appendChild(banner);

    var btnNecessary = document.getElementById('kl-cookie-necessary');
    var btnAll = document.getElementById('kl-cookie-all');

    if (btnNecessary) {
      btnNecessary.addEventListener('click', function () {
        saveConsent('necessary');
        removeBanner();
      });
    }
    if (btnAll) {
      btnAll.addEventListener('click', function () {
        saveConsent('all');
        removeBanner();
      });
    }
  }

  function init() {
    if (!getSavedConsent()) {
      showBanner();
    }

    var triggers = document.querySelectorAll('[data-open-cookies]');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function (e) {
        e.preventDefault();
        showBanner();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
