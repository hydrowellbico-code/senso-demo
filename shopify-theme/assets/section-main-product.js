/* Product page: gallery + fullscreen zoom, size picker, add-to-cart guard, wishlist, accordions, modals. */
(() => {
  /* Wishlist: theme.js (SensoTheme.wishlist) toggles [data-wishlist-toggle] and stores handles in
     localStorage "senso-wishlist"; this file only keeps the button label in sync. */
  const WISHLIST_KEY = 'senso-wishlist';
  const wishlistHas = (handle) => {
    if (window.SensoTheme && window.SensoTheme.wishlist) return window.SensoTheme.wishlist.has(handle);
    try {
      const list = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
      return Array.isArray(list) && list.includes(handle);
    } catch (error) {
      return false;
    }
  };

  const openDialog = (dialog) => {
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  };

  const closeDialog = (dialog) => {
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  };

  /* ---------- Gallery ---------- */
  function initGallery(root) {
    const gallery = root.querySelector('[data-gallery]');
    if (!gallery) return;
    const track = gallery.querySelector('[data-gallery-track]');
    const thumbs = [...gallery.querySelectorAll('[data-gallery-goto]')];
    const slides = [...track.children];
    const modal = gallery.querySelector('[data-zoom-modal]');
    const stage = modal.querySelector('[data-zoom-stage]');
    const zoomImage = modal.querySelector('[data-zoom-image]');
    let active = 0;
    let scale = 1;

    const setActive = (index) => {
      active = index;
      thumbs.forEach((thumb, i) => {
        thumb.classList.toggle('is-active', i === index);
        thumb.setAttribute('aria-current', String(i === index));
      });
      slides.forEach((slide, i) => {
        if (i === index) slide.removeAttribute('aria-hidden');
        else slide.setAttribute('aria-hidden', 'true');
        const link = slide.querySelector('a');
        if (link) link.tabIndex = i === index ? 0 : -1;
      });
    };

    thumbs.forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const index = Number(thumb.dataset.galleryGoto);
        setActive(index);
        track.scrollTo({ left: index * track.clientWidth, behavior: 'smooth' });
      });
    });

    track.addEventListener(
      'scroll',
      () => {
        if (!track.clientWidth) return;
        const index = Math.round(track.scrollLeft / track.clientWidth);
        if (index !== active && slides[index]) setActive(index);
      },
      { passive: true }
    );

    const applyScale = () => {
      zoomImage.style.transform = `scale(${scale})`;
      stage.classList.toggle('is-zoomed', scale > 1);
    };

    const pan = (event) => {
      const rect = stage.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      zoomImage.style.transformOrigin = `${x}% ${y}%`;
    };

    let previousOverflow = '';
    const onKey = (event) => {
      if (event.key === 'Escape') closeZoom();
    };

    const openZoom = (src) => {
      zoomImage.src = src;
      scale = 1;
      zoomImage.style.transformOrigin = '50% 50%';
      applyScale();
      modal.hidden = false;
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', onKey);
      modal.querySelector('[data-zoom-close]').focus();
    };

    function closeZoom() {
      modal.hidden = true;
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
    }

    gallery.querySelectorAll('[data-gallery-zoom]').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        openZoom(link.dataset.galleryZoom);
      });
    });

    const fullscreen = gallery.querySelector('[data-gallery-fullscreen]');
    if (fullscreen) {
      fullscreen.addEventListener('click', () => {
        const link = slides[active] && slides[active].querySelector('[data-gallery-zoom]');
        if (link) openZoom(link.dataset.galleryZoom);
      });
    }

    modal.querySelector('[data-zoom-close]').addEventListener('click', closeZoom);
    stage.addEventListener('mousemove', pan);
    stage.addEventListener('click', (event) => {
      pan(event);
      scale = scale > 1 ? 1 : 2.5;
      applyScale();
    });
    stage.addEventListener(
      'wheel',
      (event) => {
        event.preventDefault();
        pan(event);
        scale = Math.min(4, Math.max(1, scale * (event.deltaY < 0 ? 1.15 : 1 / 1.15)));
        applyScale();
      },
      { passive: false }
    );
  }

  /* ---------- Size picker + add to cart guard ---------- */
  function initForm(root) {
    const form = root.querySelector('form[data-product-form]');
    if (!form) return;
    const input = form.querySelector('[data-variant-input]');
    const addButton = form.querySelector('[data-add-to-cart]');
    const tooltip = form.querySelector('[data-size-warning]');
    const sizeButtons = [...form.querySelectorAll('.pdp-sizes__size button')];

    sizeButtons.forEach((button) => {
      button.addEventListener('click', () => {
        if (button.disabled || !button.dataset.variantId) return;
        sizeButtons.forEach((other) => {
          const checked = other === button;
          other.setAttribute('aria-checked', String(checked));
          other.parentElement.classList.toggle('is-checked', checked);
        });
        input.value = button.dataset.variantId;
        addButton.classList.remove('is-disabled');
        addButton.setAttribute('aria-disabled', 'false');
        if (tooltip) tooltip.hidden = true;
        form.dispatchEvent(
          new CustomEvent('senso:variant:change', {
            bubbles: true,
            detail: { variantId: Number(button.dataset.variantId), preorder: button.dataset.preorder === 'true' },
          })
        );
      });
    });

    // Submitting without a size is handled by theme.js: it un-hides [data-size-warning] and sends nothing.
  }

  /* ---------- Wishlist button ---------- */
  function initWishlist(root) {
    const button = root.querySelector('[data-wishlist-toggle]');
    if (!button) return;
    const label = button.querySelector('[data-wishlist-label]');
    const handle = button.dataset.wishlistToggle;
    const render = () => {
      const added = wishlistHas(handle);
      button.setAttribute('aria-pressed', String(added));
      label.textContent = added ? button.dataset.labelAdded : button.dataset.labelAdd;
    };
    document.addEventListener('senso:wishlist:change', () => setTimeout(render, 0));
    render();
  }

  /* ---------- Accordion (one panel open at a time) ---------- */
  function initAccordion(root) {
    const accordion = root.querySelector('[data-pdp-accordion]');
    if (!accordion) return;
    const toggles = [...accordion.querySelectorAll('[data-pdp-accordion-toggle]')];
    toggles.forEach((toggle) => {
      toggle.addEventListener('click', () => {
        const opening = toggle.getAttribute('aria-expanded') !== 'true';
        toggles.forEach((other) => {
          const open = other === toggle && opening;
          other.setAttribute('aria-expanded', String(open));
          other.closest('.pdp-accordion__item').classList.toggle('is-active', open);
          const panel = document.getElementById(other.getAttribute('aria-controls'));
          if (panel) panel.hidden = !open;
        });
      });
    });
  }

  /* ---------- Modals (size chart, restock alert) ---------- */
  function initModals(root) {
    root.querySelectorAll('[data-size-chart-open]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        openDialog(root.querySelector(`[data-size-chart="${trigger.dataset.sizeChartOpen}"]`));
      });
    });

    const restock = root.querySelector('[data-restock-modal]');
    root.querySelectorAll('[data-restock-open]').forEach((trigger) => {
      trigger.addEventListener('click', () => openDialog(restock));
    });
    if (restock && restock.querySelector('[data-restock-posted]')) openDialog(restock);

    root.querySelectorAll('dialog.pdp-modal').forEach((dialog) => {
      dialog.querySelectorAll('[data-modal-close]').forEach((close) => {
        close.addEventListener('click', () => closeDialog(dialog));
      });
      // Click on the backdrop closes the modal.
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
        if (!inside) closeDialog(dialog);
      });
    });
  }

  function init(root) {
    if (root.dataset.pdpReady) return;
    root.dataset.pdpReady = 'true';
    initGallery(root);
    initForm(root);
    initWishlist(root);
    initAccordion(root);
    initModals(root);
  }

  const boot = () => document.querySelectorAll('[data-product-section]').forEach(init);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  document.addEventListener('shopify:section:load', (event) => {
    event.target.querySelectorAll('[data-product-section]').forEach(init);
  });
})();
