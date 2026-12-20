"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./Dropkick.module.css";

export type DropkickOption<T extends string> = { value: T; label: string };

/** The theme styles every <select> with Dropkick.js (`.dk-select`); this mirrors its markup and behaviour. */
export default function Dropkick<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: readonly DropkickOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = options.find((option) => option.value === value) ?? options[0];

  return (
    <div ref={ref} className={`${styles.select} ${open ? styles.open : ""} ${className ?? ""}`}>
      <div
        className={styles.selected}
        role="combobox"
        tabIndex={0}
        aria-label={label}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((state) => !state)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setOpen((state) => !state);
          }
        }}
      >
        {current.label}
        <svg className={styles.chevron} viewBox="0 0 10 6" aria-hidden="true">
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </div>
      <ul className={styles.options} id={id} role="listbox">
        {options.map((option) => (
          <li
            key={option.value}
            role="option"
            aria-selected={option.value === value}
            className={option.value === value ? styles.optionSelected : undefined}
            onClick={() => {
              onChange(option.value);
              setOpen(false);
            }}
          >
            {option.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
