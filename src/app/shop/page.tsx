import type { Metadata } from "next";
import ShopArchive from "@/components/ShopArchive";
import { getCollectionProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "Shop" };

/** WooCommerce shop page — lists the whole women's catalogue ("Shop All"). */
export default function ShopPage() {
  return <ShopArchive title="Shop" products={getCollectionProducts("women")} />;
}
