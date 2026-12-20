"use client";

import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/catalog";
import styles from "./ProductRestock.module.css";

type Props = { product: Product; sizeChosen: boolean; onClose: () => void };

/**
 * "Get restock alert" (#subscribe-for-stock): a Foundation dropdown pane that opens beside the
 * product summary, without an overlay. Front-end only, nothing is sent anywhere.
 */
export default function ProductRestockModal({ product, sizeChosen, onClose }: Props) {
  const [sent, setSent] = useState(false);
  const paneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    // Foundation's closeOnClick: a click anywhere outside the pane closes it.
    const onPointer = (event: PointerEvent) => {
      if (paneRef.current && !paneRef.current.contains(event.target as Node)) onClose();
    };
    window.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => document.addEventListener("pointerdown", onPointer));
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [onClose]);

  return (
    <div ref={paneRef} id="subscribe-for-stock" className={styles.pane} role="dialog" aria-label="Get restock alert">
      <div className={styles.inner}>
        <h3>Get restock alert</h3>
        <button type="button" className={styles.close} aria-label="Close modal" onClick={onClose}>
          <span aria-hidden="true">×</span>
        </button>
        {sent ? (
          <p className={styles.thanks}>Thanks! We&apos;ll email you as soon as {product.name} is back in your size.</p>
        ) : (
          <form
            className={styles.form}
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <input type="text" placeholder="Product" value={product.name} readOnly aria-label="Product" />
            <input type="text" placeholder="Select size*" required aria-label="Size" />
            <input type="text" placeholder="Colour" value={product.colour ?? ""} readOnly aria-label="Colour" />
            <input type="email" placeholder="Email address*" required aria-label="Email address" />
            <input type="text" placeholder="First name*" required aria-label="First name" />
            <label className={styles.check}>
              <input type="checkbox" /> Subscribe to our newsletter
            </label>
            {/* Full width while ADD TO CART is disabled, 49% once a size is picked (theme button rules). */}
            <input type="submit" className={`${styles.submit} ${sizeChosen ? "" : styles.submitWide}`} value="notify me" />
          </form>
        )}
      </div>
    </div>
  );
}
