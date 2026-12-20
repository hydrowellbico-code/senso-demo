"use client";

import { useEffect, useState } from "react";
import { CloseThinIcon } from "./SiteIcons";
import styles from "./Modal.module.css";

const STORAGE_KEY = "senso-country";

const REGIONS = [
  { value: "AU", label: "Australia & New Zealand" },
  { value: "US", label: "The Americas" },
  { value: "GB", label: "United Kingdom" },
  { value: "EUR", label: "Europe" },
  { value: "US-ASIA", label: "Asia" },
  { value: "US-ME", label: "Middle East" },
  { value: "US-AF", label: "Africa" },
];

const alreadyChosen = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
};

const remember = (value: string) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Storage unavailable: the popup will simply show again next visit.
  }
};

/** "SELECT YOUR COUNTRY:" reveal — shown once per browser, a few seconds after the first visit. */
export default function CountryPopup() {
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState("AU");

  useEffect(() => {
    if (alreadyChosen()) return;
    const timer = setTimeout(() => setOpen(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = (value: string) => {
    remember(value);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      remember("AU");
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div className={styles.overlay} onClick={(event) => event.target === event.currentTarget && dismiss("AU")}>
      <div
        id="country-select-modal"
        className={`${styles.reveal} ${styles.country}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="country-select-title"
      >
        <div className={styles.countryInner}>
          <h3 id="country-select-title" className={styles.countryTitle}>
            Select your country:
          </h3>
          <p className={styles.countryText}>
            You can choose to visit your local site, or <br />
            continue to SENSO Australia.
          </p>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              dismiss(region);
            }}
          >
            <label className="sr-only" htmlFor="user_country_option">
              Region
            </label>
            <select
              id="user_country_option"
              className={styles.select}
              value={region}
              onChange={(event) => setRegion(event.target.value)}
            >
              {REGIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <button type="submit" className={styles.go}>
              GO
            </button>
          </form>
        </div>
        <button type="button" className={styles.close} onClick={() => dismiss("AU")}>
          <CloseThinIcon className={styles.closeIcon} />
          <span className="sr-only">Close modal</span>
        </button>
      </div>
    </div>
  );
}
