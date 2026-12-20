"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import ShopArchive from "@/components/ShopArchive";
import type { Product } from "@/lib/catalog";

/** Same matching as the server version: every term must appear in name, colour, categories or description. */
const searchProducts = (products: Product[], query: string) => {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return products.filter((product) => {
    const haystack = `${product.name} ${product.colour ?? ""} ${product.categories.join(" ")} ${product.description}`.toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
};

/**
 * WordPress search ordering: whole phrase in the title first, then all terms in the title, then any
 * term in the title, then the rest — newest (highest id) first within each group. Only the first
 * page (24) is listed, like every other archive of the mirror.
 */
function rankResults(query: string, results: Product[]) {
  const phrase = query.toLowerCase();
  const terms = phrase.split(/\s+/).filter(Boolean);
  const rank = ({ name }: Product) => {
    const title = name.toLowerCase();
    if (title.includes(phrase)) return 0;
    if (terms.every((term) => title.includes(term))) return 1;
    return terms.some((term) => title.includes(term)) ? 2 : 3;
  };
  return [...results].sort((a, b) => rank(a) - rank(b) || b.id - a.id).slice(0, 24);
}

export default function SearchResults() {
  const query = (useSearchParams().get("s") ?? "").trim();
  const [products, setProducts] = useState<Product[] | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/search-index.json`)
      .then((response) => response.json())
      .then(setProducts)
      .catch(() => setProducts([]));
  }, []);

  useEffect(() => {
    document.title = `You searched for ${query} - Senso`;
  }, [query]);

  const results = useMemo(() => (products ? rankResults(query, searchProducts(products, query)) : []), [products, query]);

  return (
    <ShopArchive
      key={`${query}-${products ? "ready" : "loading"}`}
      variant="search"
      title={`Search results for “${query}”`}
      products={results}
    />
  );
}
