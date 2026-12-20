"use client";

import Link from "next/link";
import { useId, useState } from "react";
import ProductSizeChartModal from "./ProductSizeChartModal";
import { getProduct, productUrl, type Accordion } from "@/lib/catalog";
import styles from "./ProductAccordion.module.css";

type Props = {
  accordions: Accordion[];
  alsoAvailable: { slug: string; label: string }[];
};

/** The scraped SIZE GUIDE html embeds the #size_chart reveal; it is rendered by ProductSizeChartModal instead. */
const stripSizeChart = (html: string) => html.replace(/<div id="size_chart"[\s\S]*$/, "");

export default function ProductAccordion({ accordions, alsoAvailable }: Props) {
  const id = useId();
  const variants = alsoAvailable.map((item) => ({ ...item, product: getProduct(item.slug) })).filter((item) => item.product);
  const items = accordions.map((item) => ({ title: item.title, html: stripSizeChart(item.html) }));
  const alsoIndex = variants.length ? items.length : -1;
  const [open, setOpen] = useState<number>(alsoIndex);
  const [sizeChart, setSizeChart] = useState(false);

  const onContentClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const trigger = (event.target as HTMLElement).closest('[data-open="size_chart"]');
    if (trigger) {
      event.preventDefault();
      setSizeChart(true);
    }
  };

  const titles = [...items.map((item) => item.title), ...(variants.length ? ["Also Available In"] : [])];

  return (
    <>
      <ul className={styles.accordion}>
        {titles.map((title, index) => {
          const active = open === index;
          return (
            <li key={index} className={`${styles.item} ${active ? styles.active : ""}`}>
              <button
                type="button"
                className={styles.title}
                aria-expanded={active}
                aria-controls={`${id}-${index}`}
                onClick={() => setOpen(active ? -1 : index)}
              >
                {title}
                <svg className={styles.chevron} viewBox="0 0 10 6" aria-hidden="true">
                  <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>
              {/* Foundation slides the panel open/closed (jQuery slideDown, ~250ms). */}
              <div
                id={`${id}-${index}`}
                className={`${styles.content} ${active ? styles.contentOpen : ""}`}
                inert={!active}
                aria-hidden={!active}
              >
                <div className={styles.clip}>
                  <div className={styles.body}>
                    {index === alsoIndex ? (
                      <div className={styles.variants}>
                        {variants.map((item) => (
                          <Link key={item.slug} href={productUrl(item.slug)} className={styles.variant}>
                            <span className={styles.variantImage}>
                              <img src={item.product!.images[0]} alt="" loading="lazy" />
                            </span>
                            <span>{item.label}</span>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div
                        className={styles.html}
                        onClick={onContentClick}
                        dangerouslySetInnerHTML={{ __html: items[index].html }}
                      />
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      {sizeChart && <ProductSizeChartModal onClose={() => setSizeChart(false)} />}
    </>
  );
}
