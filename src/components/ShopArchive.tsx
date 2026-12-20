"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { collectionUrl, type Product } from "@/lib/catalog";
import Dropkick from "./Dropkick";
import ProductCard from "./ProductCard";
import styles from "./ShopArchive.module.css";

/** "Styles" nav menu widget of the shop sidebar (menu-styles). */
const styleLinks = [
  ["Shop All", "women"],
  ["New Arrivals", "new-arrivals"],
  ["Spring/Summer", "spring-summer"],
  ["Fall/Winter", "fall-winter"],
  ["Boots", "boots"],
  ["Heels", "heels"],
  ["Sandals", "sandals"],
  ["Loafers", "loafers"],
  ["Sneakers", "sneakers"],
  ["Ballet Flats", "ballet-flats"],
  ["Slides & Thongs", "slides-thongs"],
  ["Accessories", "accessories"],
  ["Sale", "sale"],
] as const;

const perPageOptions = [
  { value: "12", label: "12 per page" },
  { value: "24", label: "24 per page" },
  { value: "36", label: "36 per page" },
  { value: "48", label: "48 per page" },
  { value: "64", label: "64 per page" },
  { value: "-1", label: "All" },
] as const;

const orderOptions = [
  { value: "menu_order", label: "Default sorting" },
  { value: "popularity", label: "by popularity" },
  { value: "rating", label: "by average rating" },
  { value: "date", label: "by newness" },
  { value: "price", label: "by price: low to high" },
  { value: "price-desc", label: "by price: high to low" },
] as const;

// The mobile toolbar of the theme (`.toolbar.hide-for-medium`) has its own, shorter option lists.
// Their <option>s have empty values and no form handler on the live site, so picking one only
// changes the displayed label — the listing itself stays as it is.
const mobilePerPageOptions = [
  { value: "6", label: "6 per page" },
  { value: "12", label: "12 per page" },
  { value: "24", label: "24 per page" },
] as const;

const mobileOrderOptions = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
] as const;

type Order = (typeof orderOptions)[number]["value"];

const minPrice = (product: Product) => product.priceRange?.[0] ?? product.price;
const maxPrice = (product: Product) => product.priceRange?.[1] ?? product.price;

function sortProducts(products: Product[], order: Order) {
  switch (order) {
    // WooCommerce: `min_price ASC, product_id ASC` / `max_price DESC, product_id DESC`.
    case "price":
      return [...products].sort((a, b) => minPrice(a) - minPrice(b) || a.id - b.id);
    case "price-desc":
      return [...products].sort((a, b) => maxPrice(b) - maxPrice(a) || b.id - a.id);
    default:
      return products;
  }
}

type ShopArchiveProps = {
  title: string;
  products: Product[];
  /** Term description (HTML) shown under the title. */
  description?: string | null;
  /** Search results use a much smaller heading (`.search-title`). */
  variant?: "category" | "search";
  /** Shown instead of the grid when there is nothing to list. */
  emptyMessage?: string;
};

export default function ShopArchive({
  title,
  products,
  description,
  variant = "category",
  emptyMessage = "No products were found matching your selection.",
}: ShopArchiveProps) {
  const [perPage, setPerPage] = useState<(typeof perPageOptions)[number]["value"]>("24");
  const [order, setOrder] = useState<Order>("menu_order");
  const [mobilePerPage, setMobilePerPage] = useState<(typeof mobilePerPageOptions)[number]["value"]>("6");
  const [mobileOrder, setMobileOrder] = useState<(typeof mobileOrderOptions)[number]["value"]>("newest");
  const [filterOpen, setFilterOpen] = useState(false);
  // The widget starts expanded on desktop and collapsed inside the mobile filter pane.
  const [stylesToggled, setStylesToggled] = useState(false);

  const visible = useMemo(() => {
    const limit = Number(perPage);
    const sorted = sortProducts(products, order);
    return limit > 0 ? sorted.slice(0, limit) : sorted;
  }, [products, order, perPage]);

  return (
    <>
      {/* `.breadcrumb-wrap`: a full-width rule under the header (the breadcrumb itself is hidden). */}
      <div className={styles.breadcrumb}>
        <hr className={styles.line} />
      </div>
      <section className={styles.section}>
        <header className={styles.header}>
          <h1 className={`${styles.title} ${variant === "search" ? styles.searchTitle : ""}`}>{title}</h1>
          {description && <div className={styles.description} dangerouslySetInnerHTML={{ __html: description }} />}
        </header>

        <div className={styles.container}>
          <hr className={styles.line} />
          {/* No match: WooCommerce drops the sidebar and toolbar and prints a bare notice. */}
          {!products.length && (
            <p className={styles.info} role="status">
              {emptyMessage}
            </p>
          )}
          {products.length > 0 && (
            <div className={styles.body}>
              <div className={styles.sidebarColumn}>
                <div className={styles.filterPane}>
                  <a
                    href=""
                    className={styles.toggleFilter}
                    onClick={(event) => {
                      event.preventDefault();
                      setFilterOpen((open) => !open);
                    }}
                  >
                    Filter
                  </a>
                  <aside className={`${styles.sidebar} ${filterOpen ? styles.sidebarOpen : ""}`}>
                    <section className={`${styles.widget} ${stylesToggled ? styles.widgetToggled : ""}`}>
                      <h2
                        className={styles.widgetTitle}
                        role="button"
                        tabIndex={0}
                        onClick={() => setStylesToggled((toggled) => !toggled)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            setStylesToggled((toggled) => !toggled);
                          }
                        }}
                      >
                        Styles
                        <svg className={styles.widgetChevron} viewBox="0 0 10 6" aria-hidden="true">
                          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                        </svg>
                      </h2>
                      <ul className={styles.menu}>
                        {styleLinks.map(([label, slug]) => (
                          <li key={slug}>
                            <Link href={collectionUrl(slug)}>{label}</Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </aside>
                  <div className={styles.mobileToolbar}>
                    <div className={styles.toolbarSelect}>
                      <span>View</span>
                      <Dropkick
                        label="Products per page"
                        className={styles.mobileDk}
                        options={mobilePerPageOptions}
                        value={mobilePerPage}
                        onChange={setMobilePerPage}
                      />
                    </div>
                    <div className={styles.toolbarSelect}>
                      <span>Sort</span>
                      <Dropkick
                        label="Sort"
                        className={styles.mobileDk}
                        options={mobileOrderOptions}
                        value={mobileOrder}
                        onChange={setMobileOrder}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.mainColumn}>
                <div className={styles.toolbar}>
                  <div className={styles.toolbarSelect}>
                    <span>View</span>
                    <Dropkick
                      label="Products per page"
                      options={perPageOptions}
                      value={perPage}
                      onChange={setPerPage}
                    />
                  </div>
                  <div className={styles.toolbarSelect}>
                    <span>Sort</span>
                    <Dropkick label="Sort" options={orderOptions} value={order} onChange={setOrder} />
                  </div>
                </div>
                <hr className={`${styles.line} ${styles.toolbarLine}`} />

                <div className={styles.grid}>
                  {visible.map((product) => (
                    <div key={product.slug} className={styles.column}>
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {/* Bottom toolbar row: holds the (idle) infinite-scroll loader on the live site. */}
          <div className={styles.loader} />
        </div>
      </section>
    </>
  );
}
