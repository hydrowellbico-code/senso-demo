import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import ProductInfo from "@/components/ProductInfo";
import ProductPrice from "@/components/ProductPrice";
import {
  collectionUrl,
  getCollection,
  getCollectionProducts,
  getProduct,
  getProducts,
  productUrl,
  products,
  type Collection,
  type Product,
} from "@/lib/catalog";
import styles from "./page.module.css";

export const dynamicParams = false;

const byId = [...products].sort((a, b) => a.id - b.id);

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: getProduct(slug)?.name };
}

/**
 * The collection the breadcrumb points to (the theme's primary term): a season/edit filed under
 * "Collections" when there is one, else the one named by the eyebrow, else the first known category.
 */
function primaryCollection(product: Product): Collection | undefined {
  const underCollections = product.categories.map(getCollection).find((c) => c?.parent === "collections");
  if (underCollections) return underCollections;
  const eyebrow = product.eyebrow?.toLowerCase();
  const byEyebrow = eyebrow ? product.categories.map(getCollection).find((c) => c?.title.toLowerCase() === eyebrow) : undefined;
  return byEyebrow ?? product.categories.map(getCollection).find((c): c is Collection => Boolean(c && c.slug !== "new-arrivals"));
}

function breadcrumbs(collection: Collection | undefined) {
  const crumbs: { label: string; href: string }[] = [];
  for (let current = collection; current; ) {
    crumbs.unshift({ label: current.title, href: collectionUrl(current.slug) });
    const parent: string | null = current.parent;
    if (!parent) break;
    const next = getCollection(parent);
    // "Collections" is a WooCommerce parent term that has no listing of its own in the mirror.
    if (!next) crumbs.unshift({ label: parent.charAt(0).toUpperCase() + parent.slice(1).replace(/-/g, " "), href: "/shop/" });
    current = next;
  }
  return crumbs;
}

/**
 * Archived season terms (e.g. "Spring/Summer 21" under "Collections") are not mirrored as listings, yet the
 * theme still names them in the breadcrumb: keep the wording, point the links at the shop.
 */
function eyebrowCrumbs(product: Product) {
  const eyebrow = product.eyebrow;
  if (!eyebrow || !product.categories.includes("collections")) return undefined;
  const slug = eyebrow.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  if (!product.categories.includes(slug) || getCollection(slug)) return undefined;
  return [
    { label: "Collections", href: "/shop/" },
    { label: eyebrow, href: "/shop/" },
  ];
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const collection = primaryCollection(product);
  const crumbs = (collection?.parent !== "collections" && eyebrowCrumbs(product)) || breadcrumbs(collection);

  // Edge arrows are WordPress adjacent-post links (publish order ≈ post id): ← newer, → older.
  const siblings = collection ? getCollectionProducts(collection.slug) : [];
  const index = byId.findIndex((item) => item.slug === product.slug);
  const newer = byId[index + 1];
  const older = byId[index - 1];

  const related = getProducts(product.related).filter((item) => item.slug !== product.slug);
  const alsoLike = (related.length ? related : siblings.filter((item) => item.slug !== product.slug)).slice(0, 4);

  return (
    <>
      <div className={styles.breadcrumbWrap}>
        <nav className={styles.container} aria-label="Breadcrumb">
          <ul className={styles.breadcrumbs}>
            <li>
              <Link href="/">Home</Link>
            </li>
            {crumbs.map((crumb) => (
              <li key={crumb.href + crumb.label}>
                <Link href={crumb.href}>{crumb.label}</Link>
              </li>
            ))}
            <li>{product.name}</li>
          </ul>
        </nav>
      </div>

      <section className={styles.section}>
        <div className={styles.prevNext}>
          {newer ? (
            <Link href={productUrl(newer.slug)} rel="next" aria-label={`Previous product: ${newer.name}`}>
              ←
            </Link>
          ) : (
            <span />
          )}
          {older ? (
            <Link href={productUrl(older.slug)} rel="prev" aria-label={`Next product: ${older.name}`}>
              →
            </Link>
          ) : (
            <span />
          )}
        </div>
        <div className={styles.mobileHeader}>
          {product.eyebrow && <h5>{product.eyebrow}</h5>}
          <h1>{product.name}</h1>
          {product.colour && <h3>{product.colour}</h3>}
          <h4>
            <ProductPrice product={product} />
          </h4>
        </div>
        <div className={styles.row}>
          <div className={styles.galleryColumn}>
            <ProductGallery images={product.images} name={product.name} />
          </div>
          <div className={styles.infoColumn}>
            <ProductInfo product={product} />
          </div>
        </div>
      </section>

      {alsoLike.length > 0 && (
        <section className={styles.alsoLike}>
          <h2 className={styles.alsoLikeTitle}>You may also like</h2>
          <div className={styles.grid}>
            {alsoLike.map((item) => (
              <div key={item.slug} className={styles.gridItem}>
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
