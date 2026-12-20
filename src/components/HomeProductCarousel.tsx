import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import HomeCarousel from "@/components/HomeCarousel";
import type { Product } from "@/lib/catalog";
import styles from "./HomeProductCarousel.module.css";

type Props = {
  title: string;
  titleHref: string;
  subtitle: string;
  products: Product[];
  button: { label: string; href: string };
};

/** `.arrivals-section`: heading, 4-up (2-up on mobile) product slider with outside arrows, CTA. */
export default function HomeProductCarousel({ title, titleHref, subtitle, products, button }: Props) {
  return (
    <section className={styles.section}>
      <div className={styles.intro}>
        <Link href={titleHref} className={styles.titleLink}>
          <h2 className={styles.title}>{title}</h2>
        </Link>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>
      <HomeCarousel
        className={styles.carousel}
        slideClassName={styles.slide}
        arrows={{ prev: "/senso-demo/img/site/2025/09/left-arrow.webp", next: "/senso-demo/img/site/2025/09/right-arrow.webp" }}
        label={title}
      >
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} quickView={false} variant="slider" />
        ))}
      </HomeCarousel>
      <div className={styles.cta}>
        <Link href={button.href} className={styles.button}>
          {button.label}
        </Link>
      </div>
    </section>
  );
}
