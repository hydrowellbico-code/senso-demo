import { collectionUrl } from "@/lib/catalog";

/** Site-wide navigation data shared by the header, mega menu, mobile drawer and footer. */

export type NavLink = { label: string; href: string };

export const SOCIAL_LINKS = [
  { name: "Instagram", href: "https://www.instagram.com/senso/" },
  { name: "Pinterest", href: "https://au.pinterest.com/senso/" },
  { name: "TikTok", href: "https://www.tiktok.com/@sensoshoes" },
  { name: "Facebook", href: "https://www.facebook.com/senso.brand/" },
] as const;

export type MegaPanelId = "shop-by" | "accessories" | "sale";

export type MainNavItem = NavLink & { panel?: MegaPanelId };

export const MAIN_NAV: MainNavItem[] = [
  { label: "NEW ARRIVALS", href: collectionUrl("new-arrivals") },
  { label: "FALL/WINTER", href: collectionUrl("fall-winter") },
  { label: "SPRING/SUMMER", href: collectionUrl("spring-summer") },
  { label: "SHOP BY STYLE", href: "/shop/", panel: "shop-by" },
  { label: "ACCESSORIES", href: collectionUrl("accessories"), panel: "accessories" },
  { label: "SALE", href: collectionUrl("sale"), panel: "sale" },
  { label: "SHOP INSTAGRAM", href: "/shop-instagram/" },
];

/** A mega-menu link; hovering it swaps the two image tiles (middle + right). */
export type MegaLink = NavLink & { id: string; hover?: boolean; middle?: NavLink & { src: string }; right?: NavLink & { src: string } };

export type MegaColumn = { title: string; href?: string; links: MegaLink[] };

export type MegaPanel = { id: MegaPanelId; columns: MegaColumn[] };

const fallWinterTile = { label: "Fall Winter", href: collectionUrl("fall-winter"), src: "/senso-demo/img/site/2026/05/FALL-WINTER.webp" };

const link = (id: string, label: string, slug: string, rightSrc?: string, rightSlug = slug): MegaLink => ({
  id,
  label,
  href: collectionUrl(slug),
  hover: Boolean(rightSrc),
  ...(rightSrc ? { middle: fallWinterTile, right: { label, href: collectionUrl(rightSlug), src: rightSrc } } : {}),
});

export const MEGA_PANELS: MegaPanel[] = [
  {
    id: "shop-by",
    columns: [
      {
        title: "SHOP",
        href: collectionUrl("women"),
        links: [
          link("new-arrivals", "New Arrivals", "new-arrivals", "/senso-demo/img/site/2026/05/NEW-ARRIVALS-1.webp"),
          link("best-sellers", "Best Sellers", "bestsellers", "/senso-demo/img/site/2025/04/BEST-SELLERS.webp"),
          link("back-in-stock", "Back In Stock", "back-in-stock", "/senso-demo/img/site/2025/05/BACK-IN-STOCK-1-1.webp"),
          link("signatures", "Signatures", "senso-signatures", "/senso-demo/img/site/2025/04/SIGNATURES.webp"),
          link("occasion", "Occasion", "occasion", "/senso-demo/img/site/2025/05/OCCASION-1.webp"),
          link("for-him", "For Him", "for-him", "/senso-demo/img/site/2026/03/FOR-HIM-ASTRO.webp"),
          link("shop-all", "Shop All", "women", "/senso-demo/img/site/2025/05/SS24-2.webp", "spring-summer"),
        ],
      },
      {
        title: "HEELS",
        href: collectionUrl("heels"),
        links: [
          link("low-heels", "Low Heels", "low-heels", "/senso-demo/img/site/2026/07/LOW-HEELS-2.webp"),
          link("strappy-heels", "Strappy Heels", "strappy-heels", "/senso-demo/img/site/2026/07/STRAPPY-HEELS.webp"),
          link("court-heels", "Court Heels", "court-heels", "/senso-demo/img/site/2025/11/COURT-HEELS.webp"),
          link("bridal-heels", "Bridal Heels", "bridal", "/senso-demo/img/site/2025/11/BRIDAL-HEELS.webp"),
          link("block-heels", "Block Heels", "block-heels", "/senso-demo/img/site/2025/11/BLOCK-HEELS.webp"),
          link("heeled-sandals", "Heeled Sandals", "heeled-sandals-heels"),
          link("shop-all-heels", "Shop All", "heels"),
        ],
      },
      {
        title: "BOOTS",
        href: collectionUrl("boots"),
        links: [
          link("heeled-boots", "Heeled Boots", "heeled-boots", "/senso-demo/img/site/2025/11/HEELED-BOOTS.webp"),
          link("flat-boots", "Flat Boots", "flat-boots", "/senso-demo/img/site/2026/07/FLAT-BOOTS.webp"),
          link("knee-high-boots", "Knee High Boots", "knee-high-boots", "/senso-demo/img/site/2026/07/KNEE-HIGH-BOOTS-1.webp"),
          link("chunky-boots", "Chunky Boots", "chunky-boots", "/senso-demo/img/site/2026/07/CHUNKY-BOOTS.webp"),
          link("shop-all-boots", "Shop All", "boots"),
        ],
      },
      {
        title: "SANDALS",
        href: collectionUrl("sandals"),
        links: [
          link("flat-sandals", "Flat Sandals", "flat-sandals-sandals", "/senso-demo/img/site/2026/07/FLAT-SANDALS.webp"),
          link("slides-and-thongs", "Slides and Thongs", "slides-thongs", "/senso-demo/img/site/2026/07/SLIDES-THONGS.webp"),
          link("shop-all-sandals", "Shop All", "sandals"),
        ],
      },
      {
        title: "FLATS",
        href: collectionUrl("flats"),
        links: [
          link("ballet-flats", "Ballet Flats", "ballet-flats", "/senso-demo/img/site/2026/07/BALLET-FLATS-2.webp"),
          link("loafers", "Loafers", "loafers", "/senso-demo/img/site/2026/07/LOAFERS.webp"),
          link("sneakers", "Sneakers", "sneakers", "/senso-demo/img/site/2026/07/SNEAKERS.webp"),
          link("shop-all-flats", "Shop All", "flats"),
        ],
      },
    ],
  },
  {
    id: "accessories",
    columns: [
      {
        title: "Accessories",
        href: collectionUrl("accessories"),
        links: [
          { ...link("bags", "Bags", "bags", "/senso-demo/img/site/2026/07/BAGS-6.webp"), middle: undefined },
          { ...link("belts", "Belts", "belts", "/senso-demo/img/site/2025/01/BELTS.webp"), middle: undefined },
          { ...link("hats", "Hats", "hats", "/senso-demo/img/site/2026/03/HATS-3.webp"), middle: undefined },
          { ...link("jewellery", "Jewellery", "jewellery", "/senso-demo/img/site/2025/11/JEWELLERY.webp"), middle: undefined },
          { ...link("sarongs", "Sarongs", "sarongs", "/senso-demo/img/site/2026/07/SARONGS-3.webp"), middle: undefined },
          { ...link("sunglasses", "Sunglasses", "sunglasses", "/senso-demo/img/site/2026/03/SUNGLASSES.webp"), middle: undefined },
          { ...link("phone-charms", "Phone Charms", "phone-charms", "/senso-demo/img/site/2026/07/PHONE-CHARMS-3.webp"), middle: undefined },
          { ...link("shop-all-accessories", "Shop all", "accessories", "/senso-demo/img/site/2026/07/BAGS-6.webp"), middle: undefined },
        ],
      },
      {
        title: "Gift Cards",
        links: [
          {
            id: "e-gift-cards",
            label: "E-Gift Cards",
            href: collectionUrl("accessories"),
            hover: true,
            right: { label: "E-Gift Cards", href: collectionUrl("accessories"), src: "/senso-demo/img/site/2024/11/E-GIFT-CARDS.webp" },
          },
        ],
      },
    ],
  },
  {
    id: "sale",
    columns: [
      {
        title: "Sale",
        links: [
          { ...link("on-sale", "On Sale", "on-sale", "/senso-demo/img/site/2025/11/SALE-FEB-25.webp"), middle: undefined },
          link("sample-sale", "Sample Sale", "sample-sale"),
        ],
      },
    ],
  },
];

