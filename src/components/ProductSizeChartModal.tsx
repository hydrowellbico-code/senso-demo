"use client";

import { useEffect } from "react";
import styles from "./ProductModal.module.css";

const CHART: [string, string[]][] = [
  ["SENSO/EUR", ["35", "35.5", "36", "36.5", "37", "37.5", "38", "38.5", "39", "39.5", "40", "40.5", "41", "41.5", "42", "42.5", "43", "43.5", "44"]],
  ["AUS", ["4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"]],
  ["US", ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13", "13.5", "14"]],
  ["UK", ["2", "2.5", "3", "3.5", "4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]],
  ["cm", ["22.8", "23.1", "23.5", "23.8", "24.1", "24.5", "24.8", "25.1", "25.4", "25.7", "26", "26.7", "27.1", "27.5", "27.9", "28.3", "28.7", "29.1", "29.5"]],
];

/** International sizing chart (#size_chart reveal). */
export default function ProductSizeChartModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    // body.is-reveal-open: the page stops scrolling while the overlay scrolls.
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div id="size_chart" className={`${styles.reveal} ${styles.sizeChart}`} role="dialog" aria-modal="true" aria-label="Size Chart">
        <div className={styles.sizeChartHead}>
          <h1>Sizing Chart</h1>
          <p>
            If you are in between sizes we recommend sizing up to the nearest whole size (unless otherwise stated in product
            details)
          </p>
        </div>
        <table className={styles.table}>
          <tbody>
            {CHART.map(([label, values]) => (
              <tr key={label}>
                <td className={styles.label}>{label}</td>
                {values.map((value, index) => (
                  <td key={index}>{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <button type="button" className={styles.close} aria-label="Close modal" onClick={onClose}>
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </div>
  );
}
