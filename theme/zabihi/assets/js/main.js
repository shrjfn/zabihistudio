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
    if (openPanel === panel) { close(); return; } // "Search" toggles its band
    if (openPanel) close(true);
    lastFocus = doc.activeElement;
    openPanel = panel;
    if (panel.classList.contains('search-panel')) {
      // the band hangs right under the header, wherever it is (tall at the top, slim bar later)
      var hdr = $('.site-header');
      panel.style.setProperty('--search-top', Math.max(0, hdr ? hdr.getBoundingClientRect().bottom : 0) + 'px');
      body.classList.add('is-search');
    }
    panel.classList.add('is-open');
    panel.removeAttribute('aria-hidden');
    if (overlay) overlay.classList.add('is-open'); // transparent while searching: a click outside closes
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
    body.classList.remove('is-search');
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
      var scope = [openPanel];
      if (body.classList.contains('is-search')) scope.unshift($('.site-header'));
      var f = scope.reduce(function (all, el) { return el ? all.concat(focusables(el)) : all; }, []);
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Live search (WordPress): products from the WooCommerce Store API ---------- */
  var liveList = $('.search-results[data-endpoint]');
  var liveField = liveList && $('.search-panel input[type="search"]');
  if (liveField) {
    var liveTimer, liveSeq = 0;
    var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var price = function (p) {
      if (!p || !p.price) return '';
      var n = Number(p.price) / Math.pow(10, p.currency_minor_unit || 0);
      return esc((p.currency_prefix || '') + n.toLocaleString(doc.documentElement.lang || undefined) + (p.currency_suffix || ''));
    };
    liveField.addEventListener('input', function () {
      var q = liveField.value.trim();
      clearTimeout(liveTimer);
      if (!q) { liveList.innerHTML = ''; return; }
      liveTimer = setTimeout(function () {
        var seq = ++liveSeq;
        fetch(liveList.getAttribute('data-endpoint') + '?per_page=6&search=' + encodeURIComponent(q), { credentials: 'same-origin' })
          .then(function (r) { return r.ok ? r.json() : []; })
          .then(function (items) {
            if (seq !== liveSeq) return; // a newer query is on its way
            liveList.innerHTML = items.length ? items.map(function (it) {
              var img = it.images && it.images[0] ? '<img src="' + esc(it.images[0].thumbnail || it.images[0].src) + '" alt="" width="40" height="53">' : '<span></span>';
              return '<li><a href="' + esc(it.permalink) + '">' + img + '<span>' + esc(it.name) + '</span><span>' + price(it.prices) + '</span></a></li>';
            }).join('') : '<li><p>' + esc(liveList.getAttribute('data-empty')) + '</p></li>';
          })
          .catch(function () {});
      }, 180);
    });
  }

  /* ---------- Header: a slim bar on scroll ----------
     Past the hero (home) or the page top, the header becomes a solid bar that stays at the top. */
  var header = $('.site-header');
  var isHome = body.classList.contains('home');
  var logo = header && $('.logo, .custom-logo-link', header);
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Switch to/from the bar. The logo keeps its identity: it is measured before and after the
  // switch, then animated from where it was to where it lands (FLIP), so it glides and shrinks
  // into the middle instead of jumping.
  function setBar(on) {
    if (header.classList.contains('is-bar') === on) return;
    if (!logo || reduceMotion || !logo.animate) { header.classList.toggle('is-bar', on); return; }
    var first = logo.getBoundingClientRect();
    logo.style.transition = 'none';
    header.classList.toggle('is-bar', on);
    var last = logo.getBoundingClientRect();
    logo.style.transition = '';
    if (!last.width) return;
    var s = first.width / last.width;
    var dx = first.left - last.left, dy = first.top - last.top;
    if (logo._flip) logo._flip.cancel();
    logo._flip = logo.animate(
      [{ transformOrigin: '0 0', transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' },
       { transformOrigin: '0 0', transform: 'none' }],
      { duration: 700, easing: 'cubic-bezier(.22, .8, .24, 1)' }
    );
  }
  // One step only: the big logo goes straight to the bar (no intermediate "compact" size), so a fast
  // scroll gives a single glide instead of shrink-on-the-right, then move.
  function onScroll() {
    if (!header) return;
    setBar(window.scrollY > (isHome ? window.innerHeight - 56 : 24));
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
  var REVEAL_SEL = '.reveal, #main li.product, .product-main > .summary, .product-main > .product-details';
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
  var FADE_IMG_SEL = '.slide__img, .product-card__media img, .product-card__thumb img, .zabihi-gallery__item img, .editorial__grid img, .split__media img';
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
    // Both halves carry the whole logo; each is clipped to one side of the cut.
    el.innerHTML =
      '<div class="intro__half intro__half--a"><span class="intro__logo"></span></div>' +
      '<div class="intro__half intro__half--b"><span class="intro__logo"></span></div>' +
      // an uncut copy on top until the halves move, so no seam crosses the artwork at rest
      '<div class="intro__whole"><span class="intro__logo"></span></div>' +
      '<span class="intro__cut"></span><span class="intro__bar"><span></span></span>';
    body.appendChild(el);
    var bar = $('.intro__bar > span', el);
    var cutLine = $('.intro__cut', el);
    function layout() {
      // the logo artwork is drawn 1:1, one image pixel per device pixel, on whole device pixels
      var LOGO = 720, dpr = window.devicePixelRatio || 1;
      var size = LOGO / dpr;
      var x = Math.round((innerWidth * dpr - LOGO) / 2) / dpr;
      var y = Math.round((innerHeight * dpr - LOGO) / 2) / dpr;
      el.style.setProperty('--logo', size + 'px');
      el.style.setProperty('--x', x + 'px');
      el.style.setProperty('--y', y + 'px');
      var tall = innerHeight > innerWidth;
      el.classList.toggle('intro--stem', tall);
      if (tall) { layoutStem(size, x, y); return; }
      // the hairline runs from the top-right corner to the bottom-left one
      cutLine.style.width = Math.ceil(Math.hypot(innerWidth, innerHeight)) + 'px';
      el.style.setProperty('--a', (180 - Math.atan2(innerHeight, innerWidth) * 180 / Math.PI) + 'deg');
    }
    // On a tall screen the corner-to-corner line is almost parallel to the Z's stem and only shaves
    // its edge, so there the cut runs down the middle of the stem, splitting the letter in two.
    function layoutStem(size, x, y) {
      // measured on the artwork: a point on the stem's axis, and how far the axis leans per px of height
      var cx = x + size * .447, cy = y + size * .506, LEAN = .669;
      var len = Math.hypot(1, LEAN); // line length per px of height
      var bottom = innerHeight + 200; // the cover reaches below the viewport (see .intro--stem)
      var top = cx + LEAN * cy;
      var set = function (name, value) { el.style.setProperty(name, value + 'px'); };
      set('--cut-top', top);
      set('--cut-bottom', top - LEAN * bottom);
      set('--cut-h', bottom);
      cutLine.style.width = Math.ceil(bottom * len) + 'px';
      el.style.setProperty('--a', (90 + Math.atan(LEAN) * 180 / Math.PI) + 'deg');
      // where the line is inside the ink, top to bottom of the stem
      set('--ink-from', (y + size * .211) * len);
      set('--ink-to', (y + size * .802) * len);
      // the halves part at right angles to the cut, just far enough to clear the farther corner
      var away = Math.max(cx + LEAN * cy, innerWidth - cx + LEAN * (bottom - cy)) / len + 8;
      set('--part-x', away / len);
      set('--part-y', away * LEAN / len);
    }
    layout();
    window.addEventListener('resize', layout);

    var MIN = 1700, MAX = 4000, start = Date.now(), finished = false;
    var pending = $$('#main img').filter(function (img) { return !img.complete && img.loading !== 'lazy'; });
    var total = pending.length + 1, done = 0; // +1 for the logo

    function progress() {
      done++;
      bar.style.transform = 'scaleX(' + Math.min(1, done / total) + ')';
      if (done >= total) finish();
    }
    pending.forEach(function (img) {
      img.addEventListener('load', progress, { once: true });
      img.addEventListener('error', progress, { once: true });
    });

    // Reveal the logo once its image has loaded (the URL comes from the stylesheet).
    var logoDone = false;
    function logoReady() {
      if (logoDone) return;
      logoDone = true;
      el.classList.add('is-ready');
      progress();
    }
    var url = /url\(["']?([^"')]+)["']?\)/.exec(getComputedStyle($('.intro__logo', el)).backgroundImage);
    if (url) {
      var logo = new Image();
      logo.onload = logo.onerror = logoReady;
      logo.src = url[1];
      if (logo.complete) logoReady();
    }
    setTimeout(logoReady, 900);
    setTimeout(finish, MAX);

    function finish() {
      if (finished) return;
      finished = true;
      bar.style.transform = 'scaleX(1)';
      setTimeout(function () {
        el.classList.add('is-cut'); // the scissors run along the diagonal…
        setTimeout(function () {
          el.classList.add('is-done'); // …and the two halves come apart
          root.classList.remove('is-intro');
          root.classList.add('is-intro-out');
          setTimeout(onLift, 300);
          setTimeout(function () {
            window.removeEventListener('resize', layout);
            el.remove();
            root.classList.remove('is-intro-out');
          }, 1500);
        }, 600);
      }, Math.max(0, MIN - (Date.now() - start)));
    }
  }

  /* ---------- Product grid view toggle: one, two or four products per row ---------- */
  var VIEW_KEY = 'zabihi:view';
  // how wide the big photo is in each view, so the browser picks a sharp enough file
  var VIEW_SIZES = {
    '1': '(min-width: 900px) 40vw, 72vw',
    '2': '(min-width: 600px) 45vw, 50vw',
    '4': '(min-width: 744px) 23vw, (min-width: 600px) 31vw, 50vw'
  };
  function storedView() { try { return localStorage.getItem(VIEW_KEY); } catch (e) { return null; } }
  function initViewToggle() {
    var grid = $('#main ul.products[data-view]');
    var toggle = $('.view-toggle');
    if (!grid) return;
    var count = $$('li.product', grid).length;
    // a few products get a row each, more of them four per row; phones start with two, like the home page
    var view = storedView();
    if (!VIEW_SIZES[view]) view = window.matchMedia('(max-width: 599px)').matches ? '2' : (count <= 3 ? '1' : '4');
    applyView(grid, view);
    grid.addEventListener('click', function (e) {
      var thumb = e.target.closest('.product-card__thumb');
      if (thumb) swapPhoto(thumb);
    });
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
    resetPhotos(grid);
    $$('.product-card__media img', grid).forEach(function (img) { img.sizes = VIEW_SIZES[view]; });
    $$('.view-toggle button[data-view]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-view') === view ? 'true' : 'false');
    });
  }

  /* ---------- Product cards, one per row: a small photo trades places with the big one ---------- */
  function getPhoto(img) {
    return { src: img.getAttribute('src'), srcset: img.getAttribute('srcset'), alt: img.getAttribute('alt') };
  }
  function setPhoto(img, photo) {
    Object.keys(photo).forEach(function (name) {
      if (photo[name] === null) img.removeAttribute(name);
      else img.setAttribute(name, photo[name]);
    });
  }
  function swapPhoto(thumb) {
    var card = thumb.closest('.product-card');
    var big = $('.product-card__img', card), small = $('img', thumb);
    if (!big || !small) return;
    if (!card._photos) card._photos = $$('.product-card__img, .product-card__thumb img', card).map(function (img) { return [img, getPhoto(img)]; });
    // the old photo stays behind the new one while that loads and fades in (see "Loading" above)
    big.parentNode.style.background = 'url("' + (big.currentSrc || big.src) + '") center / cover';
    big.classList.remove('is-loaded');
    big.classList.add('is-pending');
    var photo = getPhoto(big);
    setPhoto(big, getPhoto(small));
    setPhoto(small, photo);
  }
  function resetPhotos(grid) {
    $$('.product-card', grid).forEach(function (card) {
      if (!card._photos) return;
      card._photos.forEach(function (entry) { setPhoto(entry[0], entry[1]); });
      card._photos = null;
      $('.product-card__media', card).style.background = '';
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

  /* ---------- Muted loops: play only while on screen, never with reduced motion ---------- */
  function initVideos() {
    var vids = $$('video[data-autoplay]');
    if (!vids.length) return;
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still || !('IntersectionObserver' in window)) return; // the poster frame stays
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting) {
          var p = v.play();
          if (p && p.catch) p.catch(function () { /* autoplay blocked: poster stays */ });
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.25 });
    vids.forEach(function (v) { v.muted = true; io.observe(v); });
  }

  /* ---------- WooCommerce integration ---------- */
  if (window.jQuery) {
    window.jQuery(doc.body).on('added_to_cart', function () { open('bag-drawer'); });
    window.jQuery(doc.body).on('wc_variation_form', function (e) { enhanceVariations(e.target); });
  }

  function init() {
    root.classList.add('js');
    initImages(doc);
    initSlides();
    initVideos();
    initViewToggle();
    initGallery();
    enhanceVariations(doc);
    initIntro(initReveal); // reveal after the curtain lifts, not underneath it
  }

  window.Zabihi = { open: open, close: close, toast: toast, init: init, enhanceVariations: enhanceVariations };

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})();
