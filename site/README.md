# Zabihi Studio — v3

A static storefront preview, self-contained in this folder. Vercel serves `site/` as is (see `vercel.json`); there is no build step.

- **Layout and colour:** follows the reference storefront. The palette is strictly black `#000`, white, light gray `#f0f0f0` for tiles and `#a0a1a0` for muted text; red `#f00f00` is used only for error messages. The brand colours (sand, brown, lilac) are deliberately not used, so all colour comes from the photographs. It has a 10px page margin, 2px gutters, small uppercase labels and grotesk headings with tight tracking.
- **Brand:** the Z monogram, extracted to pure black on transparency (`assets/img/monogram.png`), is used for the favicon, the intro, the sign-up block and the footer. The wordmark is set in black Cormorant Garamond, which matches the supplied wordmark.
- **Languages:** Persian (default), English, French and Arabic, with full RTL. Add `?lang=en|fr|fa|ar` to any URL. All interface text is in `js/i18n.js`.
- **Pages:** `index.html` (home), `shop.html` (`?cat=new|kaftans|capes`), `product.html?p=aseman|golestan|mahtab`, `atelier.html`.

## Where the new material is used

| File in `assets/` | Source in `images/` | Where |
|---|---|---|
| `img/aseman-01/02/03` | IMG_4586 / 4581 / 4563 | New product (Aseman Kaftan), hero centre, "Shop the look" |
| `img/golestan-05`, `golestan-06` | IMG_4434, IMG_4442 | Golestan gallery, home callout ("from the hanger to the steps") |
| `video/atelier-cut.mp4` | IMG_6550.MOV | Home hero (left), atelier page hero |
| `video/atelier-sew.mp4` | IMG_5141.MOV | "How a piece is made", step 03 |
| `img/atelier-pattern/table/labels/camera` | 2026-12-02 09.07.* | Process steps 01, 02 and 04; lilac teaser tile |
| `img/paris-books/psyche/dusk`, `satin-flower` | IMG_4294 / 5095 / 4361 / 6599 | "Paris notes" |
| `img/monogram.png`, `favicon.png`, `apple-touch-icon.png` | IMG_6155.PNG (black Z extracted from the beige paper) | Intro, sign-up, footer, product note card, "The mark" |

The wordmark (IMG_5073) is used as typography in the header, the footer and "The mark".

Two photos are deliberately left out: IMG_4359 (a passer-by in close-up) and IMG_4441 (a group shot).

Images were resized, and all EXIF data (including GPS) was stripped. The videos were re-encoded from HEVC to H.264 so they play in every browser.

## Placeholders to replace before launch

- **Aseman Kaftan:** its name, price (€460 / AED 1,850) and composition are placeholders.
- **All products:** prices, sizes and care text are placeholders, as in v2.
- **Links:** the Shipping, Returns, Size guide and Legal links point to `#`.
- **Bag:** the bag is stored in the browser only, and checkout shows a preview notice.
- **Newsletter form:** it validates the email address but sends nothing.

## Local preview

```sh
cd site && python3 -m http.server 8765   # open http://127.0.0.1:8765/
```
