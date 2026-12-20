"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { useCart } from "./CartProvider";
import ProductAccordion from "./ProductAccordion";
import ProductPrice from "./ProductPrice";
import ProductRestockModal from "./ProductRestockModal";
import ProductSizePicker, { sizeRows, type SizeChoice } from "./ProductSizePicker";
import type { Product } from "@/lib/catalog";
import { AFTERPAY_BADGE_BG, AFTERPAY_BADGE_LOCKUP } from "./ProductAfterpayBadge";
import styles from "./ProductInfo.module.css";

const HEART =
  "m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z";

export default function ProductInfo({ product }: { product: Product }) {
  const { add, wishlist, toggleWishlist } = useCart();
  const [choice, setChoice] = useState<SizeChoice | null>(null);
  const [needsSize, setNeedsSize] = useState(false);
  const [restockOpen, setRestockOpen] = useState(false);
  const closeRestock = useCallback(() => setRestockOpen(false), []);
  const inWishlist = wishlist.includes(product.slug);
  const rows = sizeRows(product);

  const addToCart = () => {
    if (!choice) {
      setNeedsSize(true);
      return;
    }
    add(product, choice.size, choice.row !== "now");
  };

  return (
    <div className={styles.summary}>
      <div className={styles.desktopHeader}>
        {product.eyebrow && <h5 className={styles.eyebrow}>{product.eyebrow}</h5>}
        <h1 className={styles.title}>{product.name}</h1>
        {product.colour && <h3 className={styles.colour}>{product.colour}</h3>}
        <h4 className={styles.price}>
          <ProductPrice product={product} />
        </h4>
      </div>

      {product.badge && (
        <div className={styles.badgeLine}>
          <div className={styles.badge}>{product.badge}</div>
        </div>
      )}

      {product.fit && (
        <div className={styles.fit}>
          <img src="/senso-demo/img/site/2025/07/Group-1000010416.svg" alt="" width={22} height={22} />
          <p>{product.fit}</p>
        </div>
      )}

      <ProductSizePicker
        rows={rows}
        value={choice}
        onChange={(next) => {
          setChoice(next);
          setNeedsSize(false);
        }}
        needsSize={needsSize}
        onRestock={() => setRestockOpen(true)}
      />

      <div className={styles.actions}>
        {restockOpen && <ProductRestockModal product={product} sizeChosen={Boolean(choice)} onClose={closeRestock} />}
        <button
          type="button"
          className={`${styles.addToCart} ${choice ? "" : styles.disabled}`}
          aria-disabled={!choice}
          onClick={addToCart}
        >
          Add to cart
        </button>
        {/* .yith-wcwl-add-to-wishlist: absolutely placed, so the taller "added" state never moves the layout. */}
        <div className={styles.wishlistBox}>
          {inWishlist ? (
            <div className={styles.wishlistAdded}>
              <span className={styles.feedback} role="status">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={HEART} />
                </svg>
                Product added!
              </span>
              <Link href="/wishlist/" className={styles.browse}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
                Browse wishlist
              </Link>
            </div>
          ) : (
            <button type="button" className={styles.wishlist} onClick={() => toggleWishlist(product.slug)}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={HEART} />
              </svg>
              <span>Add to wishlist</span>
            </button>
          )}
        </div>
      </div>

      <div className={styles.pickup}>
        <div className={styles.pickupTop}>
          <img src="/senso-demo/img/site/2025/07/image-11.webp" alt="" width={25} height={25} />
          <span>
            Pickup available at our <Link href="/sydney-boutique/">Paddington Boutique</Link>
          </span>
        </div>
        <div className={styles.pickupSub}>Free – usually ready next business day</div>
      </div>

      <ProductAccordion accordions={product.accordions} alsoAvailable={product.alsoAvailable} />

      <div className={styles.payments}>
        <img className={styles.zip} src="/senso-demo/img/site/theme/images/zip.png" alt="zip" width={82} height={30} />
        {/* <square-placement>: in this column the Afterpay widget renders its badge only. */}
        <p className={styles.afterpay}>
          <a href="https://www.afterpay.com/en-AU/how-it-works" target="_blank" rel="noopener noreferrer" aria-label="Afterpay">
            <svg width="104" height="36" viewBox="0 0 104 36" aria-hidden="true">
              <path fill="#b2fce4" d={AFTERPAY_BADGE_BG} />
              <g>
                {AFTERPAY_BADGE_LOCKUP.map((d) => (
                  <path key={d.slice(0, 16)} d={d} />
                ))}
              </g>
            </svg>
          </a>
        </p>
      </div>
    </div>
  );
}
