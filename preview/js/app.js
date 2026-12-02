/* Zabihi Studio — v2 static site.
   Renders header, pages and footer from preview/js/data.js and preview/js/i18n.js.
   Behaviour (drawers, reveal, video, intro) lives in preview/js/ui.js. */
(function () {
  'use strict';

  var IMG = '../theme/zabihi/assets/img/';
  var VID = '../theme/zabihi/assets/video/';
  var LANGS = [
    { code: 'fa', name: 'فارسی', dir: 'rtl', locale: 'fa-IR' },
    { code: 'en', name: 'English', dir: 'ltr', locale: 'en-GB' },
    { code: 'ar', name: 'العربية', dir: 'rtl', locale: 'ar-AE' },
    { code: 'fr', name: 'Français', dir: 'ltr', locale: 'fr-FR' }
  ];
  var CURRENCIES = ['EUR', 'AED'];
  var I18N = window.ZABIHI_I18N || {};
  var PRODUCTS = window.ZABIHI_PRODUCTS || [];
  var JOURNAL = window.ZABIHI_JOURNAL || [];
  window.ZABIHI_IMG = IMG;

  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, val);
    } catch (e) { return null; }
  }
  var params = new URLSearchParams(location.search);
  var langCode = params.get('lang') || store('zabihi:lang') || 'fa';
  var lang = LANGS.filter(function (l) { return l.code === langCode; })[0] || LANGS[0];
  if (params.get('lang')) store('zabihi:lang', lang.code);
  var currency = params.get('cur') || store('zabihi:cur') || (lang.code === 'ar' ? 'AED' : 'EUR');
  if (CURRENCIES.indexOf(currency) < 0) currency = 'EUR';

  document.documentElement.lang = lang.code;
  document.documentElement.dir = lang.dir;

  function t(key) { return (I18N[key] && I18N[key][lang.code]) || key; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function L(obj) { return obj[lang.code] || obj.en; }
  function num(n) { return new Intl.NumberFormat(lang.locale).format(n); }
  function pad(n) { return new Intl.NumberFormat(lang.locale, { minimumIntegerDigits: 2 }).format(n); }
  function fmt(amount) { return new Intl.NumberFormat(lang.locale, { style: 'currency', currency: currency, maximumFractionDigits: 0 }).format(amount); }
  function money(p) { return fmt(p.price[currency]); }
  function find(slug) { return PRODUCTS.filter(function (p) { return p.slug === slug; })[0]; }
  function sizeLabel(s) { return s === 'One size' ? t('One size') : s; }
  function img(name, alt, opts) {
    opts = opts || {};
    var file = name + (opts.large ? '' : '-sm') + '.jpg';
    return '<img src="' + IMG + file + '" alt="' + esc(alt || '') + '"' +
      (opts.eager ? ' fetchpriority="high"' : ' loading="lazy"') +
      (opts.cls ? ' class="' + opts.cls + '"' : '') +
      (opts.pos ? ' style="object-position:' + opts.pos + '"' : '') + ' decoding="async">';
  }
  function video(name, label) {
    return '<video class="film" muted loop playsinline preload="none" poster="' + VID + name + '.jpg" aria-label="' + esc(label) + '" data-src="' + VID + name + '.mp4"></video>';
  }

  var ICON = {
    search: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
    bag: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    user: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>'
  };

  /* ---------- The woven label (logo) — drawn after the real Zabihi Studio labels ---------- */
  function label(tag) {
    tag = tag || 'span';
    return '<' + tag + ' class="label-logo" aria-hidden="true"><span class="label-logo__text">ZABIHI STUDIO</span></' + tag + '>';
  }

  /* ---------- Shell ---------- */
  function langLinks(codes) {
    return LANGS.map(function (l) {
      return '<li><a href="?lang=' + l.code + '" data-lang="' + l.code + '" hreflang="' + l.code + '" lang="' + l.code + '"' +
        (l.code === lang.code ? ' aria-current="true"' : '') + '>' + (codes ? l.code.toUpperCase() : esc(l.name)) + '</a></li>';
    }).join('');
  }
  function curLinks() {
    return CURRENCIES.map(function (c) { return '<li><a href="?cur=' + c + '" data-cur="' + c + '"' + (c === currency ? ' aria-current="true"' : '') + '>' + c + '</a></li>'; }).join('');
  }

  var NAV = [
    ['New in', 'shop.html'],
    ['Kaftans', 'shop.html?cat=Kaftans'],
    ['Capes', 'shop.html?cat=Capes'],
    ['Atelier', 'atelier.html'],
    ['Paris notebook', 'journal.html']
  ];

  function header(page) {
    var here = location.pathname.split('/').pop() + location.search;
    return '' +
      '<a class="skip-link screen-reader-text" href="#main">' + t('Skip to content') + '</a>' +
      '<header class="site-header' + (page === 'home' ? ' is-overlay' : '') + '">' +
        '<div class="site-header__start">' +
          '<button class="menu-toggle" type="button" data-open="menu-drawer" aria-controls="menu-drawer" aria-expanded="false"><span class="burger" aria-hidden="true"></span><span class="menu-toggle__label">' + t('Menu') + '</span></button>' +
          '<nav class="main-nav" aria-label="' + t('Primary menu') + '"><ul>' + NAV.map(function (n) {
            return '<li><a href="' + n[1] + '"' + (here === n[1] ? ' aria-current="page"' : '') + '>' + t(n[0]) + '</a></li>';
          }).join('') + '</ul></nav>' +
        '</div>' +
        '<a class="site-logo" href="index.html" aria-label="Zabihi Studio">' + label() + '</a>' +
        '<div class="site-header__end">' +
          '<button class="icon-btn" type="button" data-open="search-panel" aria-controls="search-panel" aria-expanded="false"><span class="icon-btn__label">' + t('Search') + '</span>' + ICON.search + '</button>' +
          '<ul class="lang-inline">' + langLinks(true) + '</ul>' +
          '<a class="icon-btn icon-btn--account" href="#" data-demo-account><span class="icon-btn__label">' + t('Log in') + '</span>' + ICON.user + '</a>' +
          '<a class="icon-btn bag-link" href="#" data-open="bag-drawer" aria-controls="bag-drawer" aria-expanded="false"><span class="icon-btn__label">' + t('Bag') + '</span>' + ICON.bag + '<span class="bag-count">' + num(0) + '</span></a>' +
        '</div>' +
      '</header>' +
      '<div class="overlay" aria-hidden="true"></div>' +
      '<aside id="menu-drawer" class="drawer drawer--start" role="dialog" aria-modal="true" aria-label="' + t('Menu') + '" aria-hidden="true">' +
        '<div class="drawer__head"><span class="ui">' + t('Menu') + '</span><button class="close-btn" type="button" data-close><span class="screen-reader-text">' + t('Close') + '</span></button></div>' +
        '<div class="drawer__body">' +
          '<ul class="menu-list">' + NAV.map(function (n, i) {
            return '<li style="--i:' + i + '"><a href="' + n[1] + '"><span class="menu-list__no">' + pad(i + 1) + '</span>' + t(n[0]) + '</a></li>';
          }).join('') + '<li style="--i:5"><a href="atelier.html#contact"><span class="menu-list__no">' + pad(6) + '</span>' + t('Contact') + '</a></li></ul>' +
          '<figure class="drawer__figure">' + img('atelier-01', '') + '<figcaption class="ui muted">' + t('The woven Zabihi Studio label') + '</figcaption></figure>' +
          '<div class="option-group"><span class="ui muted">' + t('Language') + '</span><ul class="option-list">' + langLinks() + '</ul></div>' +
          '<div class="option-group"><span class="ui muted">' + t('Currency') + '</span><ul class="option-list">' + curLinks() + '</ul></div>' +
        '</div>' +
      '</aside>' +
      '<aside id="bag-drawer" class="drawer drawer--end" role="dialog" aria-modal="true" aria-label="' + t('Shopping bag') + '" aria-hidden="true">' +
        '<div class="drawer__head"><span class="ui">' + t('Shopping bag') + ' (<span class="bag-count">' + num(0) + '</span>)</span><button class="close-btn" type="button" data-close><span class="screen-reader-text">' + t('Close') + '</span></button></div>' +
        '<div class="drawer__body bag"></div>' +
      '</aside>' +
      '<div id="search-panel" class="search-panel" role="dialog" aria-modal="true" aria-label="' + t('Search') + '" aria-hidden="true">' +
        '<div class="search-panel__bar">' +
          '<form role="search" action="shop.html">' + ICON.search + '<label class="screen-reader-text" for="search-field">' + t('Search') + '</label>' +
            '<input id="search-field" class="search-field" type="search" name="s" autocomplete="off" placeholder="' + t('What are you looking for?') + '" data-autofocus></form>' +
          '<button class="close-btn" type="button" data-close><span class="screen-reader-text">' + t('Close') + '</span></button>' +
        '</div>' +
        '<div class="search-panel__results"></div>' +
      '</div>';
  }

  function footer() {
    return '' +
      '<section class="letter" aria-labelledby="letter-title">' +
        '<div class="letter__mark reveal"><img src="' + IMG + 'monogram-black.jpg" alt="" loading="lazy" width="878" height="878"></div>' +
        '<div class="letter__body reveal">' +
          '<h2 id="letter-title" class="letter__title">' + t('Letters from the atelier') + '</h2>' +
          '<p>' + t('New pieces, fabrics on the table and private previews.') + '</p>' +
          '<form class="news-form" data-demo-form><label class="screen-reader-text" for="news-email">' + t('Email address') + '</label>' +
            '<input id="news-email" class="field" type="email" required placeholder="' + t('Email address') + '"><button class="btn btn--ink" type="submit">' + t('Subscribe') + '</button></form>' +
          '<p class="news-form__done ui" hidden>' + t('Thank you — you are on the list.') + '</p>' +
        '</div>' +
      '</section>' +
      '<footer class="site-footer">' +
        '<div class="footer-cols">' +
          '<div><h3 class="ui">' + t('Client services') + '</h3><ul><li><a href="#">' + t('Shipping') + '</a></li><li><a href="#">' + t('Returns') + '</a></li><li><a href="#">' + t('Size guide') + '</a></li><li><a href="atelier.html#contact">' + t('Contact') + '</a></li></ul></div>' +
          '<div><h3 class="ui">' + t('The house') + '</h3><ul><li><a href="atelier.html">' + t('Atelier') + '</a></li><li><a href="journal.html">' + t('Paris notebook') + '</a></li><li><a href="shop.html">' + t('Shop all') + '</a></li></ul></div>' +
          '<div><h3 class="ui">' + t('Follow us') + '</h3><ul><li><a href="https://www.instagram.com/zabihistudio" rel="noopener" target="_blank">Instagram</a></li><li><a href="https://wa.me/989367818770" rel="noopener" target="_blank">WhatsApp</a></li></ul></div>' +
          '<div><h3 class="ui">' + t('Language') + '</h3><ul class="option-list">' + langLinks() + '</ul><h3 class="ui" style="margin-top:22px">' + t('Currency') + '</h3><ul class="option-list">' + curLinks() + '</ul></div>' +
        '</div>' +
        '<div class="footer-note"><p>' + t('Secure payment by card, Apple Pay and Google Pay.') + ' ' + t('Delivery to France and the United Arab Emirates.') + '</p></div>' +
        '<div class="footer-legal"><ul><li><a href="#">' + t('Legal notice') + '</a></li><li><a href="#">' + t('Privacy policy') + '</a></li><li><a href="#">' + t('Terms of sale') + '</a></li></ul>' +
          '<span>© ' + num(new Date().getFullYear()).replace(/[٬,.\s]/g, '') + ' Zabihi Studio</span></div>' +
      '</footer>';
  }

  /* ---------- Product card ---------- */
  function card(p, i) {
    var url = 'product.html?p=' + p.slug;
    return '' +
      '<li class="product-card"' + (i !== undefined ? ' style="--i:' + i + '"' : '') + '>' +
        '<a class="product-card__media" href="' + url + '" tabindex="-1" aria-hidden="true">' +
          img(p.images[0], '', { cls: 'product-card__img' }) +
          (p.images[1] ? img(p.images[1], '', { cls: 'product-card__img product-card__img--alt' }) : '') +
          (p.isNew ? '<span class="tag">' + t('New') + '</span>' : '') +
        '</a>' +
        '<div class="product-card__info">' +
          '<h3 class="product-card__title"><a href="' + url + '">' + esc(L(p.name)) + '</a></h3>' +
          '<p class="product-card__meta">' + esc(L(p.colour)) + '</p>' +
          '<p class="product-card__price">' + money(p) + '</p>' +
        '</div>' +
      '</li>';
  }

  function sectionHead(title, link, href) {
    return '<div class="section-head"><h2 class="section-head__title">' + title + '</h2>' + (link ? '<a class="link" href="' + href + '">' + link + '</a>' : '') + '</div>';
  }

  /* ---------- Home ---------- */
  function pageHome(main) {
    var aseman = find('aseman');
    main.innerHTML = '' +
      // 01 — Hero: the new piece, front and back, at the Louvre
      '<section class="hero" aria-label="' + esc(L(aseman.name)) + '">' +
        '<a class="hero__media" href="product.html?p=aseman">' +
          '<span class="hero__frame">' + img('aseman-01', L(aseman.name), { large: true, eager: true, pos: '50% 30%' }) + '</span>' +
          '<span class="hero__frame hero__frame--2">' + img('aseman-02', '', { large: true, pos: '50% 35%' }) + '</span>' +
        '</a>' +
        '<div class="hero__caption">' +
          '<span class="ui">' + t('New in') + ' — ' + t('Photographed at the Louvre') + '</span>' +
          '<h1 class="hero__title">' + t('Aseman') + '</h1>' +
          '<p class="hero__text">' + t('Sky-blue jacquard, raised in ivory') + '</p>' +
          '<a class="link link--light" href="product.html?p=aseman">' + t('Discover') + '</a>' +
        '</div>' +
      '</section>' +

      // 02 — Statement
      '<section class="statement reveal">' +
        '<p class="statement__text">' + t('Kaftans and capes, cut and sewn in our atelier in small numbers — made to move, made to be kept.') + '</p>' +
        '<div class="statement__links"><a class="link" href="shop.html">' + t('Shop all') + '</a><a class="link" href="atelier.html">' + t('The atelier') + '</a></div>' +
      '</section>' +

      // 03 — New in: products + one film tile from the atelier
      '<section class="rail">' +
        sectionHead(t('New in'), t('View all') + ' (' + num(PRODUCTS.length) + ')', 'shop.html') +
        '<ul class="grid grid--4">' + PRODUCTS.map(card).join('') +
          '<li class="film-tile reveal"><a href="atelier.html">' + video('atelier-cut', t('Cutting fabric in the atelier')) +
            '<span class="film-tile__caption"><span class="ui">' + t('In the atelier') + '</span><span class="link link--light">' + t('Inside the atelier') + '</span></span></a></li>' +
        '</ul>' +
      '</section>' +

      // 04 — Two-up: Golestan / Mahtab
      '<section class="duo">' +
        '<a class="duo__panel reveal" href="product.html?p=golestan">' +
          '<span class="duo__media">' + img('golestan-06', L(find('golestan').name), { large: true, pos: '50% 60%' }) + '</span>' +
          '<span class="duo__caption"><span class="ui">' + t('Kaftans') + '</span><span class="duo__title">' + t('Golestan') + '</span><span class="duo__text">' + t('Jacquard in turquoise and gold') + '</span><span class="link">' + t('Discover') + '</span></span>' +
        '</a>' +
        '<a class="duo__panel reveal" href="product.html?p=mahtab">' +
          '<span class="duo__media">' + img('mahtab-01', L(find('mahtab').name), { large: true, pos: '50% 35%' }) + '</span>' +
          '<span class="duo__caption"><span class="ui">' + t('Capes') + '</span><span class="duo__title">' + t('Mahtab') + '</span><span class="duo__text">' + t('Ivory organza with gold-thread embroidery') + '</span><span class="link">' + t('Discover') + '</span></span>' +
        '</a>' +
      '</section>' +

      // 05 — Savoir-faire: the sewing film, the woven labels
      '<section class="craft">' +
        '<div class="craft__film reveal">' + video('atelier-sew', t('Sewing in the atelier')) + '</div>' +
        '<div class="craft__text reveal">' +
          '<span class="ui muted">' + t('Savoir-faire') + '</span>' +
          '<h2 class="craft__title">' + t('The atelier') + '</h2>' +
          '<p>' + t('Every piece begins on the cutting table: a paper pattern pinned to the cloth, cut, sewn seam by seam — and finished with the woven label.') + '</p>' +
          '<a class="btn" href="atelier.html">' + t('Inside the atelier') + '</a>' +
        '</div>' +
        '<figure class="craft__still reveal">' + img('atelier-01', t('Zabihi Studio woven labels on lilac crêpe')) + '<figcaption class="ui muted">' + t('The woven Zabihi Studio label') + '</figcaption></figure>' +
      '</section>' +

      // 06 — Paris notebook teaser
      '<section class="notebook">' +
        sectionHead(t('Paris notebook'), t('Read the notebook'), 'journal.html') +
        '<ol class="notebook__strip" tabindex="0" aria-label="' + t('Paris notebook') + '">' + JOURNAL.slice(1, 6).map(function (j, i) {
          return '<li class="notebook__item reveal" style="--i:' + i + '"><a href="journal.html#n' + (i + 2) + '">' +
            '<span class="notebook__media">' + img(j.img, t(j.title)) + '</span>' +
            '<span class="notebook__no ui">' + t('No.') + ' ' + pad(i + 2) + '</span><span class="notebook__title">' + t(j.title) + '</span></a></li>';
        }).join('') + '</ol>' +
      '</section>';
  }

  /* ---------- Shop ---------- */
  function pageShop(main) {
    var cat = params.get('cat');
    var q = (params.get('s') || '').trim().toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      if (cat && p.cat !== cat) return false;
      if (q) return Object.keys(p.name).some(function (k) { return p.name[k].toLowerCase().indexOf(q) > -1; });
      return true;
    });
    var title = q ? t('Search results for “%s”').replace('%s', esc(params.get('s'))) : t(cat || 'Shop all');
    var cats = [['Shop all', 'shop.html', !cat], ['Kaftans', 'shop.html?cat=Kaftans', cat === 'Kaftans'], ['Capes', 'shop.html?cat=Capes', cat === 'Capes']];
    main.innerHTML = '' +
      '<div class="plp-head">' +
        '<h1 class="plp-head__title">' + title + ' <span class="muted">' + num(list.length) + '</span></h1>' +
        '<div class="plp-head__bar">' +
          '<ul class="chips">' + cats.map(function (c) { return '<li><a href="' + c[1] + '"' + (c[2] && !q ? ' aria-current="page"' : '') + '>' + t(c[0]) + '</a></li>'; }).join('') + '</ul>' +
          '<div class="view-toggle" role="group" aria-label="' + t('Products') + '">' +
            '<button type="button" data-view="2" aria-pressed="false"><span class="screen-reader-text">' + t('Large grid') + '</span><i></i><i></i></button>' +
            '<button type="button" data-view="4" aria-pressed="false"><span class="screen-reader-text">' + t('Small grid') + '</span><i></i><i></i><i></i><i></i></button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      (list.length ? '<ul class="grid grid--plp" data-view="4">' + list.map(card).join('') +
        (!q ? '<li class="story-tile reveal"><a href="journal.html#n7">' + img('golestan-05', t('On the steps'), { pos: '50% 40%' }) +
          '<span class="story-tile__caption"><span class="ui">' + t('Paris notebook') + '</span><span class="link link--light">' + t('On the steps') + '</span></span></a></li>' : '') +
        '</ul>' : '<p class="empty muted">' + t('No products found.') + '</p>') +
      '<section class="plp-band reveal">' +
        '<div class="plp-band__media">' + img('atelier-03', t('Pattern pieces pinned to the cloth')) + '</div>' +
        '<div class="plp-band__text"><span class="ui muted">' + t('Savoir-faire') + '</span><p class="plp-band__quote">' + t('Produced in small numbers, with attention to fabric, colour and drape.') + '</p><a class="link" href="atelier.html">' + t('Inside the atelier') + '</a></div>' +
      '</section>';
  }

  /* ---------- Product ---------- */
  function pageProduct(main) {
    var p = find(params.get('p')) || PRODUCTS[0];
    document.title = L(p.name) + ' — Zabihi Studio';
    var others = PRODUCTS.filter(function (x) { return x !== p; });
    main.innerHTML = '' +
      '<div class="pdp">' +
        '<div class="pdp__gallery" tabindex="0" aria-label="' + esc(L(p.name)) + '">' + p.images.map(function (n, i) {
          return '<figure class="pdp__shot">' + img(n, L(p.name) + ' — ' + num(i + 1), { large: true, eager: i === 0 }) + '</figure>';
        }).join('') + '</div>' +
        '<p class="pdp__counter ui" aria-hidden="true"><span class="pdp__current">' + num(1) + '</span> / ' + num(p.images.length) + '</p>' +
        '<div class="pdp__info">' +
          '<nav class="crumbs ui muted" aria-label="breadcrumb"><a href="shop.html">' + t('Shop all') + '</a> / <a href="shop.html?cat=' + p.cat + '">' + t(p.cat) + '</a></nav>' +
          '<h1 class="pdp__title">' + esc(L(p.name)) + '</h1>' +
          '<p class="pdp__price">' + money(p) + ' <span class="muted ui">' + t('Taxes included') + '</span></p>' +
          '<div class="pdp__colour"><span class="swatch" style="--swatch:' + p.swatch + '"></span><span>' + esc(L(p.colour)) + '</span></div>' +
          '<form class="pdp__form" data-cart>' +
            '<fieldset class="sizes"><legend class="ui">' + t('Size') + '</legend>' +
              p.sizes.map(function (s) { return '<label class="size"><input type="radio" name="size" value="' + esc(s) + '"' + (p.sizes.length === 1 ? ' checked' : '') + '><span>' + esc(sizeLabel(s)) + '</span></label>'; }).join('') +
            '</fieldset>' +
            '<p class="form-hint" aria-live="polite"></p>' +
            '<button type="submit" class="btn btn--ink btn--block">' + t('Add to bag') + '</button>' +
          '</form>' +
          '<p class="pdp__note ui muted">' + t('Made in small numbers. Delivery to France and the UAE.') + '</p>' +
          '<div class="accordion">' +
            '<details open><summary>' + t('Description') + '</summary><p>' + esc(L(p.desc)) + '</p></details>' +
            '<details><summary>' + t('Composition & care') + '</summary><p>' + esc(L(p.care)) + '</p></details>' +
            '<details><summary>' + t('Shipping & returns') + '</summary><p>' + t('Delivered to France and the UAE. Shipping costs and duties are shown at checkout. Returns are accepted within 14 days of delivery.') + '</p></details>' +
            '<details><summary>' + t('Size guide') + '</summary><p>' + t('Our pieces are cut loose and generous. For help choosing a size, write to us on WhatsApp.') + '</p></details>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<section class="pdp-story reveal">' +
        '<div class="pdp-story__media">' + img('atelier-02', t('Gold stork scissors and lilac crêpe on the cutting table')) + '</div>' +
        '<div class="pdp-story__text"><span class="ui muted">' + t('Savoir-faire') + '</span><p class="pdp-story__quote">' + t('Cut on our own table, finished with the woven Zabihi Studio label.') + '</p><a class="link" href="atelier.html">' + t('Inside the atelier') + '</a></div>' +
      '</section>' +
      (others.length ? '<section class="rail">' + sectionHead(t('You may also like')) + '<ul class="grid grid--4">' + others.map(card).join('') + '</ul></section>' : '');

    var form = main.querySelector('[data-cart]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var picked = form.querySelector('input[name="size"]:checked');
      var hint = form.querySelector('.form-hint');
      if (!picked) { hint.textContent = t('Please select a size.'); return; }
      hint.textContent = '';
      bagAdd(p.slug, picked.value);
      window.Zabihi && window.Zabihi.open('bag-drawer');
    });
  }

  /* ---------- Atelier ---------- */
  function pageAtelier(main) {
    var steps = [
      { media: img('atelier-02', t('Lilac crêpe, gold stork scissors and a cup of tea')), title: 'The cloth', text: 'Fabric is chosen first — its weight, its colour, the way it falls. Here, a lilac crêpe waits beside the stork scissors.' },
      { media: img('atelier-03', t('Pattern pieces pinned to the cloth')), title: 'The pattern', text: 'Paper patterns are drafted by hand, pinned to the cloth and traced. Every curve of the sleeve starts here.' },
      { media: video('atelier-sew', t('Sewing in the atelier')), title: 'The seam', text: 'Each piece is sewn and finished in the atelier, seam by seam.' },
      { media: img('atelier-01', t('Zabihi Studio woven labels on lilac crêpe')), title: 'The label', text: 'The last step: the woven Zabihi Studio label.' }
    ];
    main.innerHTML = '' +
      '<section class="atelier-hero">' +
        '<div class="atelier-hero__film">' + video('atelier-cut', t('Cutting fabric in the atelier')) + '</div>' +
        '<div class="atelier-hero__text">' +
          '<span class="ui muted">' + t('Savoir-faire') + '</span>' +
          '<h1 class="atelier-hero__title">' + t('The atelier') + '</h1>' +
          '<p class="atelier-hero__lead">' + t('Statement kaftans and capes — generous silhouettes in jacquard and embroidered organza, made to move.') + '</p>' +
          '<p>' + t('Every piece is produced in small numbers, with attention to fabric, colour and drape. The current collection was photographed in Paris, around the Louvre.') + '</p>' +
        '</div>' +
      '</section>' +
      '<ol class="steps">' + steps.map(function (s, i) {
        return '<li class="step reveal"><div class="step__media">' + s.media + '</div><div class="step__text"><span class="step__no">' + pad(i + 1) + '</span><h2 class="step__title">' + t(s.title) + '</h2><p>' + t(s.text) + '</p></div></li>';
      }).join('') + '</ol>' +
      '<figure class="wide reveal">' + img('atelier-04', t('Pattern pieces, scissors and an instant camera on the cutting table'), { large: true }) + '<figcaption class="ui muted">' + t('On the cutting table') + '</figcaption></figure>' +
      '<section class="contact reveal" id="contact">' +
        label() +
        '<h2 class="contact__title">' + t('Write to us') + '</h2>' +
        '<p>' + t('For orders and sizing questions, contact us on WhatsApp or Instagram.') + '</p>' +
        '<div class="contact__btns"><a class="btn btn--ink" href="https://wa.me/989367818770" target="_blank" rel="noopener">WhatsApp</a><a class="btn" href="https://www.instagram.com/zabihistudio" target="_blank" rel="noopener">Instagram</a></div>' +
      '</section>';
  }

  /* ---------- Paris notebook ---------- */
  function pageJournal(main) {
    main.innerHTML = '' +
      '<header class="journal-head">' +
        '<span class="ui muted">' + t('Journal') + '</span>' +
        '<h1 class="journal-head__title">' + t('Paris notebook') + '</h1>' +
        '<p>' + t('What we saw, kept and carried home from the Paris shoot — fabric, marble, paper and light.') + '</p>' +
      '</header>' +
      '<ol class="journal">' + JOURNAL.map(function (j, i) {
        return '<li class="entry entry--' + (i % 3) + ' reveal" id="n' + (i + 1) + '">' +
          '<figure class="entry__media">' + img(j.img, t(j.title), { large: i % 3 === 0 }) + '</figure>' +
          '<div class="entry__text"><span class="entry__no ui">' + t('No.') + ' ' + pad(i + 1) + '</span><h2 class="entry__title">' + t(j.title) + '</h2><p>' + t(j.text) + '</p>' +
            (j.href ? '<a class="link" href="' + j.href + '">' + t('Discover') + '</a>' : '') + '</div>' +
        '</li>';
      }).join('') + '</ol>';
  }

  /* ---------- Bag ---------- */
  function bagGet() { try { return JSON.parse(store('zabihi:bag') || '[]'); } catch (e) { return []; } }
  function bagSet(items) { store('zabihi:bag', JSON.stringify(items)); renderBag(); }
  function bagAdd(slug, size) {
    var items = bagGet();
    var hit = items.filter(function (i) { return i.slug === slug && i.size === size; })[0];
    if (hit) hit.qty += 1; else items.push({ slug: slug, size: size, qty: 1 });
    bagSet(items);
  }
  function renderBag() {
    var items = bagGet().filter(function (i) { return find(i.slug); });
    var count = items.reduce(function (n, i) { return n + i.qty; }, 0);
    Array.prototype.forEach.call(document.querySelectorAll('.bag-count'), function (n) { n.textContent = num(count); });
    var box = document.querySelector('.bag');
    if (!box) return;
    if (!items.length) {
      box.innerHTML = '<p class="bag__empty">' + t('Your bag is empty.') + '</p><a class="btn btn--block" href="shop.html">' + t('Continue shopping') + '</a>';
      return;
    }
    var total = 0;
    box.innerHTML = '<ul class="bag__list">' + items.map(function (i, idx) {
      var p = find(i.slug);
      total += p.price[currency] * i.qty;
      return '<li class="bag__item">' +
        '<a href="product.html?p=' + p.slug + '">' + img(p.images[0], '') + '</a>' +
        '<div><a class="bag__name" href="product.html?p=' + p.slug + '">' + esc(L(p.name)) + '</a>' +
          '<p class="muted">' + t('Size') + ': ' + esc(sizeLabel(i.size)) + ' · ' + num(i.qty) + ' × ' + money(p) + '</p>' +
          '<button type="button" class="link" data-remove="' + idx + '">' + t('Remove') + '</button></div>' +
      '</li>';
    }).join('') + '</ul>' +
    '<div class="bag__foot">' +
      '<p class="bag__total"><span>' + t('Subtotal') + '</span><span>' + fmt(total) + '</span></p>' +
      '<p class="muted">' + t('Shipping and taxes are calculated at checkout.') + '</p>' +
      '<a href="#" class="btn btn--ink btn--block" data-demo-checkout>' + t('Checkout') + '</a>' +
    '</div>';
  }

  document.addEventListener('click', function (e) {
    var rm = e.target.closest('[data-remove]');
    if (rm) { e.preventDefault(); var items = bagGet(); items.splice(+rm.getAttribute('data-remove'), 1); bagSet(items); return; }
    if (e.target.closest('[data-demo-checkout]')) { e.preventDefault(); window.Zabihi && window.Zabihi.toast(t('Demo preview — in WordPress this button opens the secure WooCommerce checkout.')); return; }
    if (e.target.closest('[data-demo-account]')) { e.preventDefault(); window.Zabihi && window.Zabihi.toast(t('Demo preview — accounts are handled by WooCommerce.')); return; }
    var l = e.target.closest('[data-lang]');
    if (l) { e.preventDefault(); store('zabihi:lang', l.getAttribute('data-lang')); var u = new URL(location.href); u.searchParams.delete('lang'); location.href = u.toString(); return; }
    var c = e.target.closest('[data-cur]');
    if (c) { e.preventDefault(); store('zabihi:cur', c.getAttribute('data-cur')); var u2 = new URL(location.href); u2.searchParams.delete('cur'); location.href = u2.toString(); }
  });

  /* ---------- Live search ---------- */
  function searchResults(q) {
    var hits = q ? PRODUCTS.filter(function (p) { return Object.keys(p.name).some(function (k) { return p.name[k].toLowerCase().indexOf(q) > -1; }); }) : PRODUCTS;
    return hits.length ? '<ul class="grid grid--4">' + hits.map(card).join('') + '</ul>' : '<p class="muted">' + t('No products found.') + '</p>';
  }
  document.addEventListener('input', function (e) {
    if (e.target.id !== 'search-field') return;
    document.querySelector('.search-panel__results').innerHTML = searchResults(e.target.value.trim().toLowerCase());
  });

  /* ---------- Boot ---------- */
  var page = document.body.getAttribute('data-page');
  window.zabihiData = { i18n: {} };
  document.body.insertAdjacentHTML('afterbegin', header(page));
  var main = document.getElementById('main');
  ({ home: pageHome, shop: pageShop, product: pageProduct, atelier: pageAtelier, journal: pageJournal }[page] || function () {})(main);
  main.insertAdjacentHTML('afterend', footer());
  renderBag();
  var results = document.querySelector('.search-panel__results');
  if (results) results.innerHTML = '<p class="ui muted search-panel__hint">' + t('New in') + '</p>' + searchResults('');
})();
