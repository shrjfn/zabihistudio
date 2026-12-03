/* Static preview of the Zabihi Studio theme.
   Renders the same markup the WordPress theme outputs (header.php, footer.php, WooCommerce loops)
   so theme/zabihi/assets/css/main.css and assets/js/main.js can be reviewed without a server.
   Layout and behaviour follow the reference site (ossou.com); photographs and videos are Zabihi's own. */
(function () {
  'use strict';

  var ASSETS = '../theme/zabihi/assets/';
  var IMG = ASSETS + 'img/';
  var VID = ASSETS + 'video/';
  var LANGS = [
    { code: 'fa', name: 'فارسی', dir: 'rtl', locale: 'fa-IR' },
    { code: 'en', name: 'English', dir: 'ltr', locale: 'en-GB' },
    { code: 'ar', name: 'العربية', dir: 'rtl', locale: 'ar-AE' },
    { code: 'fr', name: 'Français', dir: 'ltr', locale: 'fr-FR' }
  ];
  var CURRENCIES = ['IRT', 'EUR', 'AED']; // IRT = Iranian toman (WooCommerce's code)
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
  // Default per language: toman for Persian, dirham for Arabic, euro otherwise
  var currency = params.get('cur') || store('zabihi:cur') || ({ fa: 'IRT', ar: 'AED' }[lang.code] || 'EUR');
  if (CURRENCIES.indexOf(currency) < 0) currency = 'EUR';

  document.documentElement.lang = lang.code;
  document.documentElement.dir = lang.dir;

  function t(key) { return (I18N[key] && I18N[key][lang.code]) || key; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function L(obj) { return obj[lang.code] || obj.en; }
  function pad(n) { return new Intl.NumberFormat(lang.locale, { minimumIntegerDigits: 2 }).format(n); }
  // Toman has no ISO code that Intl knows, so it is written out: "۴۶٬۰۰۰٬۰۰۰ تومان"
  function curName(c) { return c === 'IRT' ? t('Toman') : c; }
  function fmt(amount) {
    if (currency === 'IRT') return new Intl.NumberFormat(lang.locale, { maximumFractionDigits: 0 }).format(amount) + '\u00a0' + t('Toman');
    return new Intl.NumberFormat(lang.locale, { style: 'currency', currency: currency, maximumFractionDigits: 0 }).format(amount);
  }
  function money(p) { return fmt(p.price[currency]); }
  function find(slug) { return PRODUCTS.filter(function (p) { return p.slug === slug; })[0]; }
  function sizeLabel(s) { return s === 'One size' ? t('One size') : s; }

  window.zabihiData = {
    i18n: { playVideo: t('Play video'), pauseVideo: t('Pause video'), previous: t('Previous image'), next: t('Next image') }
  };

  var ICON_SEARCH = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="1.4"/></svg>';

  /* ---------- Shell ---------- */
  var page = document.body.getAttribute('data-page');
  var NAV = [
    { label: 'Shop', href: 'shop.html', on: page === 'shop' && !params.get('cat') },
    { label: 'Kaftans', href: 'shop.html?cat=Kaftans', on: params.get('cat') === 'Kaftans' },
    { label: 'Capes', href: 'shop.html?cat=Capes', on: params.get('cat') === 'Capes' },
    { label: 'Journal', href: 'journal.html', on: page === 'journal' },
    { label: 'Atelier', href: 'atelier.html', on: page === 'atelier' }
  ];

  function langLinks() {
    return LANGS.map(function (l) {
      return '<li><a href="?lang=' + l.code + '" data-lang="' + l.code + '" hreflang="' + l.code + '" lang="' + l.code + '"' +
        (l.code === lang.code ? ' aria-current="true"' : '') + '>' + esc(l.name) + '</a></li>';
    }).join('');
  }
  function curLinks() {
    return CURRENCIES.map(function (c) { return '<li><a href="?cur=' + c + '" data-cur="' + c + '"' + (c === currency ? ' aria-current="true"' : '') + '>' + curName(c) + '</a></li>'; }).join('');
  }
  function closeBtn(extra) { return '<button class="close-btn' + (extra ? ' ' + extra : '') + '" type="button" data-close><span class="screen-reader-text">' + t('Close') + '</span></button>'; }

  function header() {
    return '' +
      '<a class="skip-link screen-reader-text" href="#main">' + t('Skip to content') + '</a>' +
      '<div class="announce">' + t('Delivery to France and the United Arab Emirates.') +
        '<button class="announce__close" type="button" aria-label="' + t('Close') + '"></button></div>' +
      '<header class="site-header">' +
        '<div class="site-header__start">' +
          '<button class="menu-toggle" type="button" data-open="menu-drawer" aria-controls="menu-drawer" aria-expanded="false"><span class="when-closed">' + t('Menu') + '</span><span class="when-open">' + t('Close') + '</span></button>' +
          '<nav class="header-nav" aria-label="' + t('Primary menu') + '"><ul>' +
            NAV.map(function (n) { return '<li><a href="' + n.href + '"' + (n.on ? ' aria-current="page"' : '') + '>' + t(n.label) + '</a></li>'; }).join('') +
          '</ul></nav>' +
        '</div>' +
        '<a class="logo" href="index.html" aria-label="Zabihi Studio">ZABIHI<span class="logo__sub">STUDIO</span></a>' +
        '<div class="site-header__end">' +
          '<button class="search-trigger" type="button" data-open="search-panel" aria-controls="search-panel" aria-expanded="false"><span class="label">' + t('Search') + '</span>' + ICON_SEARCH + '</button>' +
          '<a class="header-link header-link--account" href="#">' + t('Account') + '</a>' +
          '<a class="header-link bag-link" href="#" data-open="bag-drawer" aria-controls="bag-drawer" aria-expanded="false"><span class="label">' + t('Bag') + '</span> <span class="bag-count"></span></a>' +
        '</div>' +
      '</header>' +
      '<div class="overlay" aria-hidden="true"></div>' +
      // Phone menu: full screen, dark, under the header (which shows "Close")
      '<aside id="menu-drawer" class="drawer drawer--start" role="dialog" aria-modal="true" aria-label="' + t('Menu') + '" aria-hidden="true">' +
        '<div class="drawer__body">' +
          '<ul class="menu-list">' +
            NAV.map(function (n) { return '<li><a href="' + n.href + '">' + t(n.label) + '</a></li>'; }).join('') +
            '<li><a href="atelier.html#contact">' + t('Contact') + '</a></li>' +
            '<li><a href="#">' + t('Account') + '</a></li>' +
          '</ul>' +
          '<div class="option-group"><span class="option-group__label">' + t('Language') + '</span><ul class="option-list">' + langLinks() + '</ul></div>' +
          '<div class="option-group"><span class="option-group__label">' + t('Currency') + '</span><ul class="option-list">' + curLinks() + '</ul></div>' +
        '</div>' +
      '</aside>' +
      '<aside id="bag-drawer" class="drawer drawer--end" role="dialog" aria-modal="true" aria-label="' + t('Shopping bag') + '" aria-hidden="true">' +
        '<div class="drawer__head"><span>' + t('Shopping bag') + '</span>' + closeBtn() + '</div>' +
        '<div class="drawer__body"><div class="widget_shopping_cart_content"></div></div>' +
      '</aside>' +
      // Search: a dark band below the dark header
      '<div id="search-panel" class="search-panel" role="dialog" aria-modal="true" aria-label="' + t('Search') + '" aria-hidden="true">' +
        '<form role="search" action="shop.html"><label class="screen-reader-text" for="search-field">' + t('Search') + '</label>' +
          '<input id="search-field" class="field" type="search" name="s" autocomplete="off" placeholder="' + t('Search') + '" data-autofocus>' + ICON_SEARCH + '</form>' +
        '<ul class="search-results"></ul>' +
      '</div>';
  }

  // Footer as on the reference: newsletter + three link columns, then the wordmark across the width.
  function footer() {
    var year = new Date().getFullYear();
    return '' +
      '<footer class="site-footer">' +
        '<div class="footer-top">' +
          '<div class="footer-news">' +
            '<h2>' + t('Subscribe for updates') + '</h2>' +
            '<form class="news-form" data-demo-form><label class="screen-reader-text" for="news-email">' + t('Email address') + '</label>' +
              '<input id="news-email" class="field" type="email" required placeholder="' + t('Email address') + '"><button class="btn" type="submit">' + t('Submit') + ' →</button></form>' +
            '<p class="news-form__done" hidden>' + t('Thank you — you are on the list.') + '</p>' +
            '<p class="news-form__note">' + t('Be the first to see new pieces and private previews.') + '</p>' +
          '</div>' +
          '<div class="footer-cols">' +
            '<ul><li><a href="atelier.html">' + t('Atelier') + '</a></li><li><a href="journal.html">' + t('Journal') + '</a></li><li><a href="atelier.html#contact">' + t('Contact') + '</a></li><li><a href="#">' + t('Size guide') + '</a></li><li><a href="#">' + t('Shipping') + '</a></li></ul>' +
            '<ul><li><a href="#">' + t('Returns') + '</a></li><li><a href="#">' + t('Legal notice') + '</a></li><li><a href="#">' + t('Privacy policy') + '</a></li><li><a href="#">' + t('Terms of sale') + '</a></li></ul>' +
            '<ul><li><a href="https://www.instagram.com/zabihistudio" rel="noopener" target="_blank">Instagram</a></li><li><a href="https://wa.me/989367818770" rel="noopener" target="_blank">WhatsApp</a></li>' +
              '<li><ul class="option-list">' + langLinks() + '</ul></li><li><ul class="option-list">' + curLinks() + '</ul></li>' +
              '<li>© ' + year + ' Zabihi Studio</li></ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-wordmark" aria-hidden="true">ZABIHI</div>' +
      '</footer>';
  }

  /* ---------- Product markup (mirrors woocommerce/content-product.php) ---------- */
  function card(p) {
    var url = 'product.html?p=' + p.slug;
    var srcs = p.images.map(function (n) { return IMG + n + '-sm.jpg'; });
    return '' +
      '<li class="product product-card">' +
        '<a class="product-card__media" href="' + url + '" data-images=\'' + JSON.stringify(srcs) + '\'>' +
          '<img class="product-card__img" src="' + srcs[0] + '" alt="' + esc(L(p.name)) + '" loading="lazy" width="600" height="900">' +
          (srcs[1] ? '<img class="product-card__img--alt" src="' + srcs[1] + '" alt="" loading="lazy" width="600" height="900">' : '') +
        '</a>' +
        '<div class="product-card__info"><div>' +
          '<h2 class="product-card__title"><a href="' + url + '">' + esc(L(p.name)) + '</a></h2>' +
          '<span class="price">' + money(p) + '</span>' +
        '</div><span class="product-card__swatches" title="' + esc(L(p.colour)) + '"><span style="--swatch:' + p.swatch + '"></span></span></div>' +
      '</li>';
  }

  function video(name, label, pos) {
    return '<video data-loop-video muted loop playsinline preload="metadata" poster="' + VID + name + '.jpg"' +
      (pos ? ' style="--pos:' + pos + '"' : '') + ' aria-label="' + esc(label) + '"><source src="' + VID + name + '.mp4" type="video/mp4"></video>';
  }
  function img(name, alt, pos, eager) {
    return '<img src="' + IMG + name + '.jpg" alt="' + esc(alt) + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' width="1333" height="2000"' + (pos ? ' style="--pos:' + pos + '"' : '') + '>';
  }
  function cap(title, link) {
    return '<span class="cap"><span class="cap__title">' + title + '</span><span class="cap__link">' + link + '</span></span>';
  }

  /* ---------- Shared content ---------- */
  // Each journal photo was chosen for a reason: the plates and Canova's marble share the
  // kaftans' long lines and drapery; the street and backstage frames place the shoot in Paris.
  // Photographs that are not of a product are shown without any caption; only the product
  // photograph (Golestan at the Louvre) names the piece and links to it.
  var JOURNAL_PRODUCT = { img: 'golestan-06', product: 'golestan' };
  var JOURNAL = [
    { img: 'paris-books', alt: 'Fashion plates on a bouquiniste stall by the Seine', pos: '50% 40%' },
    { img: 'paris-psyche', alt: 'Canova’s Psyche at the Louvre — marble that falls like fabric', pos: '45% 50%' },
    { img: 'paris-street', alt: 'A red 2CV, early evening', pos: '50% 60%' },
    { img: 'paris-backstage', alt: 'Behind the scenes at the Louvre', pos: '40% 50%' },
    { img: 'satin-detail', alt: 'Colour study: alstroemeria on ivory satin' },
    { img: 'atelier-02', alt: 'Made by hand' }
  ];

  // Pattern → cut → sew → finish, in the order the photographs and videos were taken in the atelier.
  var PROCESS = [
    { label: 'Pattern', text: 'The pattern, drafted on paper.', img: 'atelier-03' },
    { label: 'Cut', text: 'Each piece is cut by hand.', video: 'atelier-cut', pos: '40% 50%' },
    { label: 'Sew', text: 'Sewn in the atelier.', video: 'atelier-sew' },
    { label: 'Finish', text: 'Labelled, pressed and finished.', img: 'atelier-01', pos: '50% 40%' }
  ];
  function processList() {
    return '<ol class="process">' + PROCESS.map(function (s, i) {
      var media = s.video ? video(s.video, t(s.text), s.pos)
        : '<img src="' + IMG + s.img + '-sm.jpg" alt="' + esc(t(s.text)) + '" loading="lazy" width="675" height="900"' + (s.pos ? ' style="--pos:' + s.pos + '"' : '') + '>';
      return '<li><div class="process__media">' + media + '</div></li>';
    }).join('') + '</ol>';
  }

  // Half photograph, half empty page with a one-line caption (the reference's alternating blocks).
  function split(o) {
    return '<a class="split' + (o.mediaStart ? ' split--media-start' : '') + '" href="' + o.href + '">' +
      '<div class="split__media">' + o.media + '</div>' +
      '<div class="split__text">' + cap(o.title, o.link) + '</div>' +
    '</a>';
  }

  /* ---------- Pages ---------- */
  function pageHome(main) {
    main.innerHTML = '' +
      // Hero: Aseman at the Louvre beside Golestan on the steps — the two new pieces.
      '<section class="hero" aria-label="' + esc(t('The Paris Edit')) + '">' +
        '<div class="hero__media">' + img('aseman-02', t('Aseman'), '50% 35%', true) + img('golestan-05', t('Golestan'), '50% 45%') + '</div>' +
        '<a class="cap" href="shop.html"><span class="cap__title">' + t('The Paris Edit') + '</span><span class="cap__link">' + t('Shop new arrivals') + '</span></a>' +
      '</section>' +
      split({ href: 'product.html?p=aseman', media: img('aseman-01', t('Aseman'), '50% 30%'), title: t('Sky-blue jacquard'), link: t('Introducing the Aseman kaftan') }) +
      split({ href: 'product.html?p=golestan', mediaStart: true, media: img('golestan-03', t('Golestan'), '50% 30%'), title: t('Jacquard in turquoise and gold'), link: t('Discover Golestan') }) +
      split({ href: 'product.html?p=mahtab', media: img('mahtab-02', t('Mahtab'), '50% 40%'), title: t('Evening cape'), link: t('Discover Mahtab') }) +
      '<a class="full" href="journal.html">' +
        '<div class="hero__media">' + img('golestan-06', t('Golestan'), '50% 50%') + img('aseman-03', t('Aseman'), '50% 40%') + '</div>' +
        cap(t('Notes from Paris'), t('Read the journal')) +
      '</a>';
  }

  var SORTS = [
    { key: '', label: 'Featured' },
    { key: 'price-asc', label: 'Price, low to high' },
    { key: 'price-desc', label: 'Price, high to low' },
    { key: 'az', label: 'Alphabetically, A–Z' }
  ];
  var SIZES = ['S', 'M', 'L', 'One size'];

  // Filter drawer, as on the reference: accordions, then "Remove all" / "Apply".
  function filterDrawer(cat, sizes) {
    function radio(name, value, label, on) { return '<li><label><input type="radio" name="' + name + '" value="' + value + '"' + (on ? ' checked' : '') + '> ' + label + '</label></li>'; }
    return '<aside id="filter-drawer" class="drawer drawer--end" role="dialog" aria-modal="true" aria-label="' + t('Filter') + '" aria-hidden="true">' +
      '<form class="filter-form" action="shop.html" style="display:contents">' +
        '<div class="drawer__head"><span>' + t('Filter') + '</span>' + closeBtn() + '</div>' +
        '<div class="drawer__body">' +
          '<details class="facet" open><summary>' + t('Category') + '</summary><ul>' +
            radio('cat', '', t('All'), !cat) + radio('cat', 'Kaftans', t('Kaftans'), cat === 'Kaftans') + radio('cat', 'Capes', t('Capes'), cat === 'Capes') +
          '</ul></details>' +
          '<details class="facet"' + (sizes.length ? ' open' : '') + '><summary>' + t('Size') + '</summary><ul>' +
            SIZES.map(function (s) { return '<li><label><input type="checkbox" name="size" value="' + s + '"' + (sizes.indexOf(s) > -1 ? ' checked' : '') + '> ' + esc(sizeLabel(s)) + '</label></li>'; }).join('') +
          '</ul></details>' +
          (params.get('sort') ? '<input type="hidden" name="sort" value="' + esc(params.get('sort')) + '">' : '') +
        '</div>' +
        '<div class="drawer__foot"><a class="btn" href="shop.html">' + t('Remove all') + '</a><button class="btn btn--solid" type="submit">' + t('Apply') + '</button></div>' +
      '</form>' +
    '</aside>';
  }

  function pageShop(main) {
    var cat = params.get('cat');
    var sizes = params.getAll('size');
    var sort = params.get('sort') || '';
    var q = (params.get('s') || '').trim().toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      if (cat && p.cat !== cat) return false;
      if (sizes.length && !p.sizes.some(function (s) { return sizes.indexOf(s) > -1; })) return false;
      if (q) return Object.keys(p.name).some(function (k) { return p.name[k].toLowerCase().indexOf(q) > -1; });
      return true;
    });
    if (sort === 'price-asc') list.sort(function (a, b) { return a.price[currency] - b.price[currency]; });
    if (sort === 'price-desc') list.sort(function (a, b) { return b.price[currency] - a.price[currency]; });
    if (sort === 'az') list.sort(function (a, b) { return L(a.name).localeCompare(L(b.name), lang.locale); });
    var title = q ? t('Search results for “%s”').replace('%s', esc(params.get('s'))) : t(cat || 'New in');
    // Two columns wide, like the reference's in-grid tiles: the atelier work table.
    var promo = '<li class="promo-tile"><a href="atelier.html" aria-label="' + esc(t('Visit the atelier')) + '"><span class="promo-tile__media"><img src="' + IMG + 'atelier-04.jpg" alt="" loading="lazy" width="1280" height="960"></span></a></li>';
    var cards = list.map(card);
    if (!q && !sizes.length && cards.length) cards.splice(Math.min(2, cards.length), 0, promo);
    main.innerHTML = '' +
      '<div class="page-head"><h1 class="page-title">' + title + '</h1>' +
        '<div class="page-tools">' +
          '<button type="button" data-open="filter-drawer" aria-controls="filter-drawer" aria-expanded="false">' + t('Filter') + '</button>' +
          '<span class="page-tools__sep" aria-hidden="true">|</span>' +
          '<label class="sort"><span>' + t('Sort') + ':</span><select id="sort-select">' + SORTS.map(function (s) { return '<option value="' + s.key + '"' + (s.key === sort ? ' selected' : '') + '>' + t(s.label) + '</option>'; }).join('') + '</select></label>' +
        '</div></div>' +
      (list.length ? '<ul class="products">' + cards.join('') + '</ul>' : '<p class="prose muted">' + t('No products found.') + '</p>');
    document.body.insertAdjacentHTML('beforeend', filterDrawer(cat, sizes));
    document.getElementById('sort-select').addEventListener('change', function (e) {
      var u = new URL(location.href);
      if (e.target.value) u.searchParams.set('sort', e.target.value); else u.searchParams.delete('sort');
      location.href = u.toString();
    });
  }

  function pageProduct(main) {
    var p = find(params.get('p')) || PRODUCTS[0];
    document.title = L(p.name) + ' — Zabihi Studio';
    var others = PRODUCTS.filter(function (x) { return x !== p; });
    main.innerHTML = '' +
      '<div class="product type-product">' +
        '<div class="zabihi-gallery woocommerce-product-gallery">' + p.images.map(function (n, i) {
          return '<figure class="zabihi-gallery__item"><img src="' + IMG + n + '.jpg" alt="' + esc(L(p.name)) + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' width="1333" height="2000"' + (p.pos && p.pos[i] ? ' style="object-position:' + p.pos[i] + '"' : '') + '></figure>';
        }).join('') + '</div>' +
        // Info column, as on the reference: name, price, swatch, size, button, description, then accordions
        '<div class="summary entry-summary">' +
          '<h1 class="product_title entry-title">' + esc(L(p.name)) + '</h1>' +
          '<p class="price">' + money(p) + '</p>' +
          '<div class="product-colour"><span class="swatch" style="--swatch:' + p.swatch + '" title="' + esc(L(p.colour)) + '"></span><span>' + esc(L(p.colour)) + '</span></div>' +
          '<form class="cart variations_form" data-demo-cart>' +
            '<table class="variations" role="presentation"><tbody><tr><th class="label"><label for="pa_size">' + t('Size') + '</label></th><td class="value">' +
              '<select id="pa_size" name="attribute_pa_size"><option value="">—</option>' + p.sizes.map(function (s) { return '<option value="' + esc(s) + '">' + esc(sizeLabel(s)) + '</option>'; }).join('') + '</select>' +
            '</td></tr></tbody></table>' +
            '<p class="form-hint" aria-live="polite"></p>' +
            '<button type="submit" class="single_add_to_cart_button button alt">' + t('Add to bag') + '</button>' +
          '</form>' +
          '<div class="product-desc"><p>' + esc(L(p.desc)) + '</p><p>' + t('Delivery to France and the United Arab Emirates.') + '</p></div>' +
          '<div class="product-details">' +
            '<details><summary>' + t('Composition & care') + '</summary><p>' + esc(L(p.care)) + '</p></details>' +
            '<details><summary>' + t('Shipping & returns') + '</summary><p>' + t('Delivered to France and the UAE. Shipping costs and duties are shown at checkout. Returns are accepted within 14 days of delivery.') + '</p></details>' +
            '<details><summary>' + t('Size guide') + '</summary><p>' + t('For orders and sizing questions, contact us on WhatsApp or Instagram.') + '</p></details>' +
          '</div>' +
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

  // Like the reference's "About": a small centred text block, one link, then a full-width photograph.
  function pageAtelier(main) {
    main.innerHTML = '' +
      '<section class="story">' +
        '<p>' + t('Drawn. Cut. Sewn.') + '</p>' +
        '<p>' + t('Statement kaftans and capes — generous silhouettes in jacquard and embroidered organza, made to move.') + '</p>' +
        '<p>' + t('Every piece is produced in small numbers, with attention to fabric, colour and drape. The current collection was photographed in Paris, around the Louvre.') + '</p>' +
        '<a class="text-link" href="shop.html">' + t('Explore the collection') + '</a>' +
      '</section>' +
      // The work table: lilac fabric, the gold scissors, tape measure and camera.
      '<figure class="story-image"><img src="' + IMG + 'atelier-04.jpg" alt="" loading="lazy" width="1280" height="960"></figure>' +
      '<section class="process-section" aria-labelledby="process-title">' +
        '<div class="section-head"><h2 id="process-title">' + t('Made by hand') + '</h2></div>' +
        processList() +
      '</section>' +
      split({ href: 'shop.html', mediaStart: true, media: img('mahtab-01', '', '50% 30%'), title: t('Photographed at the Louvre'), link: t('Shop all') }) +
      '<section class="statement" id="contact"><p>' + t('Write to us') + '</p>' +
        '<p class="muted">' + t('For orders and sizing questions, contact us on WhatsApp or Instagram.') + '</p>' +
        '<div class="actions"><a class="text-link" href="https://wa.me/989367818770" target="_blank" rel="noopener">WhatsApp</a><a class="text-link" href="https://www.instagram.com/zabihistudio" target="_blank" rel="noopener">Instagram</a></div></section>';
  }

  // Like the reference's "Dialogues": a centred title, then one row per note — text top left
  // (with the piece worn in the photograph, where there is one), the photograph on the other half.
  function pageJournal(main) {
    main.innerHTML = '' +
      '<div class="journal-intro"><h1 class="caps">' + t('Notes from Paris') + '</h1><p>' + t('Photographs from the Paris shoot') + '</p></div>' +
      (function () {
        var p = find(JOURNAL_PRODUCT.product);
        return '<article class="entry">' +
          '<div class="entry__text">' +
            '<h2 class="caps">' + esc(L(p.name)) + '</h2>' +
            '<a class="entry__product" href="product.html?p=' + p.slug + '"><img src="' + IMG + p.images[0] + '-sm.jpg" alt="" loading="lazy" width="600" height="900"></a>' +
            '<a href="product.html?p=' + p.slug + '">' + t('Shop the look') + ' →</a>' +
          '</div>' +
          '<div class="entry__media"><img src="' + IMG + JOURNAL_PRODUCT.img + '.jpg" alt="' + esc(L(p.name)) + '" loading="lazy" width="1500" height="2000"></div>' +
        '</article>';
      })() +
      // the other photographs: two side by side, edge to edge, no captions
      '<div class="journal-pairs">' + JOURNAL.map(function (j) {
        return '<div class="journal-pairs__item"><img src="' + IMG + j.img + '.jpg" alt="' + esc(t(j.alt)) + '" loading="lazy" width="1500" height="2000"' + (j.pos ? ' style="--pos:' + j.pos + '"' : '') + '></div>';
      }).join('') + '</div>';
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
    Array.prototype.forEach.call(document.querySelectorAll('.bag-count'), function (n) { n.textContent = count ? new Intl.NumberFormat(lang.locale).format(count) : ''; });
    var box = document.querySelector('.widget_shopping_cart_content');
    if (!box) return;
    // Empty bag: one centred line, as on the reference
    if (!items.length) { box.innerHTML = '<p class="woocommerce-mini-cart__empty-message">' + t('Your bag is empty.') + ' — <a href="shop.html">' + t('Continue shopping') + '</a></p>'; return; }
    var total = 0;
    box.innerHTML = '<ul class="woocommerce-mini-cart cart_list">' + items.map(function (i, idx) {
      var p = find(i.slug);
      total += p.price[currency] * i.qty;
      return '<li class="woocommerce-mini-cart-item mini_cart_item">' +
        '<a href="#" class="remove" data-remove="' + idx + '" aria-label="' + t('Remove') + '">×</a>' +
        '<a href="product.html?p=' + p.slug + '"><img src="' + IMG + p.images[0] + '-sm.jpg" alt="" width="72" height="96">' + esc(L(p.name)) + '</a>' +
        '<dl class="variation"><dt>' + t('Size') + ': </dt><dd><p>' + esc(sizeLabel(i.size)) + '</p></dd></dl>' +
        '<span class="quantity">' + new Intl.NumberFormat(lang.locale).format(i.qty) + ' × ' + money(p) + '</span>' +
      '</li>';
    }).join('') + '</ul>' +
    '<div style="margin-top:auto;padding-top:24px">' +
      '<p class="woocommerce-mini-cart__total total"><strong>' + t('Subtotal') + '</strong> <span>' + fmt(total) + '</span></p>' +
      '<p class="bag-note">' + t('Shipping and taxes are calculated at checkout.') + '</p>' +
      '<p class="woocommerce-mini-cart__buttons buttons"><a href="#" class="button checkout wc-forward" data-demo-checkout>' + t('Checkout') + '</a></p>' +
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

  /* ---------- Live search: a short list in the dark band ---------- */
  function searchResults(q) {
    var hits = q ? PRODUCTS.filter(function (p) { return Object.keys(p.name).some(function (k) { return p.name[k].toLowerCase().indexOf(q) > -1; }); }) : [];
    return q && !hits.length ? '<li><p>' + t('No products found.') + '</p></li>' : hits.map(function (p) {
      return '<li><a href="product.html?p=' + p.slug + '"><img src="' + IMG + p.images[0] + '-sm.jpg" alt="" width="40" height="53"><span>' + esc(L(p.name)) + '</span><span>' + money(p) + '</span></a></li>';
    }).join('');
  }
  document.addEventListener('input', function (e) {
    if (e.target.id !== 'search-field') return;
    document.querySelector('.search-results').innerHTML = searchResults(e.target.value.trim().toLowerCase());
  });

  /* ---------- Boot ---------- */
  document.body.insertAdjacentHTML('afterbegin', header());
  var main = document.getElementById('main');
  ({ home: pageHome, shop: pageShop, product: pageProduct, atelier: pageAtelier, journal: pageJournal }[page] || function () {})(main);
  main.insertAdjacentHTML('afterend', footer());
  renderBag();
})();
