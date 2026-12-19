# SENSO — reproduction de boutique de chaussures (Next.js + thème Shopify Liquid)

**Démo en ligne : https://hydrowellbico-code.github.io/senso-demo/**

![Page d'accueil](docs/home.jpg)

Reproduction fidèle de la boutique en ligne d'une marque australienne de chaussures femme, réalisée pour mon portfolio, en deux versions :

1. **Front-end Next.js** (dossier `src/`) — la boutique reconstruite composant par composant et exportée en site statique (la démo ci-dessus), avec un catalogue de 584 produits et 39 collections.
2. **Thème Shopify Online Store 2.0** (dossier `shopify-theme/`) — le même design converti en thème Liquid installable (`Senso-1.0.0.zip`), plus les **notifications e-mail** Shopify en Liquid (`shopify-notifications/`).

## Ce qui a été réalisé

**Site Next.js**
- Accueil : slider de bannières (image desktop / mobile), carrousels produits « New arrivals » / « Best sellers », tuiles de catégories, slider accessoires.
- Méga-menu à 3 niveaux avec images au survol, menu mobile en tiroir, recherche intégrée.
- Collections : grille avec image au survol, badges, tailles en stock au survol, tri et nombre par page, quick view.
- Fiches produit : galerie avec zoom plein écran, sélecteur de taille avec **précommandes par mois**, guide des tailles, alerte de réassort, accordéons, bloc Afterpay, produits associés.
- Mini-panier, page panier avec option emballage cadeau, liste de souhaits (localStorage), popup de choix du pays, pages de contenu (Our story, Stockists, Boutique, Careers, Contact, Shop Instagram, pages légales).

**Thème Shopify Liquid (OS 2.0)**
- 34 sections : `header` (méga-menu), `hero-slideshow`, `featured-collection-carousel`, `category-tiles`, `main-product`, `main-collection`, `main-cart`, `product-recommendations`, `stockist-list`, `instagram-grid`, `job-cards`, `contact-form`, `country-popup`, pages compte client (`main-login`, `main-account`, `main-order`, `main-addresses`…), groupes header/footer en JSON.
- 16 snippets : `product-card`, `price`, `mini-cart`, `mega-menu-link`, `afterpay-info`, `archive-body`, `archive-dropkick`, `global-modals`, `meta-tags`, `icon`, `social-links`…
- 25 templates JSON (produit, collection, panier, recherche, blog, article, pages Our story / Stockists / Boutique / Careers / Contact / Wishlist, comptes client) + templates alternatifs `product.quick-view` et `product.card` chargés via la Section Rendering API.
- Métachamps produit (`senso.badge`, `senso.fit_note`, `senso.hover_image`, `senso.preorder_month`), variantes Taille × Disponibilité pour gérer stock immédiat et précommandes.
- JavaScript par section (`section-main-product.js`, `section-main-cart.js`, `section-main-collection.js`…) et `settings_schema.json` éditable dans l'éditeur de thème.
- 8 notifications e-mail en Liquid (confirmation de commande, expédition, annulation, remboursement, panier abandonné, bienvenue client, formulaire de contact).

## Stack

Next.js 16 (App Router, export statique) · React 19 · TypeScript · CSS Modules · Shopify Liquid · Online Store 2.0 (sections, blocs, templates JSON, métachamps)

## Lancer en local

```bash
npm ci
npm run dev
```

Les images (`public/img/`) ne sont pas versionnées sur `main` pour alléger le dépôt : elles sont publiées avec le site sur la branche `gh-pages` (dossier `img/`).

## Notes sur la démo

- Paiement désactivé : aucun achat n'est possible, aucun formulaire n'envoie de données.
- La recherche fonctionne côté navigateur à partir d'un index statique (`/search-index.json`).
- Polices libres (Montserrat, Playfair Display) à la place des polices sous licence de la marque.

---

> Reproduction réalisée à des fins de portfolio ; ce n'est pas le site officiel de la marque. La marque, les textes et les images appartiennent à leurs propriétaires respectifs.
