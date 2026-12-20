/* Collection / search archive: Dropkick selects (sort + products per view), STYLES widget, mobile FILTER pane. */
(() => {
  const VIEW_KEY = 'senso-archive-view';

  const readView = () => {
    try {
      return localStorage.getItem(VIEW_KEY);
    } catch (error) {
      return null;
    }
  };

  const writeView = (value) => {
    try {
      localStorage.setItem(VIEW_KEY, value);
    } catch (error) {
      /* storage unavailable */
    }
  };

  /* ---------- Dropkick ---------- */
  function initDropkick(dk, onSelect) {
    const toggle = dk.querySelector('[data-dropkick-toggle]');
    const label = dk.querySelector('[data-dropkick-label]');
    const options = [...dk.querySelectorAll('[role="option"]')];

    const setOpen = (open) => {
      dk.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      if (open) {
        const selected = options.find((option) => option.classList.contains('is-selected')) || options[0];
        if (selected) selected.focus();
      }
    };

    const select = (value, silent) => {
      const option = options.find((item) => item.dataset.value === value);
      if (!option) return false;
      options.forEach((item) => {
        const selected = item === option;
        item.classList.toggle('is-selected', selected);
        item.setAttribute('aria-selected', String(selected));
      });
      label.textContent = option.textContent.trim();
      dk.dataset.current = value;
      if (!silent) onSelect(value);
      return true;
    };

    toggle.addEventListener('click', () => setOpen(!dk.classList.contains('is-open')));

    options.forEach((option, index) => {
      option.addEventListener('click', () => {
        setOpen(false);
        toggle.focus();
        if (option.dataset.value !== dk.dataset.current) select(option.dataset.value);
      });
      option.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          const next = options[(index + (event.key === 'ArrowDown' ? 1 : options.length - 1)) % options.length];
          next.focus();
        } else if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          option.click();
        } else if (event.key === 'Escape' || event.key === 'Tab') {
          setOpen(false);
          if (event.key === 'Escape') toggle.focus();
        }
      });
    });

    document.addEventListener('pointerdown', (event) => {
      if (!dk.contains(event.target)) setOpen(false);
    });

    return { select };
  }

  /* ---------- Products per view ---------- */
  function createViewController(section) {
    const grid = section.querySelector('[data-archive-grid]');
    if (!grid) return () => {};
    const pagination = section.querySelector('[data-archive-pagination]');
    const pages = Number(grid.dataset.pages || 1);
    const currentPage = Number(grid.dataset.currentPage || 1);
    let loadedUntil = currentPage;
    let loading = null;

    const items = () => [...grid.querySelectorAll('[data-archive-item]')];

    const fetchPage = (page) => {
      const url = new URL(window.location.href);
      url.searchParams.set('page', page);
      url.searchParams.set('section_id', section.dataset.sectionId);
      return fetch(url.toString())
        .then((response) => response.text())
        .then((text) => {
          const html = new DOMParser().parseFromString(text, 'text/html');
          html.querySelectorAll('[data-archive-item]').forEach((item) => grid.appendChild(document.importNode(item, true)));
        });
    };

    const ensure = async (count) => {
      while (loadedUntil < pages && (count < 0 || items().length < count)) {
        loadedUntil += 1;
        await fetchPage(loadedUntil);
      }
    };

    return (value) => {
      const count = Number(value);
      if (!count) return;
      loading = (loading || Promise.resolve())
        .then(() => ensure(count))
        .catch(() => {})
        .then(() => {
          const all = items();
          all.forEach((item, index) => {
            item.hidden = count > 0 && index >= count;
          });
          if (pagination) pagination.hidden = loadedUntil > currentPage;
          document.dispatchEvent(new CustomEvent('archive:updated', { detail: { section } }));
        });
    };
  }

  function init(section) {
    if (section.dataset.archiveReady) return;
    section.dataset.archiveReady = 'true';

    const applyView = createViewController(section);
    const viewDropkicks = [];

    section.querySelectorAll('[data-dropkick]').forEach((dk) => {
      if (dk.dataset.dropkick === 'sort') {
        initDropkick(dk, (value) => {
          const url = new URL(window.location.href);
          url.searchParams.set('sort_by', value);
          url.searchParams.delete('page');
          window.location.href = url.toString();
        });
      } else {
        const desktop = dk.classList.contains('dk--desktop');
        const controller = initDropkick(dk, (value) => {
          // Only desktop choices are remembered (the mobile menu has its own, shorter list).
          if (desktop) writeView(value);
          viewDropkicks.forEach((other) => other !== controller && other.select(value, true));
          applyView(value);
        });
        viewDropkicks.push(controller);
      }
    });

    // Restore the visitor's last "View" choice, else the section default.
    const stored = readView();
    const initial = stored || section.dataset.viewDefault;
    if (initial) {
      viewDropkicks.forEach((controller) => controller.select(initial, true));
      applyView(initial);
    }

    // Mobile FILTER button opens the sidebar pane.
    const filterToggle = section.querySelector('[data-archive-filter-toggle]');
    const sidebar = section.querySelector('[data-archive-sidebar]');
    if (filterToggle && sidebar) {
      filterToggle.addEventListener('click', () => {
        const open = !sidebar.classList.contains('is-open');
        sidebar.classList.toggle('is-open', open);
        filterToggle.setAttribute('aria-expanded', String(open));
      });
    }

    // STYLES widget title collapses/expands its menu.
    section.querySelectorAll('[data-archive-widget]').forEach((widget) => {
      const button = widget.querySelector('[data-archive-widget-toggle]');
      const menu = widget.querySelector('.archive__menu');
      const sync = () => button.setAttribute('aria-expanded', String(getComputedStyle(menu).display !== 'none'));
      button.addEventListener('click', () => {
        widget.classList.toggle('is-toggled');
        sync();
      });
      sync();
    });
  }

  const boot = () => document.querySelectorAll('[data-archive]').forEach(init);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  document.addEventListener('shopify:section:load', (event) => {
    event.target.querySelectorAll('[data-archive]').forEach(init);
  });
})();
