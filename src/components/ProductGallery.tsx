"use client";

import { useRef, useState } from "react";
import ProductZoom from "./ProductZoom";
import styles from "./ProductGallery.module.css";

/** Thumbnail column + main slider (scroll-snap, swipeable on touch) + fullscreen zoom. */
export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const goTo = (index: number) => {
    setActive(index);
    const track = trackRef.current;
    if (track) track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track || !track.clientWidth) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index !== active) setActive(index);
  };

  if (!images.length) return null;

  return (
    <div className={styles.wrapper}>
      <div className={styles.menu}>
        {images.map((src, index) => (
          <div key={src} className={styles.thumb}>
            <button
              type="button"
              className={index === active ? styles.thumbActive : undefined}
              onClick={() => goTo(index)}
              aria-label={`Show image ${index + 1}`}
              aria-current={index === active}
            >
              <img src={src} alt={name} loading="lazy" />
            </button>
          </div>
        ))}
      </div>

      <div className={styles.mainWrap}>
        <div ref={trackRef} className={styles.track} onScroll={onScroll}>
          {images.map((src, index) => (
            <div key={src} className={styles.slide} aria-hidden={index !== active}>
              <a
                href={src}
                onClick={(event) => {
                  event.preventDefault();
                  setZoomSrc(src);
                }}
                tabIndex={index === active ? 0 : -1}
              >
                <img src={src} alt={name} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : undefined} />
              </a>
            </div>
          ))}
        </div>
        <button type="button" className={styles.openZoom} onClick={() => setZoomSrc(images[active])}>
          <img src="/senso-demo/img/site/theme/images/fullscreen.webp" alt="" width={16} height={16} /> VIEW FULLSCREEN
        </button>
      </div>

      {zoomSrc && <ProductZoom src={zoomSrc} alt={name} onClose={() => setZoomSrc(null)} />}
    </div>
  );
}
