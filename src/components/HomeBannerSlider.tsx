"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import styles from "./HomeBannerSlider.module.css";

export type Banner = {
  /** Wide artwork used as a background from 640px up. */
  desktop: string;
  /** Portrait artwork shown below 640px. */
  mobile: string;
  href: string;
  alt: string;
};

/** Mirrors the theme's slick config for `.full-width-slider`: fade, autoplay (3s), dots, no arrows. */
const AUTOPLAY_MS = 3000;
const FADE_MS = 500;

export default function HomeBannerSlider({ banners, label }: { banners: Banner[]; label: string }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const count = banners.length;

  const go = useCallback((index: number) => setCurrent(((index % count) + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    const timer = window.setTimeout(() => go(current + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [current, paused, count, go]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    drag.current = { x: event.clientX, y: event.clientY, moved: false };
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    drag.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const width = event.currentTarget.offsetWidth;
    suppressClick.current = Math.abs(dx) > 5;
    // slick's touchThreshold (5): a swipe must cover a fifth of the slider.
    if (Math.abs(dx) > width / 5 && Math.abs(dx) > Math.abs(event.clientY - start.y)) {
      go(dx < 0 ? current + 1 : current - 1);
    }
  };

  return (
    <section className={styles.heading} aria-roledescription="carousel" aria-label={label}>
      <div
        className={styles.stage}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
        onClickCapture={(event) => {
          if (suppressClick.current) {
            event.preventDefault();
            suppressClick.current = false;
          }
        }}
        onDragStart={(event) => event.preventDefault()}
      >
        {banners.map((banner, index) => (
          <Link
            key={banner.desktop}
            href={banner.href}
            className={`${styles.slide} ${index === current ? styles.active : ""}`}
            style={{ backgroundImage: `url(${banner.desktop})`, transitionDuration: `${FADE_MS}ms` }}
            aria-hidden={index !== current}
            tabIndex={index === current ? 0 : -1}
            aria-label={banner.alt}
          >
            <img
              className={styles.mobile}
              src={banner.mobile}
              alt=""
              loading={index === 0 ? "eager" : "lazy"}
              draggable={false}
            />
          </Link>
        ))}
      </div>
      <ul className={styles.dots} role="tablist">
        {banners.map((banner, index) => (
          <li key={banner.desktop} className={index === current ? styles.dotActive : undefined} role="presentation">
            <button
              type="button"
              role="tab"
              aria-label={`${index + 1} of ${count}`}
              aria-selected={index === current}
              onClick={() => go(index)}
            >
              {index + 1}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
