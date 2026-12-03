# Zabihi Studio — v3

A static storefront preview, self-contained in this folder. Vercel serves `site/` as is (see `vercel.json`); there is no build step.

## Design: follows the reference storefront

v3 copies the reference store's structure and design system as closely as possible. It deliberately does not reuse the `main` branch design (no full-screen slides, no Persian-first default, no currency toggle). Every rule below was read from the reference's own markup and stylesheet.

- **Colours:** black `#000`, white, gray `#f0f0f0` for tiles and tertiary buttons, and `#a0a1a0` for muted text. Red `#f00f00` appears only on error messages. The brand colours (sand, brown, lilac) are not used; all colour comes from the photographs.
- **System:** a 10px unit and gutter, 2px gaps between media, and a 2px radius. Labels are 11px, uppercase and medium weight; small body text is 12px; long text is 14px at 1.71 line height. Headings use the same fluid scale as the reference, set in a grotesk (Hanken Grotesk, standing in for PP Neue Montreal) with −0.035em tracking.
- **Buttons:** black, 28px tall, and they underline on hover. On images they turn white. Arrow buttons are 18px with a stroke. Size buttons use gray tertiary buttons.
- **Header:** a 60px banner (100px on desktop), then a sticky 34px header on a 12-column grid. On the left are Shop (mega menu with a hover image), Atelier, About and Support (dropdown). The wordmark sits in the centre. On the right are Search, the language select and Cart.
- **Homepage, in the reference's order:**
  1. Full-bleed video callout (full screen on phones, 1.775 ratio on desktop, 19% overlay, copy pinned bottom-left).
  2. "New arrivals" product row.
  3. Look block (copy / sticky 2×2 products / large image).
  4. 3-up category cards.
  5. Atelier video callout.
  6. Mirrored look block.
  7. "Paris notes" callout.
  8. "Join the list" sign-up.
  9. 12-column footer.
- **Product tile:** 5:7, gray placeholder, the second image shown on hover, a tiny white badge, and the name as a label above the price.
- **Pages:** `index.html`, `shop.html` (`?cat=new|kaftans|capes`), `product.html?p=aseman|golestan|mahtab`, `about.html` and `atelier.html` (the reference's "Projects"). English is the default; Français, فارسی and العربية are in the language select. Prices show in euros, in tomans (تومان) for Persian, and in AED for Arabic.
- **Text on images:** only products carry text (tile name and price, product page, look-block copy). Images that are not products have no caption, subtitle or description. This covers the atelier steps, Paris notes, lilac-crepe tile, brand marks and the product-page monogram card. The video and photo callouts keep just a title and a button. Descriptions stay in the alt text for screen readers.

The reference shows 8 products per row on desktop. With only four tiles, rows show at least 4 per row instead, and switch to 8 automatically once the catalogue grows.

## Motion: "the cut"

All motion follows one idea. The Z monogram's diagonal stroke is the same gesture as scissors going through cloth, so reveals open along that diagonal.

- **First visit to the home page (once per session):** the Z draws in, a hairline cuts along its diagonal, and the page splits open along the cut. A click or key press skips it.
- **Editorial images and videos:** they open with a diagonal cut wipe while the photo settles from a slight zoom. Callouts and the look-block image also drift slower than the page as you scroll (scroll-driven CSS).
- **Headings and product tiles:** headings rise word by word from behind a mask. Product tiles rise in a short stagger.
- **Tile to product page:** the clicked photo morphs into the product page's main photo (cross-document View Transitions in Chrome and Safari). Other page changes fade and lift. In browsers without support the page changes instantly.
- **Mouse only:** the second tile image wipes up from the hem on hover. A black disc follows the cursor over images and names the action (View / Shop / Visit). Adding to the cart bumps the counter.
- **Menus, cart and buttons:** these stay fast and quiet.
- **Reduced motion:** no intro, no cursor disc, no movement. Content simply appears.

Keep `<link rel="stylesheet">` as the first element in `<head>`. Chrome checks a page's opt-in to page transitions before stylesheets that come later have loaded.

## Where the new material is used

| File in `assets/` | Source in `images/` | Where |
|---|---|---|
| `video/atelier-cut*.mp4` | IMG_6550.MOV | Home hero (1080p on desktop, 540p on phones), atelier callout |
| `video/atelier-sew.mp4` | IMG_5141.MOV (8 s) | Home atelier callout, atelier step 03 |
| `img/aseman-01/02/03` | IMG_4586 / 4581 / 4563 | New product Aseman Kaftan, look block, Kaftans card, About |
| `img/golestan-05`, `golestan-06` | IMG_4434, IMG_4442 | Golestan gallery, second look block, mega menu, About |
| `img/atelier-pattern/table/labels/camera` | 2026-12-02 09.07.* | Atelier steps, Atelier card, "Lilac crepe" tile, About |
| `img/paris-books/psyche/dusk`, `satin-flower` | IMG_4294 / 5095 / 4361 / 6599 | "Paris notes" callout and atelier notes |
| `img/monogram.png`, `favicon.png`, `apple-touch-icon.png` | IMG_6155.PNG (black Z extracted from the beige paper) | Sign-up art, "The mark", product note card, icons |

The wordmark (IMG_5073) is used as typography in the header and in "The mark".

Two photos are left out: IMG_4359 (a passer-by in close-up) and IMG_4441 (a group shot).

Images were resized, and all EXIF data (including GPS) was stripped. The videos were re-encoded to H.264.

## Placeholders to replace before launch

- **Aseman Kaftan:** its name, price (€460 / AED 1,850 / 46,000,000 tomans) and composition are placeholders.
- **All products:** prices, including the toman prices, sizes and care text are placeholders. Edit them in `js/data.js` (`price.IRT` is the toman price).
- **Links:** Shipping, Returns, Size guide, Privacy and Terms point to `#`.
- **Cart:** the cart is stored in the browser only, and checkout shows a preview notice.
- **Sign-up form:** it validates the email address but sends nothing.

## Local preview

```sh
cd site && python3 -m http.server 8765   # open http://127.0.0.1:8765/
```
