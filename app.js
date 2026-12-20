/* Framework-free interactions. The HTML remains readable without JavaScript. */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const app = document.getElementById('app');
  const content = window.ELWGAR_CONTENT;
  const messages = window.ELWGAR_MESSAGES;
  const storage = (store, action, key, value) => {
    try { return window[store][action](key, value); } catch { return null; }
  };
  let lang = storage('localStorage', 'getItem', 'elwgar-lang') === 'en' ? 'en' : 'pl';
  let consent = storage('localStorage', 'getItem', 'elwgar-consent');

  function setNav(open) {
    const nav = document.getElementById('site-nav');
    const toggle = app.querySelector('.nav-toggle');
    const header = app.querySelector('.header-blend');
    if (nav) nav.classList.toggle('is-open', open);
    if (toggle) toggle.setAttribute('aria-expanded', String(open));
    if (header) header.classList.toggle('nav-open', open);
  }

  // Applies window.ELWGAR_CONFIG (Google Drive links + optional thumbnails)
  // to the portfolio tiles. Runs after every render, including language
  // switches, because updatePage() replaces the whole markup.
  function hydratePortfolio() {
    const config = window.ELWGAR_CONFIG;
    if (!config) return;
    const label = messages[lang].portfolio.visitDrive;
    const links = config.driveLinks || [];
    const photos = config.drivePhotos || [];
    app.querySelectorAll('[data-drive-cta]').forEach((anchor, index) => {
      const link = links[index];
      if (link) {
        anchor.href = link;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.textContent = label;
      }
      const photo = photos[index];
      const tile = anchor.closest('.tile');
      const media = tile && tile.querySelector('.tile-media');
      if (!photo || !photo.src || !media || media.querySelector('.tile-photo')) return;
      const img = document.createElement('img');
      img.className = 'tile-photo';
      img.src = photo.src;
      const alt = typeof photo.alt === 'string' ? photo.alt : photo.alt && photo.alt[lang];
      img.alt = alt || '';
      img.width = 1200;
      img.height = 900;
      img.loading = 'lazy';
      img.decoding = 'async';
      media.append(img);
      const letterBox = media.firstElementChild;
      if (letterBox) letterBox.hidden = true;
    });
  }

  function updatePage(nextLang, replace = true) {
    lang = nextLang === 'en' ? 'en' : 'pl';
    if (replace && typeof content[lang] === 'string') app.innerHTML = content[lang];
    document.documentElement.lang = lang;
    document.title = messages[lang].meta.title;
    document.querySelector('meta[name="description"]').content = messages[lang].meta.description;
    app.querySelectorAll('[aria-label="Language / Język"] button').forEach(button => {
      button.dataset.lang = button.textContent.trim().toLowerCase();
    });
    const banner = app.querySelector('[role="dialog"]');
    banner.hidden = consent === 'accepted' || consent === 'declined';
    banner.querySelectorAll('button').forEach((button, index) => {
      button.dataset.consent = index === 0 ? 'accepted' : 'declined';
    });
    hydratePortfolio();
  }

  async function logVisit() {
    if (consent !== 'accepted' || storage('sessionStorage', 'getItem', 'elwgar-visit-logged')) return;
    storage('sessionStorage', 'setItem', 'elwgar-visit-logged', '1');
    try {
      const response = await fetch('./api/visit', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({consent: true, path: location.pathname, lang}) });
      if (!response.ok) throw new Error('Visit not logged');
    } catch { storage('sessionStorage', 'removeItem', 'elwgar-visit-logged'); }
  }

  app.addEventListener('click', event => {
    if (event.target.closest('.site-nav a')) setNav(false);
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.lang) {
      if (button.dataset.lang === lang) return;
      updatePage(button.dataset.lang);
      storage('localStorage', 'setItem', 'elwgar-lang', lang);
      const target = app.querySelector(`[data-lang="${lang}"]`);
      if (target) target.focus({ preventScroll: true });
    } else if (button.dataset.consent) {
      consent = button.dataset.consent;
      storage('localStorage', 'setItem', 'elwgar-consent', consent);
      app.querySelector('[role="dialog"]').hidden = true;
      logVisit();
    } else if (button.classList.contains('nav-toggle')) {
      const nav = document.getElementById('site-nav');
      setNav(!!nav && !nav.classList.contains('is-open'));
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setNav(false);
  });

  updatePage(lang, lang !== 'pl');
  logVisit();
})();
