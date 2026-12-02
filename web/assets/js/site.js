/* Zabihi Studio v4: renders the shell and pages from content.js and wires up the interactions. */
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
  var INSTAGRAM = 'https://www.instagram.com/zabihistudio';
  var IMG = 'assets/img/';
  var VID = 'assets/video/';
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Language, currency, storage ---------- */
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }
  var params = new URLSearchParams(location.search);
  var code = params.get('lang') || store('zs4:lang') || 'fa';
  var lang = LANGS.filter(function (l) { return l.code === code; })[0] || LANGS[0];
  if (params.get('lang')) store('zs4:lang', lang.code);
  var currency = store('zs4:cur') || (lang.code === 'ar' ? 'AED' : 'EUR');
  if (currency !== 'EUR' && currency !== 'AED') currency = 'EUR';
  root.lang = lang.code;
  root.dir = lang.dir;

  function t(k) { var e = ZS.t[k]; return e ? (e[lang.code] || e.en) : k; }
  function L(o) { return o[lang.code] || o.en; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n) { return new Intl.NumberFormat(lang.locale).format(n); }
  function money(v) { return new Intl.NumberFormat(lang.locale, { style: 'currency', currency: currency, maximumFractionDigits: 0 }).format(v); }
  function piece(slug) { return ZS.pieces.filter(function (p) { return p.slug === slug; })[0]; }
  function srcset(n) { return IMG + n + '-sm.jpg 900w, ' + IMG + n + '.jpg 1800w'; }
  function img(n, opts) {
    opts = opts || {};
    return '<img class="fade' + (opts.cls ? ' ' + opts.cls : '') + '" src="' + IMG + n + '-sm.jpg" srcset="' + srcset(n) + '" sizes="' + (opts.sizes || '(min-width: 992px) 33vw, 50vw') + '"' +
      ' alt="' + esc(opts.alt || '') + '"' + (opts.eager ? ' fetchpriority="high"' : ' loading="lazy"') + (opts.w ? ' width="' + opts.w + '" height="' + opts.h + '"' : '') + '>';
  }
  function video(n, poster) {
    return '<video class="fade" src="' + VID + n + '.mp4" poster="' + IMG + poster + '.jpg" muted loop playsinline preload="metadata" data-autoplay aria-hidden="true"></video>';
  }
  function typeLabel(p) { return t(p.type); }

  var ARROW = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14M11 4l6 6-6 6" stroke-width="1.2"/></svg>';

  /* ---------- Shell ---------- */
  function langLinks() {
    return LANGS.map(function (l) {
      return '<li><a href="?lang=' + l.code + '" data-lang="' + l.code + '" hreflang="' + l.code + '" lang="' + l.code + '"' + (l.code === lang.code ? ' aria-current="true"' : '') + '><span class="ul">' + l.code.toUpperCase() + '</span></a></li>';
    }).join('');
  }
  var page = document.body.getAttribute('data-page');
  function cur(p) { return page === p ? ' aria-current="page"' : ''; }

  function nav() {
    return '' +
      '<a class="skip" href="#main">' + t('skip') + '</a>' +
      '<nav class="nav label" aria-label="' + t('menu') + '">' +
        '<div class="nav__group nav__group--start">' +
          '<a class="nav__link" href="collection.html" data-index-toggle aria-controls="index-overlay" aria-expanded="false"><span class="ul">' + t('collection') + '</span>' + ARROW + '</a>' +
          '<ul class="nav__list nav__list--slash">' +
            '<li><a href="atelier.html"' + cur('atelier') + '><span class="ul' + (page === 'atelier' ? ' is-active' : '') + '">' + t('atelier') + '</span></a></li>' +
            '<li><a href="journal.html"' + cur('journal') + '><span class="ul' + (page === 'journal' ? ' is-active' : '') + '">' + t('journal') + '</span></a></li>' +
          '</ul>' +
        '</div>' +
        '<a class="nav__logo" href="index.html" aria-label="Zabihi Studio — ' + t('home') + '"><svg viewBox="0 0 46 46" aria-hidden="true"><text x="23" y="33" text-anchor="middle" font-size="32">Z</text><ellipse cx="23" cy="23" rx="17" ry="5.5" transform="rotate(-20 23 23)"/></svg></a>' +
        '<div class="nav__group nav__group--end">' +
          '<ul class="nav__list nav__lang">' + langLinks() + '</ul>' +
          '<button type="button" class="nav__link" data-bag-open aria-controls="bag"><span class="ul">' + t('bag') + ' (<span data-bag-count>0</span>)</span></button>' +
          '<button type="button" class="nav__burger" data-menu-toggle aria-controls="mobile-menu" aria-expanded="false"><span></span><span></span><span class="sr-only">' + t('menu') + '</span></button>' +
        '</div>' +
      '</nav>' +
      '<div class="mobile-menu label" id="mobile-menu" aria-hidden="true">' +
        '<a href="collection.html">' + t('collection') + '</a>' +
        '<a href="atelier.html">' + t('atelier') + '</a>' +
        '<a href="journal.html">' + t('journal') + '</a>' +
        '<ul class="nav__list">' + langLinks() + '</ul>' +
      '</div>' +
      '<div class="index-overlay" id="index-overlay" aria-hidden="true" data-preview-host>' +
        '<div class="preview" aria-hidden="true"><img alt=""></div>' +
        '<div class="index-overlay__inner">' +
          '<ul class="index-overlay__list">' + ZS.pieces.map(function (p) {
            return '<li class="index-overlay__item"><a href="piece.html?p=' + p.slug + '" data-preview="' + p.images[0].n + '" data-color="' + p.color + '"><span class="display ul ul--thick">' + esc(L(p.short)) + '</span><span class="label">' + typeLabel(p) + '</span></a></li>';
          }).join('') + '</ul>' +
          '<div class="index-overlay__foot label"><a href="collection.html"><span class="ul">' + t('collection') + ' (' + num(ZS.pieces.length) + ')</span></a><button type="button" data-index-close><span class="ul">' + t('close') + '</span></button></div>' +
        '</div>' +
      '</div>' +
      '<div class="scrim" data-bag-close></div>' +
      '<aside class="bag" id="bag" role="dialog" aria-modal="true" aria-label="' + t('bag') + '" aria-hidden="true">' +
        '<div class="bag__head label"><span>' + t('bag') + ' (<span data-bag-count>0</span>)</span><button type="button" data-bag-close><span class="ul">' + t('close') + '</span></button></div>' +
        '<div class="bag__body" data-bag-body></div>' +
        '<div class="bag__foot" data-bag-foot></div>' +
      '</aside>' +
      '<div class="toast" role="status" aria-live="polite"></div>';
  }

  function footer() {
    return '' +
      '<footer class="footer" data-preview-host data-footer>' +
        '<div class="preview" aria-hidden="true"><img alt=""></div>' +
        '<div class="footer__inner" data-footer-inner>' +
          '<div class="footer__main">' +
            '<div class="footer__strap"><p>' + t('f1') + '</p><p>' + t('f2') + '</p><p>' + t('f3') + '</p><p>' + t('f4') + '</p></div>' +
            '<div class="footer__col"><span class="label">' + t('collection') + '</span>' + ZS.pieces.map(function (p) {
              return '<a class="ul" href="piece.html?p=' + p.slug + '" data-preview="' + p.images[0].n + '" data-color="' + p.color + '">' + esc(L(p.short)) + '</a>';
            }).join('') + '</div>' +
            '<div class="footer__col"><span class="label">' + t('explore') + '</span>' +
              '<a class="ul" href="collection.html" data-preview="golestan-steps" data-color="#D3B6AA">' + t('collection') + '</a>' +
              '<a class="ul" href="atelier.html" data-preview="atelier-crepe" data-color="#CE8EAC">' + t('atelier') + '</a>' +
              '<a class="ul" href="journal.html" data-preview="paris-plates" data-color="#B4D0A7">' + t('journal') + '</a>' +
            '</div>' +
            '<div class="footer__col"><span class="label">' + t('connect') + '</span>' +
              '<a class="ul" href="' + INSTAGRAM + '" target="_blank" rel="noopener">Instagram</a>' +
              '<a class="ul" href="https://wa.me/' + WHATSAPP + '" target="_blank" rel="noopener">WhatsApp</a>' +
              '<span class="label" style="margin-top:var(--space-s)">' + t('language') + '</span>' +
              '<ul class="nav__list label">' + langLinks() + '</ul>' +
              '<ul class="nav__list nav__list--slash label">' + ['EUR', 'AED'].map(function (c) { return '<li><a href="#" data-cur="' + c + '"' + (c === currency ? ' aria-current="true"' : '') + '><span class="ul' + (c === currency ? ' is-active' : '') + '">' + c + '</span></a></li>'; }).join('') + '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer__bottom">' +
            '<svg class="footer__mark" viewBox="0 0 1000 118" role="img" aria-label="Zabihi Studio"><text x="0" y="104" textLength="1000" lengthAdjust="spacingAndGlyphs" font-size="136">ZABIHI STUDIO</text></svg>' +
            '<div class="footer__copy label"><span>' + t('rights') + '</span><span>© ' + new Date().getFullYear() + ' Zabihi Studio</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="footer__shade" aria-hidden="true"></div>' +
      '</footer>';
  }

  /* ---------- Components ---------- */
  function tile(o) {
    return '<a class="tile" href="' + o.href + '">' +
      '<div class="tile__media">' + (o.video ? video(o.video, o.poster) : img(o.img, { alt: o.alt, sizes: '(min-width: 992px) 33vw, 50vw', eager: o.eager }) + (o.alt2 ? img(o.alt2, { cls: 'alt', sizes: '(min-width: 992px) 33vw, 50vw' }) : '')) + '</div>' +
      '<div class="tile__cap label"><span>' + esc(o.cap) + '</span><span class="muted">' + esc(o.cap2 || '') + '</span></div>' +
    '</a>';
  }

  function entry(e, withText) {
    return '<article class="entry reveal"><a class="entry__link" href="' + e.href + '">' +
      '<div class="entry__media" style="aspect-ratio:' + e.w + '/' + e.h + ';background-color:' + e.bg + '">' + (e.video ? video(e.video, e.img) : img(e.img, { alt: L(e.title) })) + '</div>' +
      '<h3 class="label caps">' + esc(L(e.title)) + '</h3>' +
      (withText ? '<p class="entry__text">' + esc(L(e.text)) + '</p>' : '') +
    '</a></article>';
  }

  /* ---------- Pages ---------- */
  function pageHome(main) {
    var G = piece('golestan'), A = piece('aseman'), M = piece('mahtab');
    var cols = [
      [
        { href: 'piece.html?p=golestan', img: 'golestan-02', alt2: 'golestan-01', cap: L(G.short), cap2: typeLabel(G), alt: L(G.name), eager: true },
        { href: 'atelier.html#step-1', img: 'atelier-crepe', cap: t('atelier'), cap2: t('s1t') }
      ],
      [
        { href: 'piece.html?p=aseman', img: 'aseman-01', alt2: 'aseman-02', cap: L(A.short), cap2: typeLabel(A), alt: L(A.name) },
        { href: 'piece.html?p=golestan', img: 'golestan-steps', cap: L(G.short), cap2: typeLabel(G) }
      ],
      [
        { href: 'piece.html?p=mahtab', img: 'mahtab-01', alt2: 'mahtab-02', cap: L(M.short), cap2: typeLabel(M), alt: L(M.name) },
        { href: 'atelier.html#step-3', video: 'atelier-cutting', poster: 'atelier-cutting-poster', cap: t('atelier'), cap2: t('s3t') }
      ],
      [
        { href: 'journal.html', img: 'golestan-louvre', cap: L(ZS.journal[0].title), cap2: t('journal') },
        { href: 'piece.html?p=aseman', img: 'aseman-03', cap: L(A.short), cap2: t('detail') }
      ]
    ];
    var words = t('strap').split(' ').map(function (w, i) { return '<span class="w"><span style="--i:' + i + '">' + esc(w) + '</span></span>'; }).join(' ');
    main.innerHTML = '' +
      '<section class="home-hero" data-hero>' +
        '<h1 class="sr-only">Zabihi Studio — ' + esc(t('tagline')) + '</h1>' +
        '<div class="home-hero__row">' +
          '<p class="home-hero__mark" aria-hidden="true" lang="en" dir="ltr"><span><i>Zabihi</i></span><span><i>Studio</i></span></p>' +
          '<p class="home-hero__tagline">' + esc(t('tagline')) + '</p>' +
        '</div>' +
      '</section>' +
      '<div class="home-parallax" data-parallax><div class="home-parallax__inner" data-parallax-inner><section class="home-gallery" aria-label="' + t('collection') + '">' +
        cols.map(function (c, i) { return '<div class="home-gallery__col" data-col="' + (i + 1) + '">' + c.map(tile).join('') + '</div>'; }).join('') +
      '</section></div></div>' +
      '<div class="strapline" data-split><p class="display">' + words + '</p></div>' +
      '<section class="journal" id="journal"><h2 class="display journal__title">' + t('journal') + '</h2>' +
        '<div class="journal__grid">' + ZS.journal.slice(0, 6).map(function (e) { return entry(e, false); }).join('') + '</div>' +
        '<div class="journal__all"><a class="btn" href="journal.html">' + t('allEntries') + '</a></div>' +
      '</section>';
  }

  function pageCollection(main) {
    document.title = t('collection') + ' — Zabihi Studio';
    main.classList.add('page');
    main.innerHTML = '' +
      '<header class="page-head"><h1 class="display">' + t('collection') + '<span class="count">(' + num(ZS.pieces.length) + ')</span></h1><p class="page-head__intro">' + t('collectionIntro') + '</p></header>' +
      '<div class="pieces">' + ZS.pieces.map(function (p, i) {
        return '<a class="piece-card reveal" href="piece.html?p=' + p.slug + '">' +
          '<div class="piece-card__head"><h2 class="label caps">' + esc(L(p.short)) + '</h2><span class="label muted">' + typeLabel(p) + '</span></div>' +
          '<div class="tile__media">' + img(p.images[0].n, { alt: L(p.name), eager: i < 3 }) + (p.images[1] ? img(p.images[1].n, { cls: 'alt' }) : '') + '</div>' +
          '<div class="piece-card__meta label"><span class="muted">' + esc(L(p.colour)) + '</span><span>' + money(p.price[currency]) + '</span></div>' +
        '</a>';
      }).join('') + '</div>';
    // hover-swap uses the same rule as home tiles
    Array.prototype.forEach.call(main.querySelectorAll('.piece-card'), function (c) { c.classList.add('tile'); c.style.paddingBottom = '0'; });
  }

  function pagePiece(main) {
    var p = piece(params.get('p')) || ZS.pieces[0];
    var i = ZS.pieces.indexOf(p);
    var prev = ZS.pieces[(i - 1 + ZS.pieces.length) % ZS.pieces.length];
    var next = ZS.pieces[(i + 1) % ZS.pieces.length];
    document.title = L(p.name) + ' — Zabihi Studio';
    main.classList.add('page');
    var tags = ['look', 'detail'].filter(function (tg) { return p.images.some(function (im) { return im.tag === tg; }); });
    var count = function (tg) { return p.images.filter(function (im) { return im.tag === tg; }).length; };
    var msg = encodeURIComponent(t('inquiry') + ' ' + L(p.name));
    main.innerHTML = '' +
      '<header class="piece-head">' +
        '<p class="label muted">' + typeLabel(p) + ' · ' + esc(L(p.colour)) + '</p>' +
        '<h1 class="display">' + esc(L(p.short)) + '</h1>' +
        '<div class="filters label" role="group" aria-label="' + t('view') + '">' +
          '<button type="button" data-filter="all" aria-pressed="true">(' + num(p.images.length) + ') <span class="ul is-active">' + t('all') + '</span></button>' +
          (tags.length > 1 ? tags.map(function (tg) { return '<button type="button" data-filter="' + tg + '" aria-pressed="false"><span class="ul">' + t(tg) + '</span> (' + num(count(tg)) + ')</button>'; }).join('') : '') +
        '</div>' +
      '</header>' +
      '<div class="gallery">' + p.images.map(function (im, k) {
        return '<figure class="gallery__item" data-tag="' + im.tag + '" data-index="' + k + '" style="aspect-ratio:' + im.w + '/' + im.h + '"><button type="button" class="sr-only">' + t('view') + ' ' + (k + 1) + '</button>' + img(im.n, { alt: L(p.name), eager: k < 3, w: im.w, h: im.h }) + '</figure>';
      }).join('') + '</div>' +
      '<section class="piece-info">' +
        '<div class="piece-info__desc">' +
          '<h2 class="label" style="margin-bottom:var(--space-s)">' + t('description') + '</h2>' +
          '<p>' + esc(L(p.desc)) + '</p>' +
          '<div class="piece-info__sections">' +
            '<div><h3 class="label">' + t('care') + '</h3><p>' + esc(L(p.care)) + '</p></div>' +
            '<div><h3 class="label">' + t('shipping') + '</h3><p>' + t('shipText') + '</p></div>' +
          '</div>' +
        '</div>' +
        '<aside class="piece-info__side">' +
          '<h2 class="label" style="margin-bottom:var(--space-s)">' + t('details') + '</h2>' +
          '<dl class="meta">' +
            '<div><dt>' + t('price') + '</dt><dd>' + money(p.price[currency]) + ' <span class="muted">· ' + t('taxes') + '</span></dd></div>' +
            '<div><dt>' + t('colour') + '</dt><dd>' + esc(L(p.colour)) + '</dd></div>' +
            '<div><dt>' + t('sizes') + '</dt><dd>' + p.sizes.map(function (s) { return s === 'One size' ? t('oneSize') : s; }).join(' / ') + '</dd></div>' +
          '</dl>' +
          '<form class="buy" data-buy>' +
            '<label class="sr-only" for="size">' + t('size') + '</label>' +
            '<select id="size" name="size"><option value="">' + t('chooseSize') + '</option>' + p.sizes.map(function (s) { return '<option value="' + s + '">' + (s === 'One size' ? t('oneSize') : s) + '</option>'; }).join('') + '</select>' +
            '<button class="btn btn--ink" type="submit">' + t('addToBag') + '</button>' +
            '<a class="btn" href="https://wa.me/' + WHATSAPP + '?text=' + msg + '" target="_blank" rel="noopener">' + t('askWhatsapp') + '</a>' +
            '<p class="buy__hint" aria-live="polite"></p>' +
          '</form>' +
        '</aside>' +
      '</section>' +
      '<nav class="piece-nav" aria-label="' + t('collection') + '">' +
        '<a href="piece.html?p=' + prev.slug + '"><span class="label muted">' + t('prev') + '</span><span class="display ul ul--thick">' + esc(L(prev.short)) + '</span></a>' +
        '<a href="piece.html?p=' + next.slug + '"><span class="label muted">' + t('next') + '</span><span class="display ul ul--thick">' + esc(L(next.short)) + '</span></a>' +
      '</nav>' +
      '<div class="lightbox" role="dialog" aria-modal="true" aria-label="' + esc(L(p.name)) + '" aria-hidden="true">' +
        '<div class="lightbox__bar label"><span data-lb-count></span><button type="button" data-lb-close><span class="ul">' + t('close') + '</span></button></div>' +
        '<div class="lightbox__stage"><img alt="' + esc(L(p.name)) + '"><button type="button" class="lightbox__prev" data-lb-step="-1"><span class="sr-only">' + t('prev') + '</span></button><button type="button" class="lightbox__next" data-lb-step="1"><span class="sr-only">' + t('next') + '</span></button></div>' +
        '<div style="height:20px"></div>' +
      '</div>';

    var form = main.querySelector('[data-buy]');
    var select = form.querySelector('select');
    if (p.sizes.length === 1) select.value = p.sizes[0];
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hint = form.querySelector('.buy__hint');
      if (!select.value) { hint.textContent = t('pickSize'); select.focus(); return; }
      hint.textContent = '';
      bagAdd(p.slug, select.value);
      openBag();
    });

    // Filters
    var items = main.querySelectorAll('.gallery__item');
    main.querySelector('.filters').addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]');
      if (!b) return;
      var f = b.getAttribute('data-filter');
      Array.prototype.forEach.call(this.querySelectorAll('[data-filter]'), function (x) {
        var on = x === b;
        x.setAttribute('aria-pressed', on);
        x.querySelector('.ul').classList.toggle('is-active', on);
      });
      Array.prototype.forEach.call(items, function (it) { it.hidden = !(f === 'all' || it.getAttribute('data-tag') === f); });
    });

    // Lightbox
    var lb = main.querySelector('.lightbox');
    var lbImg = lb.querySelector('img');
    var at = 0, lastFocus = null;
    function visible() { return Array.prototype.filter.call(items, function (it) { return !it.hidden; }); }
    function show(k) {
      var v = visible();
      at = (k + v.length) % v.length;
      var im = p.images[+v[at].getAttribute('data-index')];
      lbImg.src = IMG + im.n + '.jpg';
      lb.querySelector('[data-lb-count]').textContent = num(at + 1) + ' / ' + num(v.length);
    }
    function openLb(k) { lastFocus = document.activeElement; show(k); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); lb.querySelector('[data-lb-close]').focus(); }
    function closeLb() { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); if (lastFocus) lastFocus.focus(); }
    main.querySelector('.gallery').addEventListener('click', function (e) {
      var it = e.target.closest('.gallery__item');
      if (it) openLb(visible().indexOf(it));
    });
    lb.addEventListener('click', function (e) {
      var s = e.target.closest('[data-lb-step]');
      if (s) { var d = +s.getAttribute('data-lb-step'); show(at + (lang.dir === 'rtl' ? -d : d)); return; }
      if (e.target.closest('[data-lb-close]')) closeLb();
    });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowRight') show(at + (lang.dir === 'rtl' ? -1 : 1));
      if (e.key === 'ArrowLeft') show(at + (lang.dir === 'rtl' ? 1 : -1));
    });
  }

  function pageAtelier(main) {
    document.title = t('atelier') + ' — Zabihi Studio';
    main.classList.add('page', 'page--masthead');
    function fig(n, w, h) { return '<figure style="aspect-ratio:' + w + '/' + h + '">' + img(n, { sizes: '(min-width: 992px) 28vw, 50vw', w: w, h: h }) + '</figure>'; }
    function vfig(n, poster) { return '<figure style="aspect-ratio:540/960">' + video(n, poster) + '</figure>'; }
    var steps = [
      { media: fig('atelier-crepe', 675, 900) + fig('atelier-table', 675, 900) },
      { media: fig('atelier-pattern', 675, 900) + fig('atelier-camera', 900, 675) },
      { media: vfig('atelier-cutting', 'atelier-cutting-poster'), one: true },
      { media: vfig('atelier-sewing', 'atelier-sewing-poster'), one: true },
      { media: fig('aseman-02', 600, 900) + fig('golestan-01', 600, 900) }
    ];
    main.innerHTML = '' +
      '<header class="masthead" data-masthead><h1 class="sr-only">' + t('atelier') + ' — Zabihi Studio</h1>' +
        '<svg viewBox="0 0 1000 150" aria-hidden="true"><text x="0" y="126" textLength="1000" lengthAdjust="spacingAndGlyphs" font-size="170">ZABIHI STUDIO</text></svg>' +
        '<div class="masthead__cap label"><span>' + t('atelier') + '</span><span>' + t('howMade') + '</span></div>' +
      '</header>' +
      '<section class="statement"><p class="label muted" style="margin-bottom:var(--space-s)">' + t('atelier') + '</p><h2 class="display">' + esc(t('atelierStatement')) + '</h2><p class="statement__intro">' + esc(t('atelierIntro')) + '</p></section>' +
      '<section class="process"><h2 class="label process__label">' + t('howMade') + '</h2>' +
        steps.map(function (s, k) {
          var n = k + 1;
          return '<article class="step" id="step-' + n + '">' +
            '<div class="step__text"><span class="step__num">' + num(0) + num(n) + '</span><h3 class="step__title">' + t('s' + n + 't') + '</h3><p>' + esc(t('s' + n)) + '</p></div>' +
            '<div class="step__media' + (s.one ? ' step__media--one' : '') + ' reveal">' + s.media + '</div>' +
          '</article>';
        }).join('') +
      '</section>' +
      '<section class="identity">' +
        '<figure class="reveal"><img class="fade" src="' + IMG + 'monogram.jpg" alt="' + t('monogram') + ' Zabihi Studio" loading="lazy" width="1200" height="1200"><figcaption class="label">' + t('monogram') + '</figcaption></figure>' +
        '<figure class="reveal"><img class="fade" src="' + IMG + 'wordmark.jpg" alt="' + t('wordmark') + ' Zabihi Studio" loading="lazy" width="1400" height="1082"><figcaption class="label">' + t('wordmark') + '</figcaption></figure>' +
        '<div class="identity__text"><h2 class="display">' + t('markTitle') + '</h2><p>' + esc(t('markText')) + '</p></div>' +
      '</section>' +
      '<section class="contact" id="contact"><h2 class="display">' + t('writeUs') + '</h2><p>' + esc(t('writeText')) + '</p>' +
        '<div class="contact__links"><a class="btn btn--ink" href="https://wa.me/' + WHATSAPP + '" target="_blank" rel="noopener">WhatsApp</a><a class="btn" href="' + INSTAGRAM + '" target="_blank" rel="noopener">Instagram</a></div>' +
      '</section>';
  }

  function pageJournal(main) {
    document.title = t('journal') + ' — Zabihi Studio';
    main.classList.add('page');
    main.innerHTML = '' +
      '<header class="page-head"><h1 class="display">' + t('journal') + '<span class="count">(' + num(ZS.journal.length) + ')</span></h1><p class="page-head__intro">' + t('journalIntro') + '</p></header>' +
      '<section class="journal journal--page"><div class="journal__grid">' + ZS.journal.map(function (e) { return entry(e, true); }).join('') + '</div></section>';
  }

  /* ---------- Bag ---------- */
  function bagGet() { try { return JSON.parse(store('zs4:bag') || '[]').filter(function (i) { return piece(i.slug); }); } catch (e) { return []; } }
  function bagSet(items) { store('zs4:bag', JSON.stringify(items)); renderBag(); }
  function bagAdd(slug, size) {
    var items = bagGet();
    var hit = items.filter(function (i) { return i.slug === slug && i.size === size; })[0];
    if (hit) hit.qty += 1; else items.push({ slug: slug, size: size, qty: 1 });
    bagSet(items);
    toast(t('added'));
  }
  function renderBag() {
    var items = bagGet();
    var n = items.reduce(function (a, i) { return a + i.qty; }, 0);
    Array.prototype.forEach.call(document.querySelectorAll('[data-bag-count]'), function (el) { el.textContent = num(n); });
    var body = document.querySelector('[data-bag-body]'), foot = document.querySelector('[data-bag-foot]');
    if (!items.length) {
      body.innerHTML = '<p class="muted">' + t('bagEmpty') + '</p>';
      foot.innerHTML = '<a class="btn" href="collection.html">' + t('collection') + '</a>';
      return;
    }
    var total = 0;
    body.innerHTML = items.map(function (i, k) {
      var p = piece(i.slug);
      total += p.price[currency] * i.qty;
      return '<div class="bag__item"><img src="' + IMG + p.images[0].n + '-sm.jpg" alt="" width="72" height="96">' +
        '<div><a href="piece.html?p=' + p.slug + '" class="label">' + esc(L(p.name)) + '</a><br><span class="muted">' + t('size') + ': ' + (i.size === 'One size' ? t('oneSize') : i.size) + ' · ' + num(i.qty) + ' × ' + money(p.price[currency]) + '</span></div>' +
        '<button type="button" class="label" data-remove="' + k + '"><span class="ul">' + t('remove') + '</span></button></div>';
    }).join('');
    foot.innerHTML = '<div class="bag__total"><span>' + t('subtotal') + '</span><span>' + money(total) + '</span></div>' +
      '<p class="muted" style="font-size:13px">' + t('bagNote') + '</p>' +
      '<button type="button" class="btn btn--ink" data-checkout>' + t('checkout') + '</button>';
  }
  function openBag() { root.classList.add('bag-open'); document.getElementById('bag').setAttribute('aria-hidden', 'false'); document.querySelector('.bag [data-bag-close]').focus(); }
  function closeBag() { root.classList.remove('bag-open'); document.getElementById('bag').setAttribute('aria-hidden', 'true'); }

  var toastTimer;
  function toast(msg) {
    var el = document.querySelector('.toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 3200);
  }

  /* ---------- Overlay + menu ---------- */
  function setIndex(open) {
    root.classList.toggle('index-open', open);
    document.getElementById('index-overlay').setAttribute('aria-hidden', String(!open));
    document.querySelector('[data-index-toggle]').setAttribute('aria-expanded', String(open));
    if (!open) resetPreview(document.getElementById('index-overlay'));
  }
  function setMenu(open) {
    root.classList.toggle('menu-open', open);
    document.getElementById('mobile-menu').setAttribute('aria-hidden', String(!open));
    document.querySelector('[data-menu-toggle]').setAttribute('aria-expanded', String(open));
  }

  /* ---------- Hover previews (overlay + footer) ---------- */
  var preloaded = {};
  function preload(n) { if (preloaded[n]) return; preloaded[n] = 1; var i = new Image(); i.src = IMG + n + '-sm.jpg'; }
  function resetPreview(host) {
    var pv = host.querySelector('.preview');
    pv.classList.remove('is-on');
    host.style.backgroundColor = '';
    document.querySelector('.nav').classList.remove('on-tint');
  }
  function bindPreviews(host) {
    var pv = host.querySelector('.preview'), pimg = pv.querySelector('img');
    Array.prototype.forEach.call(host.querySelectorAll('[data-preview]'), function (a) {
      var n = a.getAttribute('data-preview');
      a.addEventListener('mouseenter', function () {
        preload(n);
        pimg.src = IMG + n + '-sm.jpg';
        pv.classList.add('is-on');
        host.style.backgroundColor = a.getAttribute('data-color');
        document.querySelector('.nav').classList.add('on-tint');
      });
      a.addEventListener('focus', function () { a.dispatchEvent(new Event('mouseenter')); });
      a.addEventListener('mouseleave', function () { resetPreview(host); });
      a.addEventListener('blur', function () { resetPreview(host); });
      a.addEventListener('pointerover', function () { preload(n); }, { once: true });
    });
  }

  /* ---------- Global clicks ---------- */
  document.addEventListener('click', function (e) {
    var x;
    if ((x = e.target.closest('[data-index-toggle]')) && matchMedia('(min-width: 992px)').matches) {
      e.preventDefault(); setIndex(!root.classList.contains('index-open')); return;
    }
    if (e.target.closest('[data-index-close]')) { setIndex(false); return; }
    if (e.target.closest('[data-menu-toggle]')) { setMenu(!root.classList.contains('menu-open')); return; }
    if (e.target.closest('[data-bag-open]')) { setMenu(false); openBag(); return; }
    if (e.target.closest('[data-bag-close]')) { closeBag(); return; }
    if ((x = e.target.closest('[data-remove]'))) { var items = bagGet(); items.splice(+x.getAttribute('data-remove'), 1); bagSet(items); return; }
    if (e.target.closest('[data-checkout]')) { toast(t('demo')); return; }
    if ((x = e.target.closest('[data-lang]'))) {
      e.preventDefault(); store('zs4:lang', x.getAttribute('data-lang'));
      var u = new URL(location.href); u.searchParams.delete('lang'); location.href = u.toString(); return;
    }
    if ((x = e.target.closest('[data-cur]'))) { e.preventDefault(); store('zs4:cur', x.getAttribute('data-cur')); location.reload(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (root.classList.contains('index-open')) setIndex(false);
    if (root.classList.contains('menu-open')) setMenu(false);
    if (root.classList.contains('bag-open')) closeBag();
  });

  /* ---------- Media + reveals ---------- */
  function wireMedia(scope) {
    Array.prototype.forEach.call(scope.querySelectorAll('img.fade'), function (im) {
      if (im.complete && im.naturalWidth) im.classList.add('is-loaded');
      else { im.addEventListener('load', function () { im.classList.add('is-loaded'); }); im.addEventListener('error', function () { im.classList.add('is-loaded'); }); }
    });
    var vids = scope.querySelectorAll('video[data-autoplay]');
    Array.prototype.forEach.call(vids, function (v) {
      v.muted = true;
      v.addEventListener('loadeddata', function () { v.classList.add('is-loaded'); });
      v.classList.add('is-loaded'); // poster is visible immediately
    });
    if ('IntersectionObserver' in window) {
      var vo = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          var v = en.target;
          if (en.isIntersecting && !reduced) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
          else v.pause();
        });
      }, { threshold: .15 });
      Array.prototype.forEach.call(vids, function (v) { vo.observe(v); });
      var ro = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); } });
      }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
      Array.prototype.forEach.call(scope.querySelectorAll('.reveal, [data-split]'), function (el) { ro.observe(el); });
    } else {
      Array.prototype.forEach.call(scope.querySelectorAll('.reveal, [data-split]'), function (el) { el.classList.add('is-in'); });
    }
  }

  /* ---------- Scroll-driven motion ---------- */
  function scrollMotion() {
    var navEl = document.querySelector('.nav');
    var hero = document.querySelector('[data-hero]');
    var par = document.querySelector('[data-parallax]');
    var parInner = document.querySelector('[data-parallax-inner]');
    var cols = par ? par.querySelectorAll('.home-gallery__col') : [];
    var SPEED = [0, 140, 60, 200];
    var foot = document.querySelector('[data-footer]');
    var footInner = document.querySelector('[data-footer-inner]');
    var shade = foot && foot.querySelector('.footer__shade');
    var desktop = matchMedia('(min-width: 992px)');
    var mast = document.querySelector('[data-masthead]');
    var ticking = false;

    if (!hero) navEl.classList.add('show-logo');

    function frame() {
      ticking = false;
      var vh = innerHeight;
      if (hero) navEl.classList.toggle('show-logo', scrollY > hero.offsetHeight * .6);
      if (mast) navEl.classList.toggle('on-accent', scrollY < mast.offsetHeight - 60);
      if (par && desktop.matches && !reduced) {
        var r = par.getBoundingClientRect();
        var p = Math.min(Math.max((vh - r.top) / (vh + r.height), 0), 1);
        parInner.style.setProperty('--px', (-15 + p * 10) + 'vw');
        for (var i = 0; i < cols.length; i++) cols[i].style.transform = 'translate3d(0,' + (-p * SPEED[i]).toFixed(1) + 'px,0)';
      } else if (par) {
        parInner.style.removeProperty('--px');
        for (var j = 0; j < cols.length; j++) cols[j].style.transform = '';
      }
      if (foot && !reduced) {
        var fr = foot.getBoundingClientRect();
        var q = Math.min(Math.max((vh - fr.top) / vh, 0), 1);
        footInner.style.transform = 'translate3d(0,' + ((1 - q) * -28).toFixed(2) + 'vh,0)';
        shade.style.setProperty('--shade', ((1 - q) * .12).toFixed(3));
      } else if (shade) {
        shade.style.setProperty('--shade', '0');
      }
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    frame();
  }

  /* ---------- Loader ---------- */
  function finishIntro() {
    var ready = function () { root.classList.add('is-ready'); };
    if (!root.classList.contains('has-loader')) { requestAnimationFrame(ready); return; }
    var loader = document.querySelector('.loader');
    var started = Date.now();
    requestAnimationFrame(function () { loader.classList.add('is-in'); });
    var done = false;
    function out() {
      if (done) return;
      done = true;
      var wait = Math.max(0, 1500 - (Date.now() - started));
      setTimeout(function () {
        loader.classList.add('is-out');
        ready();
        try { sessionStorage.setItem('zs4:intro', '1'); } catch (e) {}
        setTimeout(function () { root.classList.remove('has-loader'); }, 1100);
      }, wait);
    }
    if (document.readyState === 'complete') out(); else addEventListener('load', out);
    setTimeout(out, 4000); // never hold the page hostage to a slow image
  }

  /* ---------- Boot ---------- */
  document.body.insertAdjacentHTML('afterbegin', nav());
  var main = document.getElementById('main');
  ({ home: pageHome, collection: pageCollection, piece: pagePiece, atelier: pageAtelier, journal: pageJournal }[page] || pageHome)(main);
  main.insertAdjacentHTML('afterend', footer());
  renderBag();
  wireMedia(document);
  bindPreviews(document.getElementById('index-overlay'));
  bindPreviews(document.querySelector('[data-footer]'));
  scrollMotion();
  finishIntro();
  if (location.hash) { var target = document.getElementById(location.hash.slice(1)); if (target) setTimeout(function () { target.scrollIntoView(); }, 60); }
})();
