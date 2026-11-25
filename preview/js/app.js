/* Static preview of the Zabihi Studio theme.
   Renders the same markup the WordPress theme outputs (header.php, footer.php, WooCommerce loops)
   so theme/zabihi/assets/css/main.css and assets/js/main.js can be reviewed without a server. */
(function () {
  'use strict';

  var IMG = '../theme/zabihi/assets/img/';
  var LANGS = [
    { code: 'fa', name: 'فارسی', dir: 'rtl', locale: 'fa-IR' },
    { code: 'en', name: 'English', dir: 'ltr', locale: 'en-GB' },
    { code: 'ar', name: 'العربية', dir: 'rtl', locale: 'ar-AE' },
    { code: 'fr', name: 'Français', dir: 'ltr', locale: 'fr-FR' }
  ];
  var CURRENCIES = ['EUR', 'AED'];
  var I18N = window.ZABIHI_I18N || {};
  var PRODUCTS = window.ZABIHI_PRODUCTS || [];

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
  function money(p) {
    return new Intl.NumberFormat(lang.locale, { style: 'currency', currency: currency, maximumFractionDigits: 0 }).format(p.price[currency]);
  }
  function find(slug) { return PRODUCTS.filter(function (p) { return p.slug === slug; })[0]; }
  function sizeLabel(s) { return s === 'One size' ? t('One size') : s; }

  window.zabihiData = { i18n: { goToSlide: t('Go to slide %s'), slides: t('Menu') } };

  var ICON_SEARCH = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="1.2"/></svg>';
  var ICON_BAG = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';

  /* ---------- Shell ---------- */
  function langLinks(cls) {
    return LANGS.map(function (l) {
      return '<li><a href="?lang=' + l.code + '" data-lang="' + l.code + '" hreflang="' + l.code + '" lang="' + l.code + '"' +
        (l.code === lang.code ? ' aria-current="true"' : '') + '>' + (cls === 'codes' ? l.code.toUpperCase() : esc(l.name)) + '</a></li>';
    }).join('');
  }

  function header() {
    return '' +
      '<a class="skip-link screen-reader-text" href="#main">' + t('Skip to content') + '</a>' +
      '<header class="site-header">' +
        '<div class="site-header__start">' +
          '<button class="menu-toggle" type="button" data-open="menu-drawer" aria-controls="menu-drawer" aria-expanded="false"><span class="burger" aria-hidden="true"></span><span class="screen-reader-text">' + t('Menu') + '</span></button>' +
          '<a class="logo" href="index.html" aria-label="Zabihi Studio">ZABIHI<span class="logo__sub" aria-hidden="true">STUDIO</span></a>' +
        '</div>' +
        '<div class="site-header__end">' +
          '<button class="search-trigger" type="button" data-open="search-panel" aria-controls="search-panel" aria-expanded="false"><span class="label">' + t('Search') + '</span>' + ICON_SEARCH + '</button>' +
          '<ul class="lang-inline">' + langLinks('codes') + '</ul>' +
          '<a class="header-link header-link--account" href="#">' + t('Log in') + '</a>' +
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
            '<li><a href="atelier.html#lookbook">' + t('Lookbook') + '</a></li>' +
            '<li><a href="atelier.html">' + t('Atelier') + '</a></li>' +
            '<li><a href="atelier.html#contact">' + t('Contact') + '</a></li>' +
          '</ul>' +
          '<div class="option-group"><span class="option-group__label ui">' + t('Language') + '</span><ul class="option-list">' + langLinks() + '</ul></div>' +
          '<div class="option-group"><span class="option-group__label ui">' + t('Currency') + '</span><ul class="option-list">' +
            CURRENCIES.map(function (c) { return '<li><a href="?cur=' + c + '" data-cur="' + c + '"' + (c === currency ? ' aria-current="true"' : '') + '>' + c + '</a></li>'; }).join('') +
          '</ul></div>' +
        '</div>' +
      '</aside>' +
      '<aside id="bag-drawer" class="drawer drawer--end" role="dialog" aria-modal="true" aria-label="' + t('Shopping bag') + '" aria-hidden="true">' +
        '<div class="drawer__head"><span class="ui">' + t('Shopping bag') + '</span><button class="close-btn" type="button" data-close><span class="screen-reader-text">' + t('Close') + '</span></button></div>' +
        '<div class="drawer__body"><div class="widget_shopping_cart_content"></div></div>' +
      '</aside>' +
      '<div id="search-panel" class="search-panel" role="dialog" aria-modal="true" aria-label="' + t('Search') + '" aria-hidden="true">' +
        '<button class="close-btn search-panel__close" type="button" data-close><span class="screen-reader-text">' + t('Close') + '</span></button>' +
        '<form role="search" action="shop.html"><label class="screen-reader-text" for="search-field">' + t('Search') + '</label>' +
          '<input id="search-field" class="field" type="search" name="s" autocomplete="off" placeholder="' + t('What are you looking for?') + '" data-autofocus></form>' +
        '<div class="search-panel__results"></div>' +
      '</div>';
  }

  function footer() {
    var year = new Date().getFullYear();
    return '' +
      '<footer class="site-footer">' +
        '<div class="footer-news reveal">' +
          '<h2>' + t('Join our newsletter') + '</h2>' +
          '<p>' + t('Be the first to see new pieces and private previews.') + '</p>' +
          '<form class="news-form" data-demo-form><label class="screen-reader-text" for="news-email">' + t('Email address') + '</label>' +
            '<input id="news-email" class="field" type="email" required placeholder="' + t('Email address') + '"><button class="btn btn--solid" type="submit">' + t('Subscribe') + '</button></form>' +
          '<p class="news-form__done" hidden>' + t('Thank you — you are on the list.') + '</p>' +
        '</div>' +
        '<div class="footer-cols">' +
          '<div><h3 class="ui">' + t('Customer care') + '</h3><ul><li><a href="#">' + t('Shipping') + '</a></li><li><a href="#">' + t('Returns') + '</a></li><li><a href="#">' + t('Size guide') + '</a></li><li><a href="atelier.html#contact">' + t('Contact') + '</a></li></ul></div>' +
          '<div><h3 class="ui">' + t('Follow us') + '</h3><ul><li><a href="https://www.instagram.com/zabihistudio" rel="noopener" target="_blank">Instagram</a></li><li><a href="https://wa.me/989367818770" rel="noopener" target="_blank">WhatsApp</a></li></ul></div>' +
          '<div><h3 class="ui">' + t('Payment') + '</h3><p>' + t('Secure payment by card, Apple Pay and Google Pay.') + '</p><p class="muted">' + t('Delivery to France and the United Arab Emirates.') + '</p></div>' +
          '<div><h3 class="ui">' + t('Language') + '</h3><ul class="option-list">' + langLinks() + '</ul></div>' +
        '</div>' +
        '<div class="footer-legal"><ul><li><a href="#">' + t('Legal notice') + '</a></li><li><a href="#">' + t('Privacy policy') + '</a></li><li><a href="#">' + t('Terms of sale') + '</a></li></ul>' +
          '<span>© ' + year + ' Zabihi Studio. ' + t('All rights reserved.') + '</span></div>' +
        '<div class="footer-wordmark" aria-hidden="true">ZABIHI</div>' +
      '</footer>';
  }

  /* ---------- Product markup (mirrors woocommerce/content-product.php) ---------- */
  function card(p) {
    var url = 'product.html?p=' + p.slug;
    return '' +
      '<li class="product product-card">' +
        '<a class="product-card__media" href="' + url + '">' +
          (p.isNew ? '<span class="product-card__badge ui">' + t('New') + '</span>' : '') +
          '<img class="product-card__img" src="' + IMG + p.images[0] + '-sm.jpg" alt="' + esc(L(p.name)) + '" loading="lazy" width="600" height="900">' +
          (p.images[1] ? '<img class="product-card__img--alt" src="' + IMG + p.images[1] + '-sm.jpg" alt="" loading="lazy" width="600" height="900">' : '') +
        '</a>' +
        '<div class="product-card__info"><div>' +
          '<h2 class="product-card__title"><a href="' + url + '">' + esc(L(p.name)) + '</a></h2>' +
          '<span class="price">' + money(p) + '</span>' +
        '</div><a class="product-card__add" href="' + url + '" aria-label="' + t('Add') + ': ' + esc(L(p.name)) + '">+</a></div>' +
      '</li>';
  }

  /* ---------- Pages ---------- */
  var SLIDES = [
    { eyebrow: 'New collection', title: 'Golestan', text: 'Jacquard in turquoise and gold', cta: 'Discover', href: 'product.html?p=golestan', imgs: ['golestan-01', 'golestan-02'], pos: ['50% 30%', '50% 25%'] },
    { eyebrow: 'Evening cape', title: 'Mahtab', text: 'Ivory organza with gold-thread embroidery', cta: 'Discover', href: 'product.html?p=mahtab', imgs: ['mahtab-01', 'mahtab-02'], pos: ['50% 40%', '50% 45%'] },
    { eyebrow: 'Lookbook', title: 'Paris', text: 'Photographed at the Louvre', cta: 'View collection', href: 'atelier.html#lookbook', imgs: ['golestan-04', 'golestan-03'], pos: ['50% 55%', '50% 30%'] }
  ];

  function pageHome(main) {
    main.classList.add('slides');
    main.innerHTML = SLIDES.map(function (s, i) {
      return '' +
        '<section class="slide" aria-label="' + esc(t(s.title)) + '">' +
          '<a class="slide__link has-pair" href="' + s.href + '">' +
            '<img class="slide__img" style="--pos:' + s.pos[0] + '" src="' + IMG + s.imgs[0] + '.jpg" alt="' + esc(t(s.title)) + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + '>' +
            '<img class="slide__img slide__img--2" style="--pos:' + s.pos[1] + '" src="' + IMG + s.imgs[1] + '.jpg" alt="" loading="lazy">' +
          '</a>' +
          '<div class="slide__caption">' +
            '<span class="eyebrow">' + t(s.eyebrow) + '</span>' +
            '<h2 class="slide__title">' + t(s.title) + '</h2>' +
            '<p class="slide__text">' + t(s.text) + '</p>' +
            '<span class="slide__cta">' + t(s.cta) + '</span>' +
          '</div>' +
        '</section>';
    }).join('');
  }

  function viewToggle() {
    return '<div class="view-toggle" role="group">' +
      '<button type="button" data-view="large" aria-pressed="false"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="6" height="14"/><rect x="9" y="1" width="6" height="14"/></svg><span class="screen-reader-text">' + t('Large grid') + '</span></button>' +
      '<button type="button" data-view="small" aria-pressed="false"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="3" height="6"/><rect x="5" y="1" width="3" height="6"/><rect x="9" y="1" width="3" height="6"/><rect x="13" y="1" width="2" height="6"/><rect x="1" y="9" width="3" height="6"/><rect x="5" y="9" width="3" height="6"/><rect x="9" y="9" width="3" height="6"/><rect x="13" y="9" width="2" height="6"/></svg><span class="screen-reader-text">' + t('Small grid') + '</span></button>' +
    '</div>';
  }

  function lookbook(id) {
    var imgs = ['golestan-01', 'mahtab-02', 'golestan-03', 'mahtab-01', 'golestan-04', 'golestan-02'];
    return '<section class="editorial" id="' + id + '"><h2 class="section-title" style="padding-inline:0">' + t('The Paris Edit') + '</h2><div class="editorial__grid">' +
      imgs.map(function (n) { return '<figure class="reveal"><img src="' + IMG + n + '-sm.jpg" alt="" loading="lazy" width="600" height="900"></figure>'; }).join('') +
      '</div></section>';
  }

  function pageShop(main) {
    var cat = params.get('cat');
    var q = (params.get('s') || '').trim().toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      if (cat && p.cat !== cat) return false;
      if (q) return Object.keys(p.name).some(function (k) { return p.name[k].toLowerCase().indexOf(q) > -1; });
      return true;
    });
    var title = q ? t('Search results for “%s”').replace('%s', esc(params.get('s'))) : t(cat || 'Shop all');
    main.innerHTML = '' +
      '<div class="page-head"><h1 class="page-title">' + title + '<span class="count">(' + new Intl.NumberFormat(lang.locale).format(list.length) + ')</span></h1>' + viewToggle() + '</div>' +
      (list.length ? '<ul class="products" data-view="small">' + list.map(card).join('') + '</ul>' : '<p class="prose muted">' + t('No products found.') + '</p>') +
      lookbook('lookbook');
  }

  function pageProduct(main) {
    var p = find(params.get('p')) || PRODUCTS[0];
    document.title = L(p.name) + ' — Zabihi Studio';
    var others = PRODUCTS.filter(function (x) { return x !== p; });
    main.innerHTML = '' +
      '<div class="product type-product">' +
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
          '<ul class="product-links"><li><a href="#">' + t('Size guide') + '</a></li><li><a href="#">' + t('Shipping & returns') + '</a></li></ul>' +
        '</div>' +
        '<div class="product-details">' +
          '<section><h2>' + t('Description') + '</h2><p>' + esc(L(p.desc)) + '</p></section>' +
          '<section><h2>' + t('Composition & care') + '</h2><p>' + esc(L(p.care)) + '</p></section>' +
          '<section><h2>' + t('Shipping & returns') + '</h2><p>' + t('Delivered to France and the UAE. Shipping costs and duties are shown at checkout. Returns are accepted within 14 days of delivery.') + '</p></section>' +
        '</div>' +
        (others.length ? '<section class="related products"><h2>' + t('You may also like') + '</h2><ul class="products">' + others.map(card).join('') + '</ul></section>' : '') +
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

  function pageAtelier(main) {
    main.innerHTML = '' +
      '<section class="statement reveal"><span class="eyebrow">' + t('Atelier') + '</span><p>' + t('Statement kaftans and capes — generous silhouettes in jacquard and embroidered organza, made to move.') + '</p></section>' +
      '<section class="split">' +
        '<div class="split__media reveal"><img src="' + IMG + 'mahtab-02.jpg" alt="" loading="lazy" width="1333" height="2000"></div>' +
        '<div class="split__text reveal"><span class="eyebrow muted">' + t('Paris') + '</span><h2>' + t('Photographed at the Louvre') + '</h2><p>' + t('Every piece is produced in small numbers, with attention to fabric, colour and drape. The current collection was photographed in Paris, around the Louvre.') + '</p>' +
          '<a class="btn" href="shop.html">' + t('Shop all') + '</a></div>' +
      '</section>' +
      lookbook('lookbook') +
      '<section class="statement" id="contact"><span class="eyebrow">' + t('Contact') + '</span><p>' + t('Write to us') + '</p>' +
        '<p class="muted" style="font-family:var(--font-sans);font-size:14px;margin-block:18px 26px;line-height:1.8">' + t('For orders and sizing questions, contact us on WhatsApp or Instagram.') + '</p>' +
        '<a class="btn btn--solid" href="https://wa.me/989367818770" target="_blank" rel="noopener">WhatsApp</a> <a class="btn" href="https://www.instagram.com/zabihistudio" target="_blank" rel="noopener">Instagram</a></section>';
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
      '<p class="woocommerce-mini-cart__total total"><strong>' + t('Subtotal') + '</strong> <span>' + new Intl.NumberFormat(lang.locale, { style: 'currency', currency: currency, maximumFractionDigits: 0 }).format(total) + '</span></p>' +
      '<p class="bag-note">' + t('Shipping and taxes are calculated at checkout.') + '</p>' +
      '<p class="woocommerce-mini-cart__buttons buttons"><a href="#" class="button checkout wc-forward" data-demo-checkout>' + t('Checkout') + '</a><a href="#" class="button" data-close>' + t('Continue shopping') + '</a></p>' +
    '</div>';
  }

  document.addEventListener('click', function (e) {
    var rm = e.target.closest('[data-remove]');
    if (rm) { e.preventDefault(); var items = bagGet(); items.splice(+rm.getAttribute('data-remove'), 1); bagSet(items); return; }
    if (e.target.closest('[data-demo-checkout]')) { e.preventDefault(); window.Zabihi && window.Zabihi.toast(t('Demo preview — in WordPress this button opens the secure WooCommerce checkout.')); return; }
    var l = e.target.closest('[data-lang]');
    if (l) { store('zabihi:lang', l.getAttribute('data-lang')); var u = new URL(location.href); u.searchParams.delete('lang'); e.preventDefault(); location.href = u.toString(); return; }
    var c = e.target.closest('[data-cur]');
    if (c) { store('zabihi:cur', c.getAttribute('data-cur')); var u2 = new URL(location.href); u2.searchParams.delete('cur'); e.preventDefault(); location.href = u2.toString(); }
  });

  /* ---------- Live search in the search panel ---------- */
  document.addEventListener('input', function (e) {
    if (e.target.id !== 'search-field') return;
    var q = e.target.value.trim().toLowerCase();
    var out = document.querySelector('.search-panel__results');
    var hits = q ? PRODUCTS.filter(function (p) { return Object.keys(p.name).some(function (k) { return p.name[k].toLowerCase().indexOf(q) > -1; }); }) : PRODUCTS;
    out.innerHTML = hits.length ? '<ul class="products" data-view="small">' + hits.map(card).join('') + '</ul>' : '<p class="muted">' + t('No products found.') + '</p>';
  });

  /* ---------- Boot ---------- */
  var page = document.body.getAttribute('data-page');
  document.body.insertAdjacentHTML('afterbegin', header());
  var main = document.getElementById('main');
  ({ home: pageHome, shop: pageShop, product: pageProduct, atelier: pageAtelier }[page] || function () {})(main);
  main.insertAdjacentHTML('afterend', footer());
  renderBag();
  var results = document.querySelector('.search-panel__results');
  if (results) results.innerHTML = '<ul class="products" data-view="small">' + PRODUCTS.map(card).join('') + '</ul>';
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
})();
