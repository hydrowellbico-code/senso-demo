# Senso — Shopify Online Store 2.0 theme

## Theme core (layout, header, footer, home, shared snippets)

### Install

1. Zip the contents of this folder (the `assets/`, `config/`, `layout/`… folders at the root of the zip) or use the packaged `Senso-1.0.0.zip`.
2. Shopify admin > **Online Store > Themes > Add theme > Upload zip file**, then **Customize**.
3. Create the menus, metafield definitions and collections below, then upload images in the theme editor
   (every image setting is blank on purpose to keep the theme small; placeholders show until you add artwork).
4. Fonts load from Google Fonts: Montserrat and Playfair Display stand in for the licensed Gotham and Butler.
   Change them in **Theme settings > Typography**.

### Menus (Online Store > Navigation)

| Handle | Used by | Structure |
| --- | --- | --- |
| `main-menu` | Header nav + mega menu + mobile drawer | 3 levels. Top links: NEW ARRIVALS, FALL/WINTER, SPRING/SUMMER, SHOP BY STYLE, ACCESSORIES, SALE, SHOP INSTAGRAM. A top link with children opens a mega panel: its children are the columns (SHOP, HEELS, BOOTS, SANDALS, FLATS) and their children are the column links (New Arrivals, Best Sellers…). If a top link's children have no children (SALE > On Sale, Sample Sale) the panel shows one column titled with the top link. |
| *(optional)* any menu | Header > Mobile menu | 2 levels. Defaults to `main-menu`. The original drawer is NEW ARRIVALS, FALL/WINTER, SPRING/SUMMER, SHOP BY STYLE (Heels, Boots, Sandals, Flats, SHOP ALL), ACCESSORIES (…), E-Gift Cards, SALE (On Sale, Sample Sale), SHOP INSTAGRAM. |
| `footer-sale` | Footer column 1 (title = menu title "Sale") | On Sale, Sample Sale |
| `footer-senso` | Footer column 2 ("Senso") | Stockists, About, Shop Instagram, Sydney Boutique, Careers, Subscribe for updates (`#newsletter`) |
| `footer-customer-care` | Footer column 3 ("Customer care") | Contact Customer Support, Login to Your Account, Shipping & Returns, Privacy Policy, Terms & Conditions, Policies |

**Mega menu images** (Header section blocks, pre-created in `header-group.json`, images blank):

- *Mega menu middle image* — `Top-level menu item` = `SHOP BY STYLE`: the "Fall Winter" tile shown in the middle of that panel.
- *Mega menu image* — `Menu link` = the column link title (`Low Heels`) or `Column > Link` to disambiguate
  (`SHOP > Shop All`, `Accessories > Shop all`). Hovering the link swaps the right-hand tile (and the middle one, unless
  "Hide the middle image" is ticked). The first link with an image is shown when the panel opens. Recommended size 480 x 440.

### Collections referenced by the home page

`new-arrivals`, `bestsellers`, `heels`, `ballet-flats`, `boots`, `accessories`, `loafers`, `belts`, `bags`, `spring-summer`,
`fall-winter`. Pick the collections and slide/tile images in the theme editor (Home page: Hero slideshow > NEW ARRIVALS >
2 rows of category tiles > BEST SELLERS > accessories banner slideshow).

### Metafield definitions (Settings > Custom data > Products)

| Namespace and key | Type | Purpose |
| --- | --- | --- |
| `senso.badge` | Single line text | Black badge on product cards ("NEW ARRIVAL", "JUST RESTOCKED"). |
| `senso.fit_note` | Single line text | Fit advice ("Runs small, size up"), shown in quick view and on the product page. |
| `senso.hover_image` | File reference (image) | Image shown when hovering a product card. Falls back to the 2nd product image. |
| `senso.preorder_month` | Single line text | Fallback pre-order month ("March 2027") when the variant option does not carry it. |
| `senso.colour` *(optional)* | Single line text | Large colour line under the product name in quick view. |

### Variants: sizes and pre-orders

Products use two options (names configurable in **Theme settings > Products**):

1. **Size** — `36`, `37`, `38`… (one value per size).
2. **Available** — `Now` for stock on hand, or the delivery month for pre-orders (`March 2027`).

Example: size 38 in stock and on pre-order = two variants `38 / Now` and `38 / March 2027`, each with its own inventory.
Product cards list the sizes that have an available `Now` variant ("sizes in stock" hover box). Quick view lists each size
once: picking it adds the `Now` variant when in stock, otherwise the pre-order variant and shows "Pre-order: March 2027".
Sizes with neither are struck through. Products without a Size option add their first available variant.

### Theme settings

Logo (defaults to the bundled SENSO wordmark `assets/senso-logo.svg`), colours, typography, free-shipping announcement text,
AJAX cart toggle + "AUD" price suffix, size/availability option names, wishlist page URL, newsletter copy, country popup
(on/off + delay; regions are blocks of the *Country popup* section in the footer group) and social links.

