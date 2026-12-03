/* Zabihi Studio — interface behaviour shared by the WordPress theme and the static preview.
   Behaviour follows the reference site (ossou.com): a closable announcement bar, a dark header
   with a search line, a full-screen dark menu on phones, a bag drawer and a filter drawer,
   ‹ › photo arrows on product cards, and a product page whose info and thumbnails stay in place.
   No dependencies; integrates with WooCommerce's jQuery events when jQuery is present. */
(function () {
  'use strict';

  var doc = document;
  var body = doc.body;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };
  var i18n = (window.zabihiData && window.zabihiData.i18n) || {};
  var t = function (key, fallback) { return i18n[key] || fallback; };
  var session = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };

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

  /* ---------- Announcement bar: closable for the session ---------- */
  function initAnnounce() {
    var bar = $('.announce');
    if (!bar) return;
    if (session.get('zabihi:bar')) { bar.hidden = true; return; }
    var btn = $('.announce__close', bar);
    if (btn) btn.addEventListener('click', function () { bar.hidden = true; session.set('zabihi:bar', '1'); });
  }

  /* ---------- Panels: bag & filter drawers, search band, phone menu ---------- */
  var header = $('.site-header');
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
    if (openPanel === panel) { close(); return; } // "Menu" / "Search" toggle
    if (openPanel) close(true);
    lastFocus = doc.activeElement;
    openPanel = panel;
    // search and the phone menu hang below the (now dark) header, wherever it sits
    var hangs = panel.classList.contains('search-panel') || panel.classList.contains('drawer--start');
    if (hangs && header) {
      var top = Math.max(0, header.getBoundingClientRect().top);
      panel.style.setProperty(panel.classList.contains('search-panel') ? '--search-top' : '--menu-top', top + 'px');
      body.classList.add(panel.classList.contains('search-panel') ? 'is-search' : 'is-menu');
    }
    panel.classList.add('is-open');
    panel.removeAttribute('aria-hidden');
    if (overlay) overlay.classList.add('is-open');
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
    body.classList.remove('is-search', 'is-menu');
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
      if (body.classList.contains('is-menu') || body.classList.contains('is-search')) scope.unshift(header);
      var f = scope.reduce(function (all, el) { return all.concat(focusables(el)); }, []);
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Looping videos (atelier) ----------
     Muted, inline, and only playing while on screen. Each one gets a pause button,
     and with reduced motion they start paused on their poster frame. */
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function playSafe(v) { var p = v.play(); if (p && p.catch) p.catch(function () { /* autoplay refused */ }); }
  function initVideos() {
    var videos = $$('video[data-loop-video]');
    if (!videos.length) return;
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting && !v._userPaused) playSafe(v);
        else v.pause();
      });
    }, { threshold: 0.25 }) : null;
    videos.forEach(function (v) {
      v.muted = true;
      v.setAttribute('playsinline', '');
      var btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'video-toggle';
      function sync() {
        var paused = !!v._userPaused;
        btn.setAttribute('aria-pressed', paused ? 'true' : 'false');
        btn.setAttribute('aria-label', paused ? t('playVideo', 'Play video') : t('pauseVideo', 'Pause video'));
      }
      v._userPaused = reduceMotion;
      sync();
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        v._userPaused = !v._userPaused;
        if (v._userPaused) v.pause(); else playSafe(v);
        sync();
      });
      v.parentNode.appendChild(btn);
      if (io) io.observe(v); else if (!reduceMotion) playSafe(v);
    });
  }

  /* ---------- Product cards: ‹ › through the photographs (data-images) ---------- */
  function initCards(ctx) {
    $$('.product-card__media[data-images]', ctx).forEach(function (media) {
      if (media._cycle) return;
      var srcs;
      try { srcs = JSON.parse(media.getAttribute('data-images')); } catch (e) { return; }
      if (!srcs || srcs.length < 2) return;
      media._cycle = true;
      media.classList.add('has-cycle');
      var img = $('.product-card__img', media);
      var bar = doc.createElement('span');
      bar.className = 'card-progress';
      bar.style.setProperty('--n', srcs.length);
      media.appendChild(bar);
      var i = 0;
      function show(n) {
        i = (n + srcs.length) % srcs.length;
        img.src = srcs[i];
        bar.style.setProperty('--i', i);
      }
      [['prev', -1, t('previous', 'Previous image')], ['next', 1, t('next', 'Next image')]].forEach(function (d) {
        var b = doc.createElement('button');
        b.type = 'button';
        b.className = 'card-nav card-nav--' + d[0];
        b.setAttribute('aria-label', d[2]);
        b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); show(i + d[1]); });
        media.appendChild(b);
      });
      // first hover shows the second photograph, as on the reference
      media.addEventListener('mouseenter', function () { if (i === 0) show(1); }, { once: true });
      // preload the rest once the card is hovered
      media.addEventListener('mouseenter', function () { srcs.forEach(function (s) { (new Image()).src = s; }); }, { once: true });
    });
  }

  /* ---------- Product gallery: thumbnails (desktop) and "1 / n" (phones) ---------- */
  function initGallery() {
    $$('.zabihi-gallery').forEach(function (gallery) {
      var items = $$('.zabihi-gallery__item', gallery);
      if (items.length < 2) return;
      // thumbnails column, kept in place while the large photographs scroll
      var thumbs = doc.createElement('div');
      thumbs.className = 'gallery-thumbs';
      items.forEach(function (item, n) {
        var src = $('img', item);
        if (!src) return;
        var b = doc.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', (n + 1) + ' / ' + items.length);
        b.innerHTML = '<img src="' + (src.currentSrc || src.src) + '" alt="" loading="lazy">';
        b.addEventListener('click', function () { item.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); });
        thumbs.appendChild(b);
      });
      gallery.insertAdjacentElement('afterend', thumbs);
      // phones: counter under the swipeable photographs
      var count = doc.createElement('div');
      count.className = 'gallery-count';
      count.setAttribute('aria-hidden', 'true');
      count.textContent = '1 / ' + items.length;
      gallery.insertAdjacentElement('afterend', count);
      if (!('IntersectionObserver' in window)) return;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) count.textContent = (items.indexOf(entry.target) + 1) + ' / ' + items.length;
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
    doc.documentElement.classList.add('js');
    initAnnounce();
    initVideos();
    initCards(doc);
    initGallery();
    enhanceVariations(doc);
  }

  window.Zabihi = { open: open, close: close, toast: toast, init: init, initCards: initCards, enhanceVariations: enhanceVariations };

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})();
