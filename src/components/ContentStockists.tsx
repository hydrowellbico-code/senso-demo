"use client";

import { useState } from "react";
import { stockistRegions } from "@/data/pages/stockists";
import styles from "./ContentStockists.module.css";

/** Region tabs (dropdown below 1024px) → country/state tabs → two-column stockist list, beside the campaign image. */
export default function ContentStockists() {
  const [regionId, setRegionId] = useState("australia");
  const [groupByRegion, setGroupByRegion] = useState<Record<string, string>>({});
  const region = stockistRegions.find((item) => item.id === regionId) ?? stockistRegions[0];
  const groupId = groupByRegion[region.id] ?? region.groups[0]?.id;
  const group = region.groups.find((item) => item.id === groupId) ?? region.groups[0];
  const hasSubTabs = region.groups.length > 1 || Boolean(region.groups[0]?.label);

  return (
    <div className={styles.container}>
      <ul className={styles.regionTabs} role="tablist">
        {stockistRegions.map((item) => (
          <li key={item.id} className={styles.tab} role="presentation">
            <button
              type="button"
              role="tab"
              aria-selected={item.id === region.id}
              className={item.id === region.id ? styles.tabActive : undefined}
              onClick={() => setRegionId(item.id)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.regionSelect}>
        <label htmlFor="stockist-region" className={styles.srOnly}>
          Region
        </label>
        <select id="stockist-region" value={region.id} onChange={(event) => setRegionId(event.target.value)}>
          {stockistRegions.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.grid}>
        <div className={styles.listCol}>
          <div className={styles.panel} role="tabpanel">
            {hasSubTabs && (
              <ul className={styles.subTabs} role="tablist">
                {region.groups.map((item) => (
                  <li key={item.id} role="presentation">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={item.id === group.id}
                      className={item.id === group.id ? styles.subActive : undefined}
                      onClick={() => setGroupByRegion((current) => ({ ...current, [region.id]: item.id }))}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <ul className={styles.list}>
              {group?.stockists.map((stockist) => (
                <li key={stockist.name}>
                  {stockist.href ? (
                    <a href={stockist.href} target="_blank" rel="noopener noreferrer">
                      {stockist.name}
                    </a>
                  ) : (
                    <span>{stockist.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.imageCol}>
          <div className={styles.image}>
            <img src="/senso-demo/img/site/2026/06/STOCKISTS-IMAGE-AW26.webp" alt="" width={1200} height={1410} />
          </div>
        </div>
      </div>
    </div>
  );
}
