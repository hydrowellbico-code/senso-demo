/* Shopping bag page: QTY selects (/cart/change.js), Remove + "“X” removed. Undo?" notice, and the free-tote add,
   all re-rendering the section through the Section Rendering API. Works without JS through the cart form / links. */
(() => {
  let ignoreNextUpdate = false;
  let lastRemoved = null;

  const root = window.Shopify && window.Shopify.routes ? window.Shopify.routes.root : '/';

  function getPage() {
    return document.querySelector('[data-cart-page]');
  }

  function render(sectionId, sections) {
    const html = sections && sections[sectionId];
    const page = getPage();
    if (!html || !page) {
      window.location.reload();
      return null;
    }
    const fresh = new DOMParser().parseFromString(html, 'text/html').querySelector('[data-cart-page]');
    if (fresh) page.replaceWith(fresh);
    return fresh;
  }

  // Woocommerce-style notice: “Senso Tote” removed. Undo?
  function showRemovedNotice(page, removed) {
    const box = page && page.querySelector('[data-cart-notices]');
    if (!box) return;
    const notice = document.createElement('div');
    notice.className = 'cart-page__notice';
    notice.setAttribute('role', 'status');
    const template = page.dataset.removedTemplate || '“[title]” removed.';
    notice.append(template.replace('[title]', removed.title));
    const undo = document.createElement('a');
    undo.href = '#';
    undo.setAttribute('data-cart-undo', '');
    undo.textContent = page.dataset.undoLabel || 'Undo?';
    notice.append(' ', undo);
    box.replaceChildren(notice);
  }

  async function request(path, body, removed) {
    const page = getPage();
    const sectionId = page.dataset.sectionId;
    page.classList.add('is-loading');
    try {
      const response = await fetch(`${root}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...body, sections: [sectionId], sections_url: window.location.pathname }),
      });
      const data = await response.json();
      if (!response.ok || data.status) throw new Error(data.description || data.message || 'Cart error');
      const fresh = render(sectionId, data.sections);
      lastRemoved = removed || null;
      if (removed) showRemovedNotice(fresh, removed);
      // Refresh the header mini cart / total through theme.js; skip the event it fires back.
      if (window.SensoTheme && typeof window.SensoTheme.refreshCart === 'function') {
        ignoreNextUpdate = true;
        window.SensoTheme.refreshCart();
      }
    } catch (error) {
      const current = getPage();
      if (current) current.classList.remove('is-loading');
      window.alert(error.message);
    }
  }

  const changeLine = (line, quantity, removed) =>
    request('cart/change.js', { line: Number(line), quantity }, removed);

  document.addEventListener('change', (event) => {
    const select = event.target.closest('[data-cart-page] [data-cart-quantity]');
    if (select) changeLine(select.dataset.line, Number(select.value));
  });

  document.addEventListener('click', (event) => {
    const remove = event.target.closest('[data-cart-page] [data-cart-page-remove]');
    if (remove) {
      event.preventDefault();
      let properties = {};
      try {
        properties = JSON.parse(remove.dataset.properties || '{}') || {};
      } catch (error) {
        properties = {};
      }
      changeLine(remove.dataset.line, 0, {
        id: Number(remove.dataset.variantId),
        quantity: Number(remove.dataset.quantity || 1),
        properties,
        title: remove.dataset.title || '',
      });
      return;
    }

    const undo = event.target.closest('[data-cart-page] [data-cart-undo]');
    if (undo) {
      event.preventDefault();
      if (!lastRemoved) return;
      const { id, quantity, properties } = lastRemoved;
      request('cart/add.js', { items: [{ id, quantity, properties }] });
      return;
    }

    // The heart next to the price is an empty href="#" link on the live site.
    if (event.target.closest('[data-cart-page] [data-cart-heart]')) event.preventDefault();
  });

  // Capture phase so theme.js's AJAX add-to-cart (and its "added" modal) does not handle the free-tote form.
  document.addEventListener(
    'submit',
    (event) => {
      const form = event.target.closest('[data-cart-page] [data-cart-gift-form]');
      if (!form) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const data = new FormData(form);
      request('cart/add.js', { items: [{ id: Number(data.get('id')), quantity: Number(data.get('quantity') || 1) }] });
    },
    true
  );

  // Refresh the page section when the cart changes elsewhere (mini cart ×, quick view).
  document.addEventListener('senso:cart:updated', () => {
    if (ignoreNextUpdate) {
      ignoreNextUpdate = false;
      return;
    }
    const page = getPage();
    if (!page) return;
    fetch(`${window.location.pathname}?section_id=${page.dataset.sectionId}`)
      .then((response) => response.text())
      .then((html) => render(page.dataset.sectionId, { [page.dataset.sectionId]: html }))
      .catch(() => {});
  });
})();
