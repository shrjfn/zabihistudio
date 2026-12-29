# Zabihi Studio: WordPress setup guide

This guide takes zabihistudio.com from the current template site to the new design. WordPress stays the CMS, WooCommerce is the shop, and the site runs in 4 languages with payments for France and the UAE.

Allow about half a day. Do everything on a **staging copy** first (most hosts offer one-click staging). Otherwise, take a full backup before you start.

---

## 0. Before you start: payment account

Online payment providers (Stripe, WooPayments, PayPal) need a **business that is registered in France or the UAE, with a bank account in the same country**. They will not open an account for a person or company resident in Iran, and they may close an account that is later linked to one. Decide whose name and company the shop runs under before you set up payments:

| Where the business is registered | Shop currency | Recommended provider |
|---|---|---|
| France (auto-entrepreneur, SAS, SARL…) | EUR | WooPayments or Stripe |
| UAE (trade licence, free-zone company…) | AED | WooPayments or Stripe; optionally Tabby (buy now, pay later) |

Either way, customers in both countries can pay. The registration country only decides which account receives the money and what tax rules apply.

---

## 1. Clean up the old site

1. Back up with your host's backup tool or **UpdraftPlus**.
2. **Appearance → Themes**: you will switch away from *Gutenify Store Base Pro* in step 2. Delete it afterwards.
3. Delete the demo content (pages "Home-2", "Shop-2" and so on, and the old "Mens Polos / Swimwear" categories).
4. **WooCommerce → Settings → Site visibility**: turn off "Coming soon" when you are ready to launch.

## 2. Install the theme

1. On your computer, run `./tools/build-theme.sh`. It creates `dist/zabihi.zip`.
2. In WordPress, go to **Appearance → Themes → Add New → Upload Theme**, choose `zabihi.zip`, then **Activate**.
3. **Settings → General → Site Language: فارسی**. Persian is the default language.
4. **Settings → Permalinks → Post name**.

The home page now shows the Paris photos as full-screen slides. These come from the photos bundled with the theme until you create your own slides (step 6).

## 3. Languages: Persian (default), English, Arabic, French

**Recommended: WPML** (*Multilingual CMS* plan, which includes *WooCommerce Multilingual & Multicurrency*).

1. Install **WPML Multilingual CMS**, **WPML String Translation** and **WooCommerce Multilingual & Multicurrency**.
2. In the WPML setup wizard:
   - Default language: **Persian (فارسی)**
   - Additional languages: **English, Arabic, French**
   - Language URL format: **different languages in directories** (`/`, `/en/`, `/ar/`, `/fr/`)
   - Language switcher: skip it. The theme already has its own switcher in the header (FA EN AR FR), the menu drawer and the footer.
3. **WPML → Settings → Post types translation**: set *Homepage slides* to **Translatable**.
4. **WooCommerce → WooCommerce Multilingual → Multi-currency**: enable it and add **AED** next to EUR (or EUR next to AED). Then set the default currency per language, for example `fa → EUR, en → EUR, fr → EUR, ar → AED`. The EUR/AED switcher appears automatically in the menu drawer.

Right-to-left layout for Persian and Arabic is automatic. WordPress sets `dir="rtl"` and the theme is built with direction-independent CSS.

**Free alternative:** Polylang plus *Polylang for WooCommerce* (paid add-on, needed to translate products). With this setup, use WooPayments' built-in multi-currency, then paste a currency-switcher shortcode in **Appearance → Customize → Brand & social**.

### The theme's own text

All of the theme's interface text (menu, bag, size, footer and so on) is already translated into Persian, Arabic and French. The translations live in `theme/zabihi/languages/`. To change a word:

1. Edit `tools/i18n/strings.json`.
2. Run `node tools/build-i18n.mjs`.
3. Re-upload the theme.

You can also use the **Loco Translate** plugin to change words directly in wp-admin.

## 4. Products

**Option A: import the samples.** Upload the theme first, then go to **Products → Import** and choose `data/products-sample.csv`. This creates *Golestan Kaftan* (S, M, L) and *Mahtab Cape* (one size), with the Paris photos.

**Option B: WP-CLI**, if your host has it: `wp eval-file tools/demo-content.php`

Then edit each product:
- **Prices, sizes, composition and care are placeholders.** Replace them with the real values.
- Enter prices **including VAT**. WooCommerce → Settings → Tax → "Yes, I will enter prices inclusive of tax". French consumer law requires prices to be shown with tax included.
- Product image = the first photo. Product gallery = the other photos (the second photo appears when a visitor hovers over the product card). When the shop shows one product per row, the first three gallery photos appear small beside the main one.
- Under **Attributes**, a visible attribute named *Composition* or *Care* appears in the "Composition & care" column on the product page.
- Translate each product with WPML's **+** icons, into فارسی (default) → English / العربية / Français.

Recommended product photos: portrait 2:3, at least 1400 px wide.

## 5. Menus

Go to **Appearance → Menus**. With WPML, create one menu per language.

| Menu location | Suggested items |
|---|---|
| Primary menu (the drawer) | New in · Kaftans · Capes · Lookbook · Atelier · Contact |
| Footer menu ("Customer care") | Shipping · Returns · Size guide · About us · Contact |
| Legal menu | Mentions légales / Legal notice · Privacy policy · Terms of sale (CGV) |

