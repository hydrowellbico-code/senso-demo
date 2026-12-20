import type { Metadata } from "next";
import Link from "next/link";
import shared from "@/components/ContentPage.module.css";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: { absolute: "Page not found - Senso" } };

export default function NotFound() {
  return (
    <div className={shared.page}>
      <section className={styles.error}>
        <header>
          <h1 className={styles.title}>404</h1>
          <h5 className={styles.subtitle}>That page can&apos;t be found.</h5>
        </header>
        <div className={styles.actions}>
          <Link className={shared.button} href="/">
            Back to Home
          </Link>
          <Link className={`${shared.button} ${shared.buttonHollow}`} href="/product-category/new-arrivals/">
            Shop new arrivals
          </Link>
        </div>
      </section>
    </div>
  );
}
