/* Static preview of the Zabihi Studio theme.
   Renders the same markup the WordPress theme outputs (header.php, footer.php, WooCommerce loops)
   so theme/zabihi/assets/css/main.css and assets/js/main.js can be reviewed without a server. */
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
  // IRT = Toman: not an ISO code, so it is formatted by hand (see formatAmount).
  var CURRENCIES = ['IRT', 'EUR', 'AED'];
  var I18N = window.ZABIHI_I18N || {};
  var PRODUCTS = window.ZABIHI_PRODUCTS || [];

  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, val);
      return val;
    } catch (e) { /* storage blocked: window.name lasts as long as the tab */ }
    var box;
    try { box = JSON.parse(window.name); } catch (e) { /* empty, or not ours */ }
    if (!box || typeof box !== 'object') box = {};
    if (val === undefined) return box[key] || null;
    box[key] = val;
    window.name = JSON.stringify(box);
    return val;
  }
  var params = new URLSearchParams(location.search);

  /* ---------- Language and currency ----------
     The choice lives in storage. ?lang= / ?cur= only set it: they are saved, then taken out of the
     address, so an old address (Back button) can't bring the previous language back. */
  var LANG_CODES = LANGS.map(function (l) { return l.code; });
  function setting(name, allowed) {
    var fromUrl = params.get(name);
    if (allowed.indexOf(fromUrl) > -1) store('zabihi:' + name, fromUrl);
    var saved = store('zabihi:' + name);
    return allowed.indexOf(saved) > -1 ? saved : null;
  }
  function readLang() { return setting('lang', LANG_CODES) || 'fa'; }
  function readCurrency(code) { return setting('cur', CURRENCIES) || (code === 'fa' ? 'IRT' : code === 'ar' ? 'AED' : 'EUR'); }
  function cleanUrl() {
    var u = new URL(location.href);
    u.searchParams.delete('lang');
    u.searchParams.delete('cur');
    return u;
  }
  var langCode = readLang();
  var lang = LANGS.filter(function (l) { return l.code === langCode; })[0];
  var currency = readCurrency(langCode);
  if (params.has('lang') || params.has('cur')) {
    params.delete('lang');
    params.delete('cur');
    try { history.replaceState(history.state, '', cleanUrl()); } catch (e) { /* not allowed on file:// in some browsers */ }
  }

  function choose(name, value) {
    store('zabihi:' + name, value);
    var u = cleanUrl();
    u.hash = ''; // with a #hash the browser would only scroll, not load the page again
    location.replace(u.href);
  }
  // Link for opening the same page (product, category…) in another language or currency in a new tab
  function settingHref(name, value) {
    var q = new URLSearchParams(params);
    q.set(name, value);
    return esc('?' + q);
  }
  // Back/Forward can show a frozen copy of a page made before the switch
  window.addEventListener('pageshow', function (e) {
    if (e.persisted && (readLang() !== lang.code || readCurrency(readLang()) !== currency)) location.reload();
  });

  document.documentElement.lang = lang.code;
  document.documentElement.dir = lang.dir;

  function t(key) { return (I18N[key] && I18N[key][lang.code]) || key; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function L(obj) { return obj[lang.code] || obj.en; }
  function formatAmount(n) {
    if (currency === 'IRT') return new Intl.NumberFormat(lang.locale).format(n) + '\u00a0' + t('Toman');
    return new Intl.NumberFormat(lang.locale, { style: 'currency', currency: currency, maximumFractionDigits: 0 }).format(n);
  }
  function money(p) { return formatAmount(p.price[currency]); }
  function find(slug) { return PRODUCTS.filter(function (p) { return p.slug === slug; })[0]; }
  function sizeLabel(s) { return s === 'One size' ? t('One size') : s; }

  window.zabihiData = { i18n: { goToSlide: t('Go to slide %s'), slides: t('Menu') } };

  var ICON_SEARCH = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="1.2"/></svg>';
  var ICON_ACCOUNT = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M4.5 21c.6-4.2 3.6-6.5 7.5-6.5s6.9 2.3 7.5 6.5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';
  var ICON_BAG = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';

  /* ---------- Demo account: only a "logged in" flag for this tab; what is typed is never kept ---------- */
  function isLoggedIn() { try { return sessionStorage.getItem('zabihi:demo-account') === '1'; } catch (e) { return false; } }
  function setLoggedIn(on) {
    try { if (on) sessionStorage.setItem('zabihi:demo-account', '1'); else sessionStorage.removeItem('zabihi:demo-account'); } catch (e) { /* private mode */ }
    location.href = 'account.html';
  }

  /* ---------- Shell ---------- */
  function langLinks(cls) {
    return LANGS.map(function (l) {
      return '<li><a href="' + settingHref('lang', l.code) + '" data-lang="' + l.code + '" hreflang="' + l.code + '" lang="' + l.code + '"' +
        (l.code === lang.code ? ' aria-current="true"' : '') + '>' + (cls === 'codes' ? l.code.toUpperCase() : esc(l.name)) + '</a></li>';
    }).join('');
  }

  function curLinks() {
    return CURRENCIES.map(function (c) { return '<li><a href="' + settingHref('cur', c) + '" data-cur="' + c + '"' + (c === currency ? ' aria-current="true"' : '') + '>' + (c === 'IRT' ? t('Toman') : c) + '</a></li>'; }).join('');
  }

  function header() {
    return '' +
      '<a class="skip-link screen-reader-text" href="#main">' + t('Skip to content') + '</a>' +
      '<header class="site-header">' +
        '<div class="site-header__start">' +
          '<button class="menu-toggle" type="button" data-open="menu-drawer" aria-controls="menu-drawer" aria-expanded="false"><span class="burger" aria-hidden="true"></span><span class="screen-reader-text">' + t('Menu') + '</span></button>' +
          '<a class="logo" href="index.html" aria-label="Zabihi Studio">ZABIHI<span class="logo__sub" aria-hidden="true">STUDIO</span></a>' +
          '<nav class="header-nav" aria-label="' + t('Menu') + '"><ul>' +
            '<li><a class="header-link" href="shop.html">' + t('New in') + '</a></li>' +
            '<li><a class="header-link" href="shop.html?cat=Kaftans">' + t('Kaftans') + '</a></li>' +
            '<li><a class="header-link" href="shop.html?cat=Capes">' + t('Capes') + '</a></li>' +
            '<li><a class="header-link" href="about.html">' + t('About us') + '</a></li>' +
            '<li><a class="header-link" href="contact.html">' + t('Contact') + '</a></li>' +
          '</ul></nav>' +
        '</div>' +
        '<div class="site-header__end">' +
          '<button class="search-trigger" type="button" data-open="search-panel" aria-controls="search-panel" aria-expanded="false"><span class="label">' + t('Search') + '</span>' + ICON_SEARCH + '</button>' +
          '<a class="header-link header-link--account" href="account.html" aria-label="' + t(isLoggedIn() ? 'My account' : 'Log in') + '"><span class="label">' + t(isLoggedIn() ? 'My account' : 'Log in') + '</span>' + ICON_ACCOUNT + '</a>' +
          '<a class="header-link bag-link" href="#" data-open="bag-drawer" aria-controls="bag-drawer" aria-expanded="false"><span class="label">' + t('Bag') + '</span>' + ICON_BAG + ' <span class="bag-count">0</span></a>' +
        '</div>' +
      '</header>' +
      '<div class="overlay" aria-hidden="true"></div>' +
      '<aside id="menu-drawer" class="drawer drawer--start" role="dialog" aria-modal="true" aria-label="' + t('Menu') + '" aria-hidden="true">' +
        '<div class="drawer__head"><span class="ui">' + t('Menu') + '</span><button class="close-btn" type="button" data-close><span class="screen-reader-text">' + t('Close') + '</span></button></div>' +
        '<div class="drawer__body">' +
          '<ul class="menu-list">' +
            '<li><a href="shop.html">' + t('New in') + '</a></li>' +
            '<li><a href="shop.html?cat=Kaftans">' + t('Kaftans') + '</a></li>' +
            '<li><a href="shop.html?cat=Capes">' + t('Capes') + '</a></li>' +
            '<li><a href="about.html">' + t('About us') + '</a></li>' +
            '<li><a href="contact.html">' + t('Contact') + '</a></li>' +
          '</ul>' +
          '<div class="option-group"><span class="option-group__label ui">' + t('My account') + '</span><ul class="option-list">' +
            (isLoggedIn() ?
              '<li><a href="account.html">' + t('Orders') + '</a></li><li><a href="#" data-demo-logout>' + t('Log out') + '</a></li>' :
              '<li><a href="account.html">' + t('Log in') + '</a></li><li><a href="account.html?view=register">' + t('Create account') + '</a></li>') + '</ul></div>' +
          '<div class="option-group"><span class="option-group__label ui">' + t('Language') + '</span><ul class="option-list">' + langLinks() + '</ul></div>' +
          '<div class="option-group"><span class="option-group__label ui">' + t('Currency') + '</span><ul class="option-list">' + curLinks() + '</ul></div>' +
        '</div>' +
      '</aside>' +
      '<aside id="bag-drawer" class="drawer drawer--end" role="dialog" aria-modal="true" aria-label="' + t('Shopping bag') + '" aria-hidden="true">' +
        '<div class="drawer__head"><span class="ui">' + t('Shopping bag') + '</span><button class="close-btn" type="button" data-close><span class="screen-reader-text">' + t('Close') + '</span></button></div>' +
        '<div class="drawer__body"><div class="widget_shopping_cart_content"></div></div>' +
      '</aside>' +
      '<div id="search-panel" class="search-panel" role="dialog" aria-modal="true" aria-label="' + t('Search') + '" aria-hidden="true">' +
        '<form role="search" action="shop.html"><label class="screen-reader-text" for="search-field">' + t('Search') + '</label>' +
          '<input id="search-field" class="field" type="search" name="s" autocomplete="off" placeholder="' + t('Search') + '" data-autofocus>' +
          '<button class="search-panel__submit" type="submit"><span class="screen-reader-text">' + t('Search') + '</span>' + ICON_SEARCH + '</button></form>' +
        '<ul class="search-results"></ul>' +
      '</div>';
  }

  function footer() {
    var year = new Date().getFullYear();
    return '' +
      '<footer class="site-footer">' +
        '<div class="footer-cols">' +
          '<div><h3 class="ui">' + t('Customer care') + '</h3><ul><li><a href="shipping.html">' + t('Shipping') + '</a></li><li><a href="returns.html">' + t('Returns') + '</a></li><li><a href="size-guide.html">' + t('Size guide') + '</a></li><li><a href="about.html">' + t('About us') + '</a></li><li><a href="contact.html">' + t('Contact') + '</a></li></ul></div>' +
          '<div><h3 class="ui">' + t('Follow us') + '</h3><ul><li><a href="https://www.instagram.com/zabihistudio" rel="noopener" target="_blank">Instagram</a></li><li><a href="https://wa.me/989367818770" rel="noopener" target="_blank">WhatsApp</a></li></ul></div>' +
          '<div><h3 class="ui">' + t('Payment') + '</h3><p><a href="payment.html">' + t('Secure payment by bank card') + '</a></p></div>' +
          '<div class="footer-options"><h3 class="ui">' + t('Language') + '</h3><ul class="option-list">' + langLinks() + '</ul>' +
            '<h3 class="ui">' + t('Currency') + '</h3><ul class="option-list">' + curLinks() + '</ul></div>' +
        '</div>' +
        '<div class="footer-legal"><ul><li><a href="legal-notice.html">' + t('Legal notice') + '</a></li><li><a href="privacy-policy.html">' + t('Privacy policy') + '</a></li><li><a href="terms-of-sale.html">' + t('Terms of sale') + '</a></li></ul>' +
          '<span>© ' + year + ' Zabihi Studio. ' + t('All rights reserved.') + '</span></div>' +
        '<div class="footer-wordmark" aria-hidden="true">ZABIHI</div>' +
      '</footer>';
  }

  /* ---------- Product markup (mirrors woocommerce/content-product.php) ---------- */
  // cta: the shop grid gets a black button beside the price, and up to three more photos for the view
  // with one product per row; related products keep the small "+"
  function card(p, cta) {
    var url = 'product.html?p=' + p.slug;
    var src = function (im) { return 'src="' + IMG + im + '-sm.jpg" srcset="' + IMG + im + '-sm.jpg 600w, ' + IMG + im + '.jpg 1333w"'; };
    var sizes = cta ? '(min-width: 744px) 23vw, (min-width: 600px) 31vw, 50vw' : '(min-width: 1600px) 20vw, (min-width: 1100px) 25vw, (min-width: 600px) 34vw, 50vw';
    return '' +
      '<li class="product product-card">' +
        '<a class="product-card__media" href="' + url + '">' +
          (p.isNew ? '<span class="product-card__badge ui">' + t('New') + '</span>' : '') +
          '<img class="product-card__img" ' + src(p.images[0]) + ' sizes="' + sizes + '" alt="' + esc(L(p.name)) + '" loading="lazy" width="600" height="900">' +
          (p.images[1] ? '<img class="product-card__img--alt" ' + src(p.images[1]) + ' sizes="' + sizes + '" alt="" loading="lazy" width="600" height="900">' : '') +
        '</a>' +
        (cta && p.images[1] ? '<div class="product-card__thumbs">' + p.images.slice(1, 4).map(function (im, i) {
          var alt = L(p.name) + ' — ' + t('photo %s').replace('%s', new Intl.NumberFormat(lang.locale).format(i + 2));
          return '<button type="button" class="product-card__thumb"><img ' + src(im) + ' sizes="20vw" alt="' + esc(alt) + '" loading="lazy" width="600" height="900"></button>';
        }).join('') + '</div>' : '') +
        '<div class="product-card__info' + (cta ? ' product-card__info--cta' : '') + '"><div>' +
          '<h2 class="product-card__title"><a href="' + url + '">' + esc(L(p.name)) + '</a></h2>' +
          '<span class="price">' + money(p) + '</span>' +
        '</div>' + (cta ?
          '<a class="btn btn--solid product-card__cta" href="' + url + '" aria-label="' + t('Shop now') + ': ' + esc(L(p.name)) + '">' + t('Shop now') + '</a>' :
          '<a class="product-card__add" href="' + url + '" aria-label="' + t('Add') + ': ' + esc(L(p.name)) + '">+</a>') +
        '</div>' +
      '</li>';
  }

  /* ---------- Pages ---------- */
  // Mirrors front-page.php / zabihi_get_slides(): the first entry is the full-width hero,
  // then: first split, the two-up, second split, the three-up.
  var HOME = [
    { title: 'Mahtab', href: 'product.html?p=mahtab', cutout: 'mahtab-figure' },
    { title: 'Golestan', slug: 'golestan', caption: true, href: 'product.html?p=golestan', img: 'golestan-07', pos: '30% 50%' }, // category, name and Discover instead of a line
    { title: 'Aseman', slug: 'aseman', caption: true, href: 'product.html?p=aseman', img: 'aseman-05', pos: '50% 50%' }
  ];

  function pageHome(main) {
    var hero = HOME[0];
    main.innerHTML = '' +
      // a still figure against a moving sky (hero-sky.js; without it the sky stands still too)
      '<a class="home-hero home-hero--sky" href="' + hero.href + '" aria-label="' + esc(t(hero.title)) + '">' +
        '<span class="home-hero__sky" aria-hidden="true"></span>' +
        '<img class="home-hero__figure" src="' + IMG + hero.cutout + '.webp" srcset="' + IMG + hero.cutout + '-sm.webp 880w, ' + IMG + hero.cutout + '.webp 1759w" sizes="min(100vw, 52vh)" alt="' + esc(t(hero.title)) + '" width="1759" height="2991" fetchpriority="high">' +
      '</a>' +
      homeSplit(HOME[1], 0) + homeDuo() + homeSplit(HOME[2], 1) + homeQuad();
  }

  // Photo on one side; on the other its small underlined line, or (caption: true) its category, name and Discover.
  // The first split has the photo on the far side.
  function homeSplit(s, i) {
    return '<a class="home-split' + (i % 2 ? '' : ' home-split--media-end') + '" href="' + s.href + '">' +
      '<div class="home-split__media reveal"><img src="' + IMG + s.img + '.jpg" srcset="' + IMG + s.img + '-sm.jpg 600w, ' + IMG + s.img + '.jpg 2133w" sizes="(min-width: 900px) 50vw, 100vw" style="--pos:' + s.pos + '" alt="' + esc(t(s.title)) + '" width="1333" height="2000" loading="lazy"></div>' +
      '<div class="home-split__text reveal">' + (s.caption ?
        '<span class="home-split__caption"><span class="home-duo__cat">' + t(find(s.slug).cat) + '</span><span class="home-duo__title">' + t(s.title) + '</span>' +
          '<span class="home-duo__link">' + t('Discover') + '</span></span>' :
        '<span class="home-split__link">' + t(s.text) + '</span>') + '</div>' +
    '</a>';
  }

  // Two-up: two photos side by side, no caption (Golestan's category, name and Discover sit in the first split).
  var HOME_DUO = [
    { slug: 'golestan', img: 'golestan-08', pos: '50% 30%' },
    { slug: 'golestan', img: 'golestan-09', pos: '50% 30%' }
  ];
  function homeDuo() {
    return '<section class="home-duo">' + HOME_DUO.map(function (d) {
      var p = find(d.slug);
      return '<a class="home-duo__panel reveal" href="product.html?p=' + p.slug + '">' +
        '<span class="home-duo__media"><img src="' + IMG + d.img + '.jpg" srcset="' + IMG + d.img + '-sm.jpg 600w, ' + IMG + d.img + '.jpg 2133w" sizes="(min-width: 900px) 50vw, 100vw" style="--pos:' + d.pos + '" alt="' + esc(L(p.name)) + '" width="1333" height="2000" loading="lazy"></span>' +
      '</a>';
    }).join('') + '</section>';
  }

  // Three-up: Aseman and Mahtab as photos only (no name, colour or price), then a film from the atelier.
  // (Golestan already has the two-up.)
  var HOME_QUAD = { aseman: 'aseman-01', mahtab: 'mahtab-01' };
  function homeQuad() {
    return '<section class="home-quad"><ul class="home-quad__grid">' +
      Object.keys(HOME_QUAD).map(function (slug) {
        var p = find(slug), url = 'product.html?p=' + slug, im = HOME_QUAD[slug];
        return '<li class="home-card reveal">' +
          '<a class="home-card__media" href="' + url + '" aria-label="' + esc(L(p.name)) + '">' +
            (p.isNew ? '<span class="product-card__badge ui">' + t('New') + '</span>' : '') +
            '<img src="' + IMG + im + '-sm.jpg" srcset="' + IMG + im + '-sm.jpg 600w, ' + IMG + im + '.jpg 1333w" sizes="(min-width: 900px) 33vw, 50vw" alt="" width="600" height="900" loading="lazy">' +
          '</a>' +
        '</li>';
      }).join('') +
      '<li class="home-film reveal"><a href="about.html">' +
        '<video muted loop playsinline preload="metadata" data-autoplay poster="' + VID + 'atelier-cut.jpg" aria-label="' + esc(t('Cutting fabric in the atelier')) + '"><source src="' + VID + 'atelier-cut.mp4" type="video/mp4"></video>' +
        '<span class="home-film__caption"><span class="home-film__link">' + t('About us') + '</span></span>' +
      '</a></li>' +
    '</ul></section>';
  }

  function viewToggle() {
    return '<div class="view-toggle" role="group">' +
      '<button type="button" data-view="1" aria-pressed="false"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="9" height="14"/><rect x="12" y="1" width="3" height="4"/><rect x="12" y="6" width="3" height="4"/><rect x="12" y="11" width="3" height="4"/></svg><span class="screen-reader-text">' + t('One per row') + '</span></button>' +
      '<button type="button" data-view="2" aria-pressed="false"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="6" height="14"/><rect x="9" y="1" width="6" height="14"/></svg><span class="screen-reader-text">' + t('Two per row') + '</span></button>' +
      '<button type="button" data-view="4" aria-pressed="false"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="2" height="14"/><rect x="5" y="1" width="2" height="14"/><rect x="9" y="1" width="2" height="14"/><rect x="13" y="1" width="2" height="14"/></svg><span class="screen-reader-text">' + t('Four per row') + '</span></button>' +
    '</div>';
  }

  function pageShop(main) {
    var cat = params.get('cat');
    var q = (params.get('s') || '').trim().toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      if (cat && p.cat !== cat) return false;
      if (q) return Object.keys(p.name).some(function (k) { return p.name[k].toLowerCase().indexOf(q) > -1; });
      return true;
    });
    var title = q ? t('Search results for “%s”').replace('%s', function () { return params.get('s'); }) : t(cat || 'Shop all');
    document.title = title + ' — Zabihi Studio';
    main.innerHTML = '' +
      '<div class="page-head"><h1 class="page-title">' + esc(title) + '<span class="count">(' + new Intl.NumberFormat(lang.locale).format(list.length) + ')</span></h1>' + viewToggle() + '</div>' +
      (list.length ? '<ul class="products" data-view="4">' + list.map(function (p) { return card(p, true); }).join('') + '</ul>' : '<p class="prose muted">' + t('No products found.') + '</p>');
  }

  function pageProduct(main) {
    var p = find(params.get('p')) || PRODUCTS[0];
    document.title = L(p.name) + ' — Zabihi Studio';
    var others = PRODUCTS.filter(function (x) { return x !== p; });
    main.innerHTML = '' +
      '<div class="product type-product">' +
        // .product-main holds the three columns, so the sticky side columns stop before "You may also like"
        '<div class="product-main">' +
        '<div class="zabihi-gallery woocommerce-product-gallery">' + p.images.map(function (n, i) {
          return '<figure class="zabihi-gallery__item" style="margin:0"><img src="' + IMG + n + '.jpg" alt="' + esc(L(p.name)) + '"' + (i ? ' loading="lazy"' : '') + ' width="1333" height="2000"></figure>';
        }).join('') + '</div>' +
        '<div class="summary entry-summary">' +
          '<h1 class="product_title entry-title">' + esc(L(p.name)) + '</h1>' +
          '<p class="price">' + money(p) + '</p>' +
          '<p class="tax-note">' + t('Taxes included') + '</p>' +
          '<div class="product-colour"><span class="swatch" style="--swatch:' + p.swatch + '"></span><span>' + esc(L(p.colour)) + '</span></div>' +
          '<form class="cart variations_form" data-demo-cart>' +
            '<table class="variations" role="presentation"><tbody><tr><th class="label"><label for="pa_size">' + t('Size') + '</label></th><td class="value">' +
              '<select id="pa_size" name="attribute_pa_size"><option value="">—</option>' + p.sizes.map(function (s) { return '<option value="' + esc(s) + '">' + esc(sizeLabel(s)) + '</option>'; }).join('') + '</select>' +
            '</td></tr></tbody></table>' +
            '<p class="form-hint" aria-live="polite"></p>' +
            '<button type="submit" class="single_add_to_cart_button button alt">' + t('Add to bag') + '</button>' +
          '</form>' +
          '<ul class="product-links"><li><a href="size-guide.html">' + t('Size guide') + '</a></li><li><a href="shipping.html">' + t('Shipping & returns') + '</a></li></ul>' +
        '</div>' +
        '<div class="product-details">' +
          '<section><h2>' + t('Description') + '</h2><p>' + esc(L(p.desc)) + '</p></section>' +
          '<section><h2>' + t('Composition & care') + '</h2><p>' + esc(L(p.care)) + '</p></section>' +
          '<section><h2>' + t('Shipping & returns') + '</h2><p>' + t('Delivered to France and the UAE. Shipping costs and duties are shown at checkout. Returns are accepted within 14 days of delivery.') + '</p></section>' +
        '</div>' +
        '</div>' +
        (others.length ? '<section class="related products"><h2>' + t('You may also like') + '</h2><ul class="products">' + others.map(function (x) { return card(x); }).join('') + '</ul></section>' : '') +
      '</div>';

    var form = main.querySelector('[data-demo-cart]');
    if (p.sizes.length === 1) form.querySelector('select').value = p.sizes[0];
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var size = form.querySelector('select').value;
      var hint = form.querySelector('.form-hint');
      if (!size) { hint.textContent = t('Please select a size.'); return; }
      hint.textContent = '';
      bagAdd(p.slug, size);
      window.Zabihi && window.Zabihi.open('bag-drawer');
    });
  }

  /* ---------- About us: a short text beside four pictures that lie over one another ---------- */
  function pageAbout(main) {
    document.title = t('About us') + ' — Zabihi Studio';
    var photo = function (name, w, h, alt) {
      return '<figure class="atelier__photo atelier__photo--' + name + '"><img src="' + IMG + 'atelier-' + name + '.jpg" alt="' + (alt ? esc(t(alt)) : '') + '" width="' + w + '" height="' + h + '"></figure>';
    };
    main.innerHTML = '' +
      '<section class="atelier"><div class="atelier__in">' +
        '<div class="atelier__text reveal"><h1 class="eyebrow">' + t('About us') + '</h1>' +
          '<p class="atelier__lead">' + t('Tehran-based design studio, since 2022').replace(/([,،]) /, '$1<br>') + '</p>' + // the brand's own words, on two lines as in its Instagram bio
          '<p>' + t('Statement kaftans and capes — generous silhouettes in jacquard and embroidered organza, made to move.') + '</p>' +
          '<p>' + t('Every piece is produced in small numbers, with attention to fabric, colour and drape.') + '</p></div>' +
        '<div class="atelier__pile reveal">' + // the later ones lie on top; they appear together, or the lower ones would show through
          photo('label', 960, 1200, 'In the atelier') +
          photo('statue', 720, 900) +
          photo('flower', 720, 900) +
          photo('card', 900, 695, 'Zabihi Studio') +
        '</div>' +
      '</div></section>';
  }

  function pageContact(main) {
    document.title = t('Contact') + ' — Zabihi Studio';
    main.innerHTML = '' +
      '<section class="statement statement--page" id="contact"><span class="eyebrow">' + t('Contact') + '</span><p>' + t('Write to us') + '</p>' +
        '<p class="muted" style="font-family:var(--font-sans);font-size:14px;margin-block:18px 26px;line-height:1.8">' + t('For orders and sizing questions, contact us on WhatsApp or Instagram.') + '</p>' +
        '<div class="statement__actions"><a class="btn btn--solid" href="https://wa.me/989367818770" target="_blank" rel="noopener">WhatsApp</a> <a class="btn" href="https://www.instagram.com/zabihistudio" target="_blank" rel="noopener">Instagram</a></div></section>';
  }

  /* ---------- Customer care and legal pages: headings only, waiting for the client's text ----------
     (mirrors page.php; in WordPress tools/demo-content.php creates the same pages).
     To fill a section, replace null with its text, e.g. ['Refunds', t('…')], and add the text to tools/i18n/strings.json. */
  var INFO = {
    shipping: { title: 'Shipping', sections: [['Where we deliver', null], ['Delivery time', null], ['Shipping costs and duties', null]] },
    returns: { title: 'Returns', sections: [['Return conditions', null], ['How to return an item', null], ['Refunds', null]] },
    'size-guide': { title: 'Size guide', sections: [['Size chart (cm)', sizeChart()], ['How to measure', null]] },
    payment: { title: 'Payment', sections: [['Accepted payment methods', null], ['Currencies', null], ['Payment security', null]] },
    'legal-notice': { title: 'Legal notice', sections: [['Company details', null], ['Contact', null], ['Website hosting', null]] },
    'privacy-policy': { title: 'Privacy policy', sections: [['Data we collect', null], ['How we use your data', null], ['Cookies', null], ['Your rights', null]] },
    'terms-of-sale': { title: 'Terms of sale', sections: [['Orders and prices', null], ['Payment', null], ['Delivery', null], ['Right of withdrawal', null]] }
  };

  function sizeChart() {
    var cols = ['Bust', 'Waist', 'Hips', 'Length'];
    return '<figure class="wp-block-table"><table><thead><tr>' + ['Size'].concat(cols).map(function (c) { return '<th scope="col">' + t(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      ['S', 'M', 'L', 'One size'].map(function (s) {
        return '<tr><th scope="row">' + t(s) + '</th>' + cols.map(function () { return '<td>–</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></figure>';
  }

  function pageInfo(main) {
    var info = INFO[page];
    document.title = t(info.title) + ' — Zabihi Studio';
    main.innerHTML = '<article class="prose"><h1>' + t(info.title) + '</h1>' + info.sections.map(function (s) {
      var body = s[1] || '<span class="muted">' + t('Text coming soon.') + '</span>';
      return '<h2>' + t(s[0]) + '</h2>' + (body.indexOf('<figure') === 0 ? body : '<p>' + body + '</p>');
    }).join('') + '</article>';
  }

  /* ---------- Account (mirrors woocommerce/myaccount/form-login.php; account.js runs the tabs) ---------- */
  function pageAccount(main) {
    document.title = t(isLoggedIn() ? 'My account' : 'Log in') + ' — Zabihi Studio';
    document.body.classList.toggle('logged-in', isLoggedIn());
    if (isLoggedIn()) {
      main.innerHTML = '<article class="page-wide"><h1 class="page-title">' + t('My account') + '</h1><div class="woocommerce">' +
        '<nav class="woocommerce-MyAccount-navigation" aria-label="' + t('My account') + '"><ul>' +
          '<li class="is-active"><a href="account.html" aria-current="page">' + t('Orders') + '</a></li>' +
          '<li><a href="#" data-demo-account>' + t('Addresses') + '</a></li>' +
          '<li><a href="#" data-demo-account>' + t('Account details') + '</a></li>' +
          '<li><a href="#" data-demo-logout>' + t('Log out') + '</a></li>' +
        '</ul></nav>' +
        '<div class="woocommerce-MyAccount-content"><p>' + t('You have no orders yet.') + '</p><a class="button" href="shop.html">' + t('Continue shopping') + '</a></div>' +
      '</div></article>';
      return;
    }
    var reg = params.get('view') === 'register';
    function field(id, label, type, autocomplete) {
      var input = '<input type="' + type + '" class="input-text" id="' + id + '" autocomplete="' + autocomplete + '" autocapitalize="none" spellcheck="false" dir="ltr" required>';
      if (type === 'password') input = '<span class="password-input">' + input + '<button type="button" class="show-password-input" aria-label="' + t('Show password') + '" aria-pressed="false"></button></span>';
      return '<p class="form-row"><label for="' + id + '">' + t(label) + '</label>' + input + '</p>';
    }
    main.innerHTML = '<article class="page-wide page-auth"><h1 class="screen-reader-text">' + t('My account') + '</h1><div class="woocommerce"><div class="auth">' +
      '<div class="auth__panel">' +
        '<div class="auth__tabs">' +
          '<a href="account.html" data-auth="login"' + (reg ? '' : ' aria-current="true"') + '>' + t('Log in') + '</a>' +
          '<a href="account.html?view=register" data-auth="register"' + (reg ? ' aria-current="true"' : '') + '>' + t('Create account') + '</a>' +
        '</div>' +
        '<div id="auth-login"' + (reg ? ' hidden' : '') + '><form class="login" data-demo-auth>' +
          field('username', 'Email or username', 'text', 'off') + field('password', 'Password', 'password', 'off') +
          '<div class="auth__row"><label class="woocommerce-form-login__rememberme"><input type="checkbox"> <span>' + t('Remember me') + '</span></label>' +
            '<a href="#" data-demo-account>' + t('Forgot your password?') + '</a></div>' +
          '<button type="submit" class="button alt">' + t('Log in') + '</button></form></div>' +
        '<div id="auth-register"' + (reg ? '' : ' hidden') + '><form class="register" data-demo-auth>' +
          '<p class="auth__intro">' + t('Follow your orders and check out faster.') + '</p>' +
          field('reg_email', 'Email address', 'email', 'off') + field('reg_password', 'Password', 'password', 'off') +
          '<button type="submit" class="button alt">' + t('Create account') + '</button></form></div>' +
      '</div>' +
      '<div class="auth__media" aria-hidden="true"><img src="' + IMG + 'wordmark-card.jpg" alt="" width="1800" height="1391"></div>' +
    '</div></div></article>';

    main.addEventListener('submit', function (e) {
      if (!e.target.closest('[data-demo-auth]')) return;
      e.preventDefault();
      setLoggedIn(true);
    });
    main.addEventListener('click', function (e) { // WooCommerce's own script does this in WordPress
      var eye = e.target.closest('.show-password-input');
      if (!eye) return;
      var on = eye.classList.toggle('display-password');
      eye.setAttribute('aria-pressed', on ? 'true' : 'false');
      eye.previousElementSibling.type = on ? 'text' : 'password';
    });
  }

  /* ---------- Bag (mirrors the WooCommerce mini-cart markup) ---------- */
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
    Array.prototype.forEach.call(document.querySelectorAll('.bag-count'), function (n) { n.textContent = new Intl.NumberFormat(lang.locale).format(count); });
    var box = document.querySelector('.widget_shopping_cart_content');
    if (!box) return;
    if (!items.length) { box.innerHTML = '<p class="woocommerce-mini-cart__empty-message">' + t('Your bag is empty.') + '</p><a class="button" href="shop.html" style="width:100%">' + t('Continue shopping') + '</a>'; return; }
    var total = 0;
    box.innerHTML = '<ul class="woocommerce-mini-cart cart_list">' + items.map(function (i, idx) {
      var p = find(i.slug);
      total += p.price[currency] * i.qty;
      return '<li class="woocommerce-mini-cart-item mini_cart_item">' +
        '<a href="#" class="remove" data-remove="' + idx + '" aria-label="' + t('Remove') + '">×</a>' +
        '<a href="product.html?p=' + p.slug + '"><img src="' + IMG + p.images[0] + '-sm.jpg" alt="" width="84" height="126">' + esc(L(p.name)) + '</a>' +
        '<dl class="variation"><dt>' + t('Size') + ': </dt><dd><p>' + esc(sizeLabel(i.size)) + '</p></dd></dl>' +
        '<span class="quantity">' + new Intl.NumberFormat(lang.locale).format(i.qty) + ' × ' + money(p) + '</span>' +
      '</li>';
    }).join('') + '</ul>' +
    '<div class="drawer__foot" style="margin:24px calc(var(--gutter) * -1) 0">' +
      '<p class="woocommerce-mini-cart__total total"><strong>' + t('Subtotal') + '</strong> <span>' + formatAmount(total) + '</span></p>' +
      '<p class="bag-note">' + t('Shipping and taxes are calculated at checkout.') + '</p>' +
      '<p class="woocommerce-mini-cart__buttons buttons"><a href="#" class="button checkout wc-forward" data-demo-checkout>' + t('Checkout') + '</a><a href="#" class="button" data-close>' + t('Continue shopping') + '</a></p>' +
    '</div>';
  }

  document.addEventListener('click', function (e) {
    var rm = e.target.closest('[data-remove]');
    if (rm) { e.preventDefault(); var items = bagGet(); items.splice(+rm.getAttribute('data-remove'), 1); bagSet(items); return; }
    if (e.target.closest('[data-demo-checkout]')) { e.preventDefault(); window.Zabihi && window.Zabihi.toast(t('Demo preview — in WordPress this button opens the secure WooCommerce checkout.')); return; }
    if (e.target.closest('[data-demo-logout]')) { e.preventDefault(); setLoggedIn(false); return; }
    if (e.target.closest('[data-demo-account]')) { e.preventDefault(); window.Zabihi && window.Zabihi.toast(t('Demo preview — nothing you type here is sent or saved. Real accounts work on the WordPress site.')); return; }
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // new tab or window: the link's own address does it
    var l = e.target.closest('[data-lang]');
    if (l) { e.preventDefault(); choose('lang', l.getAttribute('data-lang')); return; }
    var c = e.target.closest('[data-cur]');
    if (c) { e.preventDefault(); choose('cur', c.getAttribute('data-cur')); }
  });

  /* ---------- Live search: a short list under the field (as on v2) ---------- */
  document.addEventListener('input', function (e) {
    if (e.target.id !== 'search-field') return;
    var q = e.target.value.trim().toLowerCase();
    var hits = q ? PRODUCTS.filter(function (p) { return Object.keys(p.name).some(function (k) { return p.name[k].toLowerCase().indexOf(q) > -1; }); }) : [];
    document.querySelector('.search-results').innerHTML = q && !hits.length ? '<li><p>' + t('No products found.') + '</p></li>' : hits.map(function (p) {
      return '<li><a href="product.html?p=' + p.slug + '"><img src="' + IMG + p.images[0] + '-sm.jpg" alt="" width="40" height="53"><span>' + esc(L(p.name)) + '</span><span>' + money(p) + '</span></a></li>';
    }).join('');
  });

  /* ---------- Boot ---------- */
  var page = document.body.getAttribute('data-page');
  document.body.insertAdjacentHTML('afterbegin', header());
  var main = document.getElementById('main');
  ({ home: pageHome, shop: pageShop, product: pageProduct, about: pageAbout, contact: pageContact, account: pageAccount }[page] || (INFO[page] ? pageInfo : function () {}))(main);
  main.insertAdjacentHTML('afterend', footer());
  renderBag();
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
})();
