import HomeBannerSlider, { type Banner } from "@/components/HomeBannerSlider";
import HomeCategoryTiles, { type CategoryTile } from "@/components/HomeCategoryTiles";
import HomeProductCarousel from "@/components/HomeProductCarousel";
import { collectionUrl, getProducts, productUrl } from "@/lib/catalog";

/** WooCommerce product search (`/?s=…&post_type=product` on the live site). */
const searchUrl = (query: string) => `/search/?s=${encodeURIComponent(query).replace(/%20/g, "+")}`;

// Hero banners, in slider order. The headline copy is part of the artwork.
const heroBanners: Banner[] = [
  { desktop: "/senso-demo/img/site/2026/10/ADVENTURE-READY-WEB-BANNER-scaled.webp", mobile: "/senso-demo/img/site/2026/10/ADVENTURE-READY-MOEB-BANNER-scaled.webp", href: collectionUrl("loafers"), alt: "Adventure ready loafers" },
  { desktop: "/senso-demo/img/site/2026/09/VIKTORIA-WEB-BANNER-scaled.webp", mobile: "/senso-demo/img/site/2026/09/VIKTORIA-MOB-BANNER-scaled.webp", href: productUrl("viktoria-i-ebony-heel"), alt: "Viktoria" },
  { desktop: "/senso-demo/img/site/2026/09/NINA-WEB-BANNER-scaled.webp", mobile: "/senso-demo/img/site/2026/09/NINA-MOB-BANNER-scaled.webp", href: productUrl("nina-aubergine-heel"), alt: "Nina" },
  { desktop: "/senso-demo/img/site/2026/09/CARSON-II-WEB-BANNER-scaled.webp", mobile: "/senso-demo/img/site/2026/09/CARSON-II-MOBILE-BANNER-scaled.webp", href: searchUrl("CARSON II"), alt: "Carson II" },
  { desktop: "/senso-demo/img/site/2026/07/ELSA-WEB-BANNER-scaled.webp", mobile: "/senso-demo/img/site/2026/07/ELSA-MOB-BANNER-scaled.webp", href: searchUrl("elsa loafer"), alt: "New season loafers - Elsa" },
  { desktop: "/senso-demo/img/site/2026/06/BABETTE-WEB-BANNER-scaled.webp", mobile: "/senso-demo/img/site/2026/06/BABETTE-MOB-BANNER-scaled.webp", href: searchUrl("babette"), alt: "Babette" },
  { desktop: "/senso-demo/img/site/2026/07/ACE-WEB-BANNER-scaled.webp", mobile: "/senso-demo/img/site/2026/07/ACE-MOB-BANNER-scaled.webp", href: searchUrl("ace i sneaker"), alt: "Ace I sneaker" },
  { desktop: "/senso-demo/img/site/2026/05/DOROTHY-WEB-BANNER-1-scaled.webp", mobile: "/senso-demo/img/site/2026/05/DOROTHY-MOB-BANNER-V2-1-scaled.webp", href: searchUrl("dorothy"), alt: "Dorothy - discover your new go-to mini bag" },
  { desktop: "/senso-demo/img/site/2026/07/HEATWAVE-WEB-BANNER-scaled.webp", mobile: "/senso-demo/img/site/2026/07/HEATWAVE-MOB-BANNER-scaled.webp", href: collectionUrl("spring-summer"), alt: "Heatwave - Spring/Summer" },
];

// Second full-width slider (below Best Sellers).
const featureBanners: Banner[] = [
  { desktop: "/senso-demo/img/site/2026/08/BOWDEN-WEB-BANNER-scaled.webp", mobile: "/senso-demo/img/site/2026/08/BOWDEN-MOBILE-BANNER-scaled.webp", href: "/product-category/belts/", alt: "Bowden belt" },
  { desktop: "/senso-demo/img/site/2026/09/DARYL-OAK-WEB-scaled.webp", mobile: "/senso-demo/img/site/2026/09/DARYL-OAK-MOB-scaled.webp", href: productUrl("daryl-iii-oak-suede-tote-handbag"), alt: "Daryl III tote" },
  { desktop: "/senso-demo/img/site/2026/04/BRIANNA-WEB-BANNER-scaled.webp", mobile: "/senso-demo/img/site/2026/04/BRIANNA-MOB-BANNER-scaled.webp", href: "/product-category/belts/", alt: "Brianna belt" },
  { desktop: "/senso-demo/img/site/2026/09/DARYL-BOTTLE-WEB-scaled.webp", mobile: "/senso-demo/img/site/2026/09/DARYL-BOTTLE-MOB-scaled.webp", href: productUrl("daryl-ii-bottle-tote-handbag"), alt: "Daryl II tote" },
];

