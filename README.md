# SENSO — shoe store rebuild (Next.js + Shopify Liquid theme)

**Live demo: https://hydrowellbico-code.github.io/senso-demo/**

![Home page](docs/home.jpg)

A faithful rebuild of the online store of an Australian women's footwear brand, made for my portfolio, in two versions:

1. **Next.js front end** (`src/` folder) — the store rebuilt component by component and exported as a static site (the demo above), with a catalog of 584 products and 39 collections.
2. **Shopify Online Store 2.0 theme** (`shopify-theme/` folder) — the same design converted into an installable Liquid theme (`Senso-1.0.0.zip`), plus the Shopify **email notifications** in Liquid (`shopify-notifications/`).

## What was built

**Next.js site**
- Home: banner slider (desktop / mobile image), "New arrivals" / "Best sellers" product carousels, category tiles, accessories slider.
- 3-level mega menu with hover images, mobile drawer menu, built-in search.
- Collections: grid with hover image, badges, in-stock sizes on hover, sorting and items per page, quick view.
- Product pages: gallery with full-screen zoom, size selector with **preorders by month**, size guide, restock alert, accordions, Afterpay block, related products.
- Mini cart, cart page with gift-wrap option, wishlist (localStorage), country selection popup, content pages (Our story, Stockists, Boutique, Careers, Contact, Shop Instagram, legal pages).

**Shopify Liquid theme (OS 2.0)**
- 34 sections: `header` (mega menu), `hero-slideshow`, `featured-collection-carousel`, `category-tiles`, `main-product`, `main-collection`, `main-cart`, `product-recommendations`, `stockist-list`, `instagram-grid`, `job-cards`, `contact-form`, `country-popup`, customer account pages (`main-login`, `main-account`, `main-order`, `main-addresses`…), header/footer groups in JSON.
- 16 snippets: `product-card`, `price`, `mini-cart`, `mega-menu-link`, `afterpay-info`, `archive-body`, `archive-dropkick`, `global-modals`, `meta-tags`, `icon`, `social-links`…
- 25 JSON templates (product, collection, cart, search, blog, article, Our story / Stockists / Boutique / Careers / Contact / Wishlist pages, customer accounts) + alternate templates `product.quick-view` and `product.card` loaded through the Section Rendering API.
- Product metafields (`senso.badge`, `senso.fit_note`, `senso.hover_image`, `senso.preorder_month`), Size × Availability variants to handle in-stock items and preorders.
- Per-section JavaScript (`section-main-product.js`, `section-main-cart.js`, `section-main-collection.js`…) and a `settings_schema.json` editable in the theme editor.
- 8 email notifications in Liquid (order confirmation, shipping, cancellation, refund, abandoned cart, customer welcome, contact form).

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript · CSS Modules · Shopify Liquid · Online Store 2.0 (sections, blocks, JSON templates, metafields)

## Run locally

```bash
npm ci
npm run dev
```

Images (`public/img/`) are not versioned on `main` to keep the repository light: they are published with the site on the `gh-pages` branch (`img/` folder).

## Demo notes

- Checkout disabled: no purchase is possible and no form sends any data.
- Search runs in the browser from a static index (`/search-index.json`).
- Free fonts (Montserrat, Playfair Display) used in place of the brand's licensed fonts.

---

> Rebuilt for portfolio purposes only; the brand and its content belong to their respective owners.
