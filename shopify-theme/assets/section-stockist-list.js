/* Stockists: region tabs / region dropdown, then country-state sub-tabs inside each region. */
(() => {
  function init(root) {
    if (root.dataset.stockistsReady) return;
    root.dataset.stockistsReady = 'true';
    const tabs = [...root.querySelectorAll('[data-region]')];
    const select = root.querySelector('[data-region-select]');
    const panels = [...root.querySelectorAll('[data-region-panel]')];

    const showRegion = (handle) => {
      tabs.forEach((tab) => tab.setAttribute('aria-selected', String(tab.dataset.region === handle)));
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.regionPanel !== handle;
      });
      if (select && select.value !== handle) select.value = handle;
    };

    tabs.forEach((tab) => tab.addEventListener('click', () => showRegion(tab.dataset.region)));
    if (select) select.addEventListener('change', () => showRegion(select.value));

    panels.forEach((panel) => {
      const groupTabs = [...panel.querySelectorAll('[data-group]')];
      const lists = [...panel.querySelectorAll('[data-group-list]')];
      groupTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          groupTabs.forEach((other) => {
            const active = other === tab;
            other.classList.toggle('is-active', active);
            other.setAttribute('aria-selected', String(active));
          });
          lists.forEach((list) => {
            list.hidden = list.dataset.groupList !== tab.dataset.group;
          });
        });
      });
    });

    if (!panels.some((panel) => !panel.hidden) && tabs[0]) showRegion(tabs[0].dataset.region);
  }

  const boot = () => document.querySelectorAll('[data-stockists]').forEach(init);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  document.addEventListener('shopify:section:load', (event) => {
    event.target.querySelectorAll('[data-stockists]').forEach(init);
  });
  document.addEventListener('shopify:block:select', (event) => {
    const list = event.target.closest('[data-group-list]');
    const root = event.target.closest('[data-stockists]');
    if (!list || !root) return;
    const panel = list.closest('[data-region-panel]');
    const regionTab = root.querySelector(`[data-region="${panel.dataset.regionPanel}"]`);
    if (regionTab) regionTab.click();
    const groupTab = panel.querySelector(`[data-group="${list.dataset.groupList}"]`);
    if (groupTab) groupTab.click();
  });
})();
