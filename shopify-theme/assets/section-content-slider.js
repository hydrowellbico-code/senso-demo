/* Theme ".cats-slider": scroll-snap track, mouse drag like slick's "draggable", dots below 1024px. */
(() => {
  function init(slider) {
    if (slider.dataset.sliderReady) return;
    slider.dataset.sliderReady = 'true';
    const track = slider.querySelector('[data-slider-track]');
    const dots = [...slider.querySelectorAll('[data-slider-dot]')];
    if (!track) return;
    let drag = null;

    const setActive = (index) => {
      dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
    };

    track.addEventListener(
      'scroll',
      () => {
        const slide = track.firstElementChild;
        if (!slide || !slide.offsetWidth) return;
        setActive(Math.round(track.scrollLeft / slide.offsetWidth));
      },
      { passive: true }
    );

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const slide = track.children[Number(dot.dataset.sliderDot)];
        if (!slide) return;
        track.scrollTo({
          left: slide.offsetLeft - track.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2,
          behavior: 'smooth',
        });
      });
    });

    track.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'mouse') return;
      drag = { x: event.clientX, left: track.scrollLeft, moved: false };
    });
    track.addEventListener('pointermove', (event) => {
      if (!drag) return;
      const delta = event.clientX - drag.x;
      if (Math.abs(delta) > 4) {
        drag.moved = true;
        track.classList.add('is-dragging');
      }
      track.scrollLeft = drag.left - delta;
    });
    const end = () => {
      track.classList.remove('is-dragging');
      setTimeout(() => {
        drag = null;
      }, 0);
    };
    track.addEventListener('pointerup', end);
    track.addEventListener('pointerleave', end);
    track.addEventListener(
      'click',
      (event) => {
        if (drag && drag.moved) event.preventDefault();
      },
      true
    );
    track.addEventListener('dragstart', (event) => event.preventDefault());
  }

  const boot = () => document.querySelectorAll('[data-card-slider]').forEach(init);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  document.addEventListener('shopify:section:load', (event) => {
    event.target.querySelectorAll('[data-card-slider]').forEach(init);
  });
})();