const newArrivals = getProducts([
  "xila-i-ebony-heel", "xila-ii-ebony-heel", "nina-aubergine-heel", "nina-olive-heel", "nina-cocoa-heel",
  "myles-i-ebony-loafer", "myles-ii-chalk-loafer", "myles-iii-toffee-loafer", "elijah-i-ebony-loafer",
  "elijah-ii-cognac-loafer", "elijah-iii-olive-loafer", "elsa-i-ebony-croc-loafer", "elsa-ii-cognac-loafer",
  "elsa-iii-slate-loafer", "viktoria-i-ebony-heel", "viktoria-ii-ebony-heel", "soraya-cocoa-boot", "soraya-ebony-boot",
  "babette-ice-sandal", "babette-cinnamon-sandal", "vrushali-cocoa-patent-heel", "vrushali-cinnamon-patent-heel",
  "vrushali-ebony-patent-heel", "bateau-iv-ebony-boat-shoes", "bateau-v-cocoa-boat-shoe", "casey-ii-poppy-ballet-flat",
  "casey-ii-snow-ballet-flat", "klayrice-ice-mule", "klayrice-ebony-mule", "hudson-i-mahogany-mule", "hudson-ii-cocoa-mule",
  "chelsea-i-cocoa-ballet-flat", "chelsea-ii-poppy-ballet-flat", "chelsea-iii-blossom-ballet-flat",
  "caela-iii-ebony-ballet-flat", "caela-iii-cinnamon-ballet-flat", "charlotta-ebony-boots", "charlotta-cocoa-boots",
]);

const bestSellers = getProducts([
  "maria", "maria-chestnut", "clarissa-ice", "clarissa-3", "clarissa-4", "clarissa-5", "clarissa-6", "clarissa",
  "kenny-chocolate-rubber-thong-sandals", "kenny-clay-rubber-thong-sandals", "kenny-khaki-rubber-thongs",
  "kenny-tomato-thong-sandals", "brynn-3", "brynn-4", "brynn", "astro-i-milk", "astro-i-toffee", "jellie", "jellie-2",
  "enigma-i", "enigma-i-2", "hula-2", "hula-3", "hula", "cooper-ii-2", "cooper-vi-cocoa",
]);

const tileRows: CategoryTile[][] = [
  [
    { title: "NEW ARRIVALS", href: collectionUrl("new-arrivals"), image: "/senso-demo/img/site/2026/06/NEW-ARRIVALS-2.webp" },
    { title: "HEELS", href: collectionUrl("heels"), image: "/senso-demo/img/site/2026/05/HEELS.webp" },
    { title: "BALLET FLATS", href: collectionUrl("ballet-flats"), image: "/senso-demo/img/site/2026/05/BALLET-FLATS.webp" },
  ],
  [
    { title: "BOOTS", href: collectionUrl("boots"), image: "/senso-demo/img/site/2026/05/BOOTS.webp" },
    { title: "ACCESSORIES", href: collectionUrl("accessories"), image: "/senso-demo/img/site/2026/05/ACCESSORIES.webp" },
    // The live tile uses the short permalink (WooCommerce resolves it from the last slug).
    { title: "LOAFERS", href: "/product-category/loafers/", image: "/senso-demo/img/site/2026/05/LOAFERS.webp" },
  ],
];

export default function Home() {
  return (
    <>
      <HomeBannerSlider banners={heroBanners} label="Featured" />
      <HomeProductCarousel
        title="NEW ARRIVALS"
        titleHref={collectionUrl("new-arrivals")}
        subtitle="Discover new season styles"
        products={newArrivals}
        button={{ label: "SHOP NEW IN", href: collectionUrl("new-arrivals") }}
      />
      {tileRows.map((tiles) => (
        <HomeCategoryTiles key={tiles[0].title} tiles={tiles} />
      ))}
      <HomeProductCarousel
        title="BEST SELLERS"
        titleHref={collectionUrl("fall-winter")}
        subtitle="Shop our best-selling styles"
        products={bestSellers}
        button={{ label: "DISCOVER BEST SELLERS", href: collectionUrl("bestsellers") }}
      />
      <HomeBannerSlider banners={featureBanners} label="Accessories" />
    </>
  );
}
