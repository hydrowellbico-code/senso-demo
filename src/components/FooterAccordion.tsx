"use client";

import Link from "next/link";
import { useState } from "react";
import type { NavLink } from "@/lib/navigation";
import { ChevronDownIcon } from "./SiteIcons";
import styles from "./FooterAccordion.module.css";

type Props = { menus: { title: string; links: NavLink[] }[] };

/** Mobile footer: SALE / SENSO / CUSTOMER CARE collapsible lists (Foundation accordion). */
export default function FooterAccordion({ menus }: Props) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <ul className={styles.accordion}>
      {menus.map((menu) => {
        const isOpen = open === menu.title;
        const id = `footer-${menu.title.toLowerCase().replace(/\s+/g, "-")}`;
        return (
          <li key={menu.title} className={styles.item}>
            <button
              type="button"
              className={styles.title}
              aria-expanded={isOpen}
              aria-controls={id}
              onClick={() => setOpen(isOpen ? null : menu.title)}
            >
              {menu.title}
              <ChevronDownIcon className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`} />
            </button>
            <div id={id} className={styles.content} hidden={!isOpen}>
              <ul className={styles.list}>
                {menu.links.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
