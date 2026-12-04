// <instagram-feed>: historias y publicaciones de @macondo.restauracja.
// Lee /api/instagram (el servidor guarda el permiso de Instagram).
(function () {
  const I = () => window.MACONDO_ICONS || {};
  const INFO = () => window.MACONDO_INFO || { instagram: 'macondo.restauracja' };
  const t = (k, fb) => {
    try { const v = window.i18n && window.i18n.t(k); return v && v !== k ? v : fb; } catch (e) { return fb; }
  };
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const VIDEO_ICON = '<svg class="kind" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const ARROW_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
  const ARROW_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>';

  function timeLabel(iso) {
    try {
      const lang = (window.i18n && window.i18n.getCurrentLanguage()) || 'es';
      const d = new Date(iso);
      return d.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' });
    } catch (e) { return ''; }
  }

  class InstagramFeed extends HTMLElement {
    async connectedCallback() {
      this.limit = Number(this.getAttribute('limit')) || 6;
      this.data = null;
      this.renderLoading();
      try {
        const r = await fetch('/api/instagram');
        this.data = await r.json();
      } catch (e) {
        this.data = { connected: false };
      }
      this.render();
      window.addEventListener('languageChanged', () => this.render());
    }

    profileUrl() { return `https://www.instagram.com/${INFO().instagram}/`; }

    renderLoading() {
      this.innerHTML = `<div class="posts" aria-busy="true">${'<div class="post"></div>'.repeat(3)}</div>`;
    }

    followBlock() {
      const ig = INFO().instagram;
      return `
        <div class="ig-follow">
          <a class="btn btn-yellow" href="${this.profileUrl()}" target="_blank" rel="noopener">${I().instagram || ''}<span>${esc(t('site.week.follow', 'Seguir en Instagram'))}</span></a>
          <span class="ig-handle">@${esc(ig)}</span>
        </div>`;
    }

    render() {
      const d = this.data || {};
      const stories = d.stories || [];
      const posts = (d.posts || []).slice(0, this.limit);

      if (!d.connected || (!stories.length && !posts.length)) {
        this.innerHTML = `
          <div class="ig-fallback">
            <div class="shots">
              <video src="img/fiesta-macondo.mp4" poster="img/fiesta-macondo-poster.jpg" muted loop playsinline autoplay preload="metadata" aria-hidden="true"></video>
              <img src="img/bar-macondo.jpg" alt="" loading="lazy" style="object-position: center 30%">
              <img src="img/vivo-2.jpg" alt="" loading="lazy">
            </div>
            <div>
              <p>${esc(t('site.week.fallback', 'Las noches de música, los conciertos y las novedades de la semana se anuncian en nuestro Instagram.'))}</p>
              ${this.followBlock()}
            </div>
          </div>`;
        const vid = this.querySelector('.shots video');
        if (vid) {
          vid.muted = true;
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { vid.removeAttribute('autoplay'); vid.pause(); }
          else vid.play().catch(() => {});
        }
        return;
      }

      const storiesHtml = stories.length ? `
        <h3 class="ig-subtitle">${esc(t('site.week.stories', 'Historias de hoy'))}</h3>
        <div class="stories" role="list">
          ${stories.map((s, i) => `
            <button class="story" type="button" role="listitem" data-i="${i}">
              <span class="ring"><img src="${esc(s.src || '')}" alt="" loading="lazy"></span>
              <span>${esc(timeLabel(s.time))}</span>
            </button>`).join('')}
        </div>` : '';

      const postsHtml = posts.length ? `
        <h3 class="ig-subtitle">${esc(t('site.week.posts', 'Últimas publicaciones'))}</h3>
        <div class="posts">
          ${posts.map(p => `
            <a class="post" href="${esc(p.link)}" target="_blank" rel="noopener" aria-label="${esc(p.caption || t('site.week.viewOnIg', 'Ver en Instagram'))}">
              <img src="${esc(p.src)}" alt="${esc(p.caption)}" loading="lazy">
              ${p.type === 'VIDEO' ? VIDEO_ICON : ''}
            </a>`).join('')}
        </div>` : '';

      this.innerHTML = storiesHtml + postsHtml + this.followBlock();
      this.querySelectorAll('.story').forEach(b => b.addEventListener('click', () => this.openViewer(Number(b.dataset.i))));
    }

    openViewer(start) {
      const stories = (this.data && this.data.stories) || [];
      if (!stories.length) return;
      let idx = start;
      let timer = null;
      const opener = document.activeElement;

      const v = document.createElement('div');
      v.className = 'story-viewer is-open';
      v.setAttribute('role', 'dialog');
      v.setAttribute('aria-modal', 'true');
      v.setAttribute('aria-label', t('site.week.stories', 'Historias de hoy'));
      v.innerHTML = `
        <div class="frame">
          <div class="progress">${stories.map(() => '<span><i></i></span>').join('')}</div>
          <div class="media"></div>
        </div>
        <button class="sv-close" type="button" aria-label="${esc(t('site.week.close', 'Cerrar'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        <button class="sv-prev" type="button" aria-label="${esc(t('site.week.prev', 'Anterior'))}">${ARROW_L}</button>
        <button class="sv-next" type="button" aria-label="${esc(t('site.week.next', 'Siguiente'))}">${ARROW_R}</button>
        <a class="btn btn-yellow sv-link" target="_blank" rel="noopener">${esc(t('site.week.viewOnIg', 'Ver en Instagram'))}</a>`;
      document.body.appendChild(v);
      document.body.style.overflow = 'hidden';

      const bars = v.querySelectorAll('.progress span');
      const media = v.querySelector('.media');
      const link = v.querySelector('.sv-link');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const close = () => {
        clearTimeout(timer);
        v.remove();
        document.body.style.overflow = '';
        document.removeEventListener('keydown', onKey);
        if (opener && opener.focus) opener.focus();
      };
      const show = (i) => {
        if (i < 0) i = 0;
        if (i >= stories.length) return close();
        idx = i;
        clearTimeout(timer);
        bars.forEach((b, j) => {
          b.classList.toggle('done', j < i);
          const bar = b.querySelector('i');
          bar.style.transition = 'none';
          bar.style.width = j < i ? '100%' : '0';
        });
        const s = stories[i];
        link.href = s.link || this.profileUrl();
        const dur = 6000;
        if (s.video) {
          media.innerHTML = `<video src="${esc(s.video)}" poster="${esc(s.src || '')}" playsinline autoplay ${reduce ? '' : ''} muted></video>`;
          const vid = media.querySelector('video');
          vid.addEventListener('ended', () => show(idx + 1));
          vid.addEventListener('loadedmetadata', () => animate((vid.duration || 6) * 1000));
        } else {
          media.innerHTML = `<img src="${esc(s.src)}" alt="">`;
          animate(dur);
          timer = setTimeout(() => show(idx + 1), dur);
        }
      };
      const animate = (ms) => {
        const bar = bars[idx].querySelector('i');
        requestAnimationFrame(() => {
          bar.style.transition = reduce ? 'none' : `width ${ms}ms linear`;
          bar.style.width = '100%';
        });
      };
      const onKey = (e) => {
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') show(idx + 1);
        if (e.key === 'ArrowLeft') show(idx - 1);
      };
      v.querySelector('.sv-close').addEventListener('click', close);
      v.querySelector('.sv-prev').addEventListener('click', () => show(idx - 1));
      v.querySelector('.sv-next').addEventListener('click', () => show(idx + 1));
      v.addEventListener('click', (e) => { if (e.target === v) close(); });
      document.addEventListener('keydown', onKey);
      show(start);
      v.querySelector('.sv-close').focus();
    }
  }

  customElements.define('instagram-feed', InstagramFeed);
})();
