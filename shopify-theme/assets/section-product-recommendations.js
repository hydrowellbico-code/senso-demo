/* "You may also like": fetches Shopify product recommendations into the section. */
if (!customElements.get('product-recommendations')) {
  customElements.define(
    'product-recommendations',
    class ProductRecommendations extends HTMLElement {
      connectedCallback() {
        if (this.querySelector('.pdp-recs') || !this.dataset.url) return;
        const load = () => {
          fetch(this.dataset.url)
            .then((response) => response.text())
            .then((text) => {
              const html = new DOMParser().parseFromString(text, 'text/html');
              const fresh = html.querySelector('product-recommendations');
              if (fresh && fresh.innerHTML.trim()) {
                this.innerHTML = fresh.innerHTML;
                document.dispatchEvent(new CustomEvent('product-recommendations:loaded', { detail: { element: this } }));
              }
            })
            .catch(() => {});
        };
        if (!('IntersectionObserver' in window)) {
          load();
          return;
        }
        const observer = new IntersectionObserver(
          (entries) => {
            if (!entries[0].isIntersecting) return;
            observer.disconnect();
            load();
          },
          { rootMargin: '0px 0px 400px 0px' }
        );
        observer.observe(this);
      }
    }
  );
}
