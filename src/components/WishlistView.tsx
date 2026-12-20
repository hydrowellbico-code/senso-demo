"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { formatPrice, getProducts, productUrl } from "@/lib/catalog";
import bag from "./CartView.module.css";
import styles from "./WishlistView.module.css";

/** YITH WooCommerce Wishlist page: the cart's `.shopping-bag-section` layout with the "traditional" wishlist table. */
export default function WishlistView() {
  // The wishlist lives in localStorage: `ready` is false until it has been read.
  const { wishlist, toggleWishlist, ready } = useCart();
  const products = ready ? getProducts(wishlist) : [];

  return (
    <>
      <div className={`${bag.clearRow} show-for-large`}>
        <hr className={bag.clearLine} />
      </div>
      <section className={bag.section}>
        <div className={bag.row}>
          <div className={bag.column}>
            <div className={bag.heading}>
              <h2>Your Wishlist</h2>
              <p>
                Need help?{" "}
                <strong>
                  <Link href="/contact-senso/" className="link-underline">
                    Chat with support
                  </Link>
                </strong>
              </p>
            </div>
            <hr className={bag.rule} />

            {/* Phones get YITH's "mobile" template: no table head, just the message. */}
            {ready && products.length === 0 && <p className={styles.mobileEmpty}>No products added to the wishlist</p>}
            <table className={`${styles.table} ${products.length === 0 ? styles.tableEmpty : ""}`}>
              <thead>
                <tr>
                  <th className={styles.remove} />
                  <th className={styles.thumbnail} />
                  <th className={styles.name}>Product name</th>
                  <th>Unit price</th>
                  <th>Stock status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {products.length ? (
                  products.map((product) => (
                    <tr key={product.slug}>
                      <td className={styles.remove}>
                        <button
                          type="button"
                          className={styles.removeButton}
                          title="Remove this product"
                          onClick={() => toggleWishlist(product.slug)}
                        >
                          ×
                        </button>
                      </td>
                      <td className={styles.thumbnail}>
                        <Link href={productUrl(product.slug)}>
                          <img src={product.images[0]} alt={product.name} width={300} height={134} />
                        </Link>
                      </td>
                      <td className={styles.name}>
                        <Link href={productUrl(product.slug)}>{product.name}</Link>
                      </td>
                      <td>
                        {product.onSale && product.regularPrice > product.price && <del>{formatPrice(product.regularPrice)}</del>}{" "}
                        {formatPrice(product.price)}
                      </td>
                      <td>{product.inStock ? "In Stock" : "Out of stock"}</td>
                      <td>
                        <Link href={productUrl(product.slug)} className={`button ${styles.addToCart}`}>
                          Select options
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className={styles.empty}>
                      No products added to the wishlist
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <div className={styles.footer} />
          </div>
        </div>
      </section>
    </>
  );
}
