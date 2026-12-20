"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/catalog";
import { useCart } from "./CartProvider";
import { BagIcon } from "./SiteIcons";
import styles from "./MiniCart.module.css";

/** Header cart link ("$199 (1)" on desktop, bag + count on mobile) with the hover dropdown. */
export default function MiniCart() {
  const { lines, count, total, remove } = useCart();

  return (
    <div className={styles.miniCart}>
      <Link href="/cart/" className={styles.trigger} aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}>
        <span className={styles.bag}>
          <BagIcon className={styles.bagIcon} />
          <span className={styles.bagCount}>{count}</span>
        </span>
        <span className={styles.total}>
          {formatPrice(total)} ({count})
        </span>
      </Link>

      <div className={styles.dropdownWrap}>
        <div className={styles.dropdown}>
          {lines.length ? (
            <>
              <div className={styles.inner}>
                {lines.map((line) => (
                  <div key={`${line.product.slug}-${line.size}-${line.preorder}`} className={styles.row}>
                    <div className={styles.thumb}>
                      <img src={line.product.images[0]} alt={line.product.name} width={50} height={22} loading="lazy" />
                    </div>
                    <div className={styles.qty}>{line.quantity}</div>
                    <div className={styles.info}>
                      {line.product.name}
                      <br />
                      {line.size}
                      <br />
                      <strong>{formatPrice(line.product.price)}</strong>
                      <button type="button" className={styles.del} onClick={() => remove(line)} aria-label={`Remove ${line.product.name}`}>
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/cart/" className="button button--expanded">
                proceed to checkout
              </Link>
            </>
          ) : (
            <>
              <div className={styles.inner}>
                <div className={styles.empty}>No items have been added to your cart</div>
              </div>
              <Link href="/shop/" className="button button--expanded">
                shop now
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
