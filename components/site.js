// Cabecera, menú móvil, selector de idioma y pie de página de Macondo.
// Sin inicio de sesión: la web es informativa.
(function () {
  const INFO = {
    phone: '+48 600 212 533',
    phoneHref: 'tel:+48600212533',
    email: 'rezerwacjemacondo@gmail.com',
    instagram: 'macondo.restauracja',
    address: 'Krucza 6/14, Warszawa',
    maps: 'https://maps.app.goo.gl/SubxFp7CB7s8yKdz7',
  };
  window.MACONDO_INFO = INFO;

  const icon = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
  };
  window.MACONDO_ICONS = icon;

  const t = (k, fb) => {
    try {
      const v = window.i18n && window.i18n.t(k);
      return v && v !== k ? v : fb;
    } catch (e) { return fb; }
  };
  const lang = () => (window.i18n && window.i18n.getCurrentLanguage && window.i18n.getCurrentLanguage()) || 'es';

  function langButtons() {
    return ['es', 'en', 'pl'].map(l =>
      `<button type="button" data-lang="${l}" aria-pressed="${l === lang()}" lang="${l}">${l.toUpperCase()}</button>`
    ).join('');
  }

  function bindLang(root) {
    root.querySelectorAll('[data-lang]').forEach(b => {
      b.addEventListener('click', async () => {
        if (window.i18n) await window.i18n.changeLanguage(b.dataset.lang);
      });
    });
  }

  function syncLang() {
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang())));
  }

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      const page = this.getAttribute('page') || '';
      const cur = p => (p === page ? ' aria-current="page"' : '');
      this.innerHTML = `
        <a class="skip-link" href="#contenido" data-i18n="site.nav.skip">Saltar al contenido</a>
        <header class="site-header" id="site-header">
          <div class="bar">
            <a class="brand" href="/" aria-label="Macondo">
              <img src="img/emblema-verde.png" alt="" width="40" height="36">
              <span>Macondo</span>
            </a>
            <nav class="nav-links" aria-label="Principal">
              <a href="/menu"${cur('menu')} data-i18n="site.nav.menu">La carta</a>
              <a href="/events"${cur('week')} data-i18n="site.nav.week">Esta semana</a>
              <a href="/#visitanos" data-i18n="site.nav.visit">Visítanos</a>
            </nav>
            <div class="lang-switch" role="group" aria-label="Idioma">${langButtons()}</div>
            <a class="btn btn-primary header-cta" id="header-cta" href="${INFO.phoneHref}">${icon.phone}<span data-i18n="site.nav.call">Llamar</span></a>
            <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav">
              ${icon.menu}<span class="visually-hidden" data-i18n="site.nav.open">Abrir menú</span>
            </button>
          </div>
        </header>
        <div class="mobile-nav" id="mobile-nav" aria-hidden="true">
          <div class="top">
            <a class="brand" href="/"><img src="img/emblema-amarillo.png" alt="" width="40" height="36"><span>Macondo</span></a>
            <button class="close" type="button">${icon.close}<span class="visually-hidden" data-i18n="site.nav.close">Cerrar menú</span></button>
          </div>
          <ul>
            <li><a href="/" data-i18n="site.nav.home">Inicio</a></li>
            <li><a href="/menu" data-i18n="site.nav.menu">La carta</a></li>
            <li><a href="/events" data-i18n="site.nav.week">Esta semana</a></li>
            <li><a href="/#visitanos" data-i18n="site.nav.visit">Visítanos</a></li>
            <li class="hidden" data-reserve-link><a href="/#reservas" data-i18n="site.nav.reserve">Reservar</a></li>
          </ul>
          <div class="bottom">
            <a class="btn btn-yellow" href="${INFO.phoneHref}">${icon.phone}<span>${INFO.phone}</span></a>
            <div class="lang-switch" role="group" aria-label="Idioma">${langButtons()}</div>
          </div>
        </div>`;

      const header = this.querySelector('.site-header');
      const solid = this.hasAttribute('solid');
      const onScroll = () => header.classList.toggle('is-solid', solid || window.scrollY > 8);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });

      const nav = this.querySelector('.mobile-nav');
      const toggle = this.querySelector('.menu-toggle');
      const open = (v) => {
        nav.classList.toggle('is-open', v);
        nav.setAttribute('aria-hidden', String(!v));
        toggle.setAttribute('aria-expanded', String(v));
        document.body.style.overflow = v ? 'hidden' : '';
        if (v) nav.querySelector('.close').focus(); else toggle.focus();
      };
      toggle.addEventListener('click', () => open(true));
      nav.querySelector('.close').addEventListener('click', () => open(false));
      nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => open(false)));
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) open(false); });

      bindLang(this);
      window.addEventListener('languageChanged', () => { applyHere(this); syncLang(); });
      applyHere(this);

      // Si las reservas están activas, el botón principal pasa a "Reservar"
      window.addEventListener('macondo:config', (e) => {
        if (e.detail && e.detail.reservations_enabled) {
          const cta = this.querySelector('#header-cta');
          cta.href = '/#reservas';
          cta.innerHTML = '<span data-i18n="site.nav.reserve">Reservar</span>';
          this.querySelector('[data-reserve-link]')?.classList.remove('hidden');
          applyHere(this);
        }
      });
    }
  }

  class SiteFooter extends HTMLElement {
    connectedCallback() {
      const year = new Date().getFullYear();
      this.innerHTML = `
        <footer class="site-footer">
          <div class="wrap">
            <div class="cols">
              <div>
                <a class="brand" href="/"><img src="img/emblema-amarillo.png" alt="" width="44" height="40"><span>Macondo</span></a>
                <p style="margin-top:.6rem" data-i18n="site.footer.tagline">Restaurante y bar latino en Varsovia.</p>
              </div>
              <ul>
                <li><a href="/menu" data-i18n="site.nav.menu">La carta</a></li>
                <li><a href="/events" data-i18n="site.nav.week">Esta semana</a></li>
                <li><a href="/#visitanos" data-i18n="site.nav.visit">Visítanos</a></li>
              </ul>
              <ul>
                <li><a href="${INFO.phoneHref}">${INFO.phone}</a></li>
                <li><a href="mailto:${INFO.email}">${INFO.email}</a></li>
                <li><a href="https://www.instagram.com/${INFO.instagram}/" target="_blank" rel="noopener">@${INFO.instagram}</a></li>
              </ul>
              <div class="lang-switch" role="group" aria-label="Idioma">${langButtons()}</div>
            </div>
            <div class="legal">
              <span>© ${year} Macondo Bar Latino</span>
              <span data-i18n="site.footer.credit">Web hecha por Sebastian Aguilar</span>
            </div>
          </div>
        </footer>`;
      bindLang(this);
      applyHere(this);
      window.addEventListener('languageChanged', () => { applyHere(this); syncLang(); });
    }
  }

  function applyHere(root) {
    root.querySelectorAll('[data-i18n]').forEach(el => {
      const v = t(el.getAttribute('data-i18n'), null);
      if (v) el.textContent = v;
    });
  }

  customElements.define('site-header', SiteHeader);
  customElements.define('site-footer', SiteFooter);

  // Configuración pública (qué secciones están activas)
  window.loadMacondoConfig = async function () {
    const def = { reservations_enabled: false, menu_enabled: true, events_enabled: true };
    try {
      const r = await fetch('/.netlify/functions/site-config');
      const j = await r.json();
      const cfg = { ...def, ...(j && j.config) };
      window.dispatchEvent(new CustomEvent('macondo:config', { detail: cfg }));
      return cfg;
    } catch (e) {
      return def;
    }
  };
})();
