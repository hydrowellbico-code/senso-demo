/* Customer pages: login <-> recover password toggle, address forms + country/province selects. */
(() => {
  function initLogin() {
    const login = document.querySelector('[data-login-box]');
    const recover = document.querySelector('[data-recover-box]');
    if (!login || !recover) return;
    const show = (showRecover) => {
      recover.hidden = !showRecover;
      login.hidden = showRecover;
      const focusTarget = (showRecover ? recover : login).querySelector('input[type="email"]');
      if (focusTarget) focusTarget.focus();
    };
    document.querySelectorAll('[data-show-recover]').forEach((link) =>
      link.addEventListener('click', (event) => {
        event.preventDefault();
        show(true);
      })
    );
    document.querySelectorAll('[data-hide-recover]').forEach((link) =>
      link.addEventListener('click', (event) => {
        event.preventDefault();
        show(false);
      })
    );
    if (window.location.hash === '#recover' || recover.querySelector('[data-recover-success], [data-recover-error]')) {
      recover.hidden = false;
      login.hidden = true;
    }
  }

  function initAddresses() {
    document.querySelectorAll('[data-address-toggle]').forEach((button) => {
      button.addEventListener('click', () => {
        const form = document.getElementById(button.getAttribute('aria-controls'));
        if (!form) return;
        const open = form.hidden;
        form.hidden = !open;
        button.setAttribute('aria-expanded', String(open));
        if (open) {
          const first = form.querySelector('input, select');
          if (first) first.focus();
        }
      });
    });

    document.querySelectorAll('[data-address-delete]').forEach((form) => {
      form.addEventListener('submit', (event) => {
        if (!window.confirm(form.dataset.confirmMessage)) event.preventDefault();
      });
    });

    // Shopify.CountryProvinceSelector comes from shopify_common.js (loaded by the addresses section).
    if (window.Shopify && window.Shopify.CountryProvinceSelector) {
      document.querySelectorAll('[data-address-country]').forEach((select) => {
        const id = select.dataset.formId;
        // eslint-disable-next-line no-new
        new window.Shopify.CountryProvinceSelector(`AddressCountry-${id}`, `AddressProvince-${id}`, {
          hideElement: `AddressProvinceWrap-${id}`,
        });
      });
    }
  }

  const boot = () => {
    initLogin();
    initAddresses();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
