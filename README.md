# Zabihi Studio: website redesign

A new WordPress + WooCommerce theme for [zabihistudio.com](https://zabihistudio.com/):

- **Design (branch `v2`):** follows the reference site [ossou.com](https://ossou.com/) as closely as possible, and nothing from the first design. Ossou's colours (page `#fbfaf7`, footer `#f7f6f1`, image wells `#f3f3f3`, text `#332518`, dark `#261c12`) and its layout and behaviour: a closable announcement bar, a sentence-case header that turns dark for search and the phone menu, a full-width hero with a small caption, half-photograph blocks, a shop with Filter drawer, Sort and a two-column tile, product cards with ‹ › photo arrows, a product page whose info column and thumbnails stay in place, a Dialogues-style journal, and a footer with the wordmark across the width. The logo colours are not used.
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

Product prices (€480 / €420 / €460, and the toman prices 48,000,000 / 42,000,000 / 46,000,000 shown in Persian), sizes, composition and care text are **placeholders**, and so is the short "Atelier" text. Replace them with the real information before launch. The sky-blue kaftan has the working name **Aseman** ("sky"), which can be changed in `preview/js/data.js`, `tools/demo-content.php` and `tools/i18n/strings.json`.

## Where each photograph is used

| File | Source | Used for |
|---|---|---|
| `aseman-02`, `golestan-05` | IMG_4563, IMG_4434 | Homepage hero (the two new pieces side by side) |
| `aseman-01..03` | IMG_4586, IMG_4563, IMG_4581 | Aseman product and homepage block |
| `golestan-05`, `golestan-06` | IMG_4434, IMG_4442 | Added to the Golestan gallery |
| `atelier-01..04`, `video/atelier-cut`, `video/atelier-sew` | the four flat-lays, IMG_6550, IMG_5141 | Homepage "Made by hand" block, atelier process (pattern, cut, sew, finish), shop tile |
| `paris-books`, `paris-psyche`, `paris-street`, `paris-backstage`, `satin-detail` | IMG_4294, IMG_5095, IMG_4361, IMG_4441, IMG_6599 | Journal page; satin + Psyche close the homepage |
| `monogram-z.png`, `favicon.png`, `apple-touch-icon.png` | IMG_6155 | The Z shape only, redrawn in the reference ink: loading screen, browser icon |

All web copies are resized, colour-converted to sRGB and stripped of metadata (the originals contain GPS location). IMG_4359 is not used because a passer-by's face is in the foreground.
