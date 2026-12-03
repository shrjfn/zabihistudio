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

A static, four-language site (Persian default, English, Arabic, French) that follows the reference site
(vivmgmt.com) as closely as possible: its palette, spacing scale, type roles, components and page layouts.
The earlier shop design (bag, currency switch, add-to-bag, price boxes) is not used here; enquiries go to WhatsApp.

| Page | Reference page it follows | What it shows |
|---|---|---|
| `index.html` | Home | Wordmark + tagline, 4-column parallax gallery, strapline, latest journal, footer |
| `collection.html` | Artists | Endless list of piece names; the one in the middle shows its photo |
| `piece.html?p=<slug>` | Artist profile | Name + "(06) All" filter, masonry gallery with zoom, Instagram / WhatsApp / details, description, black Work · Bio · Contact bar with grid/editorial layouts |
| `journal.html` | News | Masonry grid of journal entries |
| `atelier.html` | Production | Right-aligned title, grid of the making-of images and videos |
| `about.html` | About | Italic strapline, indented introduction, sticky contact column |
| `all.html` | All | Draggable canvas of every image, with zoom out / in |

- Content and interface text: `web/assets/js/content.js`. Layout and behaviour: `web/assets/js/site.js`, `web/assets/css/site.css`.
- Motion (`web/assets/js/motion.js` + the "Motion layer" in `site.css`): black curtain between pages, letter-by-letter wordmark and headings (word-by-word in Persian/Arabic), clip reveals on photos, scroll-velocity skew, a round "View / Drag / +" cursor, footer photo that follows the pointer, scattered entrance on All, and button fill wipes. All of it is off under `prefers-reduced-motion`.
- Images in `web/assets/img/` were exported from `images/` with the camera rotation applied (`<name>.jpg` 1800px, `<name>-sm.jpg` 900px). The two `.MOV` clips were converted to H.264 `.mp4` (540×960).
- Colours are the reference's: `#ffffff` / `#000000`, `#e8e8e8` placeholders, `#ebebeb` buttons, `#878787` secondary text, `#201d1d` footer shade, black loader; hover tints reuse its tint values. No logo colours.
- Type: Cormorant Garamond stands in for the reference's Garamond Narrow; the sans is Helvetica (Hanken Grotesk as fallback); Noto Naskh Arabic and Vazirmatn for Persian/Arabic.
- Vercel serves `web/` as is (no build step), see `vercel.json`. Preview locally with `npx serve web`.
- Prices: Persian pages show the price in Toman with the euro price in brackets; Arabic shows AED; English and French show EUR. Only product photos carry a caption, and it is just the product name; every other photo or video has no caption or description.
- **Placeholders:** prices (EUR, AED and the Toman amounts, set at 1 EUR = 100,000 Toman), sizes and composition, including all of Aseman's details, are placeholders to replace before launch.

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
