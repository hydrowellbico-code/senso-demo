"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { formatPrice, productUrl, type Product } from "@/lib/catalog";
import { useCart } from "./CartProvider";
import styles from "./QuickView.module.css";

/** YITH WooCommerce Quick View modal (`#yith-quick-view-modal`). */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

type SizeRow = { key: string; label: string; preorder: boolean; sizes: { size: string; enabled: boolean }[] };

/**
 * One radio list per stock source, like the live modal: a single "Select Size" list when nothing
 * is on pre-order, otherwise "Available now" + one "Pre-order for a <month> delivery" list per batch.
 * Sold-out sizes look the same but ignore clicks (`li.out-of-stock { pointer-events: none }`).
 */
function sizeRows(product: Product): SizeRow[] {
  const batches = [...new Set(product.sizes.map((size) => size.preorder).filter((slug): slug is string => Boolean(slug)))];
  const now = product.sizes.map((size) => ({ size: size.size, enabled: size.now }));
  if (!batches.length) return [{ key: "now", label: "Select Size", preorder: false, sizes: now }];
  return [
    { key: "now", label: "Available now", preorder: false, sizes: now },
    ...batches.map((slug) => {
      const month = MONTHS[Number((product.preorderLabels[slug] ?? slug).split(/[/-]/)[0]) - 1] ?? slug;
      return {
        key: slug,
        label: `Pre-order for a ${month} delivery`,
        preorder: true,
        sizes: product.sizes.map((size) => ({ size: size.size, enabled: size.preorder === slug })),
      };
    }),
  ];
}

export default function QuickView({ product, onClose }: { product: Product; onClose: () => void }) {
  const { add } = useCart();
  const router = useRouter();
  const [selected, setSelected] = useState<{ row: string; size: string } | null>(null);
  const url = productUrl(product.slug);
  const rows = sizeRows(product);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const addToCart = () => {
    // Without a size WooCommerce's AJAX button falls back to the product page.
    if (!selected) {
      router.push(url);
      return;
    }
    const row = rows.find((item) => item.key === selected.row);
    // The live modal stays open after an AJAX add; only the header cart total/count update.
    add(product, selected.size, Boolean(row?.preorder), 1, { open: false });
  };

  const price =
    product.onSale && product.regularPrice > product.price ? (
      <>
        <del>{formatPrice(product.regularPrice)}</del> <ins>{formatPrice(product.price)}</ins>
      </>
    ) : product.priceRange && product.priceRange[0] !== product.priceRange[1] ? (
      `${formatPrice(product.priceRange[0])} – ${formatPrice(product.priceRange[1])}`
    ) : (
      formatPrice(product.price)
    );

  return createPortal(
    <div className={styles.modal} role="dialog" aria-modal="true" aria-label={product.name}>
      <div className={styles.overlay} onClick={onClose} />
      <div className={styles.wrapper}>
        <div className={styles.main}>
          <div className={styles.head}>
            <a
              href="#"
              className={styles.close}
              aria-label="Close"
              onClick={(event) => {
                event.preventDefault();
                onClose();
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </a>
          </div>
          <div className={styles.content}>
            <div className={styles.images}>
              <Link href={url} onClick={onClose}>
                {product.images[0] && <img src={product.images[0]} alt={product.name} />}
              </Link>
            </div>
            <div className={styles.summary}>
              {product.eyebrow && <h5 className={styles.eyebrow}>{product.eyebrow}</h5>}
              <h1 className={styles.name}>
                <Link href={url} onClick={onClose}>
                  {product.name}
                </Link>
              </h1>
              {product.colour && <h3 className={styles.colour}>{product.colour}</h3>}
              <h4 className={styles.price}>{price}</h4>

              <div className={styles.variations}>
                {rows.map((row) => (
                  <div key={row.key} className={`${styles.variation} ${rows.length > 1 ? styles.multi : ""}`}>
                    <h5 className={styles.label}>{row.label}</h5>
                    <ul className={styles.sizes} role="radiogroup" aria-label={row.label}>
                      {row.sizes.map(({ size, enabled }) => {
                        const id = `qv_size_${product.id}_${row.key}_${size}`;
                        return (
                          <li key={size} className={enabled ? undefined : styles.outOfStock}>
                            <input
                              type="radio"
                              name={`qv_size_${product.id}`}
                              id={id}
                              value={size}
                              disabled={!enabled}
                              checked={selected?.row === row.key && selected.size === size}
                              onChange={() => setSelected({ row: row.key, size })}
                            />
                            <label htmlFor={id}>{size}</label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className={`${styles.button} ${selected ? "" : styles.buttonDisabled}`}
                onClick={addToCart}
              >
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
