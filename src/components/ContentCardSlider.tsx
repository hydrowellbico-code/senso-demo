"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./ContentCardSlider.module.css";

/**
 * Theme ".cats-slider": three cards per row on desktop (no arrows, drag/scroll to reveal more),
 * a single centred card with peeking neighbours and dots below 1024px.
 */
export default function ContentCardSlider({ children, label }: { children: ReactNode; label: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  const [active, setActive] = useState(0);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const slide = track.firstElementChild as HTMLElement | null;
      if (!slide) return;
      setActive(Math.round(track.scrollLeft / slide.offsetWidth));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (!track || !slide) return;
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2, behavior: "smooth" });
  };

  // Mouse drag like slick's "draggable" (touch devices scroll natively).
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !trackRef.current) return;
    drag.current = { x: event.clientX, left: trackRef.current.scrollLeft, moved: false };
  };
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current || !trackRef.current) return;
    const delta = event.clientX - drag.current.x;
    if (Math.abs(delta) > 4) {
      drag.current.moved = true;
      trackRef.current.classList.add(styles.dragging);
    }
    trackRef.current.scrollLeft = drag.current.left - delta;
  };
  const endDrag = () => {
    trackRef.current?.classList.remove(styles.dragging);
    setTimeout(() => {
      drag.current = null;
    }, 0);
  };

  return (
    <div className={styles.slider} role="region" aria-label={label}>
      <div
        ref={trackRef}
        className={styles.track}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={(event) => {
          if (drag.current?.moved) event.preventDefault();
        }}
      >
        {items.map((item, index) => (
          <div key={index} className={styles.slide}>
            {item}
          </div>
        ))}
      </div>
      {items.length > 1 && (
        <ul className={styles.dots}>
          {items.map((_, index) => (
            <li key={index} className={index === active ? styles.dotActive : undefined}>
              <button type="button" aria-label={`Go to slide ${index + 1}`} onClick={() => goTo(index)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
