import Link from "next/link";
import { FOOTER_MENUS } from "@/lib/navigation";
import AfterpayInfo from "./AfterpayInfo";
import FooterAccordion from "./FooterAccordion";
import NewsletterForm from "./NewsletterForm";
import { ChevronRightThinIcon, InstagramIcon } from "./SiteIcons";
import SocialLinks from "./SocialLinks";
import styles from "./Footer.module.css";

const Copyright = ({ className }: { className?: string }) => (
  <div className={className}>
    © 2026 Senso
    <p>
      Kim Meller Imports Pty Ltd As Trustee For
      <br />
      The Kim Meller Family Trust ABN 41226714743
    </p>
  </div>
);

/** Everything below the page content that repeats on every page of the original site. */
export default function Footer() {
  return (
    <>
      {/* Brand statement */}
      <section className={styles.blurb}>
        <div className="container">
          <p>
            ESTABLISHED IN THE 80s, SENSO IS A FAMILY-OWNED AUSTRALIAN FOOTWEAR BRAND.
            <br />
            THREE DECADES ON, SENSO IS STILL THE ‘GO-TO’ LABEL FOR THE STYLE CONSCIOUS.
          </p>
        </div>
      </section>

      {/* Instagram feed (third-party Foursixty widget — heading + empty slider only) */}
      <section className={styles.instagram}>
        <div className="container">
          <h2 className={styles.instagramTitle}>Instagram</h2>
        </div>
        <div className={styles.instagramSlider} aria-hidden="true">
          <ChevronRightThinIcon className={styles.instagramArrow} />
        </div>
      </section>

      {/* Afterpay strip */}
      <section className={styles.afterpay}>
        <div className="container">
          <AfterpayInfo />
        </div>
      </section>

      {/* @senso instagram */}
      <section className={styles.handle}>
        <div className="container">
          <h5 className={styles.handleTitle}>
            <InstagramIcon className={styles.handleIcon} />{" "}
            <a href="https://www.instagram.com/senso" target="_blank" rel="noopener noreferrer" className="hover-line">
              @senso instagram
            </a>
          </h5>
        </div>
      </section>

      {/* Newsletter */}
      <section className={styles.newsletter} id="newsletter">
        <div className="container">
          <h5 className={styles.newsletterTitle}>
            For exclusive discounts and launch updates, join SENSO and enjoy 10% off your first order
          </h5>
          <NewsletterForm />
        </div>
      </section>

      <footer className={styles.footer}>
        {/* Desktop columns */}
        <div className={`container ${styles.columns}`}>
          {FOOTER_MENUS.map((menu, index) => (
            <div key={menu.title} className={`${styles.widget} ${styles[`col${index}`]}`}>
              <h5 className={styles.widgetTitle}>{menu.title}</h5>
              <ul className={`${styles.widgetList} ${index === 0 ? styles.saleList : ""}`}>
                {menu.links.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="hover-line">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className={styles.brandCol}>
            <ul className={styles.brandRow}>
              <li>
                <SocialLinks className={styles.social} itemClassName={styles.socialLink} iconClassName={styles.socialIcon} />
              </li>
              <li>
                <Link href="/" className={styles.footerLogo} title="Senso">
                  <img src="/senso-demo/img/site/2018/10/senso-logo.svg" alt="Senso" width={120} height={24} />
                </Link>
              </li>
            </ul>
            <Copyright className={styles.copyright} />
          </div>
        </div>

        {/* Mobile accordions */}
        <div className={`container ${styles.mobile}`}>
          <SocialLinks className={styles.mobileSocial} itemClassName={styles.socialLink} iconClassName={styles.mobileSocialIcon} />
          <FooterAccordion menus={FOOTER_MENUS} />
          <div className={styles.mobileBrand}>
            <Link href="/" className={styles.mobileLogo} title="Senso">
              <img src="/senso-demo/img/site/2018/10/senso-logo.svg" alt="Senso" width={120} height={24} />
            </Link>
            <Copyright className={styles.mobileCopyright} />
          </div>
        </div>
      </footer>
    </>
  );
}
