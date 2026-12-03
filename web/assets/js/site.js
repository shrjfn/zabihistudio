/* Zabihi Studio v4: renders every page from content.js using the reference site's components
   (navbar, home parallax gallery, artists scroll list, artist profile, news grid, about, all canvas, footer). */
(function () {
  'use strict';

  var ZS = window.ZS;
  var root = document.documentElement;
  var LANGS = [
    { code: 'fa', dir: 'rtl', locale: 'fa-IR' },
    { code: 'en', dir: 'ltr', locale: 'en-GB' },
    { code: 'ar', dir: 'rtl', locale: 'ar-AE' },
    { code: 'fr', dir: 'ltr', locale: 'fr-FR' }
  ];
  var WHATSAPP = '989367818770';
  var WHATSAPP_LABEL = '+98 936 781 8770';
  var INSTAGRAM = 'https://www.instagram.com/zabihistudio';
  var IMG = 'assets/img/';
  var VID = 'assets/video/';
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desktop = matchMedia('(min-width: 992px)');

  /* ---------- Language ---------- */
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }
  var params = new URLSearchParams(location.search);
  var code = params.get('lang') || store('zs4:lang') || 'fa';
  var lang = LANGS.filter(function (l) { return l.code === code; })[0] || LANGS[0];
  if (params.get('lang')) store('zs4:lang', lang.code);
  var currency = lang.code === 'ar' ? 'AED' : 'EUR';
  root.lang = lang.code;
  root.dir = lang.dir;

  function t(k) { var e = ZS.t[k]; return e ? (e[lang.code] || e.en) : k; }
  function L(o) { return o[lang.code] || o.en; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n) { return new Intl.NumberFormat(lang.locale).format(n); }
  function pad(n) { return num(0) + num(n); }
  function money(v) { return new Intl.NumberFormat(lang.locale, { style: 'currency', currency: currency, maximumFractionDigits: 0 }).format(v); }
  // Persian pages show the price in Toman, with the euro price alongside.
  function priceOf(p) {
    if (lang.code === 'fa' && p.price.IRT) return num(p.price.IRT) + ' ' + t('toman') + ' (' + money(p.price.EUR) + ')';
    return money(p.price[currency]);
  }
  // Only product photos get a caption; atelier and Paris photos stand on their own.
  function productOf(n) { return ZS.pieces.filter(function (p) { return p.images.some(function (im) { return im.n === n; }); })[0]; }
  function isProduct(n) { return !!productOf(n); }
  // Caption under a photo: the product's name, and nothing for any other photo.
  function captionOf(n, isVideo) { var p = !isVideo && productOf(n); return p ? L(p.short) : ''; }
  function piece(slug) { return ZS.pieces.filter(function (p) { return p.slug === slug; })[0]; }
  function img(n, o) {
    o = o || {};
    return '<img class="fade' + (o.cls ? ' ' + o.cls : '') + '" src="' + IMG + n + '-sm.jpg" srcset="' + IMG + n + '-sm.jpg 900w, ' + IMG + n + '.jpg 1800w" sizes="' + (o.sizes || '(min-width: 992px) 33vw, 100vw') + '" alt="' + esc(o.alt || '') + '"' +
      (o.eager ? ' fetchpriority="high"' : ' loading="lazy"') + (o.w ? ' width="' + o.w + '" height="' + o.h + '"' : '') + '>';
  }
  function video(n, poster, cls) {
    return '<video class="fade' + (cls ? ' ' + cls : '') + '" src="' + VID + n + '.mp4" poster="' + IMG + poster + '.jpg" muted loop playsinline preload="metadata" data-autoplay aria-hidden="true"></video>';
  }
  var page = document.body.getAttribute('data-page');
  root.classList.add('is-' + page);

  var ARROW = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14M11 4l6 6-6 6" stroke-width="1.2"/></svg>';
  var PLUS = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1v18M1 10h18" stroke-width="1.2"/></svg>';
  var MARK = '<svg viewBox="0 0 46 46" aria-hidden="true"><text x="23" y="33" text-anchor="middle" font-size="32">Z</text><ellipse cx="23" cy="23" rx="17" ry="5.5" transform="rotate(-20 23 23)"/></svg>';
  var WORDMARK = '<text x="0" y="104" textLength="1000" lengthAdjust="spacingAndGlyphs" font-size="136">ZABIHI STUDIO</text>';

  function langLinks(cls) {
    return LANGS.map(function (l) {
      return '<a class="' + cls + '" href="?lang=' + l.code + '" data-lang="' + l.code + '" hreflang="' + l.code + '" lang="' + l.code + '"' + (l.code === lang.code ? ' aria-current="true"' : '') + '>' + l.code.toUpperCase() + '</a>';
    }).join('');
  }
  function cur(p) { return page === p ? ' aria-current="page"' : ''; }

  /* ---------- Navbar ---------- */
  function navbar() {
    return '' +
      '<a class="skip" href="#main">' + t('skip') + '</a>' +
      '<nav class="c-navbar' + (page === 'collection' ? ' is-hidden' : '') + '" aria-label="' + t('menu') + '">' +
        '<a class="c-navbar__logo" href="index.html" aria-label="Zabihi Studio — ' + t('home') + '">' + MARK + '</a>' +
        '<div class="c-navbar__row">' +
          '<div class="c-navbar__group"><ul class="c-navbar__list"><li class="c-navbar__item"><a class="c-navbar__link" href="collection.html"' + cur('collection') + '>' + ARROW + '<span class="ul">' + t('collection') + '</span></a></li></ul></div>' +
          '<div class="c-navbar__group c-navbar__group--center">' +
            '<button type="button" class="c-navbar__burger" data-menu aria-controls="mobile-menu" aria-expanded="false"><span></span><span></span><span class="u-visually-hide">' + t('menu') + '</span></button>' +
            '<ul class="c-navbar__list">' +
              ['journal', 'about', 'all'].map(function (p) { return '<li class="c-navbar__item"><a class="c-navbar__link" href="' + p + '.html"' + cur(p) + '><span class="ul">' + t(p) + '</span></a></li>'; }).join('') +
            '</ul>' +
          '</div>' +
          '<div class="c-navbar__group c-navbar__group--end"><ul class="c-navbar__list"><li class="c-navbar__item"><a class="c-navbar__link" href="atelier.html"' + cur('atelier') + '><span class="ul">' + t('atelier') + '</span>' + ARROW + '</a></li></ul></div>' +
        '</div>' +
      '</nav>' +
      '<div class="c-navbar__mobile-menu" id="mobile-menu" aria-hidden="true"><ul>' +
        ['collection', 'atelier', 'journal', 'about', 'all'].map(function (p) { return '<li><a href="' + p + '.html">' + t(p) + '</a></li>'; }).join('') +
        '<li class="c-navbar__mobile-langs">' + langLinks('ul') + '</li>' +
      '</ul></div>';
  }

  /* ---------- Footer ---------- */
  function footer() {
    function link(href, label, preview, color, attrs) {
      return '<li><a class="c-footer__links-link" href="' + href + '"' + (preview ? ' data-preview="' + preview + '" data-color="' + color + '"' : '') + (attrs || '') + '>' + label + '</a></li>';
    }
    var ext = ' target="_blank" rel="noopener noreferrer"';
    return '' +
      '<footer class="c-footer" data-footer>' +
        '<div class="c-footer__preview" aria-hidden="true"><img alt=""></div>' +
        '<div class="c-footer__container" data-footer-inner><div class="c-footer__inner">' +
          '<div class="c-footer__main">' +
            '<div class="c-footer__strapline t-display-s"><p>' + t('f1') + '</p><p>' + t('f2') + '</p><p>' + t('f3') + '</p><p>' + t('f4') + '</p></div>' +
            '<div class="c-footer__links"><ul class="c-footer__links-list"><li><span class="c-footer__links-title">' + t('collection') + '</span></li>' +
              ZS.pieces.map(function (p) { return link('piece.html?p=' + p.slug, esc(L(p.short)), p.images[0].n, p.color); }).join('') + '</ul></div>' +
            '<div class="c-footer__links"><ul class="c-footer__links-list"><li><span class="c-footer__links-title">' + t('explore') + '</span></li>' +
              link('atelier.html', t('atelier'), 'atelier-crepe', '#CE8EAC') + link('journal.html', t('journal'), 'paris-plates', '#B4D0A7') +
              link('about.html', t('about'), 'golestan-steps', '#D3B6AA') + link('all.html', t('all'), 'aseman-03', '#B1BDCA') + '</ul></div>' +
            '<div class="c-footer__links"><ul class="c-footer__links-list"><li><span class="c-footer__links-title">' + t('connect') + '</span></li>' +
              link('https://wa.me/' + WHATSAPP, t('contact'), '', '', ext) +
              link(INSTAGRAM, 'Instagram', '', '', ext) +
              '<li style="margin-top:var(--space-s)"><span class="c-footer__links-title">' + t('language') + '</span><span class="c-footer__langs">' + langLinks('c-footer__links-link') + '</span></li>' +
            '</ul></div>' +
          '</div>' +
          '<div class="c-footer__footer">' +
            '<svg class="c-footer__logo" viewBox="0 0 1000 118" role="img" aria-label="Zabihi Studio">' + WORDMARK + '</svg>' +
            '<div class="c-footer__copyright">© ' + new Date().getFullYear() + ' Zabihi Studio, ' + t('rights') + '.</div>' +
          '</div>' +
        '</div></div>' +
        '<div class="c-footer__bg" aria-hidden="true"></div>' +
      '</footer>';
  }

  /* ---------- Masonry (the reference's news and artist grids are masonry) ---------- */
  function masonry(items, n, ratio, render, colClass) {
    var cols = [], h = [];
    for (var i = 0; i < n; i++) { cols.push([]); h.push(0); }
    items.forEach(function (it, k) {
      var c = h.indexOf(Math.min.apply(null, h));
      cols[c].push(render(it, k));
      h[c] += ratio(it);
    });
    return cols.map(function (c) { return '<div class="' + colClass + '">' + c.join('') + '</div>'; }).join('');
  }
  function newsCols() { return desktop.matches ? 3 : 1; }
  function card(o) {
    var media = o.video ? video(o.video, o.img) : img(o.img, { alt: o.title });
    var attrs = o.href ? ' href="' + o.href + '"' : (o.video ? '' : ' href="' + IMG + o.img + '.jpg" data-zoom="' + o.zoom + '"');
    var tag = o.href || !o.video ? 'a' : 'div';
    var caption = captionOf(o.img, o.video);
    if (!caption && tag === 'a') attrs += ' aria-label="' + esc(o.title) + '"';
    return '<div class="c-card"><' + tag + ' class="c-card__link"' + attrs + '>' +
      '<div class="c-card__media" style="aspect-ratio:' + o.w + '/' + o.h + (o.bg ? ';background-color:' + o.bg : '') + '">' + media + '</div>' +
      (caption ? '<h3 class="c-card__title caps">' + esc(caption) + '</h3>' : '') + '</' + tag + '></div>';
  }
  function journalCards(list) {
    return list.map(function (e) { return { img: e.img, video: e.video, w: e.w, h: e.h, bg: e.bg, href: e.href, title: L(e.title) }; });
  }
  function drawMasonry(box, cards) {
    var draw = function () { box.innerHTML = masonry(cards, newsCols(), function (c) { return c.h / c.w; }, card, 'c-grid3__col'); wireMedia(box); };
    draw();
    desktop.addEventListener('change', draw);
  }

  /* ---------- Pages ---------- */
  function pageHome(main) {
    var G = piece('golestan'), A = piece('aseman'), M = piece('mahtab');
    var cols = [
      [{ href: 'piece.html?p=golestan', img: 'golestan-02', name: L(G.short) }, { href: 'atelier.html', img: 'atelier-crepe', name: t('atelier') }],
      [{ href: 'piece.html?p=aseman', img: 'aseman-01', name: L(A.short) }, { href: 'piece.html?p=golestan', img: 'golestan-steps', name: L(G.short) }],
      [{ href: 'piece.html?p=mahtab', img: 'mahtab-01', name: L(M.short) }, { href: 'atelier.html', video: 'atelier-cutting', poster: 'atelier-cutting-poster', name: t('atelier') }],
      [{ href: 'journal.html', img: 'golestan-louvre', name: L(ZS.journal[0].title) }, { href: 'piece.html?p=aseman', img: 'aseman-03', name: L(A.short) }]
    ];
    function item(o, k) {
      return '<a class="c-home__gallery-item" href="' + o.href + '"' + (o.video || !isProduct(o.img) ? ' aria-label="' + esc(o.name) + '"' : '') + '><div class="c-home__gallery-media-wrap">' +
        (o.video ? video(o.video, o.poster, 'c-home__gallery-media') : img(o.img, { cls: 'c-home__gallery-media', alt: o.name, sizes: '(min-width: 992px) 33vw, 50vw', eager: k === 0 })) +
        '</div>' + (captionOf(o.img, o.video) ? '<p class="c-home__gallery-item-name">' + esc(captionOf(o.img, o.video)) + '</p>' : '') + '</a>';
    }
    var words = t('strap').split(' ').map(function (w, i) { return '<span class="w"><span style="--i:' + i + '">' + esc(w) + '</span></span>'; }).join(' ');
    main.innerHTML = '' +
      '<div class="c-home">' +
        '<h1 class="u-visually-hide">Zabihi Studio — ' + esc(t('tagline')) + '</h1>' +
        '<div class="c-home__logo-row">' +
          '<div class="c-home__logo" aria-hidden="true" lang="en" dir="ltr">' + ['ZABIHI', 'STUDIO'].map(function (w, r) {
            return '<span class="c-home__logo-line" style="--row:' + r + '">' + Array.from(w).map(function (c, k) { return '<span class="ch"><span style="--i:' + k + '">' + c + '</span></span>'; }).join('') + '</span>';
          }).join('') + '</div>' +
          '<p class="c-home__tagline">' + esc(t('tagline')) + '</p>' +
        '</div>' +
        '<div class="c-home__parallax" data-parallax><div class="c-home__parallax-inner" data-parallax-inner><section class="c-home__gallery" aria-label="' + t('collection') + '">' +
          cols.map(function (c, i) { return '<div class="c-home__gallery-col" data-col="' + (i + 1) + '">' + c.map(function (o, j) { return item(o, i + j); }).join('') + '</div>'; }).join('') +
        '</section></div></div>' +
        '<div class="c-home__strapline t-display" data-split><span class="u-visually-hide">' + esc(t('strap')) + '</span><span aria-hidden="true">' + words + '</span></div>' +
        '<section class="c-home__news"><h2 class="c-home__news-title t-display" data-letters>' + t('journal') + '</h2>' +
          '<div class="c-grid3" data-masonry></div>' +
          '<div class="c-home__news-all"><a class="c-btn" href="journal.html">' + t('allEntries') + '</a></div>' +
        '</section>' +
      '</div>';
    drawMasonry(main.querySelector('[data-masonry]'), journalCards(ZS.journal.slice(0, 6)));
  }

  function pageJournal(main) {
    document.title = t('journal') + ' — Zabihi Studio';
    main.innerHTML = '<div class="c-page"><h1 class="c-page__title t-display" data-letters>' + t('journal') + '</h1><div class="c-grid3" data-masonry></div></div>';
    drawMasonry(main.querySelector('[data-masonry]'), journalCards(ZS.journal));
  }

  function pageAtelier(main) {
    document.title = t('atelier') + ' — Zabihi Studio';
    main.innerHTML = '<div class="c-page"><h1 class="c-page__title c-page__title--end t-display" data-letters>' + t('atelier') + '</h1><div class="c-grid3" data-masonry></div></div>';
    var zoomList = ZS.atelier.filter(function (a) { return !a.video && !a.href; }).map(function (a) { return a.img; });
    var cards = ZS.atelier.map(function (a) {
      return { img: a.img, video: a.video, w: a.w, h: a.h, href: a.href, zoom: zoomList.indexOf(a.img), title: pad(a.step) + ' — ' + L(a.title) };
    });
    var box = main.querySelector('[data-masonry]');
    drawMasonry(box, cards);
    box.addEventListener('click', function (e) {
      var a = e.target.closest('[data-zoom]');
      if (!a) return;
      e.preventDefault();
      zoom.open(zoomList, +a.getAttribute('data-zoom'), t('atelier'));
    });
  }

  function pageAbout(main) {
    document.title = t('about') + ' — Zabihi Studio';
    var ext = ' target="_blank" rel="noopener noreferrer" dir="ltr"';
    main.innerHTML = '' +
      '<div class="c-about">' +
        '<div class="c-about__main">' +
          '<h1 class="u-visually-hide">' + t('about') + ' — Zabihi Studio</h1>' +
          '<div class="c-about__strapline t-display-s"><p>' + esc(t('aboutStrap')) + '</p></div>' +
          '<div class="c-about__introduction t-display-s"><p>' + t('aboutIntro') + '</p></div>' +
        '</div>' +
        '<div class="c-about__contact">' +
          '<div class="c-about__contact-item"><span class="c-about__contact-name">WhatsApp</span><span class="c-about__contact-title">' + t('ordersSizing') + '</span><a class="c-about__contact-email ul ul--2" href="https://wa.me/' + WHATSAPP + '"' + ext + '>' + WHATSAPP_LABEL + '</a></div>' +
          '<div class="c-about__contact-item"><span class="c-about__contact-name">Instagram</span><span class="c-about__contact-title">' + t('newPieces') + '</span><a class="c-about__contact-email ul ul--2" href="' + INSTAGRAM + '"' + ext + '>@zabihistudio</a></div>' +
        '</div>' +
      '</div>';
  }

  function pageCollection(main) {
    document.title = t('collection') + ' — Zabihi Studio';
    var types = ['kaftan', 'cape'];
    var COPIES = 9;
    function set(copy) {
      return ZS.pieces.map(function (p, i) {
        var n = copy * ZS.pieces.length + i;
        return '<div class="c-artists__item" data-type="' + p.type + '" style="--n:' + Math.min(n, 14) + '"' + (copy !== 4 ? ' aria-hidden="true"' : '') + '>' +
          '<a class="c-artists__link" href="piece.html?p=' + p.slug + '"' + (copy !== 4 ? ' tabindex="-1"' : '') + '>' +
            '<h2 class="c-artists__heading t-display">' + esc(L(p.short)) + '</h2>' +
            '<div class="c-artists__media"><img src="' + IMG + p.images[0].n + '-sm.jpg" alt=""></div>' +
          '</a></div>';
      }).join('');
    }
    var html = '';
    for (var c = 0; c < COPIES; c++) html += set(c);
    main.innerHTML = '' +
      '<div class="c-artists">' +
        '<h1 class="u-visually-hide">' + t('collection') + '</h1>' +
        '<a class="c-artists__close" href="index.html">' + PLUS + '<span class="u-visually-hide">' + t('close') + '</span></a>' +
        '<p class="c-artists__strapline t-label">' + types.map(function (ty) { return '<span data-discipline="' + ty + '">' + t(ty) + '</span>'; }).join(' / ') + '</p>' +
        '<section class="c-artists__scroll"><div class="c-artists__list">' + html + '</div></section>' +
      '</div>';

    // Endless list (the reference repeats its artists): jump by whole sets so the jump can't be seen.
    var list = main.querySelector('.c-artists__list');
    var items = list.querySelectorAll('.c-artists__item');
    var discipline = main.querySelectorAll('[data-discipline]');
    var setH = 0;
    function measure() { setH = items[ZS.pieces.length].offsetTop - items[0].offsetTop; }
    function onScroll() {
      if (!setH) return;
      var top = list.offsetTop;
      if (scrollY < top + setH * 2) scrollTo(0, scrollY + setH * 3);
      else if (scrollY > top + setH * (COPIES - 4)) scrollTo(0, scrollY - setH * 3);
      var mid = innerHeight / 2, best = null, bd = Infinity;
      for (var i = 0; i < items.length; i++) {
        var r = items[i].getBoundingClientRect();
        var d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bd) { bd = d; best = items[i]; }
      }
      for (var j = 0; j < items.length; j++) items[j].classList.toggle('is-active', items[j] === best);
      var ty = best && best.getAttribute('data-type');
      for (var k = 0; k < discipline.length; k++) discipline[k].classList.toggle('is-inactive', discipline[k].getAttribute('data-discipline') !== ty);
    }
    requestAnimationFrame(function () {
      measure();
      scrollTo(0, list.offsetTop + setH * 4 - innerHeight / 2 + items[0].offsetHeight / 2);
      onScroll();
    });
    addEventListener('scroll', function () { requestAnimationFrame(onScroll); }, { passive: true });
    addEventListener('resize', function () { measure(); onScroll(); });
  }

  function pagePiece(main) {
    var p = piece(params.get('p')) || ZS.pieces[0];
    var i = ZS.pieces.indexOf(p);
    var prev = ZS.pieces[(i - 1 + ZS.pieces.length) % ZS.pieces.length];
    var next = ZS.pieces[(i + 1) % ZS.pieces.length];
    document.title = L(p.name) + ' — Zabihi Studio';
    var count = function (tg) { return p.images.filter(function (im) { return tg === 'all' || im.tag === tg; }).length; };
    var wa = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t('inquiry') + ' ' + L(p.name));
    var ext = ' target="_blank" rel="noopener noreferrer"';
    var details = [
      L(p.colour) + '.',
      L(p.care),
      t('sizes') + ': ' + p.sizes.map(function (s) { return s === 'One size' ? t('oneSize') : s; }).join(', ') + '.',
      priceOf(p) + ', ' + t('taxes') + '.',
      t('shipShort')
    ].join('\n');
    var GRID_ICON = '<svg viewBox="0 0 20 9" aria-hidden="true"><rect x="0" y="0" width="5" height="9"/><rect x="7.5" y="0" width="5" height="9"/><rect x="15" y="0" width="5" height="9"/></svg>';
    var EDIT_ICON = '<svg viewBox="0 0 9 9" aria-hidden="true"><rect x="0" y="0" width="9" height="9"/></svg>';
    main.innerHTML = '' +
      '<div class="c-artist">' +
        '<div class="c-artist__header">' +
          '<div class="c-artist__header-row">' +
            '<h1 class="c-artist__name t-display" data-letters>' + esc(L(p.short)) + '</h1>' +
            '<button type="button" class="c-artist__filter-btn t-display" data-filter-btn aria-expanded="false"><span class="c-artist__count" data-filter-count>(' + pad(count('all')) + ') </span><span data-filter-label>' + t('all') + '</span></button>' +
          '</div>' +
          '<div class="c-artist__filters t-display" data-filters><div class="c-artist__filters-items">' +
            ['all', 'look', 'detail'].map(function (tg, k) {
              return (k ? '<span class="c-artist__filter-sep">/</span> ' : '') + '<a href="#" class="c-artist__filter-item' + (tg === 'all' ? ' is-active' : '') + '" data-filter="' + tg + '">' + t(tg) + '<span class="c-artist__count">(' + pad(count(tg)) + ')</span></a> ';
            }).join('') +
          '</div></div>' +
        '</div>' +
        '<div class="c-artist__grid" data-grid id="work"></div>' +
        '<div class="c-artist__load-more-wrap"><a class="c-btn" href="' + wa + '"' + ext + '>' + t('contact') + '</a></div>' +
        '<div class="c-artist__about" id="bio">' +
          '<div class="c-artist__about-col">' +
            '<div class="c-artist__about-block"><div class="c-artist__about-block-title">Instagram</div><a class="c-artist__about-link" href="' + INSTAGRAM + '"' + ext + ' dir="ltr"><span class="ul ul--2">@zabihistudio</span></a></div>' +
            '<div class="c-artist__about-block"><div class="c-artist__about-block-title">WhatsApp</div><a class="c-artist__about-link" href="' + wa + '"' + ext + ' dir="ltr"><span class="ul ul--2">' + WHATSAPP_LABEL + '</span></a></div>' +
            '<div class="c-artist__about-block"><div class="c-artist__about-block-title">' + t('details') + '</div><p class="c-artist__about-text">' + esc(details) + '</p></div>' +
          '</div>' +
          '<div class="c-artist__about-col"><div class="c-artist__about-block-title">' + t('description') + '</div><div class="c-artist__about-bio"><p>' + esc(L(p.desc)) + '</p></div></div>' +
        '</div>' +
        '<nav class="c-artist__pager" aria-label="' + t('collection') + '">' +
          '<a href="piece.html?p=' + prev.slug + '"><span class="t-label" style="color:var(--secondary)">' + t('prev') + '</span><span class="t-display"><span class="ul ul--2">' + esc(L(prev.short)) + '</span></span></a>' +
          '<a href="piece.html?p=' + next.slug + '"><span class="t-label" style="color:var(--secondary)">' + t('next') + '</span><span class="t-display"><span class="ul ul--2">' + esc(L(next.short)) + '</span></span></a>' +
        '</nav>' +
      '</div>' +
      '<div class="c-artist__nav" data-artist-nav>' +
        '<button type="button" class="c-artist__nav-btn is-active" data-go="work"><span>' + t('work') + '</span></button>' +
        '<button type="button" class="c-artist__nav-btn" data-go="bio"><span>' + t('bio') + '</span></button>' +
        '<a class="c-artist__nav-btn" href="' + wa + '"' + ext + '><span>' + t('contact') + '</span></a>' +
        '<span class="c-artist__nav-sep">|</span>' +
        '<button type="button" class="c-artist__nav-btn is-active" data-layout="grid" aria-label="' + t('gridLayout') + '">' + GRID_ICON + '</button>' +
        '<button type="button" class="c-artist__nav-btn" data-layout="editorial" aria-label="' + t('editorialLayout') + '">' + EDIT_ICON + '</button>' +
      '</div>';

    var grid = main.querySelector('[data-grid]');
    var filter = 'all', layout = 'grid';
    var tablet = matchMedia('(min-width: 768px)');
    function visibleImages() { return p.images.filter(function (im) { return filter === 'all' || im.tag === filter; }); }
    function drawGrid() {
      var shown = visibleImages();
      var n = layout === 'editorial' ? 1 : (tablet.matches ? 3 : 2);
      grid.classList.toggle('is-editorial', layout === 'editorial');
      grid.innerHTML = masonry(shown, n, function (im) { return im.h / im.w; }, function (im, k) {
        return '<div class="c-artist__item"><a class="c-artist__item-link" href="' + IMG + im.n + '.jpg" data-zoom="' + k + '" aria-label="' + t('view') + ' ' + esc(L(p.short)) + ' ' + t('image') + ' ' + (k + 1) + '">' +
          img(im.n, { alt: L(p.name), w: im.w, h: im.h, eager: k < 3, sizes: layout === 'editorial' ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 33vw, 50vw' }) + '</a></div>';
      }, 'c-artist__grid-col');
      wireMedia(grid);
    }
    drawGrid();
    tablet.addEventListener('change', drawGrid);
    grid.addEventListener('click', function (e) {
      var a = e.target.closest('[data-zoom]');
      if (!a) return;
      e.preventDefault();
      zoom.open(visibleImages().map(function (im) { return im.n; }), +a.getAttribute('data-zoom'), L(p.name));
    });

    // The "(06) All" button opens the filter row, as on the reference
    var btn = main.querySelector('[data-filter-btn]');
    var panel = main.querySelector('[data-filters]');
    btn.addEventListener('click', function () {
      var open = !panel.classList.contains('is-open');
      panel.classList.toggle('is-open', open);
      panel.style.height = open ? panel.firstChild.offsetHeight + 'px' : '0px';
      btn.setAttribute('aria-expanded', String(open));
    });
    panel.addEventListener('click', function (e) {
      var a = e.target.closest('[data-filter]');
      if (!a) return;
      e.preventDefault();
      filter = a.getAttribute('data-filter');
      Array.prototype.forEach.call(panel.querySelectorAll('[data-filter]'), function (x) { x.classList.toggle('is-active', x === a); });
      main.querySelector('[data-filter-label]').textContent = t(filter);
      main.querySelector('[data-filter-count]').textContent = '(' + pad(count(filter)) + ') ';
      drawGrid();
    });

    // Black bottom bar: Work / Bio / Contact | grid / editorial
    var nav = main.querySelector('[data-artist-nav]');
    nav.addEventListener('click', function (e) {
      var g = e.target.closest('[data-go]');
      if (g) { document.getElementById(g.getAttribute('data-go')).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); return; }
      var lay = e.target.closest('[data-layout]');
      if (lay) {
        layout = lay.getAttribute('data-layout');
        Array.prototype.forEach.call(nav.querySelectorAll('[data-layout]'), function (x) { x.classList.toggle('is-active', x === lay); });
        drawGrid();
      }
    });
    var header = main.querySelector('.c-artist__header');
    var bio = document.getElementById('bio');
    function navState() {
      var foot = document.querySelector('[data-footer]');
      var footTop = foot ? foot.getBoundingClientRect().top : Infinity;
      nav.classList.toggle('is-visible', header.getBoundingClientRect().bottom < 0 && footTop > innerHeight * .9);
      var inBio = bio.getBoundingClientRect().top < innerHeight * .5;
      nav.querySelector('[data-go="work"]').classList.toggle('is-active', !inBio);
      nav.querySelector('[data-go="bio"]').classList.toggle('is-active', inBio);
    }
    addEventListener('scroll', function () { requestAnimationFrame(navState); }, { passive: true });
  }

  function pageAll(main) {
    document.title = t('all') + ' — Zabihi Studio';
    var media = [];
    function add(m) { if (!media.some(function (x) { return x.img === m.img; })) media.push(m); }
    ZS.pieces.forEach(function (p) { p.images.forEach(function (im) { add({ img: im.n, href: 'piece.html?p=' + p.slug }); }); });
    ZS.journal.forEach(function (e) { add({ img: e.img, video: e.video, href: e.href }); });
    ZS.atelier.forEach(function (a) { add({ img: a.img, video: a.video, href: 'atelier.html' }); });
    var cells = [];
    while (cells.length < 48) cells = cells.concat(media);
    cells = cells.slice(0, 48);
    main.innerHTML = '' +
      '<h1 class="u-visually-hide">' + t('allTitle') + '</h1>' +
      '<div class="c-all" data-all><div class="c-all__content">' +
        cells.map(function (m, k) {
          return '<a class="c-all__media" href="' + m.href + '" draggable="false"' + (k >= media.length ? ' tabindex="-1" aria-hidden="true"' : '') + '>' +
            (m.video ? video(m.video, m.img) : '<img class="fade" src="' + IMG + m.img + '-sm.jpg" alt="" loading="lazy" draggable="false">') + '</a>';
        }).join('') +
      '</div></div>' +
      '<button type="button" class="c-all__zoom-label" data-all-zoom><span class="ul">' + t('zoomOut') + '</span></button>';

    var el = main.querySelector('[data-all]');
    var x = 0, y = 0, s = 1, tx = 0, ty = 0, ts = 1, dragging = false, moved = 0, sx = 0, sy = 0;
    function clamp() {
      var w = el.offsetWidth * ts, h = el.offsetHeight * ts;
      var minX = Math.min(0, innerWidth - w), minY = Math.min(0, innerHeight - h);
      var maxX = Math.max(0, (innerWidth - w) / 2), maxY = Math.max(0, (innerHeight - h) / 2);
      tx = Math.max(minX, Math.min(maxX, tx)); ty = Math.max(minY, Math.min(maxY, ty));
    }
    function center() { tx = (innerWidth - el.offsetWidth * ts) / 2; ty = (innerHeight - el.offsetHeight * ts) / 2; clamp(); }
    function loop() {
      var k = reduced ? 1 : .12;
      x += (tx - x) * k; y += (ty - y) * k; s += (ts - s) * k;
      el.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) scale(' + s.toFixed(4) + ')';
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(function () { center(); x = tx; y = ty; loop(); });
    el.addEventListener('pointerdown', function (e) { dragging = true; moved = 0; sx = e.clientX; sy = e.clientY; el.classList.add('is-dragging'); });
    addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      moved += Math.abs(dx) + Math.abs(dy);
      tx += dx * 1.4; ty += dy * 1.4; sx = e.clientX; sy = e.clientY; clamp();
    });
    function end() { dragging = false; el.classList.remove('is-dragging'); }
    addEventListener('pointerup', end);
    addEventListener('pointercancel', end);
    el.addEventListener('click', function (e) { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    addEventListener('wheel', function (e) { e.preventDefault(); tx -= e.deltaX; ty -= e.deltaY; clamp(); }, { passive: false });
    addEventListener('resize', clamp);
    main.querySelector('[data-all-zoom]').addEventListener('click', function () {
      ts = ts === 1 ? Math.max(.25, Math.min(innerWidth / el.offsetWidth, innerHeight / el.offsetHeight)) : 1;
      center();
      this.querySelector('span').textContent = ts === 1 ? t('zoomOut') : t('zoomIn');
    });
  }

  /* ---------- Zoom viewer ---------- */
  var zoom = (function () {
    var el, list = [], at = 0, last;
    function build() {
      el = document.createElement('div');
      el.className = 'c-zoom';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '<div class="c-zoom__bar t-label"><span data-zoom-count></span><button type="button" data-zoom-close><span class="ul">' + t('close') + '</span></button></div>' +
        '<div class="c-zoom__stage"><img alt=""><button type="button" class="c-zoom__prev" data-step="-1"><span class="u-visually-hide">' + t('prev') + '</span></button><button type="button" class="c-zoom__next" data-step="1"><span class="u-visually-hide">' + t('next') + '</span></button></div>';
      document.body.appendChild(el);
      el.addEventListener('click', function (e) {
        var s = e.target.closest('[data-step]');
        if (s) { show(at + (+s.getAttribute('data-step'))); return; }
        if (e.target.closest('[data-zoom-close]')) close();
      });
      document.addEventListener('keydown', function (e) {
        if (!el.classList.contains('is-open')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') show(at + 1);
        if (e.key === 'ArrowLeft') show(at - 1);
      });
    }
    function show(k) {
      at = (k + list.length) % list.length;
      el.querySelector('img').src = IMG + list[at] + '.jpg';
      el.querySelector('[data-zoom-count]').textContent = '(' + pad(at + 1) + ') / ' + pad(list.length);
    }
    function open(names, k, label) {
      if (!el) build();
      list = names; last = document.activeElement;
      el.querySelector('img').alt = label || '';
      show(k);
      el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false');
      el.querySelector('[data-zoom-close]').focus();
    }
    function close() { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); if (last) last.focus(); }
    return { open: open };
  })();

  /* ---------- Menu, language, page transitions ---------- */
  function setMenu(open) {
    root.classList.toggle('menu-open', open);
    document.getElementById('mobile-menu').setAttribute('aria-hidden', String(!open));
    document.querySelector('[data-menu]').setAttribute('aria-expanded', String(open));
  }
  function go(href) {
    if (window.ZSMotion) { window.ZSMotion.leave(href); return; }
    location.href = href;
  }
  document.addEventListener('click', function (e) {
    var x;
    if (e.target.closest('[data-menu]')) { setMenu(!root.classList.contains('menu-open')); return; }
    if ((x = e.target.closest('[data-lang]'))) {
      e.preventDefault(); store('zs4:lang', x.getAttribute('data-lang'));
      var u = new URL(location.href); u.searchParams.delete('lang'); go(u.toString()); return;
    }
    var a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.hasAttribute('data-zoom')) return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search && url.hash)) return;
    e.preventDefault();
    go(url.toString());
  });
  addEventListener('pageshow', function (e) { if (e.persisted) root.classList.remove('is-changing', 'menu-open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('menu-open')) setMenu(false); });

  /* ---------- Footer hover previews (reference: tint + image) ---------- */
  function bindFooter() {
    var foot = document.querySelector('[data-footer]');
    if (!foot) return;
    var pv = foot.querySelector('.c-footer__preview'), pimg = pv.querySelector('img');
    var nav = document.querySelector('.c-navbar');
    Array.prototype.forEach.call(foot.querySelectorAll('[data-preview]'), function (a) {
      var n = a.getAttribute('data-preview');
      function on() { pimg.src = IMG + n + '-sm.jpg'; pv.classList.add('is-on'); foot.style.backgroundColor = a.getAttribute('data-color'); nav.classList.add('is-plain'); }
      function off() { pv.classList.remove('is-on'); foot.style.backgroundColor = ''; nav.classList.remove('is-plain'); }
      a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
      a.addEventListener('mouseleave', off); a.addEventListener('blur', off);
      a.addEventListener('pointerover', function () { new Image().src = IMG + n + '-sm.jpg'; }, { once: true });
    });
  }

  /* ---------- Media ---------- */
  var io = 'IntersectionObserver' in window;
  var vo = io ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      var v = en.target;
      if (en.isIntersecting && !reduced) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else v.pause();
    });
  }, { threshold: .1 }) : null;
  var ro = io ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); } });
  }, { threshold: .15 }) : null;
  function wireMedia(scope) {
    Array.prototype.forEach.call(scope.querySelectorAll('img.fade'), function (im) {
      var done = function () { im.classList.add('is-loaded'); };
      if (im.complete && im.naturalWidth) done(); else { im.addEventListener('load', done); im.addEventListener('error', done); }
    });
    Array.prototype.forEach.call(scope.querySelectorAll('video[data-autoplay]'), function (v) {
      v.muted = true; v.classList.add('is-loaded');
      if (vo) vo.observe(v);
    });
    Array.prototype.forEach.call(scope.querySelectorAll('[data-split]'), function (el) { if (ro) ro.observe(el); else el.classList.add('is-in'); });
    if (window.ZSMotion) window.ZSMotion.scan(scope);
  }

  /* ---------- Scroll motion (home parallax, footer parallax, navbar logo) ---------- */
  function scrollMotion() {
    var nav = document.querySelector('.c-navbar');
    var par = document.querySelector('[data-parallax]');
    var inner = document.querySelector('[data-parallax-inner]');
    var cols = par ? par.querySelectorAll('.c-home__gallery-col') : [];
    var SPEED = [0, 140, 60, 200];
    var foot = document.querySelector('[data-footer]');
    var footInner = document.querySelector('[data-footer-inner]');
    var bg = foot && foot.querySelector('.c-footer__bg');
    var rtl = lang.dir === 'rtl';
    var ticking = false;
    function frame() {
      ticking = false;
      var vh = innerHeight;
      if (par && desktop.matches && !reduced) {
        var r = par.getBoundingClientRect();
        var p = Math.min(Math.max((vh - r.top) / (vh + r.height), 0), 1);
        inner.style.transform = 'translate3d(' + (rtl ? 15 - p * 10 : -15 + p * 10) + 'vw,0,0)';
        for (var i = 0; i < cols.length; i++) cols[i].style.transform = 'translate3d(0,' + (-p * SPEED[i]).toFixed(1) + 'px,0)';
      }
      if (foot && footInner && !reduced) {
        var fr = foot.getBoundingClientRect();
        var q = Math.min(Math.max((vh - fr.top) / vh, 0), 1);
        footInner.style.transform = 'translate3d(0,' + ((1 - q) * -30).toFixed(2) + 'vh,0)';
        bg.style.setProperty('--o', (.1 * (1 - q)).toFixed(3));
      } else if (bg) bg.style.setProperty('--o', '0');
    }
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
    addEventListener('resize', frame);
    frame();
  }

  /* ---------- Loader ---------- */
  function intro() {
    var ready = function () { root.classList.add('is-ready'); };
    if (!root.classList.contains('has-loader')) { requestAnimationFrame(ready); return; }
    var loader = document.querySelector('.loader');
    var started = Date.now(), done = false;
    requestAnimationFrame(function () { loader.classList.add('is-in'); });
    function out() {
      if (done) return;
      done = true;
      setTimeout(function () {
        loader.classList.add('is-out');
        ready();
        try { sessionStorage.setItem('zs4:intro', '1'); } catch (e) {}
        setTimeout(function () { root.classList.remove('has-loader'); }, 1100);
      }, Math.max(0, 1500 - (Date.now() - started)));
    }
    if (document.readyState === 'complete') out(); else addEventListener('load', out);
    setTimeout(out, 4000);
  }

  /* ---------- Boot ---------- */
  document.body.insertAdjacentHTML('afterbegin', navbar());
  var main = document.getElementById('main');
  var pages = { home: pageHome, collection: pageCollection, piece: pagePiece, journal: pageJournal, atelier: pageAtelier, about: pageAbout, all: pageAll };
  (pages[page] || pageHome)(main);
  if (page !== 'collection' && page !== 'all') main.insertAdjacentHTML('afterend', footer());
  wireMedia(document);
  bindFooter();
  scrollMotion();
  intro();
  if (window.ZSMotion) window.ZSMotion.init({ view: t('view'), zoom: '+', drag: t('drag') });
})();