/** Mobile drawer tree (the original only expands the first level). */
export type MobileNavItem = NavLink & { children?: NavLink[] };

export const MOBILE_NAV: MobileNavItem[] = [
  { label: "NEW ARRIVALS", href: collectionUrl("new-arrivals") },
  { label: "FALL/WINTER", href: collectionUrl("fall-winter") },
  { label: "SPRING/SUMMER", href: collectionUrl("spring-summer") },
  {
    label: "SHOP BY STYLE",
    href: "/shop/",
    children: [
      { label: "Heels", href: collectionUrl("heels") },
      { label: "Boots", href: collectionUrl("boots") },
      { label: "Sandals", href: collectionUrl("sandals") },
      { label: "Flats", href: collectionUrl("flats") },
      { label: "SHOP ALL", href: collectionUrl("women") },
    ],
  },
  {
    label: "ACCESSORIES",
    href: collectionUrl("accessories"),
    children: [
      { label: "Bags", href: collectionUrl("bags") },
      { label: "Belts", href: collectionUrl("belts") },
      { label: "Hats", href: collectionUrl("hats") },
      { label: "Jewellery", href: collectionUrl("jewellery") },
      { label: "Sarongs", href: collectionUrl("sarongs") },
      { label: "Sunglasses", href: collectionUrl("sunglasses") },
      { label: "Phone Charms", href: collectionUrl("phone-charms") },
      { label: "SHOP ALL", href: collectionUrl("accessories") },
    ],
  },
  { label: "E-Gift Cards", href: collectionUrl("accessories") },
  {
    label: "SALE",
    href: collectionUrl("sale"),
    children: [
      { label: "On Sale", href: collectionUrl("on-sale") },
      { label: "Sample Sale", href: collectionUrl("sample-sale") },
    ],
  },
  { label: "SHOP INSTAGRAM", href: "/shop-instagram/" },
];

export const FOOTER_MENUS: { title: string; links: NavLink[] }[] = [
  {
    title: "Sale",
    links: [
      { label: "On Sale", href: collectionUrl("on-sale") },
      { label: "Sample Sale", href: collectionUrl("sample-sale") },
    ],
  },
  {
    title: "Senso",
    links: [
      { label: "Stockists", href: "/stockists/" },
      { label: "About", href: "/our-story-2/" },
      { label: "Shop Instagram", href: "/shop-instagram/" },
      { label: "Sydney Boutique", href: "/sydney-boutique/" },
      { label: "Careers", href: "/careers/" },
      { label: "Subscribe for updates", href: "#newsletter" },
    ],
  },
  {
    title: "Customer care",
    links: [
      { label: "Contact Customer Support", href: "/contact-senso/" },
      { label: "Login to Your Account", href: "/my-account/" },
      { label: "Shipping & Returns", href: "/shipping-and-returns/" },
      { label: "Privacy Policy", href: "/privacy-policy/" },
      { label: "Terms & Conditions", href: "/terms-and-conditions/" },
      { label: "Policies", href: "/policies/" },
    ],
  },
];
