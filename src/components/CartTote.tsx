"use client";

import { useCart, TOTE_SLUG } from "./CartProvider";
import { getProduct } from "@/lib/catalog";
import styles from "./CartView.module.css";

/** `.tote-wrapper`: free Senso Tote over $300 AUD — progress, offer, or the "you added a tote" confirmation. */
export default function CartTote({ total, threshold }: { total: number; threshold: number }) {
  const { lines, add } = useCart();
  const tote = getProduct(TOTE_SLUG);
  const inCart = lines.some((line) => line.product.slug === TOTE_SLUG);
  const remaining = Math.max(0, threshold - total);
  const progress = Math.min(100, (total / threshold) * 100);

  if (inCart) {
    return (
      <div className={styles.tote}>
        <p className={styles.toteUnlocked}>
          CONGRATULATIONS! YOU ADDED A SENSO TOTE <img src="/senso-demo/img/site/2026/05/ticgs.svg" alt="" />
        </p>
        <div className={`${styles.toteProgress} ${styles.toteCompleted}`}>
          <div className={styles.toteBar} style={{ width: "100%" }} />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.tote}>
      <p className={styles.toteMessage}>
        {remaining > 0 ? `You're $${remaining.toFixed(2)} away from your free gift` : "Congratulations! You unlocked your free gift"}
      </p>
      <div className={styles.toteProgress}>
        <div className={styles.toteBar} style={{ width: `${progress}%` }} />
      </div>
      <div className={styles.toteBox}>
        <div className={styles.toteImage}>
          <img src="/senso-demo/img/2026/05/imagebag-300x353.webp" alt="" />
        </div>
        <div className={styles.toteContent}>
          <h4>Receive a Senso Tote Bag</h4>
          <p>Free for all orders over $300 AUD</p>
          {tote && (
            <button type="button" className={styles.toteButton} onClick={() => add(tote, "", false, 1, { open: false })}>
              {remaining > 0 ? `+ OR ADD TO CART FOR $${tote.price}` : "ADD TO CART FOR FREE"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