### Developer contracts (theme core)

- `{% render 'product-card', product: product, quick_view: true %}` — `quick_view` defaults to true; `lazy: false` for above-the-fold cards.
- `{% render 'price', product: product %}` — card price with sale formatting + "AUD". Options: `variant:`, `layout: 'product'`
  (red sale price first, struck regular after, no suffix unless `show_currency: true`), `class:`.
- `{% render 'icon', icon: 'heart', class: '…' %}` — instagram, pinterest, tiktok, facebook, heart, search, search-thin, bars,
  xmark, close-thin, close-round, bag, chevron-down, chevron-right-thin, afterpay, heart-outline.
- `{% render 'afterpay-info' %}` — "Shop now, pay later with afterpay · Find out more" (opens the shared popup).
- `{% render 'social-links', class:, item_class:, icon_class: %}`, `{% render 'logo', width:, class:, loading: %}`.
- Modals: markup `<div class="modal reveal-modal" id="X" hidden data-modal><div class="reveal-modal__overlay" data-modal-close></div><div class="reveal" role="dialog">…</div></div>`;
  open with `[data-modal-open="X"]` or `SensoTheme.openModal('X')`, close with `[data-modal-close]` / Escape.
- Product forms: `<form action="{{ routes.cart_add_url }}" data-product-form data-product-title="…">` with a `name="id"` input
  is submitted through `/cart/add.js`, refreshes the header cart and opens "<NAME> WAS SUCCESSFULLY ADDED TO YOUR CART.".
  If `id` is empty, `[data-size-warning]` inside the form is un-hidden. `[data-form-error]` receives API errors.
- Size radios: `SensoTheme.initVariantRadios(form)` (auto-run on every `[data-product-form]`) wires radios carrying
  `data-variant-now`, `data-variant-preorder`, `data-preorder-month` to `[data-variant-input]`, `[data-add-button]`,
  `[data-preorder-note data-template="Pre-order: [month]"]`, and fires `senso:variant:change`.
- Wishlist: `[data-wishlist-toggle="{{ product.handle }}"]` toggles (localStorage), `[data-wishlist-grid]` renders saved
  products via `/products/<handle>?view=card`, `[data-wishlist-empty]` sibling is shown when empty.
- Events: `senso:cart:added`, `senso:cart:updated`, `senso:wishlist:change`. JS API: `window.SensoTheme`.
- Alternate templates: `product.quick-view.liquid` (`?view=quick-view`) and `product.card.liquid` (`?view=card`), both layout none.

## Template sections (product, collection, search, cart, pages, accounts)

### Page templates to assign (Online Store > Pages > Theme template)

