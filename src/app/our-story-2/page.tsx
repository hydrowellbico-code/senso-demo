import type { Metadata } from "next";
import Link from "next/link";
import ContentBreadcrumb, { ContentClearLine } from "@/components/ContentBreadcrumb";
import ContentCardSlider from "@/components/ContentCardSlider";
import cards from "@/components/ContentCards.module.css";
import shared from "@/components/ContentPage.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = { title: { absolute: "Our Story | Senso Shoes" } };

const tiles = [
  { title: "SHOP NEW ARRIVALS", href: "/product-category/new-arrivals/", image: "/senso-demo/img/site/2025/02/1_NewArrivals-1.webp" },
  { title: "FIND A STOCKIST", href: "/stockists/", image: "/senso-demo/img/site/2025/02/2_Stockist-1.webp" },
  { title: "WORK WITH US", href: "/careers/", image: "/senso-demo/img/site/2025/02/3_WorkWithUs-1.webp" },
];

function Spacer() {
  return <p aria-hidden="true">&nbsp;</p>;
}

/** The live page closes each story section with an empty row (an image without src + an empty info box). */
function EmptyRow() {
  return (
    <div className={styles.storyRow} aria-hidden="true">
      <div className={styles.col}>&nbsp;</div>
      <div className={styles.col}>
        <div className={styles.infoBox} />
      </div>
    </div>
  );
}

export default function OurStoryPage() {
  return (
    <div className={shared.page}>
      <ContentClearLine />
      <div className={shared.row}>
        <ContentBreadcrumb current="Our Story" />
      </div>

      <section className={styles.story}>
        <div className={styles.storyRow}>
          <div className={styles.col}>
            <img src="/senso-demo/img/site/2024/12/Family.webp" alt="" width={1200} height={969} className={styles.img} />
          </div>
          <div className={styles.col}>
            <div className={styles.infoBox}>
              <h1 className={styles.heading}>OUR STORY</h1>
              <p>
                Established in the 80’s, SENSO is an Australian footwear brand originally founded by husband and wife,
                Scarlett and Kim Meller. Noticing a gap in the market for high-quality yet affordable fashion footwear, the
                pair launched what is now one of Australia’s most sought-after and iconic labels.
              </p>
              <p>
                In 2010, the Meller’s three daughters: Alicia, Imogen and Skye, joined the family business, injecting a
                new, youthful vision and perspective into design, marketing, social media and more – keeping the brand
                fresh and attracting new audiences.
              </p>
              <p>
                Three decades on, SENSO is still the “go-to” label for the style conscious, staying true to its vision to
                deliver shoes – from wardrobe staples to eye-catching silhouettes – with a distinct point of view, an
                edge, and a touch of fun.
              </p>
              <Spacer />
              <Spacer />
            </div>
          </div>
        </div>

        <div className={styles.storyRow}>
          <div className={`${styles.col} ${styles.colEnd}`}>
            <img src="/senso-demo/img/site/2024/12/SEEN-IN-SENSO-1.webp" alt="" width={1200} height={1031} className={styles.img} />
          </div>
          <div className={styles.col}>
            <div className={styles.infoBox}>
              <h1 className={styles.heading}>SEEN IN SENSO</h1>
              <Spacer />
              <p>
                SENSO is a favourite of some of the world’s most influential creators and celebrities, with a buzzing
                digital presence and online community of over 250,000 followers.
              </p>
              <Spacer />
              <p>
                <Link href="/shop-instagram/">SHOP INSTAGRAM</Link>
              </p>
              <Spacer />
            </div>
          </div>
        </div>
        <EmptyRow />
      </section>
      <hr className={styles.rule} />

      <section className={styles.story}>
        <div className={styles.storyRow}>
          <div className={styles.col}>
            <img src="/senso-demo/img/site/2024/12/OUR-BOUTIQUE-1.webp" alt="" width={1200} height={1273} className={styles.img} />
          </div>
          <div className={styles.col}>
            <div className={styles.infoBox}>
              <Spacer />
              <Spacer />
              <h1 className={styles.heading}>OUR BOUTIQUE</h1>
              <Spacer />
              <p>
                In 2023, SENSO opened its first flagship store at The Intersection, in Paddington, Sydney, sitting
                alongside other established Australian designers.
              </p>
              <Spacer />
              <p>
                <Link href="/sydney-boutique/">VISIT US</Link>
              </p>
            </div>
          </div>
        </div>

        <div className={styles.storyRow}>
          <div className={`${styles.col} ${styles.colEnd}`}>
            <img src="/senso-demo/img/site/2025/05/STOCKISTS.webp" alt="" width={1200} height={1031} className={styles.img} />
          </div>
          <div className={styles.col}>
            <div className={styles.infoBox}>
              <h1 className={styles.heading}>OUR STOCKISTS</h1>
              <Spacer />
              <p>
                You can find us stocked in premium boutiques, department stores and select online e-tailers worldwide
                including Farfetch, The Iconic, David Jones, Level and many more.
              </p>
              <Spacer />
              <p>
                <Link href="/stockists/">FIND A STOCKIST</Link>
              </p>
            </div>
          </div>
        </div>
        <EmptyRow />
      </section>
      <hr className={styles.rule} />

      <section className={cards.section}>
        <ContentCardSlider label="Discover Senso">
          {tiles.map((tile) => (
            <div key={tile.title} className={cards.card}>
              <Link href={tile.href} title={tile.title} className={cards.thumb}>
                <div className={cards.faux} style={{ backgroundImage: `url(${tile.image})` }} />
              </Link>
              <div className={cards.cardSection}>
                <h3 className={cards.cardTitle}>
                  <Link href={tile.href} title={tile.title}>
                    {tile.title}
                  </Link>
                </h3>
                {/* The theme prints an empty a.more-link here: just its 2px underline. */}
                <span className={cards.moreLink} aria-hidden="true" />
              </div>
            </div>
          ))}
        </ContentCardSlider>
      </section>

      <section className={shared.band}>
        <div className={shared.row}>
          <Spacer />
          <Spacer />
          <h6>ESTABLISHED IN THE 80s, SENSO IS A FAMILY-OWNED AUSTRALIAN FOOTWEAR BRAND.</h6>
          <h6>THREE DECADES ON, SENSO IS STILL THE ‘GO-TO’ LABEL FOR THE STYLE CONSCIOUS.</h6>
          <Spacer />
          <Spacer />
        </div>
      </section>
    </div>
  );
}
