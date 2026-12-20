import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShopArchive from "@/components/ShopArchive";
import { collectionUrl, collections, getCollection, getCollectionProducts } from "@/lib/catalog";

export const dynamicParams = false;

/**
 * One static page per collection at its nested WooCommerce permalink, plus the short
 * `/product-category/<slug>/` form for nested ones — WooCommerce resolves a category from its
 * last slug, and the live site links to both (e.g. the home "LOAFERS" tile and "belts" banners).
 */
export function generateStaticParams() {
  return collections.flatMap((collection) => {
    const path = collectionUrl(collection.slug).split("/").filter(Boolean).slice(1);
    return path.length > 1 ? [{ path }, { path: [collection.slug] }] : [{ path }];
  });
}

function resolve(path: string[]) {
  const collection = getCollection(path[path.length - 1] ?? "");
  if (!collection) return undefined;
  const requested = `/product-category/${path.join("/")}/`;
  if (requested !== collectionUrl(collection.slug) && path.length !== 1) return undefined;
  return collection;
}

export async function generateMetadata({ params }: PageProps<"/product-category/[...path]">): Promise<Metadata> {
  const collection = resolve((await params).path);
  if (!collection) return {};
  // The captured Yoast title is the exact live <title>; fall back to the templated name.
  return { title: collection.seoTitle ? { absolute: collection.seoTitle } : collection.title };
}

export default async function CollectionPage({ params }: PageProps<"/product-category/[...path]">) {
  const collection = resolve((await params).path);
  if (!collection) notFound();

  return (
    <ShopArchive
      title={collection.title}
      description={collection.description}
      products={getCollectionProducts(collection.slug)}
    />
  );
}