| Page (suggested handle) | Template | Sections |
| --- | --- | --- |
| Shipping and Returns, Terms & Conditions, Privacy Policy, Policies | `page` (default) | `main-page`: breadcrumb, title, page content and an "Important Links" sidebar (pick a menu in the section, else a menu with the handle `important-links`). |
| Our Story (`our-story`) | `page.our-story` | `page-heading` + 4 × `image-with-text` + `link-tiles` + `brand-statement` (real copy prefilled). |
| Contact Senso (`contact`) | `page.contact` | `contact-form` (Shopify contact form; offices + social links as blocks). |
| Stockists (`stockists`) | `page.stockists` | `page-heading` + `stockist-list` (37 country/state groups prefilled; region tabs are built from each block's "Region tab"). |
| Sydney Boutique (`sydney-boutique`) | `page.boutique` | `hours-table` (image, opening hours as blocks, address, phone). |
| Careers (`careers`) | `page.careers` | `page-heading` + `job-cards` (7 positions prefilled, "Apply" opens a pre-filled email). |
| Shop Instagram (`shop-instagram`) | `page.shop-instagram` | `page-heading` + `instagram-grid` (24 posts prefilled with product handles; pick images or let them use the product hover image). |
| Wishlist (`wishlist`) | `page.wishlist` | `main-wishlist` (grid filled by theme.js from the visitor's browser). |

Links inside the prefilled copy use these handles (`/pages/our-story`, `/pages/stockists`, `/pages/sydney-boutique`,
`/pages/careers`, `/pages/shop-instagram`, `/pages/contact`, `/pages/shipping-and-returns`) and the `new-arrivals` collection.
Images of the content pages ship as theme assets (`page-*.webp`, used through each section's "Fallback theme asset"
setting); picking an image in the editor replaces them.

### Other templates

- `product` — `main-product` + `product-recommendations` ("You may also like", Shopify recommendations, best with the
  Search & Discovery app). Accordions are blocks: Product details (description), Fit notes, Size guide (opens the size
  chart, rows editable in the block), Shipping & Returns (rich text), Also available in.
- `collection` / `search` — `main-collection` / `main-search`: STYLES sidebar (section menu, else a menu with the handle
  `shop-styles`: Shop All, New Arrivals, Spring/Summer, Fall/Winter, Boots, Heels, Sandals, Loafers, Sneakers, Ballet
  Flats, Slides & Thongs, Accessories, Sale), View (products per page) and Sort menus, 4-column grid, mobile FILTER pane.
  Sorting uses Shopify's `?sort_by=`; "View" loads further pages in place, and remembers the visitor's choice.
- `list-collections`, `cart`, `404`, `blog`, `article`.
- `customers/*` — login (login + "New Customer" guest checkout boxes side by side), register, account, order,
  addresses, activate_account, reset_password. These are the classic customer accounts templates (Settings >
  Customer accounts > Legacy).

### Product data used by the product page

| Source | Type | Use |
| --- | --- | --- |
| `senso.eyebrow` | Single line text | Small line above the title (e.g. "Fall/Winter"). Falls back to the product type. |
| `senso.colour` | Single line text | Colour line under the title, restock form, cart lines, "Also available in" labels, Instagram overlay. Falls back to a variant option named `Colour`/`Color`. |
| `senso.badge` | Single line text | Black badge under the price. |
| `senso.fit_note` | Single line text | Fit box with the ruler icon; also the fallback content of the "Fit notes" accordion. |
| `senso.fit_notes` *(optional)* | Rich text / text | "Fit notes" accordion content (the block's own text wins). |
| `senso.also_available` | List of products (`list.product_reference`) | "Also Available In" accordion (other colours, shown open). |
| `senso.hover_image` | File reference | Shop Instagram tiles without a picked image. |

**Options:** the size picker reads the options named in Theme settings > Products (default `Size` and `Available`).
The first row "AVAILABLE NOW" lists every size, enabled when the `Now` variant is available; every other value of the
`Available` option becomes a "PRE-ORDER FOR A <MONTH> DELIVERY" row (the month is the first word of the value, e.g.
`March 2027`, or `11/2026` → November); a pre-order size is enabled when that variant is available (set "Continue
selling when out of stock" or stock the pre-order variant). Without a Size option a single "One Size" button is shown.
ADD TO CART stays disabled until a size is chosen. Like on live, cart lines carry no "Pre-order" label.

**Restock alerts** are sent with the store contact form (subject "Restock alert: <product>", with size, colour, email,
first name, newsletter fields).

**Cart free gift:** Cart section > "Free gift progress": threshold (300 by default), gift product (`senso-tote`), texts.
See "Cart" below; make the gift free over the threshold with an automatic discount (e.g. Buy X get Y / minimum amount)
in Shopify Discounts.

**Collection breadcrumb and arrows:** the product page arrows step through the collection the visitor came from (or the
collection whose title equals the eyebrow, else the product's first collection, first 50 products).

## Cart

Same flow as senso.com.au: AJAX add → "<NAME> WAS SUCCESSFULLY ADDED TO YOUR CART." modal (CONTINUE SHOPPING / VIEW
CART), header hover mini cart, and the `/cart` page (`sections/main-cart.liquid` + `assets/section-main-cart.css/.js`).
No drawer, no recommendations.

- Mini cart (`snippets/mini-cart.liquid`, in the header): "$total (count)" on desktop, bag + count on phones; hover
  dropdown rows = thumbnail, qty, name, size, price before line discounts (the free tote shows at $10 like on live, the
  header total excludes it), × remove (`/cart/change.js`), PROCEED TO CHECKOUT (links to `/cart`).
- Cart page rows: image, name (16px) + colour, colour, "Size 38", price + outline heart (an empty `href="#"` link, as
  on live), QTY select 1–5 (`/cart/change.js`, re-renders the section), Remove. Sale lines (compare-at price above the
  price) show the struck red regular price, the underlined sale price and "or 4 interest-free payments of (price / 4)
  with afterpay ⓘ" (ⓘ opens the Afterpay popup). Line discounts (the free tote) only show the final price.
- Remove → `“<title>” removed. Undo?` notice in a black bar; Undo re-adds the variant with its quantity and properties.
- Totals: "Back to shop" (left, hidden ≤ 600px, repeated under the tote block on phones), Subtotal, cart-level
  discounts, Total, PROCEED TO CHECKOUT (`name="checkout"`).
- Free tote block: "You're $X away from your free gift" + "+ OR ADD TO CART FOR $10" below the threshold,
  "Congratulations! You unlocked your free gift" + "ADD TO CART FOR FREE" above it, "CONGRATULATIONS! YOU ADDED A SENSO
  TOTE" + tick (`assets/cart-tote-tick.svg`) and a full bar once the gift is in the cart. The tote form is posted by
  section-main-cart.js (no "added" modal on the cart page).
- The header nav row gets a 1px rule on the cart page (`.template-cart .site-nav::after` in base.css), like on live.
- No-JS: `updates[]` + "Update cart" in the form, `item.url_to_remove` links, gift form posts to `/cart/add`.

