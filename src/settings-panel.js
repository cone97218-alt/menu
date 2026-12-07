// Settings Panel Shell: mounted ONLY inside SillyTavern's top-bar Extensions drawer (#extensions_settings2 / #extensions_settings)

function mountSettingsDrawer() {
  const existing = doc.getElementById('stqm-settings-root');
  if (existing) existing.remove();

  const container = doc.getElementById('extensions_settings2') || doc.getElementById('extensions_settings');
  if (!container) {
    const timer = setTimeout(() => {
      if (!lifecycle.disposed) mountSettingsDrawer();
    }, 800);
    addCleanup(() => clearTimeout(timer));
    return;
  }

  let activeTab = 'general';

  const root = doc.createElement('div');
  root.id = 'stqm-settings-root';
  root.className = 'stqm-settings-wrapper';
  root.innerHTML = `
    <div class="inline-drawer">
      <div class="inline-drawer-toggle inline-drawer-header">
        <b class="stqm-drawer-title">消息操作菜单</b>
        <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
      </div>
      <div class="inline-drawer-content stqm-drawer-body">
        <div class="stqm-set-tabs" role="tablist">
          <button type="button" class="stqm-set-tab is-active" data-tab="general">
            <i class="fa-solid fa-sliders"></i><span>常规</span>
          </button>
          <button type="button" class="stqm-set-tab" data-tab="items">
            <i class="fa-solid fa-grip"></i><span>菜单项</span>
          </button>
          <button type="button" class="stqm-set-tab" data-tab="native">
            <i class="fa-solid fa-wand-magic-sparkles"></i><span>原生精简</span>
          </button>
          <button type="button" class="stqm-set-tab" data-tab="custom">
            <i class="fa-solid fa-bolt"></i><span>自定义</span>
          </button>
        </div>
        <div class="stqm-set-content"></div>
      </div>
    </div>
  `;

  const contentEl = root.querySelector('.stqm-set-content');
  const tabButtons = root.querySelectorAll('.stqm-set-tab');

  const tabRenderers = {
    general: renderSettingsGeneralTab,
    items: renderSettingsItemsTab,
    native: renderSettingsNativeTab,
    custom: renderSettingsCustomTab,
  };

  function renderActiveTab() {
    tabButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.tab === activeTab));
    const render = tabRenderers[activeTab];
    if (typeof render === 'function') {
      render(contentEl, renderActiveTab);
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (activeTab === btn.dataset.tab) return;
      activeTab = btn.dataset.tab;
      renderActiveTab();
    });
  });

  renderActiveTab();
  container.appendChild(root);
  trackDom(root);
}
