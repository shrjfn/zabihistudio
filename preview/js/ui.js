/* Zabihi Studio — v2 interface behaviour (drawers, header, reveal, films, intro, gallery). No dependencies. */
(function () {
  'use strict';

  var doc = document, root = doc.documentElement, body = doc.body;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  /* ---------- Toast ---------- */
  var toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = doc.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toastEl.classList.remove('is-visible'); }, 3400);
  }

  /* ---------- Panels ---------- */
  var overlay = $('.overlay'), openPanel = null, lastFocus = null;
  function focusables(el) {
    return $$('a[href], button:not([disabled]), input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])', el)
      .filter(function (n) { return n.offsetParent !== null; });
  }
  function open(id) {
    var panel = doc.getElementById(id);
    if (!panel) return;
    if (openPanel && openPanel !== panel) close(true);
    lastFocus = doc.activeElement;
    openPanel = panel;
    panel.classList.add('is-open');
    panel.removeAttribute('aria-hidden');
    if (overlay) overlay.classList.add('is-open');
    body.classList.add('is-locked');
    $$('[aria-controls="' + id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    setTimeout(function () {
      var f = $('[data-autofocus]', panel) || focusables(panel)[0];
      if (f) f.focus({ preventScroll: true });
    }, 80);
  }
  function close(keepLock) {
    if (!openPanel) return;
    var id = openPanel.id;
    openPanel.classList.remove('is-open');
    openPanel.setAttribute('aria-hidden', 'true');
    $$('[aria-controls="' + id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    openPanel = null;
    if (overlay) overlay.classList.remove('is-open');
    if (!keepLock) {
      body.classList.remove('is-locked');
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
  }
  doc.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]');
    if (o) { e.preventDefault(); open(o.getAttribute('data-open')); return; }
    if (e.target.closest('[data-close]') || e.target === overlay) { e.preventDefault(); close(); }
  });
  doc.addEventListener('keydown', function (e) {
    if (!openPanel) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    var f = focusables(openPanel);
    if (!f.length) return;
    if (e.shiftKey && doc.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && doc.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  /* ---------- Header: transparent over the hero, solid after ---------- */
  var header = $('.site-header');
  var lastY = 0;
  function onScroll() {
    if (!header) return;
    var y = window.scrollY;
    if (header.classList.contains('is-overlay')) {
      var hero = $('.hero');
      header.classList.toggle('is-solid', y > (hero ? hero.offsetHeight - header.offsetHeight - 10 : 10));
    }
    // Hide on scroll down, show on scroll up (never while a panel is open)
    if (!openPanel) header.classList.toggle('is-hidden', y > 240 && y > lastY + 4);
    if (y < lastY - 4 || y < 240) header.classList.remove('is-hidden');
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = $$('.reveal, .grid > .product-card');
    if (!hasIO || reduced) { items.forEach(function (n) { n.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.style.setProperty('--d', Math.min(n++, 5) * 90 + 'ms');
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    items.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Images fade in when they arrive ---------- */
  $$('#main img').forEach(function (img) { if (!img.complete) img.classList.add('is-pending'); });
  function settled(e) {
    var t = e.target;
    if (!t.classList || !t.classList.contains('is-pending')) return;
    t.classList.remove('is-pending');
  }
  doc.addEventListener('load', settled, true);
  doc.addEventListener('error', settled, true);

  /* ---------- Atelier films: load and play only while visible ---------- */
  function initFilms() {
    var films = $$('video.film');
    if (!films.length) return;
    if (reduced) return; // keep the poster frame
    function play(v) {
      if (!v.src) { v.src = v.getAttribute('data-src'); }
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    }
    if (!hasIO) { films.forEach(play); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) play(en.target); else if (en.target.src) en.target.pause();
      });
    }, { threshold: 0.25 });
    films.forEach(function (v) { io.observe(v); });
  }

  /* ---------- Product gallery counter (mobile swipe) ---------- */
  function initGallery() {
    var g = $('.pdp__gallery'), cur = $('.pdp__current');
    if (!g || !cur || !hasIO) return;
    var shots = $$('.pdp__shot', g);
    var fmt = new Intl.NumberFormat(root.lang || 'en');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) cur.textContent = fmt.format(shots.indexOf(en.target) + 1);
      });
    }, { root: window.innerWidth < 900 ? g : null, threshold: 0.6 });
    shots.forEach(function (s) { io.observe(s); });
  }

  /* ---------- Grid density (2 / 4 per row) ---------- */
  function initViewToggle() {
    var grid = $('.grid--plp'), toggle = $('.view-toggle');
    if (!grid || !toggle) return;
    var v;
    try { v = localStorage.getItem('zabihi:view'); } catch (e) { v = null; }
    apply(v || '4');
    toggle.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-view]');
      if (!b) return;
      apply(b.getAttribute('data-view'));
      try { localStorage.setItem('zabihi:view', b.getAttribute('data-view')); } catch (err) { /* private mode */ }
    });
    function apply(view) {
      grid.setAttribute('data-view', view);
      $$('button[data-view]', toggle).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === view)); });
    }
  }

  /* ---------- Newsletter (demo) ---------- */
  doc.addEventListener('submit', function (e) {
    var form = e.target.closest('[data-demo-form]');
    if (!form) return;
    e.preventDefault();
    var done = $('.news-form__done', form.parentNode);
    if (done) done.hidden = false;
    form.reset();
  });

  /* ---------- Intro: the monogram, black on white, once per session ----------
     html.is-intro is set by the inline <head> script. */
  function initIntro(after) {
    if (!root.classList.contains('is-intro')) { after(); return; }
    try { sessionStorage.setItem('zabihi:intro', '1'); } catch (e) { /* private mode */ }
    var el = doc.createElement('div');
    el.className = 'intro';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<img class="intro__mark" src="' + (window.ZABIHI_IMG || '') + 'monogram-white.jpg" alt=""><span class="intro__word">ZABIHI STUDIO</span>';
    body.appendChild(el);
    var mark = $('.intro__mark', el);
    var start = Date.now(), done = false;
    function show() { el.classList.add('is-ready'); }
    if (mark.complete) show(); else { mark.addEventListener('load', show); mark.addEventListener('error', show); }
    function finish() {
      if (done) return;
      done = true;
      setTimeout(function () {
        el.classList.add('is-done');
        root.classList.remove('is-intro');
        setTimeout(after, 250);
        setTimeout(function () { el.remove(); }, 1400);
      }, Math.max(0, 1500 - (Date.now() - start)));
    }
    var heroImg = $('#main img');
    if (heroImg && !heroImg.complete) {
      heroImg.addEventListener('load', finish, { once: true });
      heroImg.addEventListener('error', finish, { once: true });
    } else finish();
    setTimeout(finish, 3800);
  }

  function init() {
    onScroll();
    initFilms();
    initGallery();
    initViewToggle();
    initIntro(initReveal);
  }

  window.Zabihi = { open: open, close: close, toast: toast };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})();
