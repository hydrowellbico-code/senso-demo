"use client";

import type { Product } from "@/lib/catalog";
import styles from "./ProductSizePicker.module.css";

export type SizeChoice = { size: string; row: string };

type SizeRow = { key: string; label: string; sizes: { size: string; enabled: boolean }[] };

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "11-2026" (label "11/2026") → "November". */
function monthName(slug: string, label: string | undefined) {
  const month = Number((label ?? slug).split(/[/-]/)[0]);
  return MONTHS[month - 1] ?? label ?? slug;
}

/**
 * "AVAILABLE NOW" row plus one "PRE-ORDER FOR A <MONTH> DELIVERY" row per pre-order batch
 * (.variations-alt); a product without pre-orders gets the plain "SELECT SIZE" row (.variation-single).
 */
export function sizeRows(product: Product): SizeRow[] {
  const rows: SizeRow[] = [
    { key: "now", label: "Available now", sizes: product.sizes.map((s) => ({ size: s.size, enabled: s.now })) },
  ];
  const batches = [...new Set(product.sizes.map((s) => s.preorder).filter((slug): slug is string => Boolean(slug)))];
  for (const slug of batches) {
    rows.push({
      key: slug,
      label: `Pre-order for a ${monthName(slug, product.preorderLabels[slug])} delivery`,
      sizes: product.sizes.map((s) => ({ size: s.size, enabled: s.preorder === slug })),
    });
  }
  if (rows.length === 1) rows[0].label = "Select size";
  return rows;
}

type Props = {
  rows: SizeRow[];
  value: SizeChoice | null;
  onChange: (choice: SizeChoice) => void;
  needsSize: boolean;
  onRestock: () => void;
};

export default function ProductSizePicker({ rows, value, onChange, needsSize, onRestock }: Props) {
  return (
    <div className={`${styles.picker} ${rows.length === 1 ? styles.single : ""}`}>
      {rows.map((row, rowIndex) => (
        <div key={row.key} className={styles.row} role="radiogroup" aria-label={row.label}>
          <h5 className={styles.label}>{row.label}</h5>
          <div className={styles.line}>
            <div className={styles.sizesCol}>
              <ul className={styles.sizes}>
                {row.sizes.map(({ size, enabled }) => {
                  const checked = value?.size === size && value.row === row.key;
                  return (
                    <li
                      key={size}
                      className={`${styles.size} ${enabled ? "" : styles.outOfStock} ${checked ? styles.checked : ""} ${size === "one-size" ? styles.wide : ""}`}
                    >
                      <button
                        type="button"
                        role="radio"
                        aria-checked={checked}
                        disabled={!enabled}
                        onClick={() => onChange({ size, row: row.key })}
                      >
                        {size}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {needsSize && (
                <div className={styles.tooltip} role="alert">
                  <h5>Please select a size to continue.</h5>
                </div>
              )}
            </div>
            {rowIndex === rows.length - 1 && (
              <div className={styles.restockCol}>
                <p className={styles.restock}>
                  Don&apos;t have your size? <br />
                  <button type="button" className={styles.restockLink} onClick={onRestock}>
                    Set a restock alert
                  </button>
                </p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
