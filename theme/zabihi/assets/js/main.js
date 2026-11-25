/* Zabihi Studio — interface behaviour shared by the WordPress theme and the static preview.
   No dependencies; integrates with WooCommerce's jQuery events when jQuery is present. */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var body = doc.body;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };
  var i18n = (window.zabihiData && window.zabihiData.i18n) || {};
  var t = function (key, fallback) { return i18n[key] || fallback; };

  /* ---------- Toast ---------- */
  var toastEl;
  function toast(message) {
    if (!toastEl) {
      toastEl = doc.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toastEl.classList.remove('is-visible'); }, 3200);
  }

  /* ---------- Panels: drawers & search ---------- */
  var overlay = $('.overlay');
  var openPanel = null;
  var lastFocus = null;

  function focusables(el) {
    return $$('a[href], button:not([disabled]), input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])', el)
      .filter(function (n) { return n.offsetParent !== null || n === doc.activeElement; });
  }

  function open(id) {
    var panel = doc.getElementById(id);
    if (!panel) return;
    if (openPanel && openPanel !== panel) close(true);
    lastFocus = doc.activeElement;
    openPanel = panel;
    panel.classList.add('is-open');
    panel.removeAttribute('aria-hidden');
    if (overlay && !panel.classList.contains('search-panel')) overlay.classList.add('is-open');
    body.classList.add('is-locked');
    $$('[aria-controls="' + id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    setTimeout(function () {
      var target = $('[data-autofocus]', panel) || focusables(panel)[0];
      if (target) target.focus({ preventScroll: true });
    }, 60);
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
    var opener = e.target.closest('[data-open]');
    if (opener) {
      e.preventDefault();
      open(opener.getAttribute('data-open'));
      return;
    }
    if (e.target.closest('[data-close]') || e.target === overlay) {
      e.preventDefault();
      close();
    }
  });

  doc.addEventListener('keydown', function (e) {
    if (!openPanel) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'Tab') {
      var f = focusables(openPanel);
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Header: compact on scroll ---------- */
  var header = $('.site-header');
  var isHome = body.classList.contains('home');
  function onScroll() {
    if (!header) return;
    var threshold = isHome ? window.innerHeight * 0.5 : 24;
    header.classList.toggle('is-compact', window.scrollY > threshold);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Home slides ---------- */
  function initSlides() {
    var slides = $$('.slide');
    if (!slides.length || !('IntersectionObserver' in window)) {
      slides.forEach(function (s) { s.classList.add('is-active'); });
      return;
    }
    var nav = doc.createElement('nav');
    nav.className = 'slide-nav';
    nav.setAttribute('aria-label', t('slides', 'Slides'));
    slides.forEach(function (slide, i) {
      var b = doc.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', (t('goToSlide', 'Go to slide %s')).replace('%s', String(i + 1)));
      b.addEventListener('click', function () { slide.scrollIntoView({ behavior: 'smooth' }); });
      nav.appendChild(b);
    });
    body.appendChild(nav);
    var buttons = $$('button', nav);

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-active');
          var idx = slides.indexOf(entry.target);
          buttons.forEach(function (b, j) { b.setAttribute('aria-current', j === idx ? 'true' : 'false'); });
        }
      });
    }, { threshold: 0.55 });
    slides.forEach(function (s) { io.observe(s); });

    var footer = $('.site-footer');
    if (footer) {
      new IntersectionObserver(function (entries) {
        nav.classList.toggle('is-hidden', entries[0].isIntersecting);
      }, { threshold: 0.25 }).observe(footer);
    }
  }

  /* ---------- Reveal on scroll ----------
     Items that enter the viewport together (a row of product cards) get a small stagger. */
  var REVEAL_SEL = '.reveal, #main li.product, div.product > .summary, div.product > .product-details';
  function initReveal() {
    var items = $$(REVEAL_SEL);
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) { items.forEach(function (n) { n.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.style.setProperty('--d', Math.min(n++, 6) * 80 + 'ms');
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Loading: fade images in as they arrive ---------- */
  var FADE_IMG_SEL = '.slide__img, .product-card__media img, .zabihi-gallery__item img, .editorial__grid img, .split__media img';
  function initImages(ctx) {
    $$(FADE_IMG_SEL, ctx).forEach(function (img) {
      if (!img.complete) img.classList.add('is-pending');
    });
  }
  function onImageSettled(e) {
    var img = e.target;
    if (!img.classList || !img.classList.contains('is-pending')) return;
    img.classList.remove('is-pending');
    if (e.type === 'load') img.classList.add('is-loaded');
  }
  // load/error don't bubble, so listen in the capture phase.
  doc.addEventListener('load', onImageSettled, true);
  doc.addEventListener('error', onImageSettled, true);

  /* ---------- Loading: intro curtain (first page of a session) ----------
     html.is-intro is set by an inline <head> script; see zabihi_intro_flag() in functions.php. */
  function initIntro(onLift) {
    if (!root.classList.contains('is-intro')) { onLift(); return; }
    try { sessionStorage.setItem('zabihi:intro', '1'); } catch (e) { /* private mode */ }

    var el = doc.createElement('div');
    el.className = 'intro';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="intro__mark"><span class="intro__word">' +
      'ZABIHI'.split('').map(function (c, i) { return '<span style="--i:' + i + '">' + c + '</span>'; }).join('') +
      '</span><span class="intro__sub">STUDIO</span></div><span class="intro__bar"><span></span></span>';
    body.appendChild(el);
    var bar = $('.intro__bar > span', el);

    var MIN = 1300, MAX = 4000, start = Date.now(), finished = false;
    var pending = $$('#main img').filter(function (img) { return !img.complete && img.loading !== 'lazy'; });
    var total = pending.length + 1, done = 0; // +1 for the display font

    function progress() {
      done++;
      bar.style.transform = 'scaleX(' + Math.min(1, done / total) + ')';
      if (done >= total) finish();
    }
    pending.forEach(function (img) {
      img.addEventListener('load', progress, { once: true });
      img.addEventListener('error', progress, { once: true });
    });

    // Start the letters once the wordmark font is ready, so they don't swap mid-animation.
    var fontDone = false;
    function fontReady() {
      if (fontDone) return;
      fontDone = true;
      el.classList.add('is-ready');
      progress();
    }
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(fontReady);
    setTimeout(fontReady, 600);
    setTimeout(finish, MAX);

    function finish() {
      if (finished) return;
      finished = true;
      bar.style.transform = 'scaleX(1)';
      setTimeout(function () {
        el.classList.add('is-done');
        root.classList.remove('is-intro');
        root.classList.add('is-intro-out');
        setTimeout(onLift, 300);
        setTimeout(function () {
          el.remove();
          root.classList.remove('is-intro-out');
        }, 1800);
      }, Math.max(0, MIN - (Date.now() - start)));
    }
  }

  /* ---------- Product grid view toggle ---------- */
  var VIEW_KEY = 'zabihi:view';
  function storedView() { try { return localStorage.getItem(VIEW_KEY); } catch (e) { return null; } }
  function initViewToggle() {
    var grid = $('#main ul.products[data-view]');
    var toggle = $('.view-toggle');
    if (!grid) return;
    var count = $$('li.product', grid).length;
    var view = storedView() || (count <= 3 ? 'large' : 'small');
    applyView(grid, view);
    if (!toggle) return;
    toggle.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-view]');
      if (!b) return;
      var v = b.getAttribute('data-view');
      applyView(grid, v);
      try { localStorage.setItem(VIEW_KEY, v); } catch (err) { /* private mode */ }
    });
  }
  function applyView(grid, view) {
    grid.setAttribute('data-view', view);
    $$('.view-toggle button[data-view]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-view') === view ? 'true' : 'false');
    });
  }

  /* ---------- Product gallery dots (mobile swipe) ---------- */
  function initGallery() {
    $$('.zabihi-gallery').forEach(function (gallery) {
      var items = $$('.zabihi-gallery__item', gallery);
      if (items.length < 2) return;
      var dots = doc.createElement('div');
      dots.className = 'gallery-dots';
      dots.setAttribute('aria-hidden', 'true');
      items.forEach(function () { dots.appendChild(doc.createElement('span')); });
      gallery.insertAdjacentElement('afterend', dots);
      var spans = $$('span', dots);
      spans[0].classList.add('is-current');
      if (!('IntersectionObserver' in window)) return;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var idx = items.indexOf(entry.target);
            spans.forEach(function (s, j) { s.classList.toggle('is-current', j === idx); });
          }
        });
      }, { root: gallery, threshold: 0.6 });
      items.forEach(function (n) { io.observe(n); });
    });
  }

  /* ---------- Size buttons for WooCommerce variation selects ---------- */
  function enhanceVariations(ctx) {
    $$('table.variations select', ctx).forEach(function (select) {
      if (select.classList.contains('is-enhanced')) return;
      select.classList.add('is-enhanced');
      select.setAttribute('tabindex', '-1');
      select.setAttribute('aria-hidden', 'true');
      var group = doc.createElement('div');
      group.className = 'size-buttons';
      group.setAttribute('role', 'group');
      var label = select.closest('tr') && $('th label', select.closest('tr'));
      if (label) group.setAttribute('aria-label', label.textContent.trim());
      select.insertAdjacentElement('afterend', group);

      function render() {
        group.innerHTML = '';
        Array.prototype.forEach.call(select.options, function (opt) {
          if (!opt.value) return;
          var b = doc.createElement('button');
          b.type = 'button';
          b.textContent = opt.textContent;
          b.value = opt.value;
          b.disabled = opt.disabled || opt.classList.contains('disabled');
          b.setAttribute('aria-pressed', select.value === opt.value ? 'true' : 'false');
          group.appendChild(b);
        });
      }
      group.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b || b.disabled) return;
        select.value = select.value === b.value ? '' : b.value;
        if (window.jQuery) window.jQuery(select).trigger('change');
        else select.dispatchEvent(new Event('change', { bubbles: true }));
        render();
      });
      select.addEventListener('change', render);
      if (window.jQuery) {
        window.jQuery(select).closest('form').on('woocommerce_update_variation_values reset_data', function () { setTimeout(render, 0); });
      }
      render();
    });
  }

  /* ---------- Newsletter (preview / fallback form) ---------- */
  doc.addEventListener('submit', function (e) {
    var form = e.target.closest('[data-demo-form]');
    if (!form) return;
    e.preventDefault();
    var done = $('.news-form__done', form.parentNode);
    if (done) done.hidden = false;
    form.reset();
  });

  /* ---------- WooCommerce integration ---------- */
  if (window.jQuery) {
    window.jQuery(doc.body).on('added_to_cart', function () { open('bag-drawer'); });
    window.jQuery(doc.body).on('wc_variation_form', function (e) { enhanceVariations(e.target); });
  }

  function init() {
    root.classList.add('js');
    initImages(doc);
    initSlides();
    initViewToggle();
    initGallery();
    enhanceVariations(doc);
    initIntro(initReveal); // reveal after the curtain lifts, not underneath it
  }

  window.Zabihi = { open: open, close: close, toast: toast, init: init, enhanceVariations: enhanceVariations };

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})();
