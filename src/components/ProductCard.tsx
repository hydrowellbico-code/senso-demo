"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice, productUrl, type Product } from "@/lib/catalog";
import QuickView from "./QuickView";
import styles from "./ProductCard.module.css";

/** Price markup of the theme's `.product-price-wrap`: sale = struck regular + red current price. */
export function ProductPrice({
  product,
  className,
  currency = true,
}: {
  product: Product;
  className?: string;
  /** The home sliders print the bare amount, without the " AUD" suffix. */
  currency?: boolean;
}) {
  let amount: React.ReactNode;
  let showCurrency = currency;
  if (product.onSale && product.regularPrice > product.price) {
    amount = (
      <>
        <del>{formatPrice(product.regularPrice)}</del> <ins>{formatPrice(product.price)}</ins>
      </>
    );
  } else if (product.priceRange && product.priceRange[0] !== product.priceRange[1]) {
    // The price-by-country AJAX refresh rewrites ranges to "From $min" and drops the currency.
    showCurrency = false;
    amount = `From\u00a0${formatPrice(product.priceRange[0])}`;
  } else {
    amount = formatPrice(product.price);
  }
  return (
    <p className={`${styles.price} ${className ?? ""}`}>
      <span className={styles.amount}>{amount}</span>
      {showCurrency && (
        <>
          {" "}
          <span className={styles.currency}>AUD</span>
        </>
      )}
    </p>
  );
}

type ProductCardProps = {
  product: Product;
  /** Hide the "QUICK VIEW" link (e.g. in tight sliders). */
  quickView?: boolean;
  /**
   * `loop` = WooCommerce archive card (`.woocommerce-LoopProduct-link`); `slider` = the home page
   * `.arrival-prods` card: padded on all sides, 1rem bottom margin, price without currency.
   */
  variant?: "loop" | "slider";
  /** Extra content rendered under the card (wishlist "Remove" link, ...). */
  children?: React.ReactNode;
};

export default function ProductCard({ product, quickView = true, variant = "loop", children }: ProductCardProps) {
  const [open, setOpen] = useState(false);
  const inStockSizes = product.sizes.filter((size) => size.now).map((size) => size.size);

  return (
    <div className={styles.item}>
      <Link href={productUrl(product.slug)} className={`${styles.card} ${variant === "slider" ? styles.slider : ""}`}>
        {product.badge && <div className={styles.badge}>{product.badge}</div>}
        {inStockSizes.length > 0 && (
          <div className={styles.sizesTip} aria-hidden="true">
            {inStockSizes.map((size) => (
              <div key={size}>{size}</div>
            ))}
          </div>
        )}
        <div className={`${styles.thumb} ${product.hover ? styles.hasHover : ""}`}>
          {product.images[0] && <img src={product.images[0]} alt={product.name} loading="lazy" />}
        </div>
        {product.hover && (
          <div className={styles.thumbHover}>
            <img src={product.hover} alt="" loading="lazy" />
          </div>
        )}
        <div className={styles.section}>
          <h5 className={styles.title}>{product.name}</h5>
          <ProductPrice product={product} currency={variant === "loop"} />
        </div>
      </Link>
      {quickView && (
        <a
          href="#"
          className={styles.quickView}
          onClick={(event) => {
            event.preventDefault();
            setOpen(true);
          }}
        >
          Quick View
        </a>
      )}
      {children}
      {open && <QuickView product={product} onClose={() => setOpen(false)} />}
    </div>
  );
}
