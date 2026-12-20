import catalog from "@/data/catalog.json";

export type Size = {
  size: string;
  /** In stock for immediate dispatch ("AVAILABLE NOW" row). */
  now: boolean;
  /** Pre-order slug (e.g. "11-2026") when the size can be pre-ordered, else null. */
  preorder: string | null;
};

export type Accordion = { title: string; html: string };

export type Product = {
  slug: string;
  id: number;
  name: string;
  colour: string | null;
  /** Small label above the title on the product page (e.g. "Fall/Winter"). */
  eyebrow: string | null;
  price: number;
  regularPrice: number;
  priceRange: [number, number] | null;
  onSale: boolean;
  badge: string | null;
  /** "Narrow fit- ..." sizing recommendation box. */
  fit: string | null;
  images: string[];
  /** Lifestyle image shown when hovering a product card. */
  hover: string | null;
  sizes: Size[];
  preorderLabels: Record<string, string>;
  inStock: boolean;
  accordions: Accordion[];
  alsoAvailable: { slug: string; label: string }[];
  related: string[];
  categories: string[];
  description: string;
};

export type Collection = {
  slug: string;
  title: string;
  parent: string | null;
  /** Product count on the live site (only the first page is mirrored). */
  total: number;
  seoTitle: string | null;
  description: string | null;
  products: string[];
};

export const products = catalog.products as unknown as Product[];
export const collections = catalog.collections as unknown as Collection[];

const productIndex = new Map(products.map((product) => [product.slug, product]));
const collectionIndex = new Map(collections.map((collection) => [collection.slug, collection]));

export const getProduct = (slug: string) => productIndex.get(slug);
export const getCollection = (slug: string) => collectionIndex.get(slug);

export const getProducts = (slugs: string[]) =>
  slugs.map((slug) => productIndex.get(slug)).filter((product): product is Product => Boolean(product));

export const getCollectionProducts = (slug: string) => getProducts(getCollection(slug)?.products ?? []);

/** Prices are mirrored in AUD, the store's base currency. */
export const formatPrice = (amount: number) => `$${amount.toLocaleString("en-AU")}`;

export const productUrl = (slug: string) => `/products/${slug}/`;

/** Mirrors WooCommerce's nested permalinks, e.g. /product-category/heels/court-heels/. */
export const collectionUrl = (slug: string) => {
  const path: string[] = [];
  for (let current = getCollection(slug); current; current = current.parent ? getCollection(current.parent) : undefined) {
    path.unshift(current.slug);
  }
  return `/product-category/${(path.length ? path : [slug]).join("/")}/`;
};

export const searchProducts = (query: string) => {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return products.filter((product) => {
    const haystack = `${product.name} ${product.colour ?? ""} ${product.categories.join(" ")} ${product.description}`.toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
};
