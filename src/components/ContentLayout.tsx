import type { ReactNode } from "react";
import Link from "next/link";
import ContentBreadcrumb, { ContentClearLine } from "./ContentBreadcrumb";
import styles from "./ContentPage.module.css";

type Props = {
  crumb: string;
  title?: string;
  children: ReactNode;
  sidebar: ReactNode;
  /** Hide breadcrumb + title (logged-out My Account). */
  bare?: boolean;
  mainClassName?: string;
  contentClassName?: string;
  asideClassName?: string;
};

/** WordPress "content-section": 8-column content + 4-column sidebar separated by a hairline. */
export default function ContentLayout({
  crumb,
  title,
  children,
  sidebar,
  bare,
  mainClassName,
  contentClassName,
  asideClassName,
}: Props) {
  return (
    <div className={styles.page}>
      <ContentClearLine />
      <section className={styles.contentSection}>
        <div className={styles.grid}>
          <div className={[styles.main, mainClassName].filter(Boolean).join(" ")}>
            {!bare && <ContentBreadcrumb current={crumb} />}
            <div className={[styles.content, contentClassName].filter(Boolean).join(" ")}>
              {!bare && title && <h2 className={styles.pageTitle}>{title}</h2>}
              {children}
            </div>
          </div>
          <div className={[styles.aside, asideClassName].filter(Boolean).join(" ")}>{sidebar}</div>
        </div>
      </section>
    </div>
  );
}

type LinkItem = { href: string; label: string };

/** Sidebar "links-widget" (Important Links / Account Links). */
export function ContentLinksWidget({ title, links }: { title: string; links: LinkItem[] }) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.widget}>
        <h4 className={styles.widgetTitle}>{title}</h4>
        <ul className={styles.widgetList}>
          {links.map((link) => (
            <li key={link.label}>
              <Link href={link.href} title={link.label} className={styles.linkUnderline}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {/* The theme follows the widget with an empty image block (one line tall). */}
      <div aria-hidden="true">&nbsp;</div>
    </aside>
  );
}

/** Sidebar shared by the policy pages. "Care instructions" was not mirrored, so it points to Shipping & Returns. */
export const importantLinks: LinkItem[] = [
  { href: "/shipping-and-returns/", label: "Shipping & returns" },
  { href: "/shipping-and-returns/", label: "Care instructions" },
  { href: "/terms-and-conditions/", label: "Terms & Conditions" },
  { href: "/privacy-policy/", label: "Privacy Policy" },
];
