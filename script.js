/* =====================================================================
   IRAKLI GIORGADZE — Monochrome portfolio
   script.js: gallery and view switcher, darkroom lightbox, colour mode,
   mobile menu and scrolling. Vanilla JavaScript, no dependencies.
   ===================================================================== */
(() => {
  'use strict';

  /* -------------------------------------------------------------------
     PLATES: the gallery, in exhibition order.

     To show your own photographs, put optimised WebP files in the
     images/ folder and point `src` at them, e.g. src: 'images/plate-01.webp'.
     Set `w` and `h` to the file's pixel size (any pair with the same ratio
     works). They reserve the exact space, so nothing is cropped and the
     page never jumps while images load.

     category: 'portraits' | 'documentary' | 'architecture' | 'fine-art'
     place:    short location for the caption under each plate
     credit:   marks a demo photograph from Unsplash; delete it for your own
  ------------------------------------------------------------------- */
  const PLATES = [
    {
      src: 'https://images.unsplash.com/photo-1495462911434-be47104d70fa', w: 400, h: 533,
      category: 'portraits', title: 'Woman in a Black Hat',
      place: 'Bentonville', location: 'Bentonville, United States',
      camera: 'Fujifilm GFX 50S', format: 'Medium format',
      alt: 'A woman in a wide-brimmed black hat, softly lit against a black background',
      credit: { name: 'Luke Braswell', url: 'https://unsplash.com/photos/woman-in-black-hat-8BxRYuPkzkU' },
    },
    {
      src: 'https://images.unsplash.com/photo-1481754100984-dbae571fe45b', w: 400, h: 267,
      category: 'documentary', title: 'Projector',
      place: 'Milan', location: 'Fondazione Prada, Milan',
      camera: 'Apple iPhone 6', format: 'Mobile',
      alt: 'A woman in a white perforated skirt walks across a sunlit concrete floor, her long shadow beside her',
      credit: { name: 'Martino Pietropoli', url: 'https://unsplash.com/photos/woman-walking-with-shadow-pirWeToS2mA' },
    },
    {
      src: 'https://images.unsplash.com/photo-1618317534476-6beaf05ca697', w: 400, h: 267,
      category: 'fine-art', title: 'Hand and Shadow',
      place: '', location: '',
      camera: 'Canon EOS 750D', format: 'APS-C',
      alt: 'An open hand resting palm-up on a pale surface, its long shadow stretched beside it',
      credit: { name: 'Umut Ozdemir', url: 'https://unsplash.com/photos/grayscale-photo-of-persons-hand-HpwaMD6cz3c' },
    },
    {
      src: 'https://images.unsplash.com/photo-1527576539890-dfa815648363', w: 400, h: 500,
      category: 'architecture', title: 'Axel Towers',
      place: 'Copenhagen', location: 'Axel Towers, Copenhagen',
      camera: 'Sony A7 II', format: '35mm',
      alt: 'The curved facade of Axel Towers seen from below against a bright sky',
      credit: { name: 'Joakim Nådell', url: 'https://unsplash.com/photos/axel-towers-architecture-in-copenhagen-K67sBVqLLuw' },
    },
    {
      src: 'https://images.unsplash.com/photo-1778405953873-413e3d5d8915', w: 400, h: 600,
      category: 'portraits', title: 'A Well-Lived Face',
      place: 'Zwelitsha', location: 'Zwelitsha, South Africa',
      camera: 'Canon EOS 60D', format: 'APS-C',
      alt: 'Close portrait of an older man with a grey beard, his face in hard sunlight against a dark background',
      credit: { name: 'Kyle Petzer', url: 'https://unsplash.com/photos/a-black-and-white-portrait-of-an-older-man-2lKN4bZQ45s' },
    },
    {
      src: 'https://images.unsplash.com/photo-1670753834083-60129bd8d771', w: 400, h: 567,
      category: 'architecture', title: 'Long Hallway',
      place: 'Patna', location: 'Patna, India',
      camera: 'Motorola moto g51', format: 'Mobile',
      alt: 'A long arched hallway with bars of light falling across the floor',
      credit: { name: 'Arif Zack', url: 'https://unsplash.com/photos/a-black-and-white-photo-of-a-long-hallway-oanrks9lIBU' },
    },
    {
      src: 'https://images.unsplash.com/photo-1506073828772-2f85239b6d2d', w: 400, h: 225,
      category: 'documentary', title: 'Urban Life',
      place: 'New York', location: 'New York, United States',
      camera: 'Fujifilm X-T2', format: 'APS-C',
      alt: 'Pedestrians crossing bands of hard sunlight and shadow on a city pavement',
      credit: { name: 'Zac Ong', url: 'https://unsplash.com/photos/grayscale-photo-of-people-on-white-pavement-lknu_oR_V3Q' },
    },
    {
      src: 'https://images.unsplash.com/photo-1609668627336-4fee026204f7', w: 400, h: 224,
      category: 'fine-art', title: 'Silhouette of a Tree',
      place: '', location: '',
      camera: 'Canon EOS 600D', format: 'APS-C',
      alt: 'A lone tree on a dark horizon beneath a wide, pale sky',
      credit: { name: 'Jan Huber', url: 'https://unsplash.com/photos/grayscale-photo-of-tree-on-field-tuM1XWeRzQc' },
    },
    {
      src: 'https://images.unsplash.com/photo-1518611540400-6b85a0704342', w: 400, h: 600,
      category: 'portraits', title: 'Por un destello de luz',
      place: 'San Diego', location: 'San Diego, Venezuela',
      camera: '', format: '',
      alt: 'A face half-lit by a narrow band of light in a dark room',
      credit: { name: 'Richard Jaimes', url: 'https://unsplash.com/photos/grayscale-photo-of-woman-s97-KYat9sA' },
    },
    {
      src: 'https://images.unsplash.com/photo-1608531078362-d1dcb855bc9f', w: 400, h: 267,
      category: 'architecture', title: 'High Rise',
      place: 'Zapopan', location: 'Zapopan, Mexico',
      camera: 'Canon EOS M6', format: 'APS-C',
      alt: 'The ribbed edge of a high-rise building cutting diagonally across a white sky',
      credit: { name: 'Alejandro Barba', url: 'https://unsplash.com/photos/black-and-white-high-rise-building-3d66NdTLIEY' },
    },
    {
      src: 'https://images.unsplash.com/photo-1429292394373-ddbcc6bb7468', w: 400, h: 600,
      category: 'documentary', title: 'Woman in the City',
      place: 'Chicago', location: 'Chicago, United States',
      camera: 'Sony A6000', format: 'APS-C',
      alt: 'A woman walking down a city street between tall buildings, backlit by low sun',
      credit: { name: 'Molly Porter', url: 'https://unsplash.com/photos/grayscale-photo-of-woman-walking-on-road-K7oqWgDJQ6E' },
    },
    {
      src: 'https://images.unsplash.com/photo-1662065018811-9e8891f408ba', w: 400, h: 711,
      category: 'fine-art', title: 'Lines',
      place: 'Jamaica', location: 'Jamaica',
      camera: 'Panasonic Lumix G7', format: 'Micro Four Thirds',
      alt: 'The dark, curving leaflets of a palm frond in silhouette against a pale sky',
      credit: { name: 'SAINT ATELIER', url: 'https://unsplash.com/photos/a-close-up-of-a-black-and-white-striped-wall-CEq3z6do4cM' },
    },
  ];

  const CATEGORY_LABELS = { all: 'All plates', portraits: 'Portraits', documentary: 'Documentary', architecture: 'Architecture', 'fine-art': 'Fine Art' };
  const GALLERY_WIDTHS = [480, 720, 960, 1280, 1600, 2000];
  const LIGHTBOX_WIDTHS = [1080, 1600, 2200, 3000];

  /* ---------- Helpers ---------- */
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, '0');
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ratio = (p) => p.h / p.w;
  const isLandscape = (p) => ratio(p) < 0.9;

  /* Unsplash demo images are resized by their CDN; local files are used as they are. */
  const isUnsplash = (src) => /^https:\/\/images\.unsplash\.com\//.test(src);
  const imageURL = (src, w) => (isUnsplash(src) ? `${src}?auto=format&fit=max&q=80&w=${w}` : src);
  const imageSrcset = (src, widths) => (isUnsplash(src) ? widths.map((w) => `${imageURL(src, w)} ${w}w`).join(', ') : '');

  function markLoaded(img) {
    const done = () => { img.dataset.loaded = 'true'; };
    if (img.complete && img.naturalWidth) done();
    else {
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    }
  }

  /* The house curve, cubic-bezier(0.16, 1, 0.3, 1), solved for scripted scrolling. */
  function cubicBezier(x1, y1, x2, y2) {
    const bez = (a, b, t) => 3 * a * t * (1 - t) * (1 - t) + 3 * b * t * t * (1 - t) + t * t * t;
    return (x) => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let lo = 0, hi = 1, t = x;
      for (let i = 0; i < 24; i++) {
        const v = bez(x1, x2, t);
        if (Math.abs(v - x) < 1e-5) break;
        if (v < x) lo = t; else hi = t;
        t = (lo + hi) / 2;
      }
      return bez(y1, y2, t);
    };
  }
  const houseEase = cubicBezier(0.16, 1, 0.3, 1);

  let scrollFrame = 0;
  function smoothScrollTo(y) {
    cancelAnimationFrame(scrollFrame);
    const start = window.scrollY;
    const distance = y - start;
    if (reduceMotion.matches || Math.abs(distance) < 2) { window.scrollTo(0, y); return; }
    const duration = Math.min(1700, 800 + Math.abs(distance) * 0.18);
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      window.scrollTo(0, start + distance * houseEase(t));
      if (t < 1) scrollFrame = requestAnimationFrame(tick);
    };
    scrollFrame = requestAnimationFrame(tick);
  }
  ['wheel', 'touchstart'].forEach((type) => window.addEventListener(type, () => cancelAnimationFrame(scrollFrame), { passive: true }));

  let locks = 0;
  function lockScroll(on) {
    locks = Math.max(0, locks + (on ? 1 : -1));
    root.toggleAttribute('data-locked', locks > 0);
  }

  function trapTab(event, container) {
    const focusables = $$('a[href], button:not([disabled])', container).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  /* ---------- Page readiness and hero reveal ---------- */
  function pageReady() {
    const probe = $('[data-tw-probe]');
    const tailwind = new Promise((resolve) => {
      const t0 = performance.now();
      const check = () => {
        if (!probe || getComputedStyle(probe).display === 'flex' || performance.now() - t0 > 1800) resolve();
        else requestAnimationFrame(check);
      };
      check();
    });
    const faces = ['300 1em "Cormorant Garamond"', 'italic 300 1em "Cormorant Garamond"', '400 1em Inter', '400 1em "JetBrains Mono"'];
    const fonts = document.fonts && document.fonts.load
      ? Promise.race([Promise.all(faces.map((f) => document.fonts.load(f))).catch(() => {}), wait(1400)])
      : Promise.resolve();
    return Promise.all([tailwind, fonts]);
  }

  $$('img[data-fade]').forEach(markLoaded);

  pageReady().then(() => {
    root.classList.add('is-ready');
    const hero = $('.hero');
    if (!hero) return;
    const img = $('.hero-frame img', hero);
    const loaded = img && !(img.complete && img.naturalWidth)
      ? new Promise((resolve) => { img.addEventListener('load', resolve, { once: true }); img.addEventListener('error', resolve, { once: true }); })
      : Promise.resolve();
    Promise.race([loaded, wait(1500)]).then(() => requestAnimationFrame(() => { hero.dataset.revealed = 'true'; }));
  });

  /* ---------- Header ---------- */
  const header = $('.site-header');
  let headerTick = false;
  const updateHeader = () => {
    headerTick = false;
    const scrolled = window.scrollY > 8 ? 'true' : 'false';
    if (header && header.dataset.scrolled !== scrolled) header.dataset.scrolled = scrolled;
  };
  window.addEventListener('scroll', () => {
    if (!headerTick) { headerTick = true; requestAnimationFrame(updateHeader); }
  }, { passive: true });
  updateHeader();

  /* ---------- Colour mode: DARK / LIGHT ---------- */
  const themeColor = $('meta[name="theme-color"]');
  let modeTimer = 0;
  function setMode(mode, persist) {
    if (persist && !reduceMotion.matches) {
      root.setAttribute('data-mode-anim', '');
      clearTimeout(modeTimer);
      modeTimer = setTimeout(() => root.removeAttribute('data-mode-anim'), 800);
    }
    root.dataset.mode = mode;
    if (persist) { try { localStorage.setItem('ig-mode', mode); } catch (e) { /* private mode */ } }
    if (themeColor) themeColor.setAttribute('content', mode === 'light' ? '#F7F6F2' : '#080808');
    $$('[data-set-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setMode === mode)));
  }
  $$('[data-set-mode]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.setMode !== root.dataset.mode) setMode(b.dataset.setMode, true);
  }));
  setMode(root.dataset.mode === 'light' ? 'light' : 'dark', false);

  /* ---------- Mobile overlay menu ---------- */
  const menu = $('#menu');
  const menuButton = $('[data-menu-open]');
  let menuReturn = null;
  let menuTimer = 0;

  function openMenu() {
    if (!menu || !menu.hidden) return;
    clearTimeout(menuTimer);
    menuReturn = document.activeElement;
    menu.hidden = false;
    lockScroll(true);
    menuButton.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => requestAnimationFrame(() => { menu.dataset.open = 'true'; }));
    const close = $('[data-menu-close]', menu);
    if (close) close.focus({ preventScroll: true });
  }
  function closeMenu(returnFocus = true) {
    if (!menu || menu.hidden) return;
    menu.dataset.open = 'false';
    menuButton.setAttribute('aria-expanded', 'false');
    lockScroll(false);
    menuTimer = setTimeout(() => { if (menu.dataset.open === 'false') menu.hidden = true; }, reduceMotion.matches ? 0 : 620);
    if (returnFocus && menuReturn) menuReturn.focus({ preventScroll: true });
  }
  if (menuButton) menuButton.addEventListener('click', openMenu);
  $$('[data-menu-close]').forEach((b) => b.addEventListener('click', () => closeMenu()));
  window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => { if (e.matches) closeMenu(false); });

  /* ---------- In-page links: eased scrolling ---------- */
  $$('[data-scroll-link]').forEach((link) => link.addEventListener('click', (event) => {
    const hash = link.getAttribute('href');
    if (!hash || hash.charAt(0) !== '#') return;
    const target = hash === '#top' ? null : document.querySelector(hash);
    if (hash !== '#top' && !target) return;
    event.preventDefault();
    if (link.hasAttribute('data-menu-link')) closeMenu(false);
    /* land just above the section's content rather than at the top of its padding */
    const offset = header ? header.offsetHeight : 0;
    const inset = target ? Math.max(0, (parseFloat(getComputedStyle(target).paddingTop) || 0) - 48) : 0;
    const y = target ? target.getBoundingClientRect().top + window.scrollY - offset + inset : 0;
    smoothScrollTo(Math.max(0, y));
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  }));

  /* Current section in the navigation */
  const navLinks = $$('.nav-link[href^="#"]');
  const watched = [$('.hero'), $('#works'), $('#about')].filter(Boolean);
  if ('IntersectionObserver' in window && watched.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id ? `#${entry.target.id}` : '';
        navLinks.forEach((l) => {
          if (l.getAttribute('href') === id) l.setAttribute('aria-current', 'true');
          else l.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    watched.forEach((section) => sectionObserver.observe(section));
  }

  /* ---------- Gallery ---------- */
  const gallery = $('#gallery');
  const plates = PLATES.map((p, i) => ({ ...p, no: pad(i + 1) }));
  const state = { view: 'exhibition', filter: 'all' };

  const strip = document.createElement('p');
  strip.className = 'sheet-strip';
  strip.setAttribute('aria-hidden', 'true');

  function buildPlate(p) {
    const fig = document.createElement('figure');
    fig.className = 'plate';
    fig.style.setProperty('--ar', `${p.w} / ${p.h}`);
    const set = imageSrcset(p.src, GALLERY_WIDTHS);
    fig.innerHTML =
      `<button type="button" class="plate-hit group" aria-label="View plate ${p.no}: ${esc(p.title)}">` +
        '<span class="plate-frame">' +
          '<img class="transition-[scale,opacity] duration-700 ease-gallery group-hover:scale-[1.02] group-focus-visible:scale-[1.02]"' +
            ` src="${esc(imageURL(p.src, 960))}"${set ? ` srcset="${esc(set)}"` : ''} sizes="50vw"` +
            ` width="${p.w}" height="${p.h}" alt="${esc(p.alt)}" loading="lazy" decoding="async">` +
        '</span>' +
      '</button>' +
      '<figcaption class="plate-cap">' +
        `<span class="plate-no">${p.no}</span>` +
        `<span class="plate-title">${esc(p.title)}</span>` +
        (p.place ? `<span class="plate-place">${esc(p.place)}</span>` : '') +
        `<span class="plate-edge" aria-hidden="true">▸ ${p.no}A</span>` +
      '</figcaption>';
    p.el = fig;
    p.img = $('img', fig);
    p.button = $('button', fig);
    markLoaded(p.img);
    p.button.addEventListener('click', () => openLightbox(p));
  }

  const visiblePlates = () => (state.filter === 'all' ? plates : plates.filter((p) => p.category === state.filter));

  /* Exhibition: plates pair up into spreads on a 12-column grid. Each spread
     alternates which side carries the larger print, and the shorter print
     drops towards the middle of its partner, so no two spreads look alike. */
  const spanFor = (p, major) => (isLandscape(p) ? (major ? 7 : 5) : (major ? 5 : 4));

  function placePlate(p, col, span, off) {
    p.el.style.setProperty('--col', col);
    p.el.style.setProperty('--span', span);
    p.el.style.setProperty('--off', off.toFixed(2));
    p.img.sizes = `(min-width: 1440px) ${Math.round((span / 12) * 1312)}px, (min-width: 900px) ${Math.round((span / 12) * 92)}vw, ${isLandscape(p) ? 100 : 80}vw`;
  }

  function layoutExhibition(list) {
    for (let r = 0; r * 2 < list.length; r++) {
      const a = list[r * 2];
      const b = list[r * 2 + 1];
      const odd = r % 2 === 1;
      if (!b) {
        const span = spanFor(a, true);
        placePlate(a, odd ? 12 - span : 2, span, 0);
        continue;
      }
      let sa = spanFor(a, !odd);
      let sb = spanFor(b, odd);
      if (sa + sb > 11) { if (odd) sb -= 1; else sa -= 1; }
      const free = 12 - sa - sb;
      const colA = odd && free >= 2 ? 2 : 1;
      const colB = 13 - sb - (odd && free >= 3 ? 1 : 0);
      const ha = sa * ratio(a);
      const hb = sb * ratio(b);
      const drop = Math.min(3.2, Math.max(0.9, Math.abs(ha - hb) * 0.5));
      let offA = 0;
      let offB = 0;
      if (Math.abs(ha - hb) < 0.4) { if (odd) offA = 0.9; else offB = 0.9; }
      else if (ha < hb) offA = drop;
      else offB = drop;
      placePlate(a, colA, sa, offA);
      placePlate(b, colB, sb, offB);
    }
    /* phones and tablets: one column, portrait prints alternate left and right */
    let portraits = 0;
    list.forEach((p) => {
      const portrait = !isLandscape(p);
      p.el.style.setProperty('--mw', portrait ? '78%' : '100%');
      p.el.style.setProperty('--mj', portrait && portraits++ % 2 === 1 ? 'end' : 'start');
    });
  }

  function layoutSheet(list) {
    list.forEach((p) => { p.img.sizes = '(min-width: 900px) 22vw, (min-width: 600px) 30vw, 46vw'; });
  }

  function render() {
    const list = visiblePlates();
    gallery.dataset.view = state.view;
    if (state.view === 'exhibition') layoutExhibition(list);
    else layoutSheet(list);
    strip.innerHTML = `<span>Roll 01 — ${pad(list.length)} frames</span><span>${esc(CATEGORY_LABELS[state.filter] || '')}</span>`;
    gallery.replaceChildren(strip, ...list.map((p) => p.el));
  }

  function syncControls() {
    $$('[data-view-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.viewBtn === state.view)));
    $$('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === state.filter)));
  }

  let renderTimer = 0;
  function update(next) {
    if (Object.keys(next).every((k) => state[k] === next[k])) return;
    Object.assign(state, next);
    syncControls();
    clearTimeout(renderTimer);
    if (reduceMotion.matches) { render(); return; }
    gallery.dataset.busy = 'true';
    renderTimer = setTimeout(() => {
      render();
      requestAnimationFrame(() => requestAnimationFrame(() => { gallery.dataset.busy = 'false'; }));
    }, 420);
  }

  if (gallery) {
    plates.forEach(buildPlate);
    $$('[data-count-for]').forEach((el) => {
      const c = el.dataset.countFor;
      el.textContent = pad(c === 'all' ? plates.length : plates.filter((p) => p.category === c).length);
    });
    $$('[data-plate-count]').forEach((el) => { el.textContent = String(plates.length); });
    $$('[data-view-btn]').forEach((b) => b.addEventListener('click', () => update({ view: b.dataset.viewBtn })));
    $$('[data-filter]').forEach((b) => b.addEventListener('click', () => update({ filter: b.dataset.filter })));
    syncControls();
    render();
  }

  /* ---------- Darkroom lightbox ---------- */
  const lb = {
    el: $('#lightbox'),
    img: $('#lb-img'),
    stage: $('[data-lb-stage]'),
    plate: $('#lb-plate'),
    index: $('#lb-index'),
    total: $('#lb-total'),
    title: $('#lb-title'),
    details: $('#lb-details'),
    credit: $('#lb-credit'),
    list: [],
    i: 0,
    token: 0,
    open: false,
    returnTo: null,
    timer: 0,
  };

  function lightboxSizes(p) {
    const r = lb.stage.getBoundingClientRect();
    const w = r.width || window.innerWidth;
    const h = r.height || window.innerHeight * 0.7;
    return `${Math.ceil(Math.min(w, (h * p.w) / p.h))}px`;
  }

  function preload(p) {
    const im = new Image();
    const set = imageSrcset(p.src, LIGHTBOX_WIDTHS);
    if (set) { im.srcset = set; im.sizes = lightboxSizes(p); }
    im.src = imageURL(p.src, 1600);
    return im;
  }

  function show(i, dir) {
    const p = lb.list[i];
    if (!p) return;
    lb.i = i;
    const token = ++lb.token;

    lb.plate.textContent = `Plate ${p.no}${p.format ? ` — ${p.format}` : ''}`;
    lb.index.textContent = pad(i + 1);
    lb.total.textContent = pad(lb.list.length);
    lb.title.textContent = p.title;
    lb.details.textContent = [p.location, p.camera].filter(Boolean).join('  ·  ');
    lb.credit.replaceChildren();
    if (p.credit) {
      const a = document.createElement('a');
      a.href = p.credit.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = `Courtesy ${p.credit.name} / Unsplash ↗`;
      lb.credit.append(a);
    }

    /* the current print slides out, the next one is decoded off-screen, then fades in */
    lb.img.style.setProperty('--dir', String(-dir));
    lb.img.dataset.in = 'false';
    const next = preload(p);
    const decoded = next.decode ? next.decode().catch(() => {}) : new Promise((resolve) => { next.onload = next.onerror = resolve; });
    Promise.all([decoded, wait(dir && !reduceMotion.matches ? 280 : 0)]).then(() => {
      if (token !== lb.token || !lb.open) return;
      lb.img.style.transition = 'none';
      lb.img.style.setProperty('--dir', String(dir));
      if (next.srcset) { lb.img.srcset = next.srcset; lb.img.sizes = next.sizes; } else lb.img.removeAttribute('srcset');
      lb.img.src = next.src;
      lb.img.alt = p.alt;
      void lb.img.offsetWidth;
      lb.img.style.transition = '';
      requestAnimationFrame(() => { if (token === lb.token) lb.img.dataset.in = 'true'; });
    });

    if (lb.list.length > 1) {
      preload(lb.list[(i + 1) % lb.list.length]);
      preload(lb.list[(i - 1 + lb.list.length) % lb.list.length]);
    }
  }

  function openLightbox(p) {
    if (!lb.el) return;
    clearTimeout(lb.timer);
    lb.list = visiblePlates();
    lb.returnTo = p.button;
    lb.open = true;
    lb.el.hidden = false;
    lockScroll(true);
    show(Math.max(0, lb.list.indexOf(p)), 0);
    requestAnimationFrame(() => requestAnimationFrame(() => { lb.el.dataset.open = 'true'; }));
    $('[data-lb-close]', lb.el).focus({ preventScroll: true });
  }

  function closeLightbox() {
    if (!lb.open) return;
    lb.open = false;
    lb.token++;
    lb.el.dataset.open = 'false';
    lockScroll(false);
    lb.timer = setTimeout(() => {
      if (lb.open) return;
      lb.el.hidden = true;
      lb.img.dataset.in = 'false';
      lb.img.removeAttribute('srcset');
      lb.img.removeAttribute('src');
    }, reduceMotion.matches ? 0 : 600);
    if (lb.returnTo) lb.returnTo.focus({ preventScroll: true });
  }

  function step(d) {
    if (!lb.open || lb.list.length < 2) return;
    show((lb.i + d + lb.list.length) % lb.list.length, d);
  }

  if (lb.el) {
    $$('[data-lb-close]', lb.el).forEach((b) => b.addEventListener('click', closeLightbox));
    $$('[data-lb-prev]', lb.el).forEach((b) => b.addEventListener('click', () => step(-1)));
    $$('[data-lb-next]', lb.el).forEach((b) => b.addEventListener('click', () => step(1)));

    /* click the left or right of the print to move through the set */
    const zone = (x) => (x < 0.4 ? 'prev' : x > 0.6 ? 'next' : '');
    lb.stage.addEventListener('mousemove', (e) => {
      const z = zone(e.clientX / window.innerWidth);
      if (lb.stage.dataset.cursor !== z) lb.stage.dataset.cursor = z;
    });
    lb.stage.addEventListener('click', (e) => {
      const z = zone(e.clientX / window.innerWidth);
      if (z === 'prev') step(-1);
      else if (z === 'next') step(1);
    });

    /* swipe left or right to move, swipe down to close */
    let touch = null;
    lb.stage.addEventListener('touchstart', (e) => {
      touch = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    }, { passive: true });
    lb.stage.addEventListener('touchend', (e) => {
      if (!touch) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touch.x;
      const dy = t.clientY - touch.y;
      touch = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.3) step(dx < 0 ? 1 : -1);
      else if (dy > 90 && dy > Math.abs(dx) * 1.3) closeLightbox();
    }, { passive: true });
  }

  /* ---------- Keyboard ---------- */
  document.addEventListener('keydown', (e) => {
    if (lb.open) {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      else if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
      else if (e.key === 'Tab') trapTab(e, lb.el);
      return;
    }
    if (menu && !menu.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeMenu(); }
      else if (e.key === 'Tab') trapTab(e, menu);
    }
  });
})();
