"use client";

import Link from "next/link";
import { useState } from "react";
import { MEGA_PANELS, type MegaLink, type MegaPanelId } from "@/lib/navigation";
import styles from "./MegaMenu.module.css";

type Props = { active: MegaPanelId | null; onNavigate: () => void };

const firstHoverLink = (id: MegaPanelId) =>
  MEGA_PANELS.find((panel) => panel.id === id)!.columns.flatMap((column) => column.links).find((item) => item.hover)!;

/** Full-width #drop-down-wrapper: link columns + two image tiles that follow the hovered link. */
export default function MegaMenu({ active, onNavigate }: Props) {
  const [hovered, setHovered] = useState<Record<MegaPanelId, MegaLink>>(() => ({
    "shop-by": firstHoverLink("shop-by"),
    accessories: firstHoverLink("accessories"),
    sale: firstHoverLink("sale"),
  }));

  return (
    <div id="drop-down-wrapper" className={`${styles.wrapper} ${active ? styles.visible : ""}`} aria-hidden={!active}>
      {MEGA_PANELS.map((panel) => {
        const current = hovered[panel.id];
        const isActive = active === panel.id;
        return (
          <div key={panel.id} id={panel.id} className={`${styles.panel} ${isActive ? styles.panelActive : ""}`} inert={!isActive}>
            <div className={styles.row}>
              {panel.columns.map((column) => (
                <div key={column.title} className={styles.column}>
                  <h4 className={styles.title}>
                    {column.href ? (
                      <Link href={column.href} className="hover-line" onClick={onNavigate}>
                        {column.title}
                      </Link>
                    ) : (
                      column.title
                    )}
                  </h4>
                  <ul className={styles.links}>
                    {column.links.map((item) => (
                      <li
                        key={item.id}
                        onMouseEnter={item.hover ? () => setHovered((state) => ({ ...state, [panel.id]: item })) : undefined}
                      >
                        <Link href={item.href} className="hover-line" onClick={onNavigate}>
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className={`${styles.tile} ${styles.tileMiddle}`}>
                {current.middle ? (
                  <Link href={current.middle.href} onClick={onNavigate}>
                    <img src={current.middle.src} alt={current.middle.label} width={480} height={440} />
                  </Link>
                ) : null}
              </div>
              <div className={styles.tile}>
                {current.right ? (
                  <Link href={current.right.href} onClick={onNavigate}>
                    <img src={current.right.src} alt={current.right.label} width={480} height={440} />
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
