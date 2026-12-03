/* Zabihi Studio v4: motion layer.
   Page curtain, letter and word rises, clip reveals, velocity skew, custom cursor, footer follow-preview,
   and the scattered entrance of the All canvas. Loaded before site.js; site.js calls ZSMotion.scan() on
   every render and ZSMotion.init() once at boot. Everything is skipped under prefers-reduced-motion. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!reduced) root.classList.add('motion');

  var io = !reduced && 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      (en.target.__rv || []).forEach(function (el) { el.classList.add('is-in'); });
      io.unobserve(en.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -8% 0px' }) : null;

  function rtl() { return root.dir === 'rtl'; }

  /* Split a heading into rising letters (Latin) or words (Persian/Arabic, so the script stays joined). */
  function split(el) {
    if (el.getAttribute('data-split-done')) return;
    el.setAttribute('data-split-done', '1');
    var text = el.textContent;
    var latin = !/[؀-ۿ]/.test(text);
    var parts = latin ? Array.from(text) : text.split(/(\s+)/);
    var label = document.createElement('span');
    label.className = 'u-visually-hide';
    label.textContent = text;
    var vis = document.createElement('span');
    vis.setAttribute('aria-hidden', 'true');
    var i = 0;
    vis.innerHTML = parts.map(function (p) {
      if (/^\s+$/.test(p)) return p;
      return '<span class="ch"><span style="--i:' + (i++) + '">' + p.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span></span>';
    }).join('');
    el.textContent = '';
    el.appendChild(label);
    el.appendChild(vis);
  }

  var CURSOR_LABELS = {};
  function scan(scope) {
    if (reduced) return;
    scope = scope || document;
    // Clip reveals on photos, staggered by their order inside a column
    Array.prototype.forEach.call(scope.querySelectorAll('.c-card__media, .c-artist__item-link, .c-home__gallery-media-wrap, .c-about__strapline, .c-about__introduction'), function (el) {
      if (el.classList.contains('rv')) return;
      el.classList.add('rv');
      var col = el.closest('.c-grid3__col, .c-artist__grid-col, .c-home__gallery-col');
      var idx = col ? Array.prototype.indexOf.call(col.parentNode.children, col) : 0;
      el.style.setProperty('--d', (idx * 90) + 'ms');
      // Chrome counts clip-path when testing visibility, so watch the unclipped parent instead.
      var watch = el.parentElement;
      (watch.__rv = watch.__rv || []).push(el);
      if (io) io.observe(watch); else el.classList.add('is-in');
    });
    Array.prototype.forEach.call(scope.querySelectorAll('[data-letters]'), function (el) {
      split(el);
      if (io) io.observe(el); else el.classList.add('is-in');
    });
    // Cursor labels
    Array.prototype.forEach.call(scope.querySelectorAll('.c-card__link, .c-home__gallery-item, .c-artists__link'), function (a) { if (!a.hasAttribute('data-cursor')) a.setAttribute('data-cursor', a.hasAttribute('data-zoom') ? 'zoom' : 'view'); });
    Array.prototype.forEach.call(scope.querySelectorAll('.c-artist__item-link'), function (a) { a.setAttribute('data-cursor', 'zoom'); });
    // All canvas: scattered entrance
    var all = scope.querySelectorAll('.c-all__media');
    Array.prototype.forEach.call(all, function (m) {
      m.style.setProperty('--tx', ((Math.random() - .5) * 60).toFixed(1) + 'vw');
      m.style.setProperty('--ty', ((Math.random() - .5) * 60).toFixed(1) + 'vh');
      m.style.setProperty('--r', ((Math.random() - .5) * 40).toFixed(1) + 'deg');
      m.style.setProperty('--d', Math.round(Math.random() * 700) + 'ms');
    });
    if (all.length) {
      setTimeout(function () { Array.prototype.forEach.call(all, function (m) { m.classList.add('is-in'); }); }, 250);
      setTimeout(function () { Array.prototype.forEach.call(all, function (m) { m.classList.add('is-settled'); }); }, 2600);
    }
  }

  /* Custom cursor: a round label that follows the pointer over images */
  function cursor() {
    if (reduced || !finePointer) return;
    var el = document.createElement('div');
    el.className = 'cursor';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<span></span>';
    document.body.appendChild(el);
    var label = el.firstChild;
    var x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, on = false;
    addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      var target = e.target.closest && e.target.closest('[data-cursor]');
      var all = e.target.closest && e.target.closest('.c-all');
      var key = target ? target.getAttribute('data-cursor') : (all ? 'drag' : '');
      if (key) { label.textContent = CURSOR_LABELS[key] || ''; }
      if (!!key !== on) { on = !!key; el.classList.toggle('is-on', on); }
    }, { passive: true });
    document.addEventListener('pointerleave', function () { on = false; el.classList.remove('is-on'); });
    (function loop() {
      x += (tx - x) * .18; y += (ty - y) * .18;
      el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      requestAnimationFrame(loop);
    })();
  }

  /* Scroll velocity drives a skew on grids and the collection names */
  function skew() {
    if (reduced) return;
    var last = scrollY, v = 0, cur = 0;
    (function loop() {
      var d = scrollY - last; last = scrollY;
      if (Math.abs(d) > 400) d = 0; // ignore jumps (endless list, anchors)
      v += (d - v) * .12;
      var s = Math.max(-6, Math.min(6, v * .12));
      if (Math.abs(s - cur) > .01) { cur = s; root.style.setProperty('--skew', s.toFixed(2) + 'deg'); }
      requestAnimationFrame(loop);
    })();
  }

  /* Footer: preview follows the pointer with a random tilt; the giant wordmark rises in */
  function footer() {
    var foot = document.querySelector('[data-footer]');
    if (!foot) return;
    if (io) io.observe(foot); else foot.classList.add('is-in');
    if (reduced || !finePointer) return;
    var pv = foot.querySelector('.c-footer__preview');
    var x = 0, y = 0, tx = 0, ty = 0, running = false;
    foot.addEventListener('pointermove', function (e) {
      var r = foot.getBoundingClientRect();
      tx = e.clientX - r.left + 40; ty = e.clientY - r.top;
      if (!running) { running = true; x = tx; y = ty; loop(); }
    });
    Array.prototype.forEach.call(foot.querySelectorAll('[data-preview]'), function (a) {
      a.addEventListener('mouseenter', function () { pv.style.setProperty('--rot', ((Math.random() - .5) * 10).toFixed(1) + 'deg'); });
    });
    function loop() {
      x += (tx - x) * .14; y += (ty - y) * .14;
      pv.style.left = x.toFixed(1) + 'px'; pv.style.top = y.toFixed(1) + 'px';
      if (pv.classList.contains('is-on') || Math.abs(tx - x) > .5) requestAnimationFrame(loop); else running = false;
    }
  }

  /* Curtain between pages (the reference loader's black panel, reused as a transition) */
  function curtainIn() {
    if (!root.classList.contains('curtain-cover')) return;
    try { sessionStorage.removeItem('zs4:curtain'); } catch (e) {}
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        root.classList.add('curtain-out');
        setTimeout(function () {
          root.classList.add('curtain-reset');
          root.classList.remove('curtain-cover', 'curtain-out');
          requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove('curtain-reset'); }); });
        }, 1000);
      });
    });
  }
  function leave(href) {
    if (reduced) { location.href = href; return; }
    try { sessionStorage.setItem('zs4:curtain', '1'); } catch (e) {}
    root.classList.add('is-changing');
    setTimeout(function () { location.href = href; }, 650);
  }
  addEventListener('pageshow', function (e) {
    if (e.persisted) root.classList.remove('is-changing', 'curtain-cover', 'curtain-out');
  });

  window.ZSMotion = {
    scan: scan,
    leave: leave,
    init: function (labels) {
      CURSOR_LABELS = labels || {};
      cursor();
      skew();
      footer();
      curtainIn();
    }
  };
})();
