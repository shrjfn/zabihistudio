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

## v4 site (`web/`), deployed from this branch

A static, four-language site (Persian default, English, Arabic, French) in an editorial "atelier index" style:
a staggered parallax gallery, a narrow serif display face, small sans labels with drawn underlines, a collection
overlay and a full-height footer that tint the page and preview a photo when you hover a piece name.

| Page | What it shows |
|---|---|
| `index.html` | Wordmark hero, 4-column parallax gallery, strapline, latest journal entries |
| `collection.html` | The three pieces (Golestan, Aseman, Mahtab) |
| `piece.html?p=<slug>` | Gallery with Look / Detail filters, lightbox, details, add to bag, WhatsApp inquiry |
| `atelier.html` | How a piece is made: fabric → pattern → cutting (video) → sewing (video) → worn; the mark; contact |
| `journal.html` | All journal entries (Paris shoot, atelier, inspiration) |

- All content and interface text lives in `web/assets/js/content.js`; layout and behaviour in `web/assets/js/site.js` and `web/assets/css/site.css`.
- Images in `web/assets/img/` were exported from `images/` with the camera rotation applied (`<name>.jpg` 1800px, `<name>-sm.jpg` 900px). The two `.MOV` clips were converted to H.264 `.mp4` (540×960) so they play in every browser.
- Colours follow the reference site, not the logo: white `#ffffff` / black `#000000`, `#e8e8e8` image placeholders, `#ebebeb` buttons, `#878787` secondary text, `#201d1d` footer shade, black loader, and yellow `#fac43a` only for the Atelier masthead. Hover tints reuse the reference's own tint values (`#B1C3CE`, `#B1BDCA`, `#CEB5AC`, `#D3B6AA`, `#CE8EAC`, `#B4D0A7`).
- Vercel serves `web/` as is (no build step), see `vercel.json`. Preview locally with `npx serve web`.
- **Placeholders:** Aseman's price (€460 / AED 1850), sizes and composition, like the other pieces' prices and care text, are placeholders to replace before launch.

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
