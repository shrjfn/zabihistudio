/* Zabihi Studio v3 — page structure follows the reference storefront section by section:
   banner, 12-col header with Shop mega menu, media callouts, product rows, look blocks,
   category trio, sign-up and 12-col footer. Content comes from data.js + i18n.js. */
(function () {
  'use strict';
  var I = window.Z_I18N, t = I.t, P = window.Z_PRODUCTS;
  var page = document.body.getAttribute('data-page');
  var qs = new URLSearchParams(location.search);
  var IG = 'https://www.instagram.com/zabihistudio';
  var WA = 'https://wa.me/989367818770';
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CUR = I.lang === 'fa' ? 'IRT' : I.lang === 'ar' ? 'AED' : 'EUR';

  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function L(o) { return o[I.lang] || o.en; }
  function find(slug) { for (var i = 0; i < P.length; i++) if (P[i].slug === slug) return P[i]; return null; }
  var cart = load('z3:cart', []).filter(function (l) { return find(l.slug); });
  function money(n) {
    // Persian: toman, written out (Intl has no toman currency)
    if (CUR === 'IRT') { try { return new Intl.NumberFormat('fa-IR').format(n) + ' تومان'; } catch (e) { return n + ' تومان'; } }
    try { return new Intl.NumberFormat(I.lang === 'fa' ? 'fa-IR' : I.lang === 'ar' ? 'ar-AE' : I.lang === 'fr' ? 'fr-FR' : 'en-GB', { style: 'currency', currency: CUR, minimumFractionDigits: 2 }).format(n); }
    catch (e) { return n + ' ' + CUR; }
  }
  function withLang(lang) { var u = new URL(location.href); u.searchParams.set('lang', lang); return u.pathname.split('/').pop() + u.search + u.hash; }

  /* ---------- icons ---------- */
  var IC = {
    down: '<svg class="ico" viewBox="0 0 8 5" aria-hidden="true"><path d="M.5.5 4 4 7.5.5" fill="none" stroke="currentColor"/></svg>',
    right: '<svg class="ico flip" viewBox="0 0 5 8" aria-hidden="true"><path d="M.5.5 4 4 .5 7.5" fill="none" stroke="currentColor"/></svg>',
    aLeft: '<svg class="flip" viewBox="0 0 8 8" aria-hidden="true"><path d="M8 4H1M4 .5.5 4 4 7.5" fill="none" stroke="currentColor"/></svg>',
    aRight: '<svg class="flip" viewBox="0 0 8 8" aria-hidden="true"><path d="M0 4h7M4 .5 7.5 4 4 7.5" fill="none" stroke="currentColor"/></svg>'
  };

  /* ---------- media ---------- */
  var W = { 'aseman-01': [600, 1200], 'aseman-02': [600, 1200], 'aseman-03': [600, 1200], 'atelier-camera': [900, 1800] };
  ['golestan-01', 'golestan-02', 'golestan-03', 'golestan-04', 'mahtab-01', 'mahtab-02'].forEach(function (n) { W[n] = [600, 1333]; });
  ['golestan-05', 'golestan-06', 'atelier-labels', 'atelier-pattern', 'atelier-table', 'paris-books', 'paris-dusk', 'paris-psyche', 'satin-flower'].forEach(function (n) { W[n] = [675, 1350]; });
  function img(name, alt, sizes, o) {
    o = o || {};
    var w = W[name] || [900, 1800], b = 'assets/img/' + name;
    return '<img class="fade' + (o.cls ? ' ' + o.cls : '') + '" src="' + b + '-sm.jpg" srcset="' + b + '-sm.jpg ' + w[0] + 'w, ' + b + '.jpg ' + w[1] + 'w" sizes="' + sizes + '" alt="' + esc(alt || '') + '"' +
      (o.pos ? ' style="object-position:' + o.pos + '"' : '') + (o.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }
  function vid(src, poster, label, cls) {
    return '<video class="' + (cls || '') + '" muted loop playsinline preload="none" poster="assets/video/' + poster + '.jpg" data-src="assets/video/' + src + '.mp4" aria-label="' + esc(label) + '"></video>';
  }

  /* ---------- chrome ---------- */
  function cartCount() { return cart.reduce(function (n, l) { return n + l.qty; }, 0); }
  function langSelect(id) {
    return '<label class="lang"><span class="sr-only">' + t('language') + '</span><select id="' + id + '" data-lang-select>' + I.langs.map(function (l) {
      return '<option value="' + l + '"' + (l === I.lang ? ' selected' : '') + '>' + I.names[l] + '</option>';
    }).join('') + '</select>' + IC.down + '</label>';
  }
  function sub(href, label, data) { return '<li><a class="sub-link" href="' + href + '"' + (data || '') + '>' + label + IC.right + '</a></li>'; }

  function header() {
    var kaftans = P.filter(function (p) { return p.cat === 'kaftans'; }), capes = P.filter(function (p) { return p.cat === 'capes'; });
    function plinks(list) { return list.map(function (p) { return sub('product.html?p=' + p.slug, esc(L(p.name)), ' data-hover-img="' + p.images[0] + '"'); }).join(''); }
    return '<a class="skip btn" href="#main">' + t('skip') + '</a>' +
      '<div class="banner body-sm">' + t('banner') + '</div>' +
      '<div class="header" id="header">' +
        '<div class="header-bar">' +
          '<nav class="nav nav-main" aria-label="' + t('menu') + '">' +
            '<button type="button" class="nav-btn sm-only" data-toggle="mmenu" aria-expanded="false" aria-controls="mmenu">' + t('menu') + '</button>' +
            '<button type="button" class="nav-btn md-only" data-toggle="dd-shop" aria-expanded="false" aria-controls="dd-shop">' + t('shop') + IC.down + '</button>' +
            '<a class="nav-btn md-only" href="atelier.html"' + (page === 'atelier' ? ' aria-current="page"' : '') + '>' + t('atelier') + '</a>' +
            '<a class="nav-btn md-only" href="about.html"' + (page === 'about' ? ' aria-current="page"' : '') + '>' + t('about') + '</a>' +
            '<span class="md-only" style="position:relative"><button type="button" class="nav-btn" data-toggle="dd-support" aria-expanded="false" aria-controls="dd-support">' + t('support') + IC.down + '</button></span>' +
          '</nav>' +
          '<a class="logo" href="index.html" lang="en" aria-label="Zabihi Studio">Zabihi Studio</a>' +
          '<nav class="nav nav-sec" aria-label="' + t('cart') + '">' +
            '<button type="button" class="nav-btn md-only" data-toggle="dd-search" aria-expanded="false" aria-controls="dd-search">' + t('search') + '</button>' +
            '<span class="md-only">' + langSelect('lang-d') + '</span>' +
            '<button type="button" class="nav-btn" data-cart-open aria-controls="cart">' + t('cart') + ' (<span data-cart-count>' + I.num(cartCount()) + '</span>)</button>' +
          '</nav>' +
        '</div>' +
        '<div class="dropdown" id="dd-shop"><div class="mega">' +
          '<div class="mega-links"><a class="sub-link" href="shop.html">' + t('shopAll') + IC.right + '</a>' +
            '<div class="mega-cats">' +
              '<ul><li class="sub-head label">' + t('shop') + '</li>' + sub('shop.html?cat=new', t('newArrivals')) + sub('shop.html?cat=kaftans', t('kaftans')) + sub('shop.html?cat=capes', t('capes')) + '</ul>' +
              '<ul><li class="sub-head label">' + t('kaftans') + '</li>' + plinks(kaftans) + sub('shop.html?cat=kaftans', t('allKaftans')) + '</ul>' +
              '<ul><li class="sub-head label">' + t('capes') + '</li>' + plinks(capes) + sub('shop.html?cat=capes', t('allCapes')) + '<li style="height:16px"></li><li class="sub-head label">' + t('collections') + '</li>' + sub('index.html', t('parisEdit')) + sub('atelier.html', t('atelier'), ' data-hover-img="atelier-table"') + '</ul>' +
            '</div></div>' +
          '<div class="mega-img" data-mega-img>' + img('golestan-06', '', '300px') + '<img class="hover" alt="" data-mega-hover></div>' +
        '</div></div>' +
        '<div class="dropdown dropdown-small" id="dd-support" style="left:auto"><ul>' + sub('#', t('returns')) + sub('#', t('shipping')) + sub('#', t('sizeGuide')) + sub('atelier.html#contact', t('contact')) + '</ul></div>' +
        '<div class="dropdown search" id="dd-search"><form role="search" data-search><label class="sr-only" for="q">' + t('search') + '</label><input id="q" type="search" autocomplete="off" placeholder="' + t('searchPh') + '"><button type="button" class="nav-btn" data-close>' + t('close') + '</button></form><div class="search-results" data-search-results></div></div>' +
        '<div class="header-overlay" data-overlay></div>' +
      '</div>' +
      '<div class="mmenu" id="mmenu" aria-hidden="true" inert>' +
        '<ul>' + ['shop.html:shopAll', 'shop.html?cat=new:newArrivals', 'shop.html?cat=kaftans:kaftans', 'shop.html?cat=capes:capes', 'atelier.html:atelier', 'about.html:about'].map(function (x) { var p = x.split(':'); return '<li><a href="' + p[0] + '">' + t(p[1]) + IC.right + '</a></li>'; }).join('') + '</ul>' +
        '<ul class="foot-col"><li class="label gray">' + t('support') + '</li>' + sub('#', t('returns')) + sub('#', t('shipping')) + sub('#', t('sizeGuide')) + sub('atelier.html#contact', t('contact')) + '</ul>' +
        '<div>' + langSelect('lang-m') + '</div>' +
      '</div>';
  }

  function cartDrawer() {
    return '<div class="drawer-overlay" data-cart-close></div>' +
      '<aside class="drawer" id="cart" aria-label="' + t('cart') + '" aria-hidden="true" inert>' +
        '<div class="drawer-head"><span class="label">' + t('cart') + ' (<span data-cart-count>' + I.num(cartCount()) + '</span>)</span><button type="button" class="nav-btn" data-cart-close>' + t('close') + '</button></div>' +
        '<div class="drawer-body" data-cart-body></div><div class="drawer-foot" data-cart-foot></div>' +
      '</aside><div class="toast btn" role="status" aria-live="polite"></div>';
  }
  function renderCart() {
    document.querySelectorAll('[data-cart-count]').forEach(function (n) { n.textContent = I.num(cartCount()); });
    var body = document.querySelector('[data-cart-body]'), foot = document.querySelector('[data-cart-foot]');
    if (!cart.length) { body.innerHTML = '<p class="body-sm">' + t('cartEmpty') + '</p>'; foot.innerHTML = '<a class="btn btn-fluid btn-lg" href="shop.html">' + t('shopAll') + '</a>'; return; }
    var total = 0;
    body.innerHTML = cart.map(function (l, i) {
      var p = find(l.slug); total += p.price[CUR] * l.qty;
      return '<div class="line"><a class="media" href="product.html?p=' + p.slug + '">' + img(p.images[0], L(p.name), '90px') + '</a>' +
        '<div class="line-meta"><a class="label u-hover" href="product.html?p=' + p.slug + '">' + esc(L(p.name)) + '</a><span class="body-xs gray">' + esc(L(p.colour)) + ' / ' + (l.size === 'one' ? t('one') : l.size) + '</span>' +
          '<span class="qty"><button type="button" class="btn btn-tertiary" data-qty="' + i + '" data-d="-1" aria-label="' + t('qtyLess') + '">−</button><span class="body-xs">' + I.num(l.qty) + '</span><button type="button" class="btn btn-tertiary" data-qty="' + i + '" data-d="1" aria-label="' + t('qtyMore') + '">+</button></span>' +
          '<button type="button" class="label u-hover gray" style="align-self:flex-start;margin-top:6px" data-remove="' + i + '">' + t('remove') + '</button></div>' +
        '<span class="body-xs">' + money(p.price[CUR] * l.qty) + '</span></div>';
    }).join('');
    foot.innerHTML = '<div class="sum label"><span>' + t('subtotal') + '</span><span>' + money(total) + '</span></div><p class="body-xs gray">' + t('calcNote') + '</p><button type="button" class="btn btn-fluid btn-lg" data-checkout>' + t('checkout') + '</button>';
  }

  function joinBlock() {
    return '<section class="join container" aria-labelledby="join-t">' +
      '<div class="join-art"><img src="assets/img/monogram.png" alt="" width="240" height="240" loading="lazy"></div>' +
      '<div class="join-body"><h3 class="h-md" id="join-t">' + t('joinTitle') + '</h3>' +
        '<img class="join-art-sm" src="assets/img/monogram.png" alt="" width="172" height="172" loading="lazy">' +
        '<p class="body-sm balance">' + t('joinText') + '</p>' +
        '<form data-join novalidate><div><label class="sr-only" for="fn">' + t('firstName') + '</label><input id="fn" autocomplete="given-name" placeholder="' + t('firstName') + '"></div>' +
          '<div><label class="sr-only" for="ln">' + t('lastName') + '</label><input id="ln" autocomplete="family-name" placeholder="' + t('lastName') + '"></div>' +
          '<div class="email"><label class="sr-only" for="em">' + t('email') + '</label><input id="em" type="email" autocomplete="email" placeholder="' + t('email') + '" required><button type="submit" class="btn btn-text">' + t('signUp') + ' ' + IC.aRight.replace('<svg', '<svg width="8" height="8"') + '</button></div>' +
          '<p class="note body-xs" data-join-note role="status" style="grid-column:1/-1"></p></form>' +
      '</div></section>';
  }

  function footer() {
    function li(href, label, ext) { return '<li><a class="label" href="' + href + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + label + IC.right + '</a></li>'; }
    return '<footer class="footer container">' +
      '<div class="foot-grid">' +
        '<div class="foot-col c3"><p class="label">' + t('studio') + '</p><p class="body-sm balance">' + t('studioText') + '</p></div>' +
        '<div class="foot-col c3"><p class="label">' + t('delivery') + '</p><p class="body-sm">' + t('deliveryText') + '</p><p class="body-sm gray balance">' + t('ordersText') + '</p></div>' +
        '<div class="foot-col c2 c-full-m"><p class="label">' + t('socials') + '</p><ul>' + li(IG, 'Instagram', 1) + li(WA, 'WhatsApp', 1) + '</ul></div>' +
        '<div class="foot-col c2"><p class="label">' + t('information') + '</p><ul>' + li('about.html', t('about')) + li('atelier.html', t('atelier')) + li('atelier.html#contact', t('contact')) + li('#', t('sizeGuide')) + li('#', t('shipping')) + li('#', t('returns')) + '</ul></div>' +
        '<div class="foot-col c2"><p class="label">' + t('legal') + '</p><ul>' + li('#', t('privacy')) + li('#', t('terms')) + '</ul></div>' +
      '</div>' +
      '<div class="foot-bottom label"><span>© ' + I.num(2026) + ' Zabihi Studio. ' + t('rights') + '</span>' + langSelect('lang-f') + '</div>' +
    '</footer>';
  }

  /* ---------- blocks ---------- */
  var TILE = '(min-width:1000px) 25vw, (min-width:700px) 33vw, 50vw';
  function tile(p, sizes) {
    return '<div class="tile"><div style="position:relative"><div class="media">' + img(p.images[0], L(p.name), sizes || TILE) + '</div>' +
      (p.images[1] ? '<div class="media alt" style="position:absolute;inset:0">' + img(p.images[1], '', sizes || TILE) + '</div>' : '') +
      (p.isNew ? '<span class="badge">' + t('isNew') + '</span>' : '') + '</div>' +
      '<div class="tile-meta"><p class="label">' + esc(L(p.name)) + '</p><p class="body-xs">' + money(p.price[CUR]) + '</p></div>' +
      '<a class="tile-link" href="product.html?p=' + p.slug + '"><span class="sr-only">' + t('viewProduct') + ': ' + esc(L(p.name)) + '</span></a></div>';
  }
  function teaser(sizes) {
    return '<div class="tile"><div style="position:relative"><div class="media">' + img('atelier-camera', t('teaserName'), sizes || TILE) + '</div>' +
      '<div class="media alt" style="position:absolute;inset:0">' + img('atelier-table', '', sizes || TILE) + '</div></div>' +
      '<a class="tile-link" href="atelier.html"><span class="sr-only">' + t('teaserName') + '</span></a></div>';
  }
  function allTiles(sizes) { return P.map(function (p) { return tile(p, sizes); }).concat([teaser(sizes)]); }

  function productRow(id, title, items, link) {
    // the reference shows 8 per row on desktop; with a small catalogue we never show fewer than 4
    var per = Math.max(4, Math.min(8, items.length));
    return '<section class="plist" aria-labelledby="' + id + '">' +
      '<div class="plist-head"><h2 class="label" id="' + id + '">' + title + '</h2><div class="ctrl">' +
        '<div class="arrows" data-arrows><button type="button" class="btn btn-icon" data-scroll="-1" aria-label="' + t('prev') + '">' + IC.aLeft + '</button><button type="button" class="btn btn-icon" data-scroll="1" aria-label="' + t('next') + '">' + IC.aRight + '</button></div>' +
        (link ? '<a class="btn md-only" href="' + link[0] + '">' + link[1] + '</a>' : '') +
      '</div></div>' +
      '<div class="track" data-track style="--per-d:' + per + '">' + items.join('') + '</div></section>';
  }

  function callout(o) {
    var media = o.video
      ? '<div class="media v-mob">' + vid(o.video[0], o.video[2], o.label) + '</div><div class="media v-desk">' + vid(o.video[1], o.video[2], o.label) + '</div>'
      : '<div class="media">' + img(o.img, o.label, '100vw', { eager: o.eager, pos: o.pos }) + '</div>';
    return '<section class="callout dark' + (o.fullM ? ' full-m' : '') + '" style="' + (o.ratioM ? '--ratio-m:' + o.ratioM + ';' : '') + (o.ratioD ? '--ratio-d:' + o.ratioD + ';' : '') + '"' + (o.id ? ' id="' + o.id + '"' : '') + ' aria-labelledby="' + o.hid + '">' +
      media + '<div class="shade"></div>' +
      '<div class="callout-copy"><' + (o.h1 ? 'h1' : 'h2') + ' class="h-md" id="' + o.hid + '">' + o.title + '</' + (o.h1 ? 'h1' : 'h2') + '>' +
        (o.text ? '<div class="wys">' + o.text + '</div>' : '') +
        (o.cta ? '<div class="btn-wrap"><a class="btn" href="' + o.cta[0] + '">' + o.cta[1] + '</a></div>' : '') + '</div></section>';
  }

  function look(o) {
    return '<section class="look' + (o.flip ? ' flip-l' : '') + '" aria-labelledby="' + o.hid + '">' +
      '<a class="media look-media" href="' + o.href + '">' + img(o.img, o.alt, '(min-width:1000px) 50vw, 100vw', { pos: o.pos }) + '</a>' +
      '<div class="look-grid"><div class="look-grid-inner">' + o.tiles.join('') + '</div></div>' +
      '<div class="look-copy"><div class="look-copy-inner"><h2 class="h-xs" id="' + o.hid + '">' + o.title + '</h2><div class="wys balance" style="max-width:400px">' + o.text + '</div></div></div>' +
    '</section>';
  }

  var spacer = '<div class="spacer" aria-hidden="true"></div>';

  /* ---------- pages ---------- */
  function home() {
    var tilesSmall = '(min-width:1000px) 12vw, 50vw';
    return callout({ h1: 1, hid: 'hero', fullM: 1, video: ['atelier-cut', 'atelier-cut-hd', 'atelier-cut'], label: t('step2t'), title: t('heroTitle'), cta: ['shop.html?cat=new', t('shopAllNew')] }) +
      spacer +
      productRow('new', t('newArrivals'), allTiles(), ['shop.html?cat=new', t('shopNew')]) +
      spacer +
      look({ hid: 'look-a', img: 'aseman-02', alt: L(find('aseman').name), href: 'product.html?p=aseman', title: t('lookA'), text: t('lookAText'), tiles: allTiles(tilesSmall) }) +
      '<div style="height:var(--g)"></div>' +
      '<div class="trio">' +
        '<a href="shop.html?cat=kaftans"><span class="media">' + img('aseman-03', t('kaftans'), '(min-width:700px) 33vw, 50vw') + '</span><span class="btn">' + t('shopKaftans') + '</span></a>' +
        '<a href="shop.html?cat=capes"><span class="media">' + img('mahtab-02', t('capes'), '(min-width:700px) 33vw, 50vw') + '</span><span class="btn">' + t('shopCapes') + '</span></a>' +
        '<a href="atelier.html"><span class="media">' + img('atelier-table', t('atelier'), '(min-width:700px) 33vw, 100vw') + '</span><span class="btn">' + t('visitAtelier') + '</span></a>' +
      '</div>' +
      spacer +
      callout({ hid: 'atelier', ratioM: '4/5', video: ['atelier-sew', 'atelier-sew', 'atelier-sew'], label: t('step3t'), title: t('fromAtelier'), cta: ['atelier.html', t('exploreAtelier')] }) +
      spacer +
      look({ hid: 'look-b', flip: 1, img: 'golestan-05', alt: L(find('golestan').name), href: 'product.html?p=golestan', title: t('lookB'), text: t('lookBText'), tiles: [tile(find('golestan'), tilesSmall), tile(find('mahtab'), tilesSmall)] }) +
      spacer +
      callout({ hid: 'paris', ratioM: '4/5', img: 'paris-books', pos: '50% 30%', label: t('note1'), title: t('parisTitle'), cta: ['atelier.html#notes', t('readNotes')] }) +
      joinBlock();
  }

  function shop() {
    var cats = [['all', t('all')], ['new', t('newArrivals')], ['kaftans', t('kaftans')], ['capes', t('capes')]];
    var active = qs.get('cat') || 'all';
    if (!cats.some(function (c) { return c[0] === active; })) active = 'all';
    return '<div class="plp-head"><h1 class="h-md" data-plp-title></h1></div>' +
      '<div class="plp-bar"><div class="filters" role="group" aria-label="' + t('shop') + '">' + cats.map(function (c) {
        return '<button type="button" class="btn btn-tertiary" data-cat="' + c[0] + '" aria-pressed="' + (c[0] === active) + '">' + c[1] + '</button>';
      }).join('') + '</div><span class="label gray" data-count></span></div>' +
      '<section class="grid-tiles" data-grid aria-live="polite"></section>' + joinBlock();
  }
  function renderGrid(cat) {
    var list = P.filter(function (p) { return cat === 'all' || (cat === 'new' ? p.isNew : p.cat === cat); });
    var html = list.map(function (p) { return tile(p); });
    if (cat === 'all' || cat === 'new') html.push(teaser());
    document.querySelector('[data-grid]').innerHTML = html.length ? html.join('') : '<p class="empty body-sm" style="grid-column:1/-1">' + t('noProducts') + '</p>';
    document.querySelector('[data-count]').textContent = t(list.length === 1 ? 'piece' : 'pieces', list.length);
    document.querySelector('[data-plp-title]').textContent = cat === 'all' ? t('shopAll') : cat === 'new' ? t('newArrivals') : t(cat);
    document.title = document.querySelector('[data-plp-title]').textContent + ' — Zabihi Studio';
    initImages();
    if (typeof motion === 'function') motion(document.querySelector('[data-grid]'));
  }

  function product() {
    var p = find(qs.get('p') || '');
    if (!p) return '<div class="empty"><p class="h-sm">' + t('notFound') + '</p><p style="margin-top:20px"><a class="btn" href="shop.html">' + t('shopAll') + '</a></p></div>';
    document.title = L(p.name) + ' — Zabihi Studio';
    var others = P.filter(function (o) { return o.slug !== p.slug; }).map(function (o) { return tile(o); }).concat([teaser()]);
    var single = p.sizes.length === 1;
    return '<div class="pdp">' +
      '<div class="pdp-gallery-wrap"><div class="pdp-gallery" data-gallery>' + p.images.map(function (n, i) {
        return '<div class="media">' + img(n, i ? '' : L(p.name), '(min-width:1000px) 33vw, 100vw', { eager: i < 2 }) + '</div>';
      }).join('') +
      (p.images.length % 2 ? '<div class="media pdp-note"><img src="assets/img/monogram.png" alt="" loading="lazy"></div>' : '') +
      '</div><div class="pdp-count label" data-gallery-count>' + I.num(1) + ' / ' + I.num(p.images.length) + '</div></div>' +
      '<div class="pdp-info">' +
        '<div class="crumbs label"><a href="shop.html">' + t('shop') + '</a><span>/</span><a href="shop.html?cat=' + p.cat + '">' + t(p.cat) + '</a></div>' +
        '<div class="pdp-title"><h1 class="h-sm">' + esc(L(p.name)) + '</h1><p class="body-sm">' + money(p.price[CUR]) + '</p></div>' +
        '<div class="opt"><p class="label gray">' + t('colour') + '</p><div style="display:flex;align-items:center;gap:8px"><span class="swatches" style="margin:0">' + p.swatches.map(function (c) { return '<i style="background:' + c + ';width:12px;height:12px"></i>'; }).join('') + '</span><span class="body-xs">' + esc(L(p.colour)) + '</span></div></div>' +
        '<div class="opt"><p class="label gray">' + t('size') + '</p><div class="sizes" role="group" aria-label="' + t('size') + '">' + p.sizes.map(function (s) {
          return '<button type="button" class="btn btn-tertiary" data-size="' + s + '" aria-pressed="' + single + '">' + (s === 'one' ? t('one') : s) + '</button>';
        }).join('') + '</div></div>' +
        '<div class="opt"><button type="button" class="btn btn-fluid btn-lg" data-add="' + p.slug + '">' + t('addToCart') + '</button><p class="msg body-xs" data-msg role="alert"></p><p class="body-xs gray">' + t('taxes') + '</p></div>' +
        '<div class="acc">' +
          '<details open><summary class="label">' + t('description') + '</summary><div class="acc-body wys"><p>' + esc(L(p.desc)) + '</p><p>' + t('madeIn') + '</p></div></details>' +
          '<details><summary class="label">' + t('care') + '</summary><div class="acc-body wys">' + esc(L(p.care)) + '</div></details>' +
          '<details><summary class="label">' + t('shipReturns') + '</summary><div class="acc-body wys">' + t('shipText') + '</div></details>' +
        '</div>' +
      '</div></div>' +
      spacer + productRow('also', t('alsoLike'), others, ['shop.html', t('shopAll')]) + joinBlock();
  }

  function about() {
    return '<div class="page-intro"><p class="label" style="grid-column:1/-1">' + t('about') + '</p><h1 class="h-lg">' + t('aboutTitle') + '</h1></div>' +
      '<div style="height:var(--f-xl)"></div>' +
      '<section class="about-cols"><div class="media">' + img('atelier-labels', t('step4t'), '(min-width:1000px) 40vw, 100vw') + '</div>' +
        '<div class="wys"><p>' + t('aboutP1') + '</p><p>' + t('aboutP2') + '</p><p>' + t('aboutP3') + '</p></div></section>' +
      spacer + productRow('discover', t('discoverNew'), allTiles(), ['shop.html', t('viewAll')]) +
      spacer +
      '<div class="section-head"><h2 class="h-md">' + t('theMark') + '</h2></div>' +
      '<div class="marks"><figure><img src="assets/img/monogram.png" alt="Zabihi Studio monogram"></figure>' +
        '<figure><span class="wm" lang="en">Zabihi Studio</span></figure></div>' +
      spacer +
      '<div class="duo"><a class="media" href="product.html?p=aseman">' + img('aseman-03', L(find('aseman').name), '50vw') + '</a><a class="media" href="product.html?p=golestan">' + img('golestan-06', L(find('golestan').name), '50vw') + '</a></div>' +
      joinBlock();
  }

  function atelier() {
    function fig(media) { return '<figure><div class="media">' + media + '</div></figure>'; }
    var S = '(min-width:1000px) 25vw, 50vw';
    return '<div class="page-intro"><h1 class="h-md">' + t('atelierTitle') + '</h1></div>' +
      '<div style="height:var(--f-md)"></div>' +
      callout({ hid: 'from', ratioM: '4/5', video: ['atelier-cut', 'atelier-cut-hd', 'atelier-cut'], label: t('step2t'), title: t('fromAtelier') }) +
      spacer +
      '<div class="section-head"><h2 class="h-md">' + t('howMade') + '</h2></div>' +
      '<div class="steps">' + fig(img('atelier-pattern', t('step1t'), S)) + fig(img('atelier-table', t('step2t'), S)) +
        fig(vid('atelier-sew', 'atelier-sew', t('step3t'))) + fig(img('atelier-labels', t('step4t'), S)) + '</div>' +
      spacer +
      '<div class="section-head" id="notes"><h2 class="h-md">' + t('parisTitle') + '</h2></div>' +
      '<div class="steps">' + fig(img('paris-books', t('note1'), S)) + fig(img('paris-psyche', t('note2'), S)) + fig(img('paris-dusk', t('note3'), S)) + fig(img('satin-flower', t('note4'), S)) + '</div>' +
      spacer +
      '<div class="section-head" id="contact"><h2 class="h-md">' + t('writeUs') + '</h2><div style="display:flex;flex-direction:column;gap:20px"><p class="wys">' + t('ordersText') + '</p><div class="contact-row"><a class="btn" href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a><a class="btn btn-tertiary" href="' + IG + '" target="_blank" rel="noopener">Instagram</a></div></div></div>' +
      joinBlock();
  }

  /* ---------- mount ---------- */
  var main = document.getElementById('main');
  main.insertAdjacentHTML('beforebegin', header());
  main.innerHTML = ({ shop: shop, product: product, about: about, atelier: atelier }[page] || home)();
  main.insertAdjacentHTML('afterend', footer() + cartDrawer());
  if (page === 'shop') renderGrid(document.querySelector('[data-cat][aria-pressed="true"]').getAttribute('data-cat'));
  renderCart();

  /* ---------- images fade in on load (reference: opacity-0 until onload) ---------- */
  function initImages() {
    document.querySelectorAll('img.fade:not(.is-loaded)').forEach(function (im) {
      if (im.complete && im.naturalWidth) im.classList.add('is-loaded');
      else im.addEventListener('load', function () { im.classList.add('is-loaded'); }, { once: true });
    });
  }
  initImages();

  /* ---------- header: dropdowns, search, mobile menu ---------- */
  var overlay = document.querySelector('[data-overlay]'), openDD = null;
  function setDD(id) {
    if (openDD) { document.getElementById(openDD).classList.remove('is-open'); var b = document.querySelector('[data-toggle="' + openDD + '"]'); if (b) b.setAttribute('aria-expanded', 'false'); }
    if (openDD === 'mmenu') { var m = document.getElementById('mmenu'); m.setAttribute('aria-hidden', 'true'); m.setAttribute('inert', ''); document.documentElement.style.overflow = ''; }
    openDD = id && id !== openDD ? id : null;
    overlay.classList.toggle('is-on', !!openDD && openDD !== 'mmenu');
    if (!openDD) return;
    var el = document.getElementById(openDD);
    el.classList.add('is-open');
    document.querySelector('[data-toggle="' + openDD + '"]').setAttribute('aria-expanded', 'true');
    if (openDD === 'mmenu') { el.removeAttribute('aria-hidden'); el.removeAttribute('inert'); document.documentElement.style.overflow = 'hidden'; }
    if (openDD === 'dd-search') setTimeout(function () { document.getElementById('q').focus(); }, 30);
    if (openDD === 'dd-support') { var btn = document.querySelector('[data-toggle="dd-support"]').getBoundingClientRect(); el.style.left = (I.rtl ? '' : (btn.left - 10) + 'px'); el.style.right = (I.rtl ? (innerWidth - btn.right - 10) + 'px' : ''); }
  }
  overlay.addEventListener('click', function () { setDD(null); });
  // hover-open on desktop like the reference
  ['dd-shop', 'dd-support'].forEach(function (id) {
    var btn = document.querySelector('[data-toggle="' + id + '"]'), dd = document.getElementById(id), timer;
    function enter() { clearTimeout(timer); if (matchMedia('(hover: hover)').matches && openDD !== id) setDD(id); }
    function leave() { timer = setTimeout(function () { if (openDD === id) setDD(null); }, 180); }
    [btn, dd].forEach(function (n) { n.addEventListener('mouseenter', enter); n.addEventListener('mouseleave', leave); });
  });
  var megaImg = document.querySelector('[data-mega-img]'), megaHover = document.querySelector('[data-mega-hover]');
  document.querySelectorAll('[data-hover-img]').forEach(function (a) {
    a.addEventListener('mouseenter', function () { megaHover.src = 'assets/img/' + a.getAttribute('data-hover-img') + '-sm.jpg'; megaImg.classList.add('is-hover'); });
    a.addEventListener('mouseleave', function () { megaImg.classList.remove('is-hover'); });
  });

  // search
  var q = document.getElementById('q'), results = document.querySelector('[data-search-results]');
  function runSearch() {
    var s = q.value.trim().toLowerCase();
    if (!s) { results.innerHTML = ''; return; }
    var hits = P.filter(function (p) { return [L(p.name), p.name.en, L(p.colour), L(p.desc), t(p.cat)].join(' ').toLowerCase().indexOf(s) > -1; });
    results.innerHTML = hits.length ? '<div class="grid-tiles" style="--cols-d:8;padding:0">' + hits.map(function (p) { return tile(p, '(min-width:1000px) 12vw, 50vw'); }).join('') + '</div>' : '<p class="body-sm gray">' + t('noResults') + '</p>';
    initImages();
  }
  q.addEventListener('input', runSearch);
  document.querySelector('[data-search]').addEventListener('submit', function (e) { e.preventDefault(); runSearch(); });

  /* ---------- cart ---------- */
  var drawer = document.getElementById('cart'), dOverlay = document.querySelector('.drawer-overlay'), lastFocus;
  function setCart(open) {
    drawer.classList.toggle('is-open', open); dOverlay.classList.toggle('is-on', open);
    drawer.setAttribute('aria-hidden', String(!open)); if (open) drawer.removeAttribute('inert'); else drawer.setAttribute('inert', '');
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) { lastFocus = document.activeElement; setDD(null); setTimeout(function () { drawer.querySelector('[data-cart-close].nav-btn').focus(); }, 50); }
    else if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  var toastEl = document.querySelector('.toast'), tt;
  function toast(m) { toastEl.textContent = m; toastEl.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2200); }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('button, a'); if (!el) return;
    if (el.hasAttribute('data-toggle')) { setDD(el.getAttribute('data-toggle')); return; }
    if (el.hasAttribute('data-close')) { setDD(null); return; }
    if (el.hasAttribute('data-cart-open')) { setCart(true); return; }
    if (el.hasAttribute('data-cart-close')) { setCart(false); return; }
    if (el.hasAttribute('data-cat')) {
      var c = el.getAttribute('data-cat');
      document.querySelectorAll('[data-cat]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === el)); });
      renderGrid(c);
      try { var u = new URL(location.href); if (c === 'all') u.searchParams.delete('cat'); else u.searchParams.set('cat', c); history.replaceState(null, '', u); } catch (err) {}
      return;
    }
    if (el.hasAttribute('data-size')) { document.querySelectorAll('[data-size]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === el)); }); document.querySelector('[data-msg]').textContent = ''; return; }
    if (el.hasAttribute('data-add')) {
      var sel = document.querySelector('[data-size][aria-pressed="true"]');
      if (!sel) { document.querySelector('[data-msg]').textContent = t('selectSize'); return; }
      var slug = el.getAttribute('data-add'), size = sel.getAttribute('data-size'), hit = null;
      cart.forEach(function (l) { if (l.slug === slug && l.size === size) hit = l; });
      if (hit) hit.qty++; else cart.push({ slug: slug, size: size, qty: 1 });
      save('z3:cart', cart); renderCart(); initImages(); bumpCart(); setCart(true); toast(t('added')); return;
    }
    if (el.hasAttribute('data-qty')) { var i = +el.getAttribute('data-qty'); cart[i].qty += +el.getAttribute('data-d'); if (cart[i].qty < 1) cart.splice(i, 1); save('z3:cart', cart); renderCart(); initImages(); return; }
    if (el.hasAttribute('data-remove')) { cart.splice(+el.getAttribute('data-remove'), 1); save('z3:cart', cart); renderCart(); return; }
    if (el.hasAttribute('data-checkout')) { toast(t('demoNote')); return; }
    if (el.hasAttribute('data-scroll')) {
      var tr = el.closest('section').querySelector('[data-track]');
      tr.scrollBy({ left: +el.getAttribute('data-scroll') * (I.rtl ? -1 : 1) * tr.clientWidth * 0.75, behavior: reduced ? 'auto' : 'smooth' });
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (drawer.classList.contains('is-open')) setCart(false); else setDD(null); } });
  document.querySelectorAll('[data-lang-select]').forEach(function (s) { s.addEventListener('change', function () { location.href = withLang(s.value); }); });

  // sign-up (preview: validates, sends nothing)
  document.querySelectorAll('[data-join]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var em = f.querySelector('input[type=email]'), note = f.querySelector('[data-join-note]'), ok = em.value.trim() && em.checkValidity();
      note.textContent = ok ? t('thanks') : t('badEmail'); note.classList.toggle('err', !ok);
      if (ok) f.reset();
    });
  });

  // product row arrows: only when the row overflows
  function syncArrows() {
    document.querySelectorAll('[data-track]').forEach(function (tr) {
      var box = tr.closest('section').querySelector('[data-arrows]'); if (!box) return;
      var over = tr.scrollWidth > tr.clientWidth + 4; box.hidden = !over; if (!over) return;
      var x = Math.abs(tr.scrollLeft), max = tr.scrollWidth - tr.clientWidth - 2, b = box.querySelectorAll('button');
      b[0].disabled = x <= 2; b[1].disabled = x >= max;
    });
  }
  document.querySelectorAll('[data-track]').forEach(function (tr) { tr.addEventListener('scroll', syncArrows, { passive: true }); });
  addEventListener('resize', syncArrows); syncArrows();

  var gal = document.querySelector('[data-gallery]');
  if (gal) gal.addEventListener('scroll', function () {
    var n = Math.round(Math.abs(gal.scrollLeft) / gal.clientWidth) + 1;
    document.querySelector('[data-gallery-count]').textContent = I.num(n) + ' / ' + I.num(gal.querySelectorAll('.media:not(.pdp-note)').length);
  }, { passive: true });

  /* ---------- videos: load + play only while visible ---------- */
  if ('IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { if (!v.src) { v.src = v.getAttribute('data-src'); } if (!reduced) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
        else if (!v.paused) v.pause();
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('video[data-src]').forEach(function (v) { vio.observe(v); });
  } else document.querySelectorAll('video[data-src]').forEach(function (v) { v.src = v.getAttribute('data-src'); });

  /* =====================================================================
     Motion — "the cut": reveals open along the Z monogram's diagonal.
     ===================================================================== */
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }) : null;
  // clip-path counts for IntersectionObserver, so cut-reveals start from a 1px corner sliver
  // and use a zero-threshold observer that fires as that corner enters the view
  var ioCut = io ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); ioCut.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0 }) : null;
  var started = false, queue = [];
  function obsFor(el) { return el.classList.contains('rv-cut') ? ioCut : io; }
  function watch(el) { if (!io) { el.classList.add('is-in'); return; } if (started) obsFor(el).observe(el); else queue.push(el); }

  function split(h) {
    if (h.classList.contains('split') || h.children.length) return;
    var words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent.trim());
    h.innerHTML = words.map(function (w, i) { return '<span class="w" aria-hidden="true"><span class="wi" style="--i:' + i + '">' + esc(w) + '</span></span>'; }).join(' ');
    h.classList.add('split');
  }
  function tag(el, cls, d) { if (el.classList.contains(cls)) return; el.classList.add(cls); if (d) el.style.setProperty('--d', d + 's'); watch(el); }

  function motion(root) {
    root = root || document;
    // headings: word-by-word rise
    root.querySelectorAll('main .h-xs, main .h-sm, main .h-md, main .h-lg').forEach(function (h) { split(h); tag(h, 'rv-h', h.closest('.callout') ? .45 : 0); });
    root.querySelectorAll('.callout .btn-wrap').forEach(function (b) { watch(b); });
    // callouts + look media: cut open, media drifts on scroll
    root.querySelectorAll('.callout').forEach(function (c) { tag(c, 'rv-cut'); c.querySelectorAll('.media').forEach(function (m) { m.classList.add('par'); }); });
    root.querySelectorAll('.look-media').forEach(function (m) { m.classList.add('par'); tag(m, 'rv-cut'); m.setAttribute('data-cursor', t('cView')); });
    // other editorial media: cut open, photo settles from a slight zoom
    root.querySelectorAll('.trio > a .media, .steps .media, .about-cols > .media, .duo .media, .marks figure').forEach(function (m, i) {
      var sib = m.closest('.trio, .steps, .duo, .marks');
      var idx = sib ? Array.prototype.indexOf.call(sib.children, m.closest('.trio > a, .steps > figure, .duo > a, .marks > figure')) : 0;
      m.querySelectorAll('img:not([src$=".png"]), video').forEach(function (x) { x.classList.add('zoom'); });
      tag(m, 'rv-cut', Math.max(0, idx) * 0.12);
    });
    root.querySelectorAll('.trio > a').forEach(function (a) { a.setAttribute('data-cursor', a.getAttribute('href').indexOf('atelier') > -1 ? t('cVisit') : t('cShop')); });
    root.querySelectorAll('.duo .media').forEach(function (a) { a.setAttribute('data-cursor', t('cView')); });
    // product tiles: rise in, staggered within their row
    root.querySelectorAll('.tile').forEach(function (tl) {
      if (tl.closest('.search-results')) return;
      var row = tl.parentElement.children, idx = Array.prototype.indexOf.call(row, tl);
      tl.setAttribute('data-cursor', tl.querySelector('a[href^="product"]') ? t('cView') : t('cVisit'));
      tag(tl, 'rv-up', Math.min(idx, 6) * 0.07);
    });
  }
  motion(document);

  function start() {
    started = true;
    queue.forEach(function (el) { obsFor(el).observe(el); }); queue = [];
  }

  // first visit to the home page: the Z is drawn, cut along its diagonal, and the page opens
  var seen = false; try { seen = !!sessionStorage.getItem('z3:cut'); sessionStorage.setItem('z3:cut', '1'); } catch (e) {}
  if (page === 'home' && !seen && !reduced && io) {
    document.body.insertAdjacentHTML('afterbegin',
      '<div class="cut" aria-hidden="true">' +
        '<div class="cut-half a"><img src="assets/img/monogram.png" alt=""></div>' +
        '<div class="cut-half b"><img src="assets/img/monogram.png" alt=""></div>' +
        '<span class="cut-line"></span>' +
      '</div>');
    var cut = document.querySelector('.cut'), timers = [], done = false;
    // the hairline runs from the top-right corner to the bottom-left, along the Z's diagonal
    var line = cut.querySelector('.cut-line');
    line.style.width = Math.hypot(innerWidth, innerHeight) + 'px';
    line.style.setProperty('--a', (180 - Math.atan2(innerHeight, innerWidth) * 180 / Math.PI) + 'deg');
    document.documentElement.style.overflow = 'hidden';
    function open() {
      if (done) return; done = true; timers.forEach(clearTimeout);
      cut.classList.add('is-mark', 'is-line', 'is-open');
      document.documentElement.style.overflow = '';
      setTimeout(start, 150);
      setTimeout(function () { cut.remove(); }, 1100);
    }
    requestAnimationFrame(function () { requestAnimationFrame(function () { cut.classList.add('is-mark'); }); });
    timers.push(setTimeout(function () { cut.classList.add('is-line'); }, 700));
    timers.push(setTimeout(open, 1350));
    cut.addEventListener('click', open);
    addEventListener('keydown', open, { once: true });
  } else start();

  // cursor disc that names the action (mouse only)
  if (fine && !reduced) {
    document.documentElement.classList.add('has-cursor');
    document.body.insertAdjacentHTML('beforeend', '<div class="cursor" aria-hidden="true"><i></i></div>');
    var cur = document.querySelector('.cursor'), label = cur.firstChild, tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    function loop() { x += (tx - x) * 0.22; y += (ty - y) * 0.22; cur.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'; raf = (Math.abs(tx - x) + Math.abs(ty - y) > 0.3) ? requestAnimationFrame(loop) : 0; }
    document.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!cur.classList.contains('on')) { x = tx; y = ty; }
      var host = e.target.closest('[data-cursor]'), onBtn = e.target.closest('.btn, button, select, input');
      if (host && !onBtn) { label.textContent = host.getAttribute('data-cursor'); cur.classList.add('on'); } else cur.classList.remove('on');
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener('pointerleave', function () { cur.classList.remove('on'); });
  }

  // cart: the count answers the add
  function bumpCart() {
    if (reduced) return;
    document.querySelectorAll('.nav-sec [data-cart-count]').forEach(function (n) {
      if (n.animate) n.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.6)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
    });
  }

  // tile → product page: the clicked photo morphs into the product's first photo
  document.addEventListener('click', function (e) {
    var a = e.target.closest('.tile-link[href^="product.html"]');
    if (!a) return;
    window.__vtImg = a.closest('.tile').querySelector('.media');
    try { sessionStorage.setItem('z3:vt', a.getAttribute('href')); } catch (err) {}
  }, true);
  // a skipped or aborted transition rejects its promises; that is expected, so swallow them
  function quiet(vt) { ['ready', 'finished', 'updateCallbackDone'].forEach(function (k) { if (vt[k] && vt[k].catch) vt[k].catch(function () {}); }); }
  addEventListener('pageswap', function (e) {
    if (!e.viewTransition) return;
    quiet(e.viewTransition);
    if (window.__vtImg) window.__vtImg.style.viewTransitionName = 'piece';
  });
  addEventListener('pagereveal', function (e) {
    if (e.viewTransition) quiet(e.viewTransition);
    var key = null; try { key = sessionStorage.getItem('z3:vt'); sessionStorage.removeItem('z3:vt'); } catch (err) {}
    if (!e.viewTransition || !key || page !== 'product') return;
    var first = document.querySelector('.pdp-gallery .media');
    if (!first) return;
    first.style.viewTransitionName = 'piece';
    function clear() { first.style.viewTransitionName = ''; }
    // an aborted transition (e.g. a second click mid-flight) rejects; that is fine, just clean up
    e.viewTransition.finished.then(clear, clear);
  });
})();
