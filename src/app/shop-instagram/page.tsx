import type { Metadata } from "next";
import Link from "next/link";
import ContentBreadcrumb, { ContentClearLine } from "@/components/ContentBreadcrumb";
import shared from "@/components/ContentPage.module.css";
import { instagramPosts } from "@/data/pages/instagram";
import { getProducts, productUrl } from "@/lib/catalog";
import styles from "./page.module.css";

export const metadata: Metadata = { title: { absolute: "Shop Instagram - Senso" } };

export default function ShopInstagramPage() {
  const posts = instagramPosts
    .map((post) => ({ ...post, tagged: getProducts(post.products) }))
    .filter((post) => post.tagged.length > 0);

  return (
    <div className={shared.page}>
      <ContentClearLine />
      <div className={shared.row}>
        <ContentBreadcrumb current="Shop Instagram" />
      </div>
      <section className={styles.section}>
        <div className={shared.row}>
          <ul className={styles.grid}>
            {posts.map((post) => {
              const [main] = post.tagged;
              const image = post.image ?? main.hover ?? main.images[0];
              return (
                <li key={`${post.date}-${main.slug}`} className={styles.entry}>
                  <Link href={productUrl(main.slug)} className={styles.tile} aria-label={`${post.caption} — shop ${main.name}`}>
                    <img src={image} alt="" loading="lazy" className={styles.image} />
                    <span className={styles.overlay} aria-hidden="true">
                      <svg viewBox="0 0 24 24" className={styles.icon}>
                        <path
                          fill="currentColor"
                          d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 100 12.4 6.2 6.2 0 000-12.4zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.8a1.4 1.4 0 100 2.9 1.4 1.4 0 000-2.9z"
                        />
                      </svg>
                      <span className={styles.products}>
                        {post.tagged.map((product) => (
                          <span key={product.slug}>
                            {product.name}
                            {product.colour ? ` - ${product.colour}` : ""}
                          </span>
                        ))}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
