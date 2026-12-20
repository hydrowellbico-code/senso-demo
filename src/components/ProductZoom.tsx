"use client";

import { useEffect, useState } from "react";
import styles from "./ProductZoom.module.css";

/** Fullscreen image viewer (#zoom-modal): click to magnify, move the mouse to pan, wheel to zoom. */
export default function ProductZoom({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const [scale, setScale] = useState(1);
  const [origin, setOrigin] = useState("50% 50%");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const pan = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  return (
    <div id="zoom-modal" className={styles.modal} role="dialog" aria-modal="true" aria-label="Fullscreen image">
      <button type="button" className={styles.close} onClick={onClose}>
        <img src="/senso-demo/img/site/theme/images/exit-fullscreen.webp" alt="" />
        <span>Exit Fullscreen</span>
      </button>
      <div
        className={`${styles.zoom} ${scale > 1 ? styles.zoomed : ""}`}
        onMouseMove={pan}
        onClick={(event) => {
          pan(event);
          setScale((current) => (current > 1 ? 1 : 2.5));
        }}
        onWheel={(event) => {
          pan(event);
          setScale((current) => Math.min(4, Math.max(1, current * (event.deltaY < 0 ? 1.15 : 1 / 1.15))));
        }}
      >
        <img src={src} alt={alt} style={{ transform: `scale(${scale})`, transformOrigin: origin }} draggable={false} />
      </div>
    </div>
  );
}
