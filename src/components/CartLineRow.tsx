"use client";

import Link from "next/link";
import { useCart, type CartLine } from "./CartProvider";
import Dropkick from "./Dropkick";
import { AFTERPAY_BADGE_BG, AFTERPAY_BADGE_LOCKUP } from "./ProductAfterpayBadge";
import { formatPrice, productUrl } from "@/lib/catalog";
import styles from "./CartView.module.css";

// The theme caps the cart quantity select at 5.
const QUANTITIES = [1, 2, 3, 4, 5].map((quantity) => ({ value: String(quantity), label: String(quantity) }));

/** One `.products-table` row: image, info, colour, size, price (+ heart), QTY dropkick, Remove. */
export default function CartLineRow({ line, onRemove }: { line: CartLine; onRemove: () => void }) {
  const { setQuantity } = useCart();
  const { product } = line;
  const sizeParams = line.size ? `?attribute_pa_size=${line.size}&attribute_pa_available=${line.preorder ? preorderKey(line) : "now"}` : "";
  const href = productUrl(product.slug);
  const sale = product.onSale && product.regularPrice > line.price && line.price > 0;
  const options = line.quantity > 5 ? [...QUANTITIES, { value: String(line.quantity), label: String(line.quantity) }] : QUANTITIES;

  return (
    <tr>
      <td className={styles.prodImg}>
        <Link href={`${href}${sizeParams}`}>
          <img src={product.images[0]} alt={product.name} width={300} height={134} />
        </Link>
      </td>
      <td className={styles.prodInfo}>
        <span>
          <Link href={href}>{product.name}</Link> <br />
          {product.colour ?? ""} <br />
        </span>
      </td>
      <td className={styles.prodColor}>{product.colour ?? ""}</td>
      <td className={styles.prodSize}>Size {line.size}</td>
      <td className={styles.prodPrice}>
        {sale ? (
          <>
            <del aria-hidden="true">
              <span className={styles.amount}>{formatPrice(product.regularPrice)}</span>
            </del>{" "}
            <span className="sr-only">Original price was: {formatPrice(product.regularPrice)}.</span>
            <ins aria-hidden="true">
              <span className={styles.amount}>{formatPrice(line.price)}</span>
            </ins>
            <span className="sr-only">Current price is: {formatPrice(line.price)}.</span>
            {/* <square-placement> (Afterpay messaging), rendered on sale rows only. */}
            <p className={styles.afterpay}>
              <span>or 4 interest-free payments of ${(line.price / 4).toFixed(2)} </span>
              <span className={styles.afterpayLogo}>
                with{" "}
                <a href="https://www.afterpay.com/en-AU/how-it-works" target="_blank" rel="noopener noreferrer" aria-label="Afterpay">
                  <svg width="104" height="36" viewBox="0 0 104 36" aria-hidden="true">
                    <path fill="#b2fce4" d={AFTERPAY_BADGE_BG} />
                    <g>
                      {AFTERPAY_BADGE_LOCKUP.map((d) => (
                        <path key={d.slice(0, 16)} d={d} />
                      ))}
                    </g>
                  </svg>
                </a>{" "}
                <a
                  href="https://www.afterpay.com/en-AU/how-it-works"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.afterpayInfo}
                  aria-label="Learn More about Afterpay"
                >
                  ⓘ
                </a>
              </span>
            </p>
          </>
        ) : (
          <span className={styles.amount}>{formatPrice(line.price)}</span>
        )}{" "}
        {/* The live heart is an inert href="#" link. */}
        <a href="#" className={styles.heart} onClick={(event) => event.preventDefault()} aria-label="Wishlist">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 20.3s-7.8-4.6-9.2-9.6C1.9 7.4 4 4.3 7.2 4.3c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.2 0 5.3 3.1 4.4 6.4-1.4 5-9.2 9.6-9.2 9.6z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            />
          </svg>
        </a>
      </td>
      <td className={styles.prodQuantity}>
        <div className={styles.prodQty}>
          <span>QTY</span>
          <Dropkick
            className={styles.qtySelect}
            label="Quantity"
            options={options}
            value={String(line.quantity)}
            onChange={(value) => setQuantity(line, Number(value))}
          />
        </div>
      </td>
      <td className={styles.prodRemove}>
        <a
          href="#"
          className={styles.remove}
          aria-label="Remove this item"
          onClick={(event) => {
            event.preventDefault();
            onRemove();
          }}
        >
          Remove
        </a>
      </td>
    </tr>
  );
}

/** "11/2026" pre-order label → the live `attribute_pa_available` slug ("11-2026"). */
function preorderKey(line: CartLine) {
  const entry = line.product.sizes.find((size) => size.size === line.size);
  return entry?.preorder ?? "now";
}
