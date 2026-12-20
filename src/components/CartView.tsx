"use client";

import { paymentDisabled } from "./PortfolioBanner";
import Link from "next/link";
import { useState } from "react";
import { useCart, TOTE_SLUG, TOTE_THRESHOLD, type CartLine } from "./CartProvider";
import CartLineRow from "./CartLineRow";
import CartTote from "./CartTote";
import { formatPrice } from "@/lib/catalog";
import styles from "./CartView.module.css";

/** page-cart.php: `.shopping-bag-section` with the WooCommerce cart table, totals and the free tote block. */
export default function CartView() {
  // The cart lives in localStorage: wait until it is restored before choosing a layout.
  const { lines, total, ready, remove, restore } = useCart();
  // WooCommerce's "“X” removed. Undo?" notice for the last removed line.
  const [removed, setRemoved] = useState<{ line: CartLine; index: number } | null>(null);

  const onRemove = (line: CartLine, index: number) => {
    remove(line);
    setRemoved({ line, index });
  };

  const onUndo = () => {
    if (removed) restore(removed.line, removed.index);
    setRemoved(null);
  };

  const subtotalExTote = lines.reduce((sum, line) => (line.product.slug === TOTE_SLUG ? sum : sum + line.quantity * line.price), 0);

  return (
    <>
      <div className={`${styles.clearRow} show-for-large`}>
        <hr className={styles.clearLine} />
      </div>
      <section className={styles.section}>
        <div className={styles.row}>
          <div className={styles.column}>
            <div className={styles.heading}>
              <h2>Your Shopping Bag</h2>
              <p>
                Need help?{" "}
                <strong>
                  <Link href="/contact-senso/" className="link-underline">
                    Chat with support
                  </Link>
                </strong>
              </p>
            </div>
            <hr className={styles.rule} />

            {!ready ? null : (
              <div className={styles.woocommerce}>
                {removed && (
                  <div className={styles.notice} role="alert">
                    “{removed.line.product.name}” removed.{" "}
                    <button type="button" className={styles.undo} onClick={onUndo}>
                      Undo?
                    </button>
                  </div>
                )}

                {lines.length === 0 ? (
                  <>
                    <div className={styles.emptyMessage} role="status">
                      Your cart is currently empty.
                    </div>
                    <p className={styles.returnToShop}>
                      <Link href="/shop/" className={`button ${styles.button}`}>
                        Return to shop
                      </Link>
                    </p>
                  </>
                ) : (
                  <>
                    <table className={styles.table}>
                      <tbody>
                        {lines.map((line, index) => (
                          <CartLineRow
                            key={`${line.product.slug}-${line.size}-${line.preorder}`}
                            line={line}
                            onRemove={() => onRemove(line, index)}
                          />
                        ))}
                      </tbody>
                    </table>

                    <div className={styles.totals}>
                      <div className={`${styles.shrink} ${styles.backColumn}`}>
                        <Link href="/shop/" className={`button button--small ${styles.button} ${styles.hollow} ${styles.showForMedium}`}>
                          Back to shop
                        </Link>
                      </div>
                      <div className={styles.summary}>
                        <ul className={styles.prices}>
                          <li>
                            <strong>Subtotal</strong>
                            <span>{formatPrice(total)}</span>
                          </li>
                          <li>
                            <strong>TOTAL</strong>
                            <strong>{formatPrice(total)}</strong>
                          </li>
                        </ul>
                        {/* Checkout is outside the scope of this front-end recreation. */}
                        <button type="button" className={`button ${styles.button}`} onClick={paymentDisabled}>
                          proceed to checkout
                        </button>
                      </div>
                      <div className={`${styles.shrink} ${styles.small12}`}>
                        <Link href="/shop/" className={`button button--small ${styles.button} ${styles.hollow} ${styles.hideForMedium}`}>
                          Back to shop
                        </Link>
                      </div>
                    </div>

                    <CartTote total={subtotalExTote} threshold={TOTE_THRESHOLD} />

                    <div className={styles.mobileBack}>
                      <Link href="/shop/" className={`button button--small ${styles.button} ${styles.hollow} ${styles.hideForMedium}`}>
                        Back to shop
                      </Link>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
