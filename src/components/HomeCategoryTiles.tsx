import Link from "next/link";
import HomeCarousel from "@/components/HomeCarousel";
import styles from "./HomeCategoryTiles.module.css";

export type CategoryTile = { title: string; href: string; image: string };

/** `.feature_block.cats-cols`: 3 tiles on desktop, centre-mode slider with dots below 1024px. */
export default function HomeCategoryTiles({ tiles }: { tiles: CategoryTile[] }) {
  return (
    <section className={styles.section}>
      <HomeCarousel className={styles.carousel} slideClassName={styles.slide} dotsClassName={styles.dots} label="Shop by category">
        {tiles.map((tile) => (
          <div key={tile.title} className={styles.card}>
            <Link href={tile.href} className={styles.thumb} title={tile.title}>
              <img src={tile.image} alt={tile.title} draggable={false} />
            </Link>
            <div className={styles.body}>
              <h3 className={styles.title}>
                <Link href={tile.href} title={tile.title}>
                  {tile.title}
                </Link>
              </h3>
              <Link href={tile.href} className={styles.more} title="VIEW STYLES">
                VIEW STYLES
              </Link>
            </div>
          </div>
        ))}
      </HomeCarousel>
    </section>
  );
}
