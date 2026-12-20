"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "./CartProvider";
import { CloseThinIcon } from "./SiteIcons";
import styles from "./Modal.module.css";

/** #added-to-cart reveal, opened whenever CartProvider records a new `lastAdded` product. */
export default function AddedToCartModal() {
  const { lastAdded, dismissAdded } = useCart();

  useEffect(() => {
    if (!lastAdded) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && dismissAdded();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lastAdded, dismissAdded]);

  if (!lastAdded) return null;

  return (
    <div className={styles.overlay} onClick={(event) => event.target === event.currentTarget && dismissAdded()}>
      <div id="added-to-cart" className={`${styles.reveal} ${styles.added}`} role="dialog" aria-modal="true" aria-labelledby="added-title">
        <h3 id="added-title" className={styles.addedTitle}>
          {lastAdded.name} was successfully added to your cart.
        </h3>
        <div className={styles.addedButtons}>
          <button type="button" className="button" onClick={dismissAdded}>
            Continue shopping
          </button>
          <Link href="/cart/" className="button" onClick={dismissAdded}>
            View cart &amp; checkout
          </Link>
        </div>
        <button type="button" className={`${styles.close} ${styles.addedClose}`} onClick={dismissAdded}>
          <CloseThinIcon className={styles.closeIcon} />
          <span className="sr-only">Close Accessible Modal</span>
        </button>
      </div>
    </div>
  );
}
