/* =====================================================================
   Senso theme — vanilla JS (no dependencies).
   Public API: window.SensoTheme = { addToCart, refreshCart, openModal, closeModal,
   openQuickView, initVariantRadios, wishlist }
   Events dispatched on document: senso:cart:updated (detail: { cart? }),
   senso:cart:added (detail: { item }), senso:wishlist:change (detail: { handles }).
   ===================================================================== */
(function () {
  'use strict';

  var theme = window.theme || { routes: { root: '/', cart: '/cart' }, settings: {}, strings: {} };
  var rootUrl = (theme.routes.root || '/').replace(/\/$/, '');
  var activeModals = [];
  var lastFocus = null;

  function qs(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function qsa(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      /* storage unavailable (private mode, blocked cookies) */
    }
  }

  function lockScroll() {
    var drawerOpen = qs('[data-mobile-menu].is-open');
    document.body.classList.toggle('no-scroll', activeModals.length > 0 || Boolean(drawerOpen));
  }

  /* -------------------------------------------------------------------
     Modals: any .modal[id] with [data-modal]; [data-modal-open="id"] opens,
     [data-modal-close] closes, Escape closes the top-most one.
     ------------------------------------------------------------------- */
  function openModal(id) {
    var modal = typeof id === 'string' ? document.getElementById(id) : id;
    if (!modal) return null;
    if (activeModals.indexOf(modal) === -1) {
      lastFocus = document.activeElement;
      modal.hidden = false;
      activeModals.push(modal);
    }
    lockScroll();
    var dialog = qs('[role="dialog"]', modal);
    if (dialog) {
      if (!dialog.hasAttribute('tabindex')) dialog.setAttribute('tabindex', '-1');
      dialog.focus({ preventScroll: true });
    }
    modal.dispatchEvent(new CustomEvent('senso:modal:open', { bubbles: true }));
    return modal;
  }

  function closeModal(id) {
    var modal = typeof id === 'string' ? document.getElementById(id) : id;
    if (!modal) modal = activeModals[activeModals.length - 1];
    if (!modal) return;
    modal.hidden = true;
    activeModals = activeModals.filter(function (item) {
      return item !== modal;
    });
    lockScroll();
    modal.dispatchEvent(new CustomEvent('senso:modal:close', { bubbles: true }));
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
  }

  document.addEventListener('click', function (event) {
    var opener = event.target.closest('[data-modal-open]');
    if (opener) {
      event.preventDefault();
      openModal(opener.getAttribute('data-modal-open'));
      return;
    }
    var closer = event.target.closest('[data-modal-close]');
    if (closer) {
      event.preventDefault();
      closeModal(closer.closest('.modal'));
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (activeModals.length) {
      var top = activeModals[activeModals.length - 1];
      if (top.hasAttribute('data-country-popup')) {
        rememberCountry(top, null);
      }
      closeModal(top);
      return;
    }
    closeMobileMenu();
    closeMegaMenu();
  });

  /* -------------------------------------------------------------------
     Header: mega menu (hover, 50ms close delay, image tiles follow the
     hovered link), mobile drawer, drawer accordions.
     ------------------------------------------------------------------- */
  var megaTimer = null;

  function closeMegaMenu() {
    var wrapper = qs('[data-mega-wrapper]');
    if (!wrapper) return;
    wrapper.classList.remove('is-visible');
    wrapper.setAttribute('aria-hidden', 'true');
    qsa('[data-mega-panel]', wrapper).forEach(function (panel) {
      panel.classList.remove('is-active');
      panel.setAttribute('inert', '');
    });
    qsa('[data-mega-trigger] > a[aria-expanded]').forEach(function (link) {
      link.setAttribute('aria-expanded', 'false');
    });
  }

  function openMegaPanel(handle) {
    clearTimeout(megaTimer);
    var wrapper = qs('[data-mega-wrapper]');
    if (!wrapper) return;
    if (!handle) {
      closeMegaMenu();
      return;
    }
    wrapper.classList.add('is-visible');
    wrapper.setAttribute('aria-hidden', 'false');
    qsa('[data-mega-panel]', wrapper).forEach(function (panel) {
      var active = panel.getAttribute('data-mega-panel') === handle;
      panel.classList.toggle('is-active', active);
      if (active) {
        panel.removeAttribute('inert');
        if (!panel.dataset.seeded) {
          panel.dataset.seeded = 'true';
          var first = qs('[data-tile]', panel);
          if (first) showTile(panel, first);
        }
      } else {
        panel.setAttribute('inert', '');
      }
    });
    qsa('[data-mega-trigger]').forEach(function (item) {
      var link = qs('a[aria-expanded]', item);
      if (link) link.setAttribute('aria-expanded', String(item.getAttribute('data-mega-trigger') === handle));
    });
  }

  function tileMarkup(src, href, alt) {
    if (!src) return '';
    var link = document.createElement('a');
    link.href = href || '#';
    var image = document.createElement('img');
    image.src = src;
    image.alt = alt || '';
    image.width = 480;
    image.height = 440;
    link.appendChild(image);
    return link.outerHTML;
  }

  /* Swap the middle + right image tiles of a panel to those of the hovered link. */
  function showTile(panel, item) {
    var middle = qs('[data-tile-middle]', panel);
    var right = qs('[data-tile-right]', panel);
    if (middle) {
      middle.innerHTML = tileMarkup(
        item.getAttribute('data-tile-middle-src'),
        item.getAttribute('data-tile-middle-href'),
        item.getAttribute('data-tile-middle-alt')
      );
    }
    if (right) {
      right.innerHTML = tileMarkup(
        item.getAttribute('data-tile-right-src'),
        item.getAttribute('data-tile-right-href'),
        item.getAttribute('data-tile-right-alt')
      );
    }
  }

  function initHeader(scope) {
    var area = qs('[data-mega-area]', scope);
    if (area && !area.dataset.ready) {
      area.dataset.ready = 'true';
      qsa('[data-mega-trigger]', area).forEach(function (item) {
        var handle = item.getAttribute('data-mega-trigger');
        item.addEventListener('mouseenter', function () {
          openMegaPanel(handle);
        });
        var link = qs('a', item);
        if (link) {
          link.addEventListener('focus', function () {
            openMegaPanel(handle);
          });
        }
      });
      area.addEventListener('mouseleave', function () {
        clearTimeout(megaTimer);
        megaTimer = setTimeout(closeMegaMenu, 50);
      });
      area.addEventListener('mouseenter', function () {
        clearTimeout(megaTimer);
      });
      area.addEventListener('focusout', function (event) {
        if (!area.contains(event.relatedTarget)) closeMegaMenu();
      });
      qsa('[data-mega-panel]', area).forEach(function (panel) {
        qsa('[data-tile]', panel).forEach(function (item) {
          item.addEventListener('mouseenter', function () {
            showTile(panel, item);
          });
        });
      });
    }

    qsa('[data-mobile-sub-toggle]', scope).forEach(function (toggle) {
      if (toggle.dataset.ready) return;
      toggle.dataset.ready = 'true';
      toggle.addEventListener('click', function () {
        var open = toggle.getAttribute('aria-expanded') !== 'true';
        var drawer = toggle.closest('[data-mobile-menu]');
        qsa('[data-mobile-sub-toggle]', drawer).forEach(function (other) {
          if (other === toggle) return;
          other.setAttribute('aria-expanded', 'false');
          var otherSub = document.getElementById(other.getAttribute('aria-controls'));
          if (otherSub) otherSub.classList.remove('is-open');
          var otherSymbol = qs('[data-symbol]', other);
          if (otherSymbol) otherSymbol.textContent = '+';
        });
        toggle.setAttribute('aria-expanded', String(open));
        var sub = document.getElementById(toggle.getAttribute('aria-controls'));
        if (sub) sub.classList.toggle('is-open', open);
        var symbol = qs('[data-symbol]', toggle);
        if (symbol) symbol.textContent = open ? '−' : '+';
      });
    });
  }

  function openMobileMenu() {
    var drawer = qs('[data-mobile-menu]');
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.removeAttribute('inert');
    drawer.setAttribute('aria-hidden', 'false');
    var overlay = qs('.mobile-menu__overlay');
    if (overlay) overlay.classList.add('is-open');
    qsa('[data-mobile-menu-open]').forEach(function (button) {
      button.setAttribute('aria-expanded', 'true');
    });
    lockScroll();
    var close = qs('[data-mobile-menu-close]', drawer);
    if (close) close.focus({ preventScroll: true });
  }

  function closeMobileMenu() {
    var drawer = qs('[data-mobile-menu]');
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('inert', '');
    drawer.setAttribute('aria-hidden', 'true');
    var overlay = qs('.mobile-menu__overlay');
    if (overlay) overlay.classList.remove('is-open');
    qsa('[data-mobile-menu-open]').forEach(function (button) {
      button.setAttribute('aria-expanded', 'false');
    });
    lockScroll();
  }

  document.addEventListener('click', function (event) {
    if (event.target.closest('[data-mobile-menu-open]')) {
      openMobileMenu();
    } else if (event.target.closest('[data-mobile-menu-close]')) {
      closeMobileMenu();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth >= 1024) closeMobileMenu();
  });

  /* -------------------------------------------------------------------
     Footer accordions (one open at a time)
     ------------------------------------------------------------------- */
  function initAccordions(scope) {
    qsa('[data-accordion-toggle]', scope).forEach(function (toggle) {
      if (toggle.dataset.ready) return;
      toggle.dataset.ready = 'true';
      toggle.addEventListener('click', function () {
        var open = toggle.getAttribute('aria-expanded') !== 'true';
        var group = toggle.closest('ul') || document;
        qsa('[data-accordion-toggle]', group).forEach(function (other) {
          other.setAttribute('aria-expanded', 'false');
          var otherContent = document.getElementById(other.getAttribute('aria-controls'));
          if (otherContent) otherContent.hidden = true;
        });
        toggle.setAttribute('aria-expanded', String(open));
        var content = document.getElementById(toggle.getAttribute('aria-controls'));
        if (content) content.hidden = !open;
      });
    });
  }

  /* -------------------------------------------------------------------
     Cart: mini cart re-render (Section Rendering API), AJAX add, remove.
     ------------------------------------------------------------------- */
  function headerSectionId() {
    var header = qs('[data-header]');
    return header ? header.getAttribute('data-section-id') : null;
  }

  function renderMiniCart(html) {
    if (!html) return;
    var parsed = new DOMParser().parseFromString(html, 'text/html');
    var fresh = qs('[data-mini-cart]', parsed);
    var current = qs('[data-mini-cart]');
    if (fresh && current) current.replaceWith(fresh);
  }

  function refreshCart() {
    var id = headerSectionId();
    if (!id) return Promise.resolve();
    return fetch(rootUrl + '/?sections=' + encodeURIComponent(id), { credentials: 'same-origin' })
      .then(function (response) {
        return response.json();
      })
      .then(function (sections) {
        renderMiniCart(sections[id]);
        document.dispatchEvent(new CustomEvent('senso:cart:updated', { detail: {} }));
      })
      .catch(function () {});
  }

  function showAdded(title) {
    var modal = document.getElementById('AddedToCart');
    if (!modal) return;
    var heading = qs('[data-added-title]', modal);
    if (heading) {
      var template = heading.getAttribute('data-template') || '[title]';
      heading.textContent = template.replace('[title]', title || '');
    }
    openModal(modal);
  }

  /**
   * Adds to cart through /cart/add.js.
   * @param {FormData|Object} data FormData from a product form, or { id, quantity, properties }.
   * @param {Object} [options] { title, silent } — silent skips the "added" modal.
   */
  function addToCart(data, options) {
    options = options || {};
    var id = headerSectionId();
    var body;
    var headers = { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' };
    if (data instanceof FormData) {
      if (id) {
        data.append('sections', id);
        data.append('sections_url', window.location.pathname);
      }
      body = data;
    } else {
      var payload = { items: [{ id: data.id, quantity: data.quantity || 1, properties: data.properties || {} }] };
      if (id) {
        payload.sections = id;
        payload.sections_url = window.location.pathname;
      }
      body = JSON.stringify(payload);
      headers['Content-Type'] = 'application/json';
    }
    return fetch((theme.routes.cartAdd || '/cart/add') + '.js', {
      method: 'POST',
      credentials: 'same-origin',
      headers: headers,
      body: body
    })
      .then(function (response) {
        return response.json().then(function (json) {
          if (!response.ok || json.status) {
            var error = new Error(json.description || json.message || theme.strings.addError);
            error.response = json;
            throw error;
          }
          return json;
        });
      })
      .then(function (json) {
        var item = json.items ? json.items[0] : json;
        if (json.sections && id) renderMiniCart(json.sections[id]);
        else refreshCart();
        document.dispatchEvent(new CustomEvent('senso:cart:added', { detail: { item: item } }));
        document.dispatchEvent(new CustomEvent('senso:cart:updated', { detail: {} }));
        if (!options.silent) showAdded(options.title || (item && item.product_title));
        return json;
      });
  }

  function removeLine(key) {
    var id = headerSectionId();
    var miniCart = qs('[data-mini-cart]');
    if (miniCart) miniCart.classList.add('is-loading');
    return fetch((theme.routes.cartChange || '/cart/change') + '.js', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ id: key, quantity: 0, sections: id, sections_url: window.location.pathname })
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (cart) {
        if (cart.sections && id) renderMiniCart(cart.sections[id]);
        document.dispatchEvent(new CustomEvent('senso:cart:updated', { detail: { cart: cart } }));
      })
      .catch(function () {
        window.location.href = theme.routes.cart;
      });
  }

  document.addEventListener('click', function (event) {
    var remove = event.target.closest('[data-cart-remove]');
    if (!remove) return;
    event.preventDefault();
    removeLine(remove.getAttribute('data-cart-remove'));
  });

  /* Product forms: any form[data-product-form] (and every /cart/add form when AJAX cart is on). */
  function isProductForm(form) {
    if (!form || form.tagName !== 'FORM') return false;
    if (form.hasAttribute('data-product-form')) return true;
    var action = form.getAttribute('action') || '';
    return theme.settings.cartAjax !== false && /\/cart\/add(\?|$)/.test(action);
  }

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!isProductForm(form)) return;
    if (theme.settings.cartAjax === false && !form.hasAttribute('data-product-form')) return;
    event.preventDefault();

    var idInput = form.querySelector('[name="id"]');
    if (!idInput || !idInput.value) {
      var warning = qs('[data-size-warning]', form);
      if (warning) warning.hidden = false;
      return;
    }

    var button = form.querySelector('[type="submit"]');
    var label = button ? button.innerHTML : '';
    if (button) {
      button.disabled = true;
      button.setAttribute('aria-busy', 'true');
    }
    var errorBox = qs('[data-form-error]', form);
    if (errorBox) errorBox.hidden = true;

    var quickView = form.closest('#QuickView');
    addToCart(new FormData(form), { title: form.getAttribute('data-product-title') })
      .then(function () {
        if (quickView) closeModal(quickView);
      })
      .catch(function (error) {
        if (errorBox) {
          errorBox.textContent = error.message;
          errorBox.hidden = false;
        } else {
          window.alert(error.message);
        }
      })
      .then(function () {
        if (button) {
          button.disabled = false;
          button.removeAttribute('aria-busy');
          button.innerHTML = label;
        }
      });
  });

  /* -------------------------------------------------------------------
     Size radios (quick view; reusable on the product page).
     Each radio: data-variant-now, data-variant-preorder, data-preorder-month.
     The form needs [data-variant-input] (hidden name="id"), optional
     [data-add-button], [data-size-warning], [data-preorder-note data-template="… [month] …"].
     ------------------------------------------------------------------- */
  function initVariantRadios(form) {
    if (!form || form.dataset.radiosReady) return;
    form.dataset.radiosReady = 'true';
    var input = qs('[data-variant-input]', form);
    var button = qs('[data-add-button]', form);
    var warning = qs('[data-size-warning]', form);
    var note = qs('[data-preorder-note]', form);

    qsa('input[type="radio"][data-variant-now], input[type="radio"][data-variant-preorder]', form).forEach(function (radio) {
      radio.addEventListener('change', function () {
        var now = radio.getAttribute('data-variant-now');
        var preorder = radio.getAttribute('data-variant-preorder');
        var useNow = Boolean(now);
        if (input) input.value = now || preorder || '';
        if (button) button.classList.toggle('is-disabled', !input || !input.value);
        if (warning) warning.hidden = true;
        if (note) {
          if (!useNow && preorder) {
            var month = radio.getAttribute('data-preorder-month') || note.getAttribute('data-coming-soon') || '';
            note.textContent = (note.getAttribute('data-template') || '[month]').replace('[month]', month);
            note.hidden = false;
          } else {
            note.hidden = true;
          }
        }
        form.dispatchEvent(new CustomEvent('senso:variant:change', {
          bubbles: true,
          detail: { variantId: input ? input.value : null, preorder: !useNow }
        }));
      });
    });
  }

  /* -------------------------------------------------------------------
     Quick view
     ------------------------------------------------------------------- */
  function openQuickView(handle, url) {
    var modal = document.getElementById('QuickView');
    if (!modal) {
      window.location.href = url || rootUrl + '/products/' + handle;
      return;
    }
    var body = qs('[data-quick-view-body]', modal);
    var loading = '<p class="quick-view__loading">' + (theme.strings.loading || '…') + '</p>';
    body.innerHTML = loading;
    openModal(modal);
    fetch(rootUrl + '/products/' + encodeURIComponent(handle) + '?view=quick-view', { credentials: 'same-origin' })
      .then(function (response) {
        if (!response.ok) throw new Error(response.statusText);
        return response.text();
      })
      .then(function (html) {
        body.innerHTML = html;
        initVariantRadios(qs('[data-product-form]', body));
      })
      .catch(function () {
        window.location.href = url || rootUrl + '/products/' + handle;
      });
  }

  document.addEventListener('click', function (event) {
    var trigger = event.target.closest('[data-quick-view]');
    if (!trigger) return;
    event.preventDefault();
    openQuickView(trigger.getAttribute('data-quick-view'), trigger.getAttribute('href'));
  });

  /* -------------------------------------------------------------------
     Carousel (slick stand-in): infinite, slidesToScroll 1, 500ms slide,
     arrows, optional dots, mouse/touch swipe. Static when every slide fits.
     Layout via CSS custom properties --show / --center on [data-carousel].
     ------------------------------------------------------------------- */
  var CLONES = 4;
  var SPEED = 500;

  function Carousel(root) {
    this.root = root;
    this.list = qs('[data-carousel-list]', root);
    this.track = qs('[data-carousel-track]', root);
    this.slides = qsa('[data-carousel-slide]', this.track);
    this.count = this.slides.length;
    this.prev = qs('[data-carousel-prev]', root);
    this.next = qs('[data-carousel-next]', root);
    this.dots = qs('[data-carousel-dots-list]', root);
    this.index = 0;
    this.show = null;
    this.enabled = false;
    this.busy = false;
    this.drag = null;
    this.suppressClick = false;
    this.bind();
    this.measure();
  }

  Carousel.prototype.measure = function () {
    var value = parseFloat(getComputedStyle(this.root).getPropertyValue('--show'));
    var show = isFinite(value) && value > 0 ? value : 1;
    if (show === this.show) return;
    this.show = show;
    this.build();
  };

  Carousel.prototype.build = function () {
    var self = this;
    qsa('.is-clone', this.track).forEach(function (clone) {
      clone.remove();
    });
    this.enabled = this.count > this.show;
    this.index = 0;
    if (this.enabled) {
      var count = this.count;
      var before = document.createDocumentFragment();
      for (var i = 0; i < CLONES; i += 1) {
        before.appendChild(this.makeClone(this.slides[(((count - CLONES + i) % count) + count) % count]));
      }
      this.track.insertBefore(before, this.track.firstChild);
      for (var j = 0; j < CLONES; j += 1) {
        this.track.appendChild(this.makeClone(this.slides[j % count]));
      }
    }
    if (this.prev) this.prev.hidden = !this.enabled;
    if (this.next) this.next.hidden = !this.enabled;
    if (this.dots) {
      this.dots.innerHTML = '';
      this.dots.hidden = !this.enabled;
      if (this.enabled) {
        this.slides.forEach(function (slide, index) {
          var li = document.createElement('li');
          li.setAttribute('role', 'presentation');
          var button = document.createElement('button');
          button.type = 'button';
          button.setAttribute('role', 'tab');
          button.setAttribute('aria-label', index + 1 + ' / ' + self.count);
          button.textContent = String(index + 1);
          button.addEventListener('click', function () {
            self.go(index);
          });
          li.appendChild(button);
          self.dots.appendChild(li);
        });
      }
    }
    this.position(false, 0);
  };

  Carousel.prototype.makeClone = function (slide) {
    var clone = slide.cloneNode(true);
    clone.classList.add('is-clone');
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('inert', '');
    clone.removeAttribute('data-carousel-slide');
    return clone;
  };

  Carousel.prototype.position = function (animate, dragX) {
    var pos = this.enabled ? this.index + CLONES : 0;
    this.track.style.transition = animate ? 'transform ' + SPEED + 'ms ease' : 'none';
    this.track.style.transform = 'translate3d(calc(' + -pos + ' * 100% / var(--show) + ' + (dragX || 0) + 'px), 0, 0)';
    var active = ((this.index % this.count) + this.count) % this.count;
    var show = this.show;
    this.slides.forEach(function (slide, index) {
      var visible = index >= active && index < active + show;
      slide.setAttribute('aria-hidden', String(!visible));
    });
    if (this.dots) {
      qsa('li', this.dots).forEach(function (li, index) {
        li.classList.toggle('is-active', index === active);
        var button = qs('button', li);
        if (button) button.setAttribute('aria-selected', String(index === active));
      });
    }
  };

  Carousel.prototype.go = function (target) {
    if (!this.enabled || this.busy) return;
    var self = this;
    this.busy = true;
    this.index = target;
    this.position(true, 0);
    setTimeout(function () {
      self.busy = false;
    }, SPEED + 50);
  };

  Carousel.prototype.settle = function () {
    this.busy = false;
    if (this.index >= this.count || this.index < 0) {
      this.index = ((this.index % this.count) + this.count) % this.count;
      this.position(false, 0);
    }
  };

  Carousel.prototype.bind = function () {
    var self = this;
    if (this.prev) {
      this.prev.addEventListener('click', function () {
        self.go(self.index - 1);
      });
    }
    if (this.next) {
      this.next.addEventListener('click', function () {
        self.go(self.index + 1);
      });
    }
    this.track.addEventListener('transitionend', function (event) {
      if (event.target === self.track) self.settle();
    });
    this.list.addEventListener('pointerdown', function (event) {
      if (!self.enabled || self.busy || event.button !== 0) return;
      self.drag = { x: event.clientX, y: event.clientY, id: event.pointerId, horizontal: null };
      self.suppressClick = false;
    });
    this.list.addEventListener('pointermove', function (event) {
      var state = self.drag;
      if (!state || state.id !== event.pointerId) return;
      var dx = event.clientX - state.x;
      var dy = event.clientY - state.y;
      if (state.horizontal === null && Math.abs(dx) + Math.abs(dy) > 6) {
        state.horizontal = Math.abs(dx) > Math.abs(dy);
        if (state.horizontal) self.list.setPointerCapture(event.pointerId);
      }
      if (state.horizontal) {
        self.suppressClick = true;
        self.root.classList.add('is-dragging');
        self.position(false, dx);
      }
    });
    var end = function (event) {
      var state = self.drag;
      self.drag = null;
      self.root.classList.remove('is-dragging');
      if (!state || !state.horizontal) return;
      var dx = event.clientX - state.x;
      var width = self.list.clientWidth || 1;
      if (Math.abs(dx) > width / 5) self.go(dx < 0 ? self.index + 1 : self.index - 1);
      else self.position(true, 0);
    };
    this.list.addEventListener('pointerup', end);
    this.list.addEventListener('pointercancel', end);
    this.list.addEventListener('click', function (event) {
      if (self.suppressClick) {
        event.preventDefault();
        event.stopPropagation();
        self.suppressClick = false;
      }
    }, true);
    this.list.addEventListener('dragstart', function (event) {
      event.preventDefault();
    });
    if ('ResizeObserver' in window) {
      new ResizeObserver(function () {
        self.measure();
      }).observe(this.root);
    } else {
      window.addEventListener('resize', function () {
        self.measure();
      });
    }
  };

  function initCarousels(scope) {
    qsa('[data-carousel]', scope).forEach(function (root) {
      if (root.dataset.ready) return;
      root.dataset.ready = 'true';
      root.carousel = new Carousel(root);
    });
  }

  /* -------------------------------------------------------------------
     Hero slideshow: fade, autoplay (pauses on hover), dots, swipe.
     ------------------------------------------------------------------- */
  function initHeroSlideshows(scope) {
    qsa('[data-hero-slideshow]', scope).forEach(function (root) {
      if (root.dataset.ready) return;
      root.dataset.ready = 'true';
      var slides = qsa('[data-hero-slide]', root);
      var dots = qsa('[data-hero-dot]', root);
      var count = slides.length;
      var delay = parseInt(root.getAttribute('data-autoplay'), 10) || 3000;
      var current = 0;
      var paused = false;
      var timer = null;
      var start = null;
      var suppressClick = false;

      function go(index) {
        current = ((index % count) + count) % count;
        slides.forEach(function (slide, i) {
          var active = i === current;
          slide.classList.toggle('is-active', active);
          if (active) {
            slide.removeAttribute('aria-hidden');
            slide.removeAttribute('tabindex');
          } else {
            slide.setAttribute('aria-hidden', 'true');
            slide.setAttribute('tabindex', '-1');
          }
        });
        dots.forEach(function (dot, i) {
          dot.setAttribute('aria-selected', String(i === current));
          dot.parentElement.classList.toggle('is-active', i === current);
        });
        schedule();
      }

      function schedule() {
        clearTimeout(timer);
        if (paused || count < 2) return;
        timer = setTimeout(function () {
          go(current + 1);
        }, delay);
      }

      var stage = qs('[data-hero-stage]', root);
      stage.addEventListener('mouseenter', function () {
        paused = true;
        clearTimeout(timer);
      });
      stage.addEventListener('mouseleave', function () {
        paused = false;
        schedule();
      });
      stage.addEventListener('pointerdown', function (event) {
        if (event.button !== 0) return;
        start = { x: event.clientX, y: event.clientY };
      });
      stage.addEventListener('pointerup', function (event) {
        if (!start) return;
        var dx = event.clientX - start.x;
        var dy = event.clientY - start.y;
        start = null;
        suppressClick = Math.abs(dx) > 5;
        if (Math.abs(dx) > stage.offsetWidth / 5 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? current + 1 : current - 1);
      });
      stage.addEventListener('click', function (event) {
        if (suppressClick) {
          event.preventDefault();
          suppressClick = false;
        }
      }, true);
      stage.addEventListener('dragstart', function (event) {
        event.preventDefault();
      });
      dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
          go(parseInt(dot.getAttribute('data-hero-dot'), 10));
        });
      });
      root.heroStop = function () {
        clearTimeout(timer);
      };
      schedule();
    });
  }

  /* -------------------------------------------------------------------
     Country popup: once per browser.
     ------------------------------------------------------------------- */
  var COUNTRY_KEY = 'senso-country';

  function rememberCountry(popup, value) {
    var select = qs('select', popup);
    var fallback = select && select.options.length ? select.options[0].value : 'AU';
    storageSet(COUNTRY_KEY, value || fallback);
  }

  function initCountryPopup(scope, force) {
    var popup = qs('[data-country-popup]', scope);
    if (!popup || popup.dataset.ready) return;
    popup.dataset.ready = 'true';

    qsa('[data-country-dismiss]', popup).forEach(function (button) {
      button.addEventListener('click', function () {
        rememberCountry(popup, null);
        closeModal(popup);
      });
    });
    var form = qs('[data-country-form]', popup);
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var select = qs('select', form);
        var option = select ? select.options[select.selectedIndex] : null;
        rememberCountry(popup, option ? option.value : null);
        closeModal(popup);
        var url = option ? option.getAttribute('data-url') : '';
        if (url) window.location.href = url;
      });
    }

    if (force) {
      openModal(popup);
      return;
    }
    if (!theme.settings.countryPopup || storageGet(COUNTRY_KEY) !== null) return;
    setTimeout(function () {
      if (storageGet(COUNTRY_KEY) === null) openModal(popup);
    }, theme.settings.countryPopupDelay || 0);
  }

  /* -------------------------------------------------------------------
     Wishlist (localStorage list of product handles)
     - [data-wishlist-toggle="<handle>"] toggles; gets .is-active + aria-pressed.
     - [data-wishlist-grid] renders the saved products (/products/<handle>?view=card).
     ------------------------------------------------------------------- */
  var WISHLIST_KEY = 'senso-wishlist';

  var wishlist = {
    get: function () {
      try {
        var list = JSON.parse(storageGet(WISHLIST_KEY) || '[]');
        return Array.isArray(list) ? list : [];
      } catch (error) {
        return [];
      }
    },
    set: function (handles) {
      storageSet(WISHLIST_KEY, JSON.stringify(handles));
      document.dispatchEvent(new CustomEvent('senso:wishlist:change', { detail: { handles: handles } }));
      syncWishlistButtons();
    },
    has: function (handle) {
      return wishlist.get().indexOf(handle) !== -1;
    },
    toggle: function (handle) {
      var list = wishlist.get();
      var index = list.indexOf(handle);
      if (index === -1) list.unshift(handle);
      else list.splice(index, 1);
      wishlist.set(list);
      return index === -1;
    }
  };

  function syncWishlistButtons() {
    qsa('[data-wishlist-toggle]').forEach(function (button) {
      var active = wishlist.has(button.getAttribute('data-wishlist-toggle'));
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  document.addEventListener('click', function (event) {
    var toggle = event.target.closest('[data-wishlist-toggle]');
    if (toggle) {
      event.preventDefault();
      wishlist.toggle(toggle.getAttribute('data-wishlist-toggle'));
      return;
    }
    var remove = event.target.closest('[data-wishlist-remove]');
    if (remove) {
      event.preventDefault();
      var handle = remove.getAttribute('data-wishlist-remove');
      wishlist.set(wishlist.get().filter(function (item) {
        return item !== handle;
      }));
      renderWishlistGrids();
    }
  });

  function renderWishlistGrids() {
    qsa('[data-wishlist-grid]').forEach(function (grid) {
      var handles = wishlist.get();
      var empty = qs('[data-wishlist-empty]', grid.parentElement);
      grid.innerHTML = '';
      if (empty) empty.hidden = handles.length > 0;
      if (!handles.length) {
        if (!empty) grid.innerHTML = '<p class="wishlist-empty">' + (theme.strings.wishlistEmpty || '') + '</p>';
        return;
      }
      Promise.all(handles.map(function (handle) {
        return fetch(rootUrl + '/products/' + encodeURIComponent(handle) + '?view=card', { credentials: 'same-origin' })
          .then(function (response) {
            return response.ok ? response.text() : '';
          })
          .catch(function () {
            return '';
          });
      })).then(function (cards) {
        cards.forEach(function (html, index) {
          if (!html) return;
          var item = document.createElement('div');
          item.className = 'wishlist-grid__item';
          item.innerHTML = html;
          var remove = document.createElement('a');
          remove.href = '#';
          remove.className = 'wishlist-grid__remove';
          remove.setAttribute('data-wishlist-remove', handles[index]);
          remove.textContent = theme.strings.wishlistRemove || 'Remove';
          item.appendChild(remove);
          grid.appendChild(item);
        });
      });
    });
  }

  /* -------------------------------------------------------------------
     Boot + theme editor support
     ------------------------------------------------------------------- */
  function init(scope) {
    initHeader(scope);
    initAccordions(scope);
    initCarousels(scope);
    initHeroSlideshows(scope);
    initCountryPopup(scope, false);
    qsa('[data-product-form]', scope).forEach(initVariantRadios);
    syncWishlistButtons();
  }

  document.addEventListener('DOMContentLoaded', function () {
    init(document);
    renderWishlistGrids();
  });

  document.addEventListener('shopify:section:load', function (event) {
    init(event.target);
    if (qs('[data-country-popup]', event.target) && window.Shopify && window.Shopify.designMode) {
      var popup = qs('[data-country-popup]', event.target);
      openModal(popup);
    }
  });

  document.addEventListener('shopify:section:unload', function (event) {
    qsa('[data-hero-slideshow]', event.target).forEach(function (root) {
      if (root.heroStop) root.heroStop();
    });
    var popup = qs('[data-country-popup]', event.target);
    if (popup) closeModal(popup);
  });

  document.addEventListener('shopify:section:select', function (event) {
    var popup = qs('[data-country-popup]', event.target);
    if (popup) openModal(popup);
  });

  document.addEventListener('shopify:section:deselect', function (event) {
    var popup = qs('[data-country-popup]', event.target);
    if (popup) closeModal(popup);
  });

  document.addEventListener('shopify:block:select', function (event) {
    var slide = event.target.closest('[data-hero-slide]');
    if (slide) {
      var root = slide.closest('[data-hero-slideshow]');
      var index = qsa('[data-hero-slide]', root).indexOf(slide);
      var dot = qsa('[data-hero-dot]', root)[index];
      if (dot) dot.click();
      var stage = qs('[data-hero-stage]', root);
      if (stage) stage.dispatchEvent(new MouseEvent('mouseenter'));
    }
    var tile = event.target.closest('[data-tile]');
    if (tile) {
      var panel = tile.closest('[data-mega-panel]');
      if (panel) openMegaPanel(panel.getAttribute('data-mega-panel'));
      tile.dispatchEvent(new MouseEvent('mouseenter'));
    }
  });

  window.SensoTheme = {
    addToCart: addToCart,
    refreshCart: refreshCart,
    openModal: openModal,
    closeModal: closeModal,
    openQuickView: openQuickView,
    initVariantRadios: initVariantRadios,
    wishlist: wishlist
  };
})();
