import { products } from "@/lib/catalog";

// Static export: the search page runs in the browser, so it loads this slim product index
// (no accordion HTML) instead of bundling the whole catalogue.
export const dynamic = "force-static";

export function GET() {
  const index = products.map((product) => ({
    ...product,
    accordions: [],
    description: product.description.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 600),
  }));
  return Response.json(index);
}
