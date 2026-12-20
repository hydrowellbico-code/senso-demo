import { formatPrice, type Product } from "@/lib/catalog";
import styles from "./ProductPrice.module.css";

/** WooCommerce price markup: struck-through regular price first, sale price (red) after it. */
export default function ProductPrice({ product }: { product: Product }) {
  if (product.priceRange) {
    const [min, max] = product.priceRange;
    return (
      <span className={styles.price}>
        {formatPrice(min)} – {formatPrice(max)}
      </span>
    );
  }
  if (product.onSale && product.regularPrice > product.price) {
    return (
      <span className={styles.price}>
        <del className={styles.regular}>
          <span className={styles.srOnly}>Original price was: </span>
          {formatPrice(product.regularPrice)}
        </del>
        <ins className={styles.sale}>{formatPrice(product.price)}</ins>
      </span>
    );
  }
  return <span className={styles.price}>{formatPrice(product.price)}</span>;
}
