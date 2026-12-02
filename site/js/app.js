/* Zabihi Studio v3 — renders the shared chrome and each page from data.js + i18n.js. */
(function () {
  'use strict';
  var I = window.Z_I18N, t = I.t, P = window.Z_PRODUCTS;
  var page = document.body.getAttribute('data-page');
  var qs = new URLSearchParams(location.search);
  var IG = 'https://www.instagram.com/zabihistudio';
  var WA = 'https://wa.me/989367818770';
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- storage (never required for the page to work) ---------- */
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var cur = load('z3:cur', I.lang === 'ar' ? 'AED' : 'EUR');
  var bag = load('z3:bag', []).filter(function (l) { return find(l.slug); });

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function L(o) { return o[I.lang] || o.en; }
  function digits(s) {
    var set = I.lang === 'fa' ? '۰۱۲۳۴۵۶۷۸۹' : I.lang === 'ar' ? '٠١٢٣٤٥٦٧٨٩' : null;
    return set ? String(s).replace(/\d/g, function (d) { return set[d]; }) : String(s);
  }
  function find(slug) { for (var i = 0; i < P.length; i++) if (P[i].slug === slug) return P[i]; return null; }
  function money(n) {
    try { return new Intl.NumberFormat(I.lang === 'fa' ? 'fa-IR' : I.lang === 'ar' ? 'ar-AE' : I.lang === 'fr' ? 'fr-FR' : 'en-GB', { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(n); }
    catch (e) { return n + ' ' + cur; }
  }
  function withLang(href, lang) {
    var u = new URL(href, location.href); u.searchParams.set('lang', lang); return u.pathname.split('/').pop() + u.search + u.hash;
  }
  // [small width, large width] for each image, so the browser picks the right file
  var W = {
    'aseman-01': [600, 1200], 'aseman-02': [600, 1200], 'aseman-03': [600, 1200],
    'atelier-camera': [900, 1800], 'monogram': [1000, 1000]
  };
  ['golestan-01', 'golestan-02', 'golestan-03', 'golestan-04', 'mahtab-01', 'mahtab-02'].forEach(function (n) { W[n] = [600, 1333]; });
  ['golestan-05', 'golestan-06', 'atelier-labels', 'atelier-pattern', 'atelier-table', 'paris-books', 'paris-dusk', 'paris-psyche', 'satin-flower'].forEach(function (n) { W[n] = [675, 1350]; });

  function img(name, alt, sizes, opts) {
    opts = opts || {};
    var w = W[name] || [900, 1800], base = 'assets/img/' + name;
    var src = name === 'monogram' ? base + '.jpg' : base + '-sm.jpg';
    var set = name === 'monogram' ? '' : ' srcset="' + base + '-sm.jpg ' + w[0] + 'w, ' + base + '.jpg ' + w[1] + 'w" sizes="' + sizes + '"';
    return '<img src="' + src + '"' + set + ' alt="' + esc(alt || '') + '"' + (opts.cls ? ' class="' + opts.cls + '"' : '') +
      (opts.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }
  function video(name, label) {
    return '<video muted loop playsinline preload="none" poster="assets/video/' + name + '.jpg" data-src="assets/video/' + name + '.mp4" aria-label="' + esc(label) + '"></video>';
  }
  var ARROW = '<svg viewBox="0 0 10 10" aria-hidden="true" class="flip"><path d="M1 5h8M5.5 1.5 9 5 5.5 8.5" fill="none" stroke="currentColor" stroke-width="1"/></svg>';
  var ARROW_L = '<svg viewBox="0 0 10 10" aria-hidden="true" class="flip"><path d="M9 5H1M4.5 1.5 1 5l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1"/></svg>';

  /* ---------- chrome ---------- */
  function langButtons(cls) {
    return '<div class="lang-switch ' + (cls || '') + '" role="group" aria-label="' + t('language') + '">' + I.langs.map(function (l) {
      return '<button type="button" class="label" data-lang="' + l + '" aria-pressed="' + (l === I.lang) + '" lang="' + l + '">' + (l === 'fa' ? 'فا' : l === 'ar' ? 'ع' : l.toUpperCase()) + '</button>';
    }).join('') + '</div>';
  }
  function curButtons() {
    return '<div class="lang-switch" role="group" aria-label="' + t('currency') + '">' + ['EUR', 'AED'].map(function (c) {
      return '<button type="button" class="label" data-cur="' + c + '" aria-pressed="' + (c === cur) + '">' + c + '</button>';
    }).join('') + '</div>';
  }
  function bagCount() { return bag.reduce(function (n, l) { return n + l.qty; }, 0); }

  function header() {
    return '<a class="skip label" href="#main">' + t('skip') + '</a>' +
      '<div class="announce label">' + t('announce') + '</div>' +
      '<header class="site-header" id="top">' +
        '<nav class="nav-start" aria-label="' + t('menu') + '">' +
          '<button type="button" class="label link" data-open="menu" aria-expanded="false" aria-controls="menu">' + t('menu') + '</button>' +
          '<a class="label link hide-sm" href="shop.html"' + (page === 'shop' ? ' aria-current="page"' : '') + '>' + t('shop') + '</a>' +
          '<a class="label link hide-sm" href="atelier.html"' + (page === 'atelier' ? ' aria-current="page"' : '') + '>' + t('atelier') + '</a>' +
        '</nav>' +
        '<a class="wordmark" href="index.html" aria-label="Zabihi Studio — home" lang="en">Zabihi Studio</a>' +
        '<div class="nav-end">' + langButtons('hide-sm') +
          '<button type="button" class="label link" data-open="bag" aria-expanded="false" aria-controls="bag">' + t('bag') + ' (<span data-bag-count>' + I.num(bagCount()) + '</span>)</button>' +
        '</div>' +
      '</header>';
  }

  function menuPanel() {
    function li(href, label) { return '<li><a href="' + href + '"><span>' + label + '</span>' + ARROW + '</a></li>'; }
    return '<div class="overlay" data-close></div>' +
      '<aside class="panel panel-start" id="menu" aria-label="' + t('menu') + '" aria-hidden="true" inert>' +
        '<div class="panel-head"><span class="label">' + t('menu') + '</span><button type="button" class="label link" data-close>' + t('close') + '</button></div>' +
        '<div class="panel-body"><div class="menu-groups">' +
          '<div><h3 class="label">' + t('shop') + '</h3><ul>' + li('shop.html', t('shopAll')) + li('shop.html?cat=new', t('newIn')) + li('shop.html?cat=kaftans', t('kaftans')) + li('shop.html?cat=capes', t('capes')) + '</ul></div>' +
          '<div><h3 class="label">' + t('collections') + '</h3><ul>' + li('index.html#paris-edit', t('parisEdit')) + li('atelier.html', t('atelier')) + '</ul></div>' +
          '<div><h3 class="label">' + t('support') + '</h3><ul>' + li('#', t('shipping')) + li('#', t('returns')) + li('#', t('sizeGuide')) + li('atelier.html#contact', t('contact')) + '</ul></div>' +
          '<div class="only-sm"><h3 class="label">' + t('language') + '</h3>' + langButtons() + '</div>' +
        '</div>' +
        '<a class="menu-card" href="shop.html"><div class="media">' + img('golestan-06', '', '90px') + '</div><div><p class="label">' + t('parisEdit') + '</p><p class="body-xs muted" style="margin-top:4px">' + t('heroText') + '</p></div></a>' +
        '</div>' +
      '</aside>';
  }

  function bagPanel() {
    return '<aside class="panel panel-end" id="bag" aria-label="' + t('bagTitle') + '" aria-hidden="true" inert>' +
      '<div class="panel-head"><span class="label">' + t('bagTitle') + ' (<span data-bag-count>' + I.num(bagCount()) + '</span>)</span><button type="button" class="label link" data-close>' + t('close') + '</button></div>' +
      '<div class="panel-body" data-bag-body></div>' +
      '<div class="bag-foot" data-bag-foot></div>' +
    '</aside><div class="toast label" role="status" aria-live="polite"></div>';
  }

  function renderBag() {
    var body = document.querySelector('[data-bag-body]'), foot = document.querySelector('[data-bag-foot]');
    document.querySelectorAll('[data-bag-count]').forEach(function (n) { n.textContent = I.num(bagCount()); });
    if (!body) return;
    if (!bag.length) {
      body.innerHTML = '<p class="body-xs muted">' + t('empty') + '</p>';
      foot.innerHTML = '<a class="btn btn-line btn-block" href="shop.html">' + t('continueShopping') + '</a>';
      return;
    }
    var total = 0;
    body.innerHTML = '<ul class="bag-items">' + bag.map(function (l, i) {
      var p = find(l.slug); total += p.price[cur] * l.qty;
      return '<li class="bag-item"><a class="media" href="product.html?p=' + p.slug + '">' + img(p.images[0], L(p.name), '72px') + '</a>' +
        '<div class="meta body-xs"><a href="product.html?p=' + p.slug + '">' + esc(L(p.name)) + '</a><span class="muted">' + esc(L(p.colour)) + ' · ' + (l.size === 'one' ? t('one') : l.size) + '</span>' +
        '<span class="qty"><button type="button" data-qty="' + i + '" data-d="-1" aria-label="' + t('qtyLess') + '">−</button><span>' + I.num(l.qty) + '</span><button type="button" data-qty="' + i + '" data-d="1" aria-label="' + t('qtyMore') + '">+</button></span>' +
        '<button type="button" class="link muted" data-remove="' + i + '" style="justify-self:start;margin-top:4px">' + t('remove') + '</button></div>' +
        '<span class="body-xs">' + money(p.price[cur] * l.qty) + '</span></li>';
    }).join('') + '</ul>';
    foot.innerHTML = '<div class="sum label"><span>' + t('subtotal') + '</span><span>' + money(total) + '</span></div>' +
      '<p class="body-xs muted">' + t('calcNote') + '</p>' +
      '<button type="button" class="btn btn-dark btn-block" data-checkout>' + t('checkout') + '</button>';
  }

  function footer() {
    return '<footer class="site-footer">' +
      '<div class="foot-grid">' +
        '<div class="foot-brand"><img src="assets/img/monogram.jpg" alt="" width="56" height="56" loading="lazy"><p class="body-xs">' + t('deliveryNote') + '<br>' + t('paymentNote') + '</p></div>' +
        '<div><h3 class="label">' + t('information') + '</h3><ul class="body-xs"><li><a class="link" href="#">' + t('shipping') + '</a></li><li><a class="link" href="#">' + t('returns') + '</a></li><li><a class="link" href="#">' + t('sizeGuide') + '</a></li><li><a class="link" href="atelier.html#contact">' + t('contact') + '</a></li></ul></div>' +
        '<div><h3 class="label">' + t('follow') + '</h3><ul class="body-xs"><li><a class="link" href="' + IG + '" target="_blank" rel="noopener">Instagram</a></li><li><a class="link" href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a></li></ul></div>' +
        '<div><h3 class="label">' + t('legal') + '</h3><ul class="body-xs"><li><a class="link" href="#">' + t('legalNotice') + '</a></li><li><a class="link" href="#">' + t('privacy') + '</a></li><li><a class="link" href="#">' + t('terms') + '</a></li></ul></div>' +
      '</div>' +
      '<div class="foot-bottom label"><span>© ' + digits('2026') + ' Zabihi Studio. ' + t('rights') + '</span><div class="toggles">' + langButtons() + curButtons() + '</div></div>' +
      '<div class="foot-mark" aria-hidden="true" lang="en">Zabihi Studio</div>' +
    '</footer>';
  }

  /* ---------- shared blocks ---------- */
  function tile(p, sizes) {
    var hasAlt = p.images.length > 1;
    return '<a class="tile" href="product.html?p=' + p.slug + '">' +
      '<div class="media r-5-7">' + (p.isNew ? '<span class="tile-badge label">' + t('isNew') + '</span>' : '') +
        img(p.images[0], L(p.name), sizes) + (hasAlt ? img(p.images[1], '', sizes, { cls: 'alt' }) : '') + '</div>' +
      '<div class="tile-meta body-xs"><span class="tile-name">' + esc(L(p.name)) + '</span><span>' + money(p.price[cur]) + '</span>' +
        '<span class="sub">' + esc(L(p.colour)) + '</span>' +
        '<span class="swatches" aria-hidden="true">' + p.swatches.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span></div>' +
    '</a>';
  }
  function teaserTile(sizes) {
    return '<a class="tile tile-teaser" href="atelier.html">' +
      '<div class="media r-5-7"><span class="tile-badge label">' + t('atelier') + '</span>' + img('atelier-camera', t('teaserName'), sizes) + '</div>' +
      '<div class="tile-meta body-xs"><span class="tile-name">' + t('teaserName') + '</span><span></span><span class="sub">' + t('teaserSub') + '</span>' +
        '<span class="swatches" aria-hidden="true"><i style="background:#7a6784"></i></span></div></a>';
  }
  var TILE_SIZES = '(min-width:1000px) 25vw, (min-width:700px) 33vw, 50vw';

  function productRow(title, items, link, id) {
    return '<section class="section" aria-labelledby="' + id + '">' +
      '<div class="row-head"><h2 class="label" id="' + id + '">' + title + '</h2><div class="controls">' +
        '<div class="arrows" data-arrows hidden><button type="button" class="icon-btn" data-scroll="-1" aria-label="' + t('prev') + '">' + ARROW_L + '</button><button type="button" class="icon-btn" data-scroll="1" aria-label="' + t('next') + '">' + ARROW + '</button></div>' +
        (link ? '<a class="label link" href="' + link[0] + '">' + link[1] + '</a>' : '') +
      '</div></div>' +
      '<div class="scroller" data-scroller>' + items.join('') + '</div></section>';
  }

  function processStrip(sizes) {
    var steps = [
      ['01', 'step1', 'step1t', img('atelier-pattern', t('step1t'), sizes)],
      ['02', 'step2', 'step2t', img('atelier-table', t('step2t'), sizes)],
      ['03', 'step3', 'step3t', video('atelier-sew', t('step3t'))],
      ['04', 'step4', 'step4t', img('atelier-labels', t('step4t'), sizes)]
    ];
    return '<div class="process">' + steps.map(function (s, i) {
      return '<figure data-reveal style="--d:' + (i * 0.08) + 's"><div class="media r-4-5">' + s[3] + '</div>' +
        '<figcaption><span class="label">' + digits(s[0]) + '</span><span class="label">' + t(s[1]) + '</span><span class="body-xs">' + t(s[2]) + '</span></figcaption></figure>';
    }).join('') + '</div>';
  }

  function parisNotes() {
    var notes = [['paris-books', 'note1'], ['paris-psyche', 'note2'], ['paris-dusk', 'note3'], ['satin-flower', 'note4']];
    return '<section class="section" aria-labelledby="paris-notes">' +
      '<div class="split-head" data-reveal><h2 class="h-md" id="paris-notes">' + t('parisTitle') + '</h2><p class="body-lg">' + t('parisText') + '</p></div>' +
      '<div class="notes">' + notes.map(function (n, i) {
        return '<figure data-reveal style="--d:' + (i * 0.08) + 's"><div class="media r-3-4">' + img(n[0], t(n[1]), '(min-width:1000px) 25vw, 50vw') + '</div><figcaption>' + t(n[1]) + '</figcaption></figure>';
      }).join('') + '</div></section>';
  }

  function joinBlock() {
    return '<section class="join" aria-labelledby="join" data-reveal>' +
      '<div class="media">' + img('monogram', 'Zabihi Studio monogram', '180px') + '</div>' +
      '<div style="display:grid;gap:12px"><h2 class="h-md" id="join">' + t('joinTitle') + '</h2><p class="body-xs muted prose">' + t('joinText') + '</p></div>' +
      '<div><form data-join novalidate><label class="sr-only" for="join-email">' + t('email') + '</label><input id="join-email" type="email" name="email" autocomplete="email" placeholder="' + t('email') + '" required><button type="submit" class="label link">' + t('subscribe') + '</button></form><p class="note body-xs" data-join-note role="status"></p></div>' +
    '</section>';
  }

  /* ---------- pages ---------- */
  function home() {
    var newIn = P.map(function (p) { return tile(p, TILE_SIZES); });
    newIn.push(teaserTile(TILE_SIZES));
    var aseman = find('aseman');
    return '' +
      '<section class="hero" aria-labelledby="hero-title">' +
        '<div class="hero-grid">' +
          '<div class="media" style="--d:.15s">' + video('atelier-cut', t('step2t')) + '</div>' +
          '<div class="media hero-main" style="--d:0s">' + img('aseman-01', L(aseman.name), '(min-width:700px) 33vw, 100vw', { eager: true }) + '</div>' +
          '<div class="media" style="--d:.3s">' + img('golestan-02', t('golTitle'), '33vw') + '</div>' +
        '</div>' +
        '<div class="hero-shade"></div>' +
        '<div class="hero-copy"><h1 class="h-md" id="hero-title">' + t('heroTitle') + '</h1><p class="body-xs" style="--d:.08s">' + t('heroText') + '</p><div style="--d:.16s"><a class="btn btn-light" href="shop.html">' + t('heroCta') + '</a></div></div>' +
      '</section>' +
      '<div class="space-lg"></div>' +
      productRow(t('newIn'), newIn, ['shop.html', t('shopAll')], 'new-in') +
      '<div class="space-xl"></div>' +
      '<section class="callout" id="paris-edit" aria-labelledby="gol-title">' +
        '<div class="media" data-reveal>' + img('golestan-06', t('golText'), '(min-width:700px) 50vw, 100vw') + '<span class="shade"></span>' +
          '<div class="callout-copy"><h2 class="h-md" id="gol-title">' + t('golTitle') + '</h2><p class="body-xs">' + t('golText') + '</p><div><a class="btn btn-light" href="product.html?p=golestan">' + t('golCta') + '</a></div></div></div>' +
        '<a class="media" href="product.html?p=golestan" data-reveal style="--d:.1s">' + img('golestan-05', '', '(min-width:700px) 50vw, 100vw') + '</a>' +
      '</section>' +
      '<div class="space-xl"></div>' +
      '<section class="section look" aria-labelledby="look-title">' +
        '<div class="look-copy" data-reveal><h2 class="h-xs" id="look-title">' + t('lookTitle') + '</h2><p class="body-xs muted prose">' + t('lookText') + '</p>' +
          '<a class="slim" href="product.html?p=aseman"><div class="media">' + img('aseman-01', '', '72px') + '</div><div class="meta body-xs"><span>' + esc(L(aseman.name)) + '</span><span class="muted">' + money(aseman.price[cur]) + '</span><span class="label link" style="justify-self:start;margin-top:6px">' + t('viewProduct') + '</span></div></a></div>' +
        '<a class="media r-3-4" href="product.html?p=aseman" data-reveal>' + img('aseman-03', L(aseman.name), '(min-width:1000px) 36vw, 50vw') + '</a>' +
        '<a class="media r-3-4" href="product.html?p=aseman" data-reveal style="--d:.1s">' + img('aseman-02', '', '(min-width:1000px) 36vw, 50vw') + '</a>' +
      '</section>' +
      '<div class="space-xl"></div>' +
      '<section class="section" aria-labelledby="atelier-title">' +
        '<div class="split-head" data-reveal><h2 class="h-md" id="atelier-title">' + t('fromAtelier') + '</h2><div style="display:grid;gap:14px"><p class="body-xs muted prose">' + t('atelierText') + '</p><a class="label link" style="justify-self:start" href="atelier.html">' + t('atelierCta') + '</a></div></div>' +
        processStrip('(min-width:1000px) 25vw, 50vw') +
      '</section>' +
      '<div class="space-xl"></div>' +
      parisNotes() +
      '<div class="space-xl"></div>' +
      joinBlock();
  }

  function shop() {
    var cats = [['all', t('all')], ['new', t('newIn')], ['kaftans', t('kaftans')], ['capes', t('capes')]];
    var active = qs.get('cat') || 'all';
    if (!cats.some(function (c) { return c[0] === active; })) active = 'all';
    return '<div class="page-head"><h1 class="h-md">' + (active === 'all' ? t('shopAll') : cats.filter(function (c) { return c[0] === active; })[0][1]) + '</h1>' +
      '<div class="row-head" style="margin:0"><div class="filters" role="group">' + cats.map(function (c) {
        return '<button type="button" class="label" data-cat="' + c[0] + '" aria-pressed="' + (c[0] === active) + '">' + c[1] + '</button>';
      }).join('') + '</div><span class="label muted" data-count></span></div></div>' +
      '<section class="section"><div class="grid-products" data-grid></div></section>';
  }
  function renderShopGrid(cat) {
    var list = P.filter(function (p) { return cat === 'all' || (cat === 'new' ? p.isNew : p.cat === cat); });
    var grid = document.querySelector('[data-grid]');
    var html = list.map(function (p) { return tile(p, TILE_SIZES); });
    if (cat === 'all' || cat === 'new') html.push(teaserTile(TILE_SIZES));
    grid.innerHTML = html.length ? html.join('') : '<p class="empty body-xs">' + t('noProducts') + '</p>';
    document.querySelector('[data-count]').textContent = t(list.length === 1 ? 'piece' : 'pieces', list.length);
    var h = document.querySelector('.page-head h1');
    h.textContent = cat === 'all' ? t('shopAll') : (cat === 'new' ? t('newIn') : t(cat));
  }

  function product() {
    var p = find(qs.get('p') || '');
    if (!p) return '<div class="empty"><p class="h-sm">' + t('notFound') + '</p><p style="margin-top:20px"><a class="label link" href="shop.html">' + t('shopAll') + '</a></p></div>';
    document.title = L(p.name) + ' — Zabihi Studio';
    var others = P.filter(function (o) { return o.slug !== p.slug; }).map(function (o) { return tile(o, TILE_SIZES); });
    others.push(teaserTile(TILE_SIZES));
    var single = p.sizes.length === 1;
    return '<div class="pdp">' +
      '<div><div class="pdp-gallery" data-gallery>' + p.images.map(function (n, i) {
        return '<div class="media">' + img(n, i === 0 ? L(p.name) : '', '(min-width:1000px) 33vw, 100vw', { eager: i === 0 }) + '</div>';
      }).join('') +
      (p.images.length % 2 ? '<a class="media pdp-note" href="atelier.html"><img src="assets/img/monogram.jpg" alt="" loading="lazy"><span class="label">' + t('madeIn') + '</span><span class="label link">' + t('atelierCta') + '</span></a>' : '') +
      '</div><div class="pdp-count label" data-gallery-count>' + I.num(1) + ' / ' + I.num(p.images.length) + '</div></div>' +
      '<div class="pdp-info">' +
        '<div class="crumbs label"><a class="link" href="shop.html">' + t('shop') + '</a><span>/</span><a class="link" href="shop.html?cat=' + p.cat + '">' + t(p.cat) + '</a></div>' +
        '<h1 class="h-sm">' + esc(L(p.name)) + '</h1>' +
        '<div class="price-row"><span class="body-lg">' + money(p.price[cur]) + '</span>' + (p.isNew ? '<span class="label muted">' + t('isNew') + '</span>' : '') + '</div>' +
        '<div><p class="label muted" style="margin-bottom:8px">' + t('colour') + '</p><div style="display:flex;align-items:center;gap:8px"><span class="swatches" style="margin:0">' + p.swatches.map(function (c) { return '<i style="background:' + c + ';width:12px;height:12px"></i>'; }).join('') + '</span><span class="body-xs">' + esc(L(p.colour)) + '</span></div></div>' +
        '<div><p class="label muted" style="margin-bottom:8px">' + t('size') + '</p><div class="sizes" role="group" aria-label="' + t('size') + '">' + p.sizes.map(function (s) {
          return '<button type="button" data-size="' + s + '" aria-pressed="' + single + '">' + (s === 'one' ? t('one') : s) + '</button>';
        }).join('') + '</div></div>' +
        '<div><button type="button" class="btn btn-dark btn-block" data-add="' + p.slug + '">' + t('addToBag') + '</button><p class="form-msg body-xs" data-msg role="alert" style="margin-top:8px"></p><p class="body-xs muted">' + t('taxes') + '</p></div>' +
        '<div class="acc">' +
          '<details open><summary class="label">' + t('description') + '</summary><div class="acc-body body-xs"><p>' + esc(L(p.desc)) + '</p><p style="margin-top:10px">' + t('madeIn') + '</p></div></details>' +
          '<details><summary class="label">' + t('care') + '</summary><div class="acc-body body-xs">' + esc(L(p.care)) + '</div></details>' +
          '<details><summary class="label">' + t('shipReturns') + '</summary><div class="acc-body body-xs">' + t('shipText') + '</div></details>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="space-lg"></div>' +
    productRow(t('alsoLike'), others, ['shop.html', t('shopAll')], 'also') +
    '<div class="space-lg"></div>';
  }

  function atelier() {
    return '<section class="at-hero" aria-labelledby="at-title">' +
        '<div class="media" data-reveal>' + video('atelier-cut', t('step2t')) + '</div>' +
        '<div class="at-hero-copy"><div style="display:grid;gap:22px" data-reveal><p class="label muted">Zabihi Studio</p><h1 class="h-lg" id="at-title">' + t('atTitle') + '</h1><p class="body-lg prose">' + t('atIntro') + '</p></div>' +
        '<div class="prose body-xs" data-reveal style="--d:.1s"><p>' + t('atP1') + '</p><p>' + t('atP2') + '</p></div></div>' +
      '</section>' +
      '<div class="space-xl"></div>' +
      '<section class="section" aria-labelledby="how">' +
        '<div class="split-head" data-reveal><h2 class="h-md" id="how">' + t('howMade') + '</h2><p class="body-xs muted prose">' + t('atelierText') + '</p></div>' +
        processStrip('(min-width:1000px) 25vw, 50vw') +
      '</section>' +
      '<div class="space-xl"></div>' +
      '<section class="duo" aria-label="' + t('atelier') + '">' +
        '<div class="media" data-reveal>' + img('atelier-camera', t('step1t'), '50vw') + '</div>' +
        '<a class="media" href="product.html?p=golestan" data-reveal style="--d:.1s">' + img('golestan-06', t('golText'), '50vw') + '</a>' +
      '</section>' +
      '<div class="space-xl"></div>' +
      '<section aria-labelledby="mark">' +
        '<div class="text-band" data-reveal style="margin-bottom:var(--s-md)"><h2 class="h-md" id="mark">' + t('identity') + '</h2><p class="body-lg prose">' + t('identityText') + '</p></div>' +
        '<div class="brand-pair">' +
          '<figure class="brand-card" data-reveal style="margin:0">' + img('monogram', 'Zabihi Studio monogram', '50vw') + '<figcaption class="label">' + t('monogramCap') + '</figcaption></figure>' +
          '<figure class="brand-card sand" data-reveal style="margin:0;--d:.1s"><span class="wm" lang="en">Zabihi Studio</span><figcaption class="label">' + t('wordmarkCap') + '</figcaption></figure>' +
        '</div>' +
      '</section>' +
      '<div class="space-xl"></div>' +
      parisNotes() +
      '<div class="space-xl"></div>' +
      '<section class="text-band" id="contact" aria-labelledby="write" data-reveal><h2 class="h-md" id="write">' + t('writeUs') + '</h2>' +
        '<div style="display:grid;gap:18px;align-content:start"><p class="body-lg prose">' + t('writeText') + '</p><div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-dark" href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a><a class="btn btn-line" href="' + IG + '" target="_blank" rel="noopener">Instagram</a></div></div></section>' +
      '<div class="space-xl"></div>' +
      joinBlock();
  }

  /* ---------- mount ---------- */
  var main = document.getElementById('main');
  main.insertAdjacentHTML('beforebegin', header());
  main.innerHTML = page === 'shop' ? shop() : page === 'product' ? product() : page === 'atelier' ? atelier() : home();
  main.insertAdjacentHTML('afterend', footer() + menuPanel() + bagPanel());
  if (page === 'shop') renderShopGrid(document.querySelector('[data-cat][aria-pressed="true"]').getAttribute('data-cat'));
  renderBag();

  /* ---------- panels ---------- */
  var overlay = document.querySelector('.overlay'), lastFocus = null, openPanel = null;
  function setPanel(id) {
    var next = id ? document.getElementById(id) : null;
    if (openPanel && openPanel !== next) {
      openPanel.classList.remove('is-open'); openPanel.setAttribute('aria-hidden', 'true'); openPanel.setAttribute('inert', '');
      var b = document.querySelector('[data-open="' + openPanel.id + '"]'); if (b) b.setAttribute('aria-expanded', 'false');
    }
    openPanel = next;
    overlay.classList.toggle('is-open', !!next);
    document.documentElement.style.overflow = next ? 'hidden' : '';
    if (next) {
      lastFocus = document.activeElement;
      next.classList.add('is-open'); next.setAttribute('aria-hidden', 'false'); next.removeAttribute('inert');
      var ob = document.querySelector('[data-open="' + id + '"]'); if (ob) ob.setAttribute('aria-expanded', 'true');
      setTimeout(function () { var c = next.querySelector('[data-close]'); if (c) c.focus({ preventScroll: true }); }, 50);
    } else if (lastFocus) { lastFocus.focus({ preventScroll: true }); }
  }
  var toastEl = document.querySelector('.toast'), toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2200); }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('button, a'); if (!el) return;
    if (el.hasAttribute('data-open')) { setPanel(openPanel && openPanel.id === el.getAttribute('data-open') ? null : el.getAttribute('data-open')); return; }
    if (el.hasAttribute('data-close')) { setPanel(null); return; }
    if (el.hasAttribute('data-lang')) { location.href = withLang(location.href, el.getAttribute('data-lang')); return; }
    if (el.hasAttribute('data-cur')) { cur = el.getAttribute('data-cur'); save('z3:cur', cur); location.reload(); return; }
    if (el.hasAttribute('data-cat')) {
      var c = el.getAttribute('data-cat');
      document.querySelectorAll('[data-cat]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === el)); });
      renderShopGrid(c); observe(document.querySelectorAll('[data-grid] [data-reveal]'));
      try { var u = new URL(location.href); if (c === 'all') u.searchParams.delete('cat'); else u.searchParams.set('cat', c); history.replaceState(null, '', u); } catch (err) {}
      return;
    }
    if (el.hasAttribute('data-size')) {
      document.querySelectorAll('[data-size]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === el)); });
      document.querySelector('[data-msg]').textContent = ''; return;
    }
    if (el.hasAttribute('data-add')) {
      var sel = document.querySelector('[data-size][aria-pressed="true"]');
      if (!sel) { document.querySelector('[data-msg]').textContent = t('selectSize'); return; }
      var slug = el.getAttribute('data-add'), size = sel.getAttribute('data-size'), hit = null;
      bag.forEach(function (l) { if (l.slug === slug && l.size === size) hit = l; });
      if (hit) hit.qty++; else bag.push({ slug: slug, size: size, qty: 1 });
      save('z3:bag', bag); renderBag(); toast(t('added')); setPanel('bag'); return;
    }
    if (el.hasAttribute('data-qty')) {
      var l = bag[+el.getAttribute('data-qty')]; l.qty += +el.getAttribute('data-d');
      if (l.qty < 1) bag.splice(+el.getAttribute('data-qty'), 1);
      save('z3:bag', bag); renderBag(); return;
    }
    if (el.hasAttribute('data-remove')) { bag.splice(+el.getAttribute('data-remove'), 1); save('z3:bag', bag); renderBag(); return; }
    if (el.hasAttribute('data-checkout')) { toast(t('demoNote')); return; }
    if (el.hasAttribute('data-scroll')) {
      var sc = el.closest('section').querySelector('[data-scroller]');
      var dir = +el.getAttribute('data-scroll') * (I.rtl ? -1 : 1);
      sc.scrollBy({ left: dir * sc.clientWidth * 0.75, behavior: reduced ? 'auto' : 'smooth' });
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openPanel) setPanel(null); });

  // newsletter (preview: validates and thanks, sends nothing)
  document.querySelectorAll('[data-join]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = f.parentNode.querySelector('[data-join-note]'), ok = f.email.checkValidity() && f.email.value.trim();
      note.textContent = ok ? t('thanks') : t('badEmail');
      if (ok) f.reset();
    });
  });

  // scroller arrows: only shown when the row actually overflows
  function syncArrows() {
    document.querySelectorAll('[data-scroller]').forEach(function (sc) {
      var box = sc.closest('section').querySelector('[data-arrows]'); if (!box) return;
      var over = sc.scrollWidth > sc.clientWidth + 4;
      box.hidden = !over;
      if (!over) return;
      var x = Math.abs(sc.scrollLeft), max = sc.scrollWidth - sc.clientWidth - 2;
      var b = box.querySelectorAll('button'); b[0].disabled = x <= 2; b[1].disabled = x >= max;
    });
  }
  document.querySelectorAll('[data-scroller]').forEach(function (sc) { sc.addEventListener('scroll', syncArrows, { passive: true }); });
  addEventListener('resize', syncArrows); syncArrows();

  // product gallery counter on phones
  var gal = document.querySelector('[data-gallery]');
  if (gal) gal.addEventListener('scroll', function () {
    var n = Math.round(Math.abs(gal.scrollLeft) / gal.clientWidth) + 1;
    document.querySelector('[data-gallery-count]').textContent = I.num(n) + ' / ' + I.num(gal.querySelectorAll('.media:not(.pdp-note)').length);
  }, { passive: true });

  // header hides on scroll down, returns on scroll up
  var hdr = document.querySelector('.site-header'), lastY = scrollY;
  addEventListener('scroll', function () {
    var y = scrollY; if (openPanel) return;
    hdr.classList.toggle('is-hidden', y > lastY && y > 300);
    lastY = y;
  }, { passive: true });

  /* ---------- motion: reveals + videos ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }) : null;
  function observe(list) { list.forEach(function (n) { if (io) io.observe(n); else n.classList.add('is-in'); }); }

  var vio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      var v = en.target;
      if (en.isIntersecting) {
        if (!v.src) { v.src = v.getAttribute('data-src'); v.preload = 'auto'; }
        if (!reduced) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
      } else if (!v.paused) v.pause();
    });
  }, { threshold: 0.2 }) : null;
  document.querySelectorAll('video[data-src]').forEach(function (v) { if (vio) vio.observe(v); else v.src = v.getAttribute('data-src'); });

  function start() {
    observe(document.querySelectorAll('[data-reveal]'));
    var hero = document.querySelector('.hero');
    if (hero) requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('is-in'); }); });
  }

  // monogram intro, once per visit
  var seen = false; try { seen = !!sessionStorage.getItem('z3:intro'); sessionStorage.setItem('z3:intro', '1'); } catch (e) {}
  if (page === 'home' && !seen && !reduced) {
    document.body.insertAdjacentHTML('afterbegin', '<div class="intro" aria-hidden="true"><img src="assets/img/monogram.jpg" alt=""></div>');
    var intro = document.querySelector('.intro');
    setTimeout(function () { intro.classList.add('is-done'); start(); setTimeout(function () { intro.remove(); }, 900); }, 1500);
  } else start();
})();
