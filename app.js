/* Framework-free interactions. The HTML remains readable without JavaScript.
   The whole page is rendered from the structured dictionary in translations.js
   (window.ELWGAR_MESSAGES) — edit the copy there and it shows up on refresh. */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const app = document.getElementById('app');
  const messages = window.ELWGAR_MESSAGES || {};
  const config = window.ELWGAR_CONFIG || { driveLinks: [], drivePhotos: [] };
  const storage = (store, action, key, value) => {
    try { return window[store][action](key, value); } catch { return null; }
  };
  let lang = storage('localStorage', 'getItem', 'elwgar-lang') === 'en' ? 'en' : 'pl';
  let consent = storage('localStorage', 'getItem', 'elwgar-consent');

  // ---------------- page renderer ----------------
  // HTML-escape for text content (apostrophes stay raw).
  const esc = value => String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // HTML-escape for double-quoted attribute values.
  const escAttr = value => esc(value).replace(/"/g, '&quot;');

  const BRAND_BADGE = '<span class="">ELWGAR<sup class="ml-0.5 align-super text-[0.55em] font-medium">™</sup></span>';

  // Structural bits shared by both languages.
  const SOCIALS = ['Instagram', 'Behance', 'LinkedIn'];
  const NAV_LINKS = [['#uslugi', 'services'], ['#portfolio', 'portfolio'], ['#studio', 'studio'], ['#kontakt', 'contact']];
  const FOOTER_NAV_LABELS = ['services', 'portfolio', 'studio', 'contact'];

  // Decorative tile media patterns (letter swapped in). Decorative only —
  // copy comes from the dictionary, never from these patterns.
  const TILE_MEDIA = [
    l => `<div class="tile-media aspect-[4/3] overflow-hidden bg-black"><div class="flex h-full w-full items-center justify-center bg-black"><span aria-hidden="true" class="tile-grow select-none font-black leading-none tracking-tighter text-[22vw] text-white md:text-[10rem]">${l}</span></div></div>`,
    l => `<div class="tile-media aspect-[4/3] overflow-hidden bg-black"><div class="flex h-full w-full items-center justify-center bg-white"><span aria-hidden="true" class="tile-grow select-none font-black leading-none tracking-tighter text-[22vw] text-black md:text-[10rem]">${l}</span></div></div>`,
    l => `<div class="tile-media aspect-[4/3] overflow-hidden bg-black"><div class="relative flex h-full w-full items-center justify-center overflow-hidden bg-black"><div aria-hidden="true" class="absolute inset-0" style="background:repeating-linear-gradient(90deg, transparent 0 18px, rgba(255,255,255,0.25) 18px 20px)"></div><span aria-hidden="true" class="tile-grow select-none font-black leading-none tracking-tighter text-[22vw] text-white md:text-[10rem]">${l}</span></div></div>`,
    l => `<div class="tile-media aspect-[4/3] overflow-hidden bg-black"><div class="relative flex h-full w-full items-center justify-center overflow-hidden bg-white"><div aria-hidden="true" class="absolute inset-0" style="background:linear-gradient(rgba(0,0,0,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.14) 1px, transparent 1px);background-size:32px 32px"></div><span aria-hidden="true" class="tile-grow select-none font-black leading-none tracking-tighter text-[22vw] text-black md:text-[10rem]">${l}</span></div></div>`,
    l => `<div class="tile-media aspect-[4/3] overflow-hidden bg-black"><div class="flex h-full w-full items-center justify-center bg-white"><div class="flex h-3/5 w-3/5 items-center justify-center border-2 border-black"><span aria-hidden="true" class="tile-grow select-none font-black leading-none tracking-tighter text-[16vw] text-black md:text-[8rem]">${l}</span></div></div></div>`,
    l => `<div class="tile-media aspect-[4/3] overflow-hidden bg-black"><div class="flex h-full w-full items-center justify-center bg-white"><span aria-hidden="true" class="tile-grow select-none font-black leading-none tracking-tighter text-outline text-[22vw] text-black md:text-[10rem]">${l}</span></div></div>`,
  ];

  function renderPage(m, currentLang) {
    const navLinks = NAV_LINKS.map(([href, key]) => `<a class="uppercase tracking-[0.2em] text-xs font-medium hover:opacity-50 transition-opacity" href="${href}">${esc(m.nav[key])}</a>`).join('');
    const footerNav = NAV_LINKS.map(([href, key]) => `<li><a class="hover:opacity-60" href="${href}">${esc(m.nav[key])}</a></li>`).join('');
    const sociales = SOCIALS.map(name => `<li><a class="inline-flex items-center gap-1 hover:opacity-60" href="#">${name} <span aria-hidden="true">↗</span></a></li>`).join('');

    const langButton = (label, active) => `<button type="button" class="px-2 py-1 text-xs font-mono uppercase transition-colors ${active ? 'bg-white text-black' : 'text-white hover:outline hover:outline-1 hover:outline-white'}" aria-pressed="${active}">${label}</button>`;
    const header = `<header class="header-blend fixed inset-x-0 top-0 z-50">
  <div class="flex items-center justify-between px-5 py-4 md:px-10">
    <a href="#start" class="flex items-center gap-3" aria-label="ELWGAR — start"><img src="./brand/logo_4.svg" alt="ELWGAR" width="900" height="900" class="h-9 w-9"/><span class="hidden text-sm font-extrabold uppercase tracking-[0.35em] sm:block">ELWGAR<sup class="ml-0.5 align-super text-[0.55em] font-medium">™</sup></span></a>
    <nav id="site-nav" class="site-nav">${navLinks}</nav>
    <div class="flex items-center gap-2">
      <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Menu"><span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span></button>
      <div class="lang-toggle flex items-center border border-white font-mono" role="group" aria-label="Language / Język">${langButton('PL', currentLang === 'pl')}<span class="h-4 w-px bg-white" aria-hidden="true"></span>${langButton('EN', currentLang === 'en')}</div>
    </div>
  </div>
</header>`;

    const heroMeta = [...m.hero.meta.map(item => `<li>${esc(item)}</li>`), '<li class="font-bold text-black">The Monochrome Company™</li>'].join('');
    const hero = `<section id="start" class="relative flex min-h-screen min-h-svh flex-col justify-between overflow-hidden px-5 pt-24 md:px-10 md:pt-28">
  <div class="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em]"><span class="inline-block h-3 w-3 bg-black" aria-hidden="true"></span><span>${esc(m.hero.kicker)}</span></div>
  <div class="relative my-10 flex-1">
    <h1 class="max-w-[14ch] text-[clamp(2.25rem,10vw,10rem)] font-black uppercase leading-[0.92] tracking-tight">${esc(m.hero.line1)}<br/><span class="text-outline">${esc(m.hero.line2)}</span><br/>${esc(m.hero.line3)}</h1>
    <img src="./brand/logo.svg" alt="" aria-hidden="true" width="900" height="900" decoding="async" class="absolute right-0 top-1/2 -translate-y-1/2 hero-logo"/>
  </div>
  <div class="flex flex-col gap-8 pb-8 md:flex-row md:items-end md:justify-between">
    <div class="max-w-md">
      <p class="text-lg leading-snug text-black/70">${esc(m.hero.sub)}</p>
      <div class="mt-6 flex flex-wrap gap-3">
        <a href="#portfolio" class="group inline-flex items-center gap-2 bg-black px-6 py-3 text-sm font-bold uppercase tracking-[0.15em] text-white transition-transform hover:-translate-y-0.5">${esc(m.hero.cta1)}<span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span></a>
        <a href="#kontakt" class="inline-flex items-center gap-2 border border-black px-6 py-3 text-sm font-bold uppercase tracking-[0.15em] transition-colors hover:bg-black hover:text-white">${esc(m.hero.cta2)}</a>
      </div>
    </div>
    <ul class="flex flex-wrap gap-x-6 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-black/60 md:flex-col md:items-end md:gap-1.5 md:flex-nowrap">${heroMeta}</ul>
  </div>
</section>`;

    const marqueeOne = item => {
      const shown = item.startsWith('ELWGAR') ? `${BRAND_BADGE} ${esc(item.slice('ELWGAR'.length).trimStart())}` : esc(item);
      return `<span class="flex items-center gap-8 text-2xl font-black uppercase tracking-tight md:text-4xl">${shown}<span class="inline-block h-3 w-3 bg-white" aria-hidden="true"></span></span>`;
    };
    const marquee = `<div class="overflow-hidden border-y-2 border-black bg-black py-4 text-white"><div class="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">${[...m.marquee, ...m.marquee].map(marqueeOne).join('')}</div></div>`;

    const servicesItems = m.services.items.map(item => {
      const tags = item.tags.map(tag => `<span class="border border-black/30 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors group-hover:border-white/40">${esc(tag)}</span>`).join('');
      return `<li class="group grid gap-4 border-b border-black/20 py-8 transition-colors duration-300 hover:bg-black hover:text-white md:grid-cols-[80px_1fr_auto] md:items-center md:gap-8 md:py-10"><span class="font-mono text-sm text-black/60 transition-colors group-hover:text-white/60 md:pl-2">/${esc(item.no)}</span><div class="max-w-2xl"><h3 class="text-2xl font-extrabold uppercase tracking-tight md:text-4xl">${esc(item.title)}</h3><p class="mt-2 leading-snug text-black/60 transition-colors group-hover:text-white/70 md:text-lg">${esc(item.desc)}</p></div><div class="flex flex-wrap gap-2 md:max-w-[220px] md:justify-end md:pr-2">${tags}</div></li>`;
    }).join('');
    const services = `<section id="uslugi" class="px-5 py-24 md:px-10 md:py-32">
  <div class="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
    <div>
      <p class="font-mono text-xs uppercase tracking-[0.3em] text-black/60">[ ${esc(m.services.label)} ]</p>
      <h2 class="mt-3 section-title font-black uppercase tracking-tight">${esc(m.services.title)}</h2>
    </div>
    <p class="font-mono text-xs uppercase tracking-[0.3em] text-black/60">${esc(m.services.items[0].no)} → ${esc(m.services.items[m.services.items.length - 1].no)}</p>
  </div>
  <ul class="border-t-2 border-black">${servicesItems}</ul>
</section>`;

    const tiles = m.portfolio.tiles.map((tile, index) => {
      const media = (TILE_MEDIA[index] || TILE_MEDIA[1])(esc(tile.letter));
      return `<li><article class="tile group block border border-black/15 hover:border-black">${media}<div class="flex items-center justify-between border-t border-black/15 px-4 py-3 group-hover:border-black"><div><h3 class="text-lg font-extrabold uppercase tracking-tight">${esc(tile.title)}</h3><p class="font-mono text-[11px] uppercase tracking-[0.15em] text-black/60">${esc(tile.sub)}</p></div></div><a href="#kontakt" data-drive-cta class="drive-cta">${esc(m.portfolio.visit)}</a></article></li>`;
    }).join('');
    const portfolio = `<section id="portfolio" class="px-5 py-24 md:px-10 md:py-32">
  <div class="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
    <div>
      <p class="font-mono text-xs uppercase tracking-[0.3em] text-black/60">[ ${esc(m.portfolio.label)} ]</p>
      <h2 class="mt-3 section-title font-black uppercase tracking-tight">${esc(m.portfolio.title)}</h2>
    </div>
    <p class="font-mono text-xs uppercase tracking-[0.3em] text-black/60">${String(m.portfolio.tiles.length).padStart(2, '0')} ↗</p>
  </div>
  <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${tiles}</ul>
  <p class="mt-8 font-mono text-[11px] uppercase tracking-[0.15em] text-black/60">${esc(m.portfolio.note)}</p>
</section>`;

    const stats = m.studio.stats.map(stat => `<div class="bg-black p-6"><dt class="sr-only">${esc(stat.v)}</dt><dd class="font-mono text-4xl font-medium tracking-tight">${esc(stat.k)}</dd><dd class="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">${esc(stat.v)}</dd></div>`).join('');
    const studio = `<section id="studio" class="border-y-2 border-black bg-black px-5 py-24 text-white md:px-10 md:py-32">
  <div class="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
    <div class="max-w-3xl">
      <p class="font-mono text-xs uppercase tracking-[0.3em] text-white/50">[ ${esc(m.studio.label)} ]</p>
      <h2 class="mt-3 text-4xl font-black uppercase leading-[1.02] tracking-tight md:text-6xl">${esc(m.studio.title)}</h2>
      <p class="mt-8 max-w-xl text-lg leading-snug text-white/70">${esc(m.studio.p1)}</p>
      <p class="mt-4 max-w-xl text-lg leading-snug text-white/70">${esc(m.studio.p2)}</p>
    </div>
    <div class="hidden shrink-0 lg:block"><img src="./brand/logo_vertical_white.svg" alt="ELWGAR" width="900" height="900" loading="lazy" decoding="async" class="w-44"/></div>
  </div>
  <dl class="mt-16 grid gap-px border border-white/25 bg-white/25 sm:grid-cols-3">${stats}</dl>
</section>`;

    const contact = `<section id="kontakt" class="px-5 py-24 md:px-10 md:py-32">
  <div class="max-w-2xl">
    <p class="font-mono text-xs uppercase tracking-[0.3em] text-black/60">[ ${esc(m.contact.label)} ]</p>
    <h2 class="mt-3 kontakt-title font-black uppercase tracking-tight">${esc(m.contact.title)}</h2>
    <p class="mt-6 max-w-md text-lg leading-snug text-black/60">${esc(m.contact.sub)}</p>
    <div class="mt-10">
      <p class="font-mono text-[11px] uppercase tracking-[0.25em] text-black/60">${esc(m.contact.direct)}</p>
      <a href="mailto:hello@elwgar.com" class="mt-2 inline-block text-2xl font-extrabold uppercase tracking-tight underline decoration-2 underline-offset-8 hover:opacity-60 md:text-3xl">hello@elwgar.com</a>
    </div>
  </div>
</section>`;

    const footer = `<footer class="border-t-2 border-black bg-black text-white">
  <div class="grid gap-12 px-5 py-16 md:grid-cols-[1fr_auto_auto_auto] md:gap-20 md:px-10">
    <div class="max-w-sm">
      <img src="./brand/logo_3.svg" alt="ELWGAR Visual Studio" width="900" height="900" loading="lazy" decoding="async" class="h-12"/>
      <p class="mt-3 font-mono text-[11px] uppercase tracking-[0.25em] text-white/80">The Monochrome Company™</p>
      <p class="mt-4 text-sm leading-snug text-white/60">${esc(m.footer.tag)}</p>
    </div>
    <nav aria-label="${escAttr(m.footer.nav)}">
      <h3 class="font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">${esc(m.footer.nav)}</h3>
      <ul class="mt-4 space-y-2 text-sm font-bold uppercase tracking-[0.1em]">${footerNav}</ul>
    </nav>
    <div>
      <h3 class="font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">${esc(m.footer.socials)}</h3>
      <ul class="mt-4 space-y-2 text-sm font-bold uppercase tracking-[0.1em]">${sociales}</ul>
    </div>
    <div>
      <h3 class="font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">${esc(m.contact.label)}</h3>
      <a href="mailto:hello@elwgar.com" class="mt-4 block text-sm font-bold uppercase tracking-[0.1em] hover:opacity-60">hello@elwgar.com</a>
    </div>
  </div>
  <div class="flex flex-col gap-2 border-t border-white/20 px-5 py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 md:flex-row md:items-center md:justify-between md:px-10">
    <span>© 2026 ${BRAND_BADGE} Visual Studio</span>
    <span>${esc(m.footer.rights)}</span>
    <span>PL / EN</span>
  </div>
</footer>`;

    const cookie = `<div role="dialog" aria-label="${escAttr(m.cookie.title)}" aria-live="polite" class="fixed inset-x-0 bottom-0 z-[60] border-t-2 border-white bg-black text-white">
  <div class="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-10" style="padding-bottom:calc(1.25rem + env(safe-area-inset-bottom))">
    <div class="max-w-2xl">
      <p class="font-mono text-[11px] uppercase tracking-[0.25em] text-white/60">[ ${esc(m.cookie.title)} ]</p>
      <p class="mt-1 text-sm leading-snug text-white/90">${esc(m.cookie.desc)}</p>
    </div>
    <div class="flex shrink-0 gap-3">
      <button type="button" class="flex-1 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] text-black transition-transform hover:-translate-y-0.5 md:flex-none md:py-2.5">${esc(m.cookie.accept)}</button>
      <button type="button" class="flex-1 border border-white px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] transition-colors hover:bg-white hover:text-black md:flex-none md:py-2.5">${esc(m.cookie.decline)}</button>
    </div>
  </div>
</div>`;

    return `${header}<main>${hero}${marquee}${services}${portfolio}${studio}${contact}</main>${footer}${cookie}`;
  }

  // ---------------- behavior ----------------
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

  function updatePage(nextLang) {
    lang = nextLang === 'en' ? 'en' : 'pl';
    const m = messages[lang];
    if (m) app.innerHTML = renderPage(m, lang);
    document.documentElement.lang = lang;
    document.title = m.meta.title;
    document.querySelector('meta[name="description"]').content = m.meta.description;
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
      const response = await fetch('./api/visit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ consent: true, path: location.pathname, lang }) });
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

  updatePage(lang);
  logVisit();
})();
