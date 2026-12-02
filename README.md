# Zabihi Studio: website redesign

A new WordPress + WooCommerce theme for [zabihistudio.com](https://zabihistudio.com/):

- **Design (branch `v2`, "atelier"):** a quiet fashion-house layout. Navigation, a centred wordmark and utilities share one header bar; the homepage is a split hero, then full-height photo bands with one line and one link each, an atelier section with the process videos, and a "Notes from Paris" strip. The colours come from the brand files: beige `#e8dbca` (monogram card), cream `#f2deb9` (wordmark card), brown ink, and the lilac of the atelier fabric.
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

Product prices (€480 / €420 / €460), sizes, composition and care text are **placeholders**, and so is the short "Atelier" text. Replace them with the real information before launch. The sky-blue kaftan has the working name **Aseman** ("sky"), which can be changed in `preview/js/data.js`, `tools/demo-content.php` and `tools/i18n/strings.json`.

## Where each photograph is used

| File | Source | Used for |
|---|---|---|
| `golestan-05`, `aseman-01` | IMG_4434, IMG_4586 | Homepage hero (the two new pieces side by side) |
| `aseman-01..03` | IMG_4586, IMG_4563, IMG_4581 | Aseman product, Aseman band |
| `golestan-05`, `golestan-06` | IMG_4434, IMG_4442 | Added to the Golestan gallery |
| `atelier-01..04`, `video/atelier-cut`, `video/atelier-sew` | the four flat-lays, IMG_6550, IMG_5141 | Atelier process (pattern, cut, sew, finish), shop tile, atelier page |
| `paris-books`, `paris-psyche`, `paris-street`, `paris-backstage`, `satin-detail` | IMG_4294, IMG_5095, IMG_4361, IMG_4441, IMG_6599 | "Notes from Paris" journal strip |
| `brand-wordmark` | IMG_5073 | Newsletter band (sits on the matching cream) |
| `monogram-z.png`, `favicon.png`, `apple-touch-icon.png` | IMG_6155 | The Z lifted off its card: loading screen, footer, browser icon |

All web copies are resized, colour-converted to sRGB and stripped of metadata (the originals contain GPS location). IMG_4359 is not used because a passer-by's face is in the foreground.