### Customer care and legal pages

`tools/demo-content.php` (step 4, option B) creates these seven pages with headings and an empty size chart, and puts them in the footer and legal menus. The Payment page is not in a menu: "Secure payment by bank card" in the footer links to it by itself, as long as its slug is `payment`. Without WP-CLI, add them under **Pages → Add New** with the same headings as in the preview:

| Page | Headings waiting for text |
|---|---|
| Shipping | Where we deliver · Delivery time · Shipping costs and duties |
| Returns | Return conditions · How to return an item · Refunds |
| Size guide | Size chart (cm): bust, waist, hips and length for each size · How to measure |
| Payment | Accepted payment methods · Currencies · Payment security |
| Legal notice | Company details · Contact · Website hosting |
| Privacy policy | Data we collect · How we use your data · Cookies · Your rights |
| Terms of sale | Orders and prices · Payment · Delivery · Right of withdrawal |

Replace every "Text coming soon." and "–" under **Pages**, then translate the pages with WPML. What the legal pages must contain is in step 9.

## 6. Home page slides

Go to **Homepage slides → Add slide**. For each slide:
- **Title**: the large word on the slide (e.g. *Golestan*)
- **Excerpt**: the short line under it
- **Featured image**: the main photo (shown on phones, and on the left on desktop)
- **Second image**: shown beside the first on desktop
- Small line above the title, link and button label
- **Order** (Page attributes): sets the slide order

Translate each slide with WPML. Once at least one slide exists, the bundled default slides disappear. That includes the opening with the moving sky: the first slide you create is shown as its photo instead.

## 7. Payments

**WooCommerce → Settings → Payments.**

**Recommended: WooPayments**, built into WooCommerce and powered by Stripe.
It is available for businesses in **France and the UAE** (UAE: business accounts only). It takes cards (Visa, Mastercard, Cartes Bancaires in France), **Apple Pay** and **Google Pay**.
If you use WPML multi-currency, leave WooPayments' own *Multi-Currency* feature switched **off** so the two don't conflict.

**Alternative: "WooCommerce Stripe Payment Gateway"** (free plugin). It needs a Stripe account opened in France or the UAE. In the UAE, Stripe supports Visa, Mastercard, Apple Pay and Google Pay, with a minimum charge of 2 AED.

**Optional extras:**
- **PayPal Payments** (both countries)
- **Tabby** (buy now, pay later; very common in the UAE)

Run test orders in test mode before going live, in each currency and on a phone with Apple Pay.

## 7b. Customer accounts (log in / create account)

The theme adds the log-in and create-account page, a link in the header and links in the menu drawer. They use WooCommerce's own accounts, so there is nothing extra to install.

- The page is the one set under **WooCommerce → Settings → Advanced → My account page** (created by WooCommerce, usually `/my-account/`).
- The first time the theme runs with WooCommerce, it switches on *account creation on the "My account" page* and lets customers choose their own password. You can change both later under **WooCommerce → Settings → Accounts & Privacy**.
- "Forgot your password?" sends an email. Check that the site can send mail; if messages don't arrive, install an SMTP plugin, for example *WP Mail SMTP*.
- Set a privacy policy page under **Settings → Privacy**. The create-account form links to it.

## 8. Shipping and tax

- **WooCommerce → Settings → Shipping**: create zones **France**, **United Arab Emirates** and, if wanted, **Rest of world**, each with rates or free-shipping thresholds.
- **Tax**:
  - France: 20 % VAT.
  - UAE: 5 % VAT, only if the business is VAT-registered there.
  - EU→UAE exports are usually zero-rated, and the customer pays import duties.
  - Ask the accountant which rates apply and enter them under **WooCommerce → Settings → Tax**.
- The theme's product page says "Returns accepted within 14 days". That is the legal minimum in the EU. Change the text in `tools/i18n/strings.json` if the policy is longer.

## 9. Legal pages (needed to sell in France)

- **Mentions légales**: company name, address, SIRET, host
- **CGV** (terms of sale), including the 14-day withdrawal right
- **Privacy policy** (RGPD) and a **cookie banner**, for example the *Complianz* plugin
- Fonts are self-hosted in the theme, so Google Fonts doesn't need cookie consent.

## 10. Brand settings

**Appearance → Customize → Brand & social**:
- Instagram URL (pre-filled: instagram.com/zabihistudio)
- WhatsApp number (pre-filled with the number from the current site; check it)
- Currency switcher shortcode (only if you are not using WPML)

**Appearance → Customize → Site Identity**: if you upload a logo image there, it replaces the typographic "ZABIHI" wordmark.

## 11. Before launch

- [ ] Real prices, sizes and descriptions in all 4 languages
- [ ] Test order paid by card, Apple Pay and Google Pay (EUR and AED)
- [ ] Create an account, log out, and reset the password by email
- [ ] Order emails received (WooCommerce → Settings → Emails)
- [ ] Customer care and legal pages filled in (no "Text coming soon." left)
- [ ] Legal pages linked in the Legal menu
- [ ] "Coming soon" mode off
- [ ] Caching plugin and image optimisation enabled (e.g. host cache + *Converter for Media* for WebP)
