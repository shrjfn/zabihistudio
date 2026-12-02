# Zabihi Studio: website redesign

A new WordPress + WooCommerce theme for [zabihistudio.com](https://zabihistudio.com/):

- **Design:** minimal and image-led, in the style of large fashion retail sites. Full-screen slides, a big wordmark, editorial product grids and a three-column product page.
- **Languages:** Persian (default), English, Arabic and French, with full right-to-left support.
- **Payments:** prepared for selling in France (EUR) and the UAE (AED).

| Folder | What it is |
|---|---|
| `theme/zabihi/` | The WordPress theme. Build the upload zip with `./tools/build-theme.sh` → `dist/zabihi.zip` |
| `preview/` | Static preview of the design using sample data, no WordPress needed |
| `docs/SETUP.md` | Step-by-step setup: languages, products, payments, shipping, legal pages |
| `data/products-sample.csv` | WooCommerce import file for the two sample products |
| `tools/i18n/strings.json` | All interface text in 4 languages. Run `node tools/build-i18n.mjs` after editing |
| `tools/demo-content.php` | Creates the sample products via WP-CLI |
| `tools/playground/blueprint.json` | Recipe for testing the theme locally in WordPress Playground |
| `images/` | Original photos (the web-sized copies are in `theme/zabihi/assets/img/`) |

## Branch v5: house-style redesign

This branch changes the **static preview site** (what Vercel deploys) to a quieter, gallery-like layout modelled on the reference house site: small grotesk type, full-bleed pictures, captions beside the images, and the reference site's palette only (black, white and neutral greys, no logo colours). The wordmark is monochrome, and the Z monogram appears in black-and-white versions for the intro and the newsletter block.

- Pages: `index` (home), `shop`, `product`, `atelier` (savoir-faire, with the two workshop films), `journal` (Paris notebook).
- Code: `preview/css/site.css`, `preview/js/app.js` (markup), `preview/js/ui.js` (behaviour), `preview/js/data.js` (products and notebook entries).
- New media: `theme/zabihi/assets/img/{aseman,golestan-05/06,atelier,paris}-*`, `monogram-{white,black}.jpg`, and `theme/zabihi/assets/video/atelier-{cut,sew}.mp4`. All were made from the originals in `images/` with location metadata removed.
- New product: **Aseman Kaftan** (sky-blue jacquard). Its price, sizes and composition are placeholders like the others.
- The WordPress theme templates (`theme/zabihi/*.php`, `main.css`, `main.js`) are unchanged. Port the design to them once it is approved.

## View the preview

```sh
python3 -m http.server 8765
# open http://127.0.0.1:8765/preview/          (Persian)
# open http://127.0.0.1:8765/preview/?lang=en  (English; also ar, fr)
```

## Test the real theme locally (optional)

```sh
npx @wp-playground/cli server \
  --mount=theme/zabihi:/wordpress/wp-content/themes/zabihi \
  --mount=tools:/wordpress/zabihi-tools \
  --blueprint=tools/playground/blueprint.json
```

This installs WordPress + WooCommerce in memory, activates the theme and creates the sample products.

## Placeholder content

Product prices (€480 / €420), sizes, composition and care text are **placeholders**, and so is the short "Atelier" text. Replace them with the real information before launch.
