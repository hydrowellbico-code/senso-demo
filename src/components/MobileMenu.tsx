"use client";

import Link from "next/link";
import { useState } from "react";
import { MOBILE_NAV } from "@/lib/navigation";
import { XmarkIcon } from "./SiteIcons";
import SocialLinks from "./SocialLinks";
import styles from "./MobileMenu.module.css";

type Props = { open: boolean; onClose: () => void };

/** Off-canvas drawer (< 1024px) with first-level "+" accordions, like the theme's .mobile-menu. */
export default function MobileMenu({ open, onClose }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <>
      <div id="mobile-menu" className={`${styles.drawer} ${open ? styles.open : ""}`} aria-hidden={!open} inert={!open}>
        <button type="button" className={styles.close} onClick={onClose}>
          <XmarkIcon className={styles.closeIcon} />
          <span className="sr-only">Close menu</span>
        </button>
        <nav aria-label="Mobile navigation">
          <ul className={styles.list}>
            {MOBILE_NAV.map((item) => {
              const isOpen = expanded === item.label;
              return (
                <li key={item.label} className={styles.item}>
                  <Link href={item.href} className={styles.link} onClick={onClose}>
                    {item.label}
                  </Link>
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        className={styles.toggle}
                        aria-expanded={isOpen}
                        onClick={() => setExpanded(isOpen ? null : item.label)}
                      >
                        <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                        <span className="sr-only">{`${isOpen ? "Collapse" : "Expand"} ${item.label}`}</span>
                      </button>
                      <ul className={`${styles.subMenu} ${isOpen ? styles.subMenuOpen : ""}`}>
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link href={child.href} className={styles.subLink} onClick={onClose}>
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className={styles.footer}>
          <SocialLinks className={styles.social} itemClassName={styles.socialLink} iconClassName={styles.socialIcon} />
          <Link href="/" className={styles.logo} onClick={onClose}>
            <img src="/senso-demo/img/site/2018/10/senso-logo.svg" alt="Senso" width={90} height={18} />
          </Link>
        </div>
      </div>
      <div className={`${styles.overlay} ${open ? styles.overlayOpen : ""}`} onClick={onClose} aria-hidden="true" />
    </>
  );
}
