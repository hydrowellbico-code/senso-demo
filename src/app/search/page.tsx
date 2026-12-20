import type { Metadata } from "next";
import { Suspense } from "react";
import SearchResults from "./SearchResults";

// Static export: the query string is read in the browser (see SearchResults).
export const metadata: Metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchResults />
    </Suspense>
  );
}
