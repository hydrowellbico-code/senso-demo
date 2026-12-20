"use client";

import { Children, useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import styles from "./HomeCarousel.module.css";

/** Clones rendered on each side of the track (≥ the largest slidesToShow used). */
const CLONES = 4;
const SPEED_MS = 500;

type Props = {
  children: ReactNode;
  /**
   * Variant class. It sets the layout through CSS custom properties, read back here so the
   * breakpoints live in one place: `--show` (slides per view) and `--center` (centre padding).
   */
  className?: string;
  slideClassName?: string;
  /** Arrow images (theme's custom-prev / custom-next buttons); omitted = no arrows. */
  arrows?: { prev: string; next: string; className?: string };
  dotsClassName?: string;
  label: string;
};

/**
 * Dependency-free stand-in for the theme's slick carousels: infinite, slidesToScroll 1,
 * 500ms slide, mouse/touch swipe. Disabled (static) whenever every slide already fits.
 */
export default function HomeCarousel({ children, className, slideClassName, arrows, dotsClassName, label }: Props) {
  const items = Children.toArray(children);
  const count = items.length;
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState<number | null>(null);
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(false);
  const [dragX, setDragX] = useState(0);
  const busy = useRef(false);
  const drag = useRef<{ x: number; y: number; id: number; horizontal: boolean | null } | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const measure = () => {
      const value = parseFloat(getComputedStyle(element).getPropertyValue("--show"));
      setShow(Number.isFinite(value) && value > 0 ? value : 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const enabled = show !== null && count > show;

  const go = useCallback(
    (target: number) => {
      if (!enabled || busy.current) return;
      busy.current = true;
      setAnimate(true);
      setIndex(target);
      window.setTimeout(() => (busy.current = false), SPEED_MS + 50);
    },
    [enabled],
  );

  const settle = () => {
    busy.current = false;
    if (index >= count || index < 0) {
      setAnimate(false);
      setIndex(((index % count) + count) % count);
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled || busy.current || event.button !== 0) return;
    drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId, horizontal: null };
    suppressClick.current = false;
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (state.horizontal === null && Math.abs(dx) + Math.abs(dy) > 6) {
      state.horizontal = Math.abs(dx) > Math.abs(dy);
      if (state.horizontal) event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (state.horizontal) {
      suppressClick.current = true;
      setAnimate(false);
      setDragX(dx);
    }
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    drag.current = null;
    if (!state || !state.horizontal) return;
    const dx = event.clientX - state.x;
    const width = list.current?.clientWidth ?? 1;
    setDragX(0);
    // slick: touchThreshold 5 → swipe must exceed a fifth of the list width.
    if (Math.abs(dx) > width / 5) go(dx < 0 ? index + 1 : index - 1);
    else setAnimate(true);
  };

  const position = enabled ? index + CLONES : 0;
  const slides = enabled
    ? [
        ...Array.from({ length: CLONES }, (_, i) => ({ node: items[(((count - CLONES + i) % count) + count) % count], key: `pre-${i}`, clone: true })),
        ...items.map((node, i) => ({ node, key: `item-${i}`, clone: false })),
        ...Array.from({ length: CLONES }, (_, i) => ({ node: items[i % count], key: `post-${i}`, clone: true })),
      ]
    : items.map((node, i) => ({ node, key: `item-${i}`, clone: false }));
  const active = ((index % count) + count) % count;

  return (
    <div ref={root} className={`${styles.root} ${className ?? ""}`} aria-roledescription="carousel" aria-label={label}>
      <div
        ref={list}
        className={styles.list}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(event) => {
          if (suppressClick.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
        onDragStart={(event) => event.preventDefault()}
      >
        <div
          className={styles.track}
          style={{
            transform: `translate3d(calc(${-position} * 100% / var(--show) + ${dragX}px), 0, 0)`,
            transition: animate ? `transform ${SPEED_MS}ms ease` : "none",
          }}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget) settle();
          }}
        >
          {slides.map((slide, i) => {
            const visible = enabled ? i >= position && i < position + (show ?? 1) : true;
            return (
              <div
                key={slide.key}
                className={`${styles.slide} ${slideClassName ?? ""}`}
                aria-hidden={slide.clone || !visible || undefined}
                inert={slide.clone || undefined}
              >
                {slide.node}
              </div>
            );
          })}
        </div>
      </div>
      {arrows && enabled && (
        <>
          <button type="button" className={`${styles.arrow} ${styles.prev} ${arrows.className ?? ""}`} onClick={() => go(index - 1)} aria-label="Previous">
            <img src={arrows.prev} alt="" width={25} />
          </button>
          <button type="button" className={`${styles.arrow} ${styles.next} ${arrows.className ?? ""}`} onClick={() => go(index + 1)} aria-label="Next">
            <img src={arrows.next} alt="" width={25} />
          </button>
        </>
      )}
      {dotsClassName && enabled && (
        <ul className={`${styles.dots} ${dotsClassName}`} role="tablist">
          {items.map((_, i) => (
            <li key={i} className={i === active ? styles.dotActive : undefined} role="presentation">
              <button type="button" role="tab" aria-label={`${i + 1} of ${count}`} aria-selected={i === active} onClick={() => go(i)}>
                {i + 1}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
