// Settings Panel: mounted ONLY inside SillyTavern's top-bar Extensions drawer (#extensions_settings2 / #extensions_settings)
// Architecture:
//   - Outer shell: ST native .inline-drawer mounted once
//   - Top segmented tab bar: general | items | native | custom
//   - In-place DOM updates on toggles/reordering so scroll position never jumps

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
  let itemFilterCat = 'all'; // 'all' | 'enabled' | 'native-gen' | 'native-mes' | 'native-chat' | 'preset-ext'
  let itemSearchQuery = '';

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

  // === Tab 1: General & Appearance ===
  function renderGeneralTab() {
    const s = store.get();
    contentEl.innerHTML = `
      <div class="stqm-card">
        <div class="stqm-card-title">基础与呼出</div>
        <label class="stqm-switch-row">
          <div class="stqm-row-meta">
            <span class="stqm-row-label">启用消息操作菜单</span>
            <span class="stqm-row-desc">PC 右键 / 手机单指长按呼出</span>
          </div>
          <input type="checkbox" class="stqm-toggle-input" data-bind="enabled" ${s.enabled ? 'checked' : ''} />
        </label>

        <label class="stqm-switch-row">
          <div class="stqm-row-meta">
            <span class="stqm-row-label">允许在空白处呼出</span>
            <span class="stqm-row-desc">在聊天空白区长按时仅显示全局操作</span>
          </div>
          <input type="checkbox" class="stqm-toggle-input" data-bind="allowBlankArea" ${s.allowBlankArea ? 'checked' : ''} />
        </label>

        <label class="stqm-switch-row">
          <div class="stqm-row-meta">
            <span class="stqm-row-label">长按触发轻震动反馈</span>
            <span class="stqm-row-desc">手机端菜单弹出瞬间轻震 15ms 提示松手</span>
          </div>
          <input type="checkbox" class="stqm-toggle-input" data-bind="hapticFeedback" ${s.hapticFeedback ? 'checked' : ''} />
        </label>

        <div class="stqm-field-row">
          <div class="stqm-row-meta">
            <span class="stqm-row-label">手机端长按触发时长</span>
            <span class="stqm-row-desc">建议 250 ~ 800 毫秒</span>
          </div>
          <div class="stqm-num-wrap">
            <input type="number" inputmode="numeric" class="stqm-input stqm-num-input" data-num="longpressDelay" min="150" max="3000" step="50" value="${s.longpressDelay}" />
            <span class="stqm-num-unit">ms</span>
          </div>
        </div>
      </div>

      <div class="stqm-card">
        <div class="stqm-card-title">外观与交互</div>
        <div class="stqm-field-row">
          <span class="stqm-row-label">菜单布局样式</span>
          <select class="stqm-select stqm-select-compact" data-select="menuStyle">
            <option value="ios-sheet" ${s.menuStyle === 'ios-sheet' ? 'selected' : ''}>iOS 分组浮层</option>
            <option value="capsule-bar" ${s.menuStyle === 'capsule-bar' ? 'selected' : ''}>极简横向胶囊条</option>
            <option value="hybrid" ${s.menuStyle === 'hybrid' ? 'selected' : ''}>高频宫格 + 单列</option>
            <option value="hybrid-2col" ${s.menuStyle === 'hybrid-2col' ? 'selected' : ''}>高频宫格 + 双列</option>
            <option value="list" ${s.menuStyle === 'list' ? 'selected' : ''}>紧凑单列</option>
          </select>
        </div>

        <div class="stqm-field-row">
          <span class="stqm-row-label">菜单弹出方向</span>
          <select class="stqm-select stqm-select-compact" data-select="menuDirection">
            <option value="auto" ${s.menuDirection === 'auto' ? 'selected' : ''}>智能自动 (推荐)</option>
            <option value="bottom-right" ${s.menuDirection === 'bottom-right' ? 'selected' : ''}>手指右下方</option>
            <option value="bottom-left" ${s.menuDirection === 'bottom-left' ? 'selected' : ''}>手指左下方</option>
            <option value="top-right" ${s.menuDirection === 'top-right' ? 'selected' : ''}>手指右上方</option>
            <option value="top-left" ${s.menuDirection === 'top-left' ? 'selected' : ''}>手指左上方</option>
          </select>
        </div>

        <div class="stqm-field-row">
          <span class="stqm-row-label">菜单字体大小</span>
          <div class="stqm-num-wrap">
            <input type="number" inputmode="numeric" class="stqm-input stqm-num-input" data-num="menuFontSize" min="10" max="24" step="1" value="${s.menuFontSize}" />
            <span class="stqm-num-unit">px</span>
          </div>
        </div>

        <label class="stqm-switch-row">
          <div class="stqm-row-meta">
            <span class="stqm-row-label">仅显示图标（隐藏文字）</span>
            <span class="stqm-row-desc">开启后菜单变为纯图标紧凑形态</span>
          </div>
          <input type="checkbox" class="stqm-toggle-input" data-bind="iconOnly" ${s.iconOnly ? 'checked' : ''} />
        </label>

        <label class="stqm-switch-row">
          <div class="stqm-row-meta">
            <span class="stqm-row-label">智能翻转高频宫格</span>
            <span class="stqm-row-desc">屏幕下方长按向上展开时，高频区自动贴近手指</span>
          </div>
          <input type="checkbox" class="stqm-toggle-input" data-bind="smartFlipDock" ${s.smartFlipDock ? 'checked' : ''} />
        </label>

        <label class="stqm-switch-row">
          <div class="stqm-row-meta">
            <span class="stqm-row-label">接管原生编辑铅笔</span>
            <span class="stqm-row-desc">点击消息右上角铅笔时打开分段/全文增强编辑器</span>
          </div>
          <input type="checkbox" class="stqm-toggle-input" data-bind="interceptNativeEdit" ${s.interceptNativeEdit ? 'checked' : ''} />
        </label>

        <label class="stqm-switch-row">
          <div class="stqm-row-meta">
            <span class="stqm-row-label">全屏时隐藏底部输入框</span>
            <span class="stqm-row-desc">开启全屏模式后获得更大阅读视野</span>
          </div>
          <input type="checkbox" class="stqm-toggle-input" data-bind="fullscreenHideSendForm" ${s.fullscreenHideSendForm ? 'checked' : ''} />
        </label>
      </div>

      <div class="stqm-set-footer">
        <span class="stqm-version-pill"><i class="fa-solid fa-code-commit"></i> ${escapeHtml(BUILD_HASH)}</span>
        <div class="stqm-set-footer-btns">
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-btn-update">
            <i class="fa-solid fa-rotate"></i> 检查热更新
          </button>
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-danger stqm-btn-reset">
            <i class="fa-solid fa-arrow-rotate-left"></i> 重置
          </button>
        </div>
      </div>
    `;

    contentEl.querySelectorAll('input[data-bind]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const key = cb.dataset.bind;
        store.update({ [key]: cb.checked });
        if (key === 'fullscreenHideSendForm') {
          const cur = store.get();
          applyFullscreenMode(cur.fullscreenEnabled, cur.fullscreenHideSendForm);
        }
      });
    });

    contentEl.querySelectorAll('input[data-num]').forEach((inp) => {
      const commit = () => {
        const key = inp.dataset.num;
        const min = Number(inp.min) || 0;
        const max = Number(inp.max) || 9999;
        let val = Number(inp.value);
        if (Number.isNaN(val)) return;
        val = Math.max(min, Math.min(max, Math.round(val)));
        inp.value = String(val);
        store.update({ [key]: val });
      };
      inp.addEventListener('change', commit);
      inp.addEventListener('blur', commit);
    });

    contentEl.querySelectorAll('select[data-select]').forEach((sel) => {
      sel.addEventListener('change', () => {
        store.update({ [sel.dataset.select]: sel.value });
      });
    });

    contentEl.querySelector('.stqm-btn-update').addEventListener('click', async () => {
      const loader = host[LOADER_SYM];
      if (loader && typeof loader.checkAndReload === 'function') {
        notify('info', '正在检查远端更新...');
        await loader.checkAndReload({ silent: false, force: false });
      } else {
        notify('info', '当前为本地直载模式，通过远程 Loader 安装后支持一键热更新');
      }
    });

    contentEl.querySelector('.stqm-btn-reset').addEventListener('click', async () => {
      const ok = await openConfirmDialog({
        title: '恢复默认设置',
        message: '确定要重置所有菜单项、原生菜单筛选和自定义按钮吗？',
        confirmText: '恢复默认',
        cancelText: '取消',
        danger: true,
      });
      if (!ok) return;
      store.reset();
      applyNativeMenuFilters();
      applyFullscreenMode(false, false);
      renderActiveTab();
      notify('success', '已恢复默认设置');
    });
  }

  // === Modal picker to add built-in items on demand ===
  function openBuiltinCatalogModal(onChanged) {
    const existingModal = doc.getElementById('stqm-catalog-overlay');
    if (existingModal) existingModal.remove();

    const overlay = doc.createElement('div');
    overlay.id = 'stqm-catalog-overlay';
    overlay.className = 'stqm-modal-overlay';

    const cats = ['quick', 'tools'];
    const buildGroupsHtml = () => {
      const activeSet = new Set(store.get().activeBuiltinIds || []);
      return cats
        .map((cat) => {
          const items = BUILTIN_ITEMS.filter((it) => it.category === cat);
          const chips = items
            .map((it) => {
              const selected = activeSet.has(it.id);
              return `
                <button type="button" class="stqm-cat-chip ${selected ? 'is-selected' : ''}" data-bid="${it.id}">
                  <i class="${escapeHtml(it.icon)}"></i>
                  <span>${escapeHtml(it.label)}</span>
                </button>
              `;
            })
            .join('');
          return `
            <div class="stqm-cat-group">
              <div class="stqm-cat-title">${escapeHtml(CATEGORY_LABELS[cat] || cat)}</div>
              <div class="stqm-cat-grid">${chips}</div>
            </div>
          `;
        })
        .join('');
    };

    overlay.innerHTML = `
      <div class="stqm-panel stqm-catalog-panel" role="dialog" aria-modal="true">
        <div class="stqm-panel-header">
          <div class="stqm-panel-title">
            <i class="fa-solid fa-plus"></i>
            <span>添加内置功能到菜单</span>
          </div>
          <button type="button" class="stqm-icon-btn stqm-cat-close" aria-label="关闭">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="stqm-cat-body">${buildGroupsHtml()}</div>
        <div class="stqm-panel-footer" style="justify-content:flex-end;">
          <button type="button" class="stqm-btn stqm-btn-primary stqm-cat-done">完成</button>
        </div>
      </div>
    `;

    const close = () => {
      doc.removeEventListener('keydown', onKey, true);
      overlay.classList.remove('is-open');
      setTimeout(() => overlay.remove(), 140);
      if (typeof onChanged === 'function') onChanged();
    };

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    };

    overlay.querySelector('.stqm-cat-body').addEventListener('click', (e) => {
      const chip = e.target.closest('.stqm-cat-chip');
      if (!chip) return;
      const bid = chip.dataset.bid;
      const cur = store.get();
      const list = (cur.activeBuiltinIds || []).slice();
      const idx = list.indexOf(bid);
      if (idx >= 0) {
        list.splice(idx, 1);
        chip.classList.remove('is-selected');
      } else {
        list.push(bid);
        chip.classList.add('is-selected');
      }
      store.update({ activeBuiltinIds: list });
    });

    isolateOverlayFromSTDrawer(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });
    overlay.querySelector('.stqm-cat-close').addEventListener('click', close);
    overlay.querySelector('.stqm-cat-done').addEventListener('click', close);
    doc.addEventListener('keydown', onKey, true);

    doc.body.appendChild(overlay);
    void overlay.offsetWidth;
    overlay.classList.add('is-open');
  }

  // === Tab 2: Unified Menu Items Manager (Built-in + Native Mirrored + Custom) ===
  function renderItemsTab() {
    const s = store.get();
    const unified = getUnifiedMenuOrder(s);

    contentEl.innerHTML = `
      <div class="stqm-card stqm-card-tight">
        <div class="stqm-custom-add-bar">
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-primary stqm-act-open-catalog" style="flex:1;">
            <i class="fa-solid fa-plus"></i> 添加内置功能
          </button>
          ${
            unified.length
              ? `<button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-items-clear">清空菜单</button>`
              : ''
          }
        </div>
        <div class="stqm-row-desc">
          所有已加入长按菜单的项目（内置 / 原生精简 / 自定义）都在这里统一排布、设为宫格和自定义图标文字。
        </div>
        <div class="stqm-item-list"></div>
      </div>
    `;

    const listEl = contentEl.querySelector('.stqm-item-list');

    function resolveTokenDisplay(cur, tok) {
      if (tok.startsWith('builtin:')) {
        const id = tok.slice(8);
        const meta = BUILTIN_MAP[id];
        if (!meta) return null;
        const customLbl = cur.customLabels && cur.customLabels[id];
        const rawIco = (cur.customIcons && cur.customIcons[id]) || meta.icon;
        return {
          name: customLbl ? `${customLbl} (${meta.shortLabel || meta.label})` : meta.label,
          rawLabel: meta.label,
          icon: rawIco.includes('|') ? rawIco.split('|')[0].trim() : rawIco,
          badge: '内置',
        };
      }
      if (tok.startsWith('native:')) {
        const aliasKey = tok.slice(7);
        const m = (cur.mirroredNativeItems || []).find((x) => `${x.source}::${x.key}` === aliasKey);
        if (!m) return null;
        const badge = m.source === 'mesbar' ? '消息栏' : m.source === 'hamburger' ? '汉堡' : '魔法棒';
        const displayName = (cur.nativeAliases && cur.nativeAliases[aliasKey]) || m.label;
        const rawIco = (cur.nativeCustomIcons && cur.nativeCustomIcons[aliasKey]) || m.icon || 'fa-solid fa-puzzle-piece';
        return {
          name: displayName,
          rawLabel: m.label,
          icon: rawIco.includes('|') ? rawIco.split('|')[0].trim() : rawIco,
          badge,
        };
      }
      if (tok.startsWith('custom:')) {
        const cid = tok.slice(7);
        const c = (cur.customButtons || []).find((x) => x.id === cid);
        if (!c) return null;
        return {
          name: c.label,
          rawLabel: c.label,
          icon: c.icon || (c.type === 'js' ? 'fa-solid fa-code' : 'fa-solid fa-bolt'),
          badge: '自定义',
        };
      }
      return null;
    }

    function populateItemRows() {
      const cur = store.get();
      const tokens = getUnifiedMenuOrder(cur);

      if (!tokens.length) {
        listEl.innerHTML =
          '<div class="stqm-empty-hint">菜单当前为空。<br/>点击上方「添加内置功能」，或在「原生精简 / 自定义」中按需添加。</div>';
        return;
      }

      listEl.innerHTML = tokens
        .map((tok, idx) => {
          const info = resolveTokenDisplay(cur, tok);
          if (!info) return '';
          const inDock = isTokenInGrid(cur, tok);
          return `
            <div class="stqm-item-row" data-tok="${escapeHtml(tok)}">
              <div class="stqm-item-main">
                <i class="${escapeHtml(info.icon)} stqm-item-ico"></i>
                <span class="stqm-item-name" title="${escapeHtml(info.rawLabel)}">${escapeHtml(info.name)}</span>
                <span class="stqm-mini-tag">${info.badge}</span>
              </div>
              <div class="stqm-item-ctrls">
                <button type="button" class="stqm-icon-btn stqm-item-rename" title="自定义图标与文字">
                  <i class="fa-solid fa-pen"></i>
                </button>
                <button type="button" class="stqm-chip-btn stqm-item-dock ${inDock ? 'is-active' : ''}" title="置顶到高频宫格区">宫格</button>
                <button type="button" class="stqm-icon-btn stqm-item-up" title="上移" ${idx === 0 ? 'disabled' : ''}><i class="fa-solid fa-chevron-up"></i></button>
                <button type="button" class="stqm-icon-btn stqm-item-down" title="下移" ${idx === tokens.length - 1 ? 'disabled' : ''}><i class="fa-solid fa-chevron-down"></i></button>
                <button type="button" class="stqm-icon-btn is-danger stqm-item-remove" title="从长按菜单移出"><i class="fa-solid fa-xmark"></i></button>
              </div>
            </div>
          `;
        })
        .join('');
    }

    function syncReorderDisabledState() {
      const rows = Array.from(listEl.querySelectorAll('.stqm-item-row'));
      rows.forEach((r, i) => {
        const up = r.querySelector('.stqm-item-up');
        const down = r.querySelector('.stqm-item-down');
        if (up) up.disabled = i === 0;
        if (down) down.disabled = i === rows.length - 1;
      });
    }

    contentEl.querySelector('.stqm-act-open-catalog').addEventListener('click', () => {
      openBuiltinCatalogModal(() => {
        if (activeTab === 'items') renderItemsTab();
      });
    });

    const clearBtn = contentEl.querySelector('.stqm-items-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', async () => {
        const ok = await openConfirmDialog({
          title: '清空长按菜单',
          message: '将移除所有已加入长按菜单的内置项和原生镜像项（自定义按钮会保留在「自定义」页，不会删除原生隐藏规则）。确定继续？',
          confirmText: '清空',
          cancelText: '取消',
          danger: true,
        });
        if (!ok) return;
        store.update({ activeBuiltinIds: [], mirroredNativeItems: [], menuOrder: [] });
        renderItemsTab();
        notify('info', '已清空长按菜单');
      });
    }

    listEl.addEventListener('click', async (e) => {
      const row = e.target.closest('.stqm-item-row');
      if (!row) return;
      const tok = row.dataset.tok;
      const cur = store.get();

      if (e.target.closest('.stqm-item-remove')) {
        if (tok.startsWith('builtin:')) {
          const id = tok.slice(8);
          store.update({
            activeBuiltinIds: (cur.activeBuiltinIds || []).filter((x) => x !== id),
            menuOrder: getUnifiedMenuOrder(cur).filter((x) => x !== tok),
          });
        } else if (tok.startsWith('native:')) {
          const aliasKey = tok.slice(7);
          store.update({
            mirroredNativeItems: (cur.mirroredNativeItems || []).filter((m) => `${m.source}::${m.key}` !== aliasKey),
            menuOrder: getUnifiedMenuOrder(cur).filter((x) => x !== tok),
          });
        } else if (tok.startsWith('custom:')) {
          const cid = tok.slice(7);
          const target = (cur.customButtons || []).find((c) => c.id === cid);
          const ok = await openConfirmDialog({
            title: '删除自定义按钮',
            message: `确定要删除自定义按钮「${target ? target.label : cid}」吗？`,
            confirmText: '删除',
            cancelText: '取消',
            danger: true,
          });
          if (!ok) return;
          store.update({
            customButtons: (cur.customButtons || []).filter((c) => c.id !== cid),
            menuOrder: getUnifiedMenuOrder(cur).filter((x) => x !== tok),
          });
        }
        row.remove();
        if (!getUnifiedMenuOrder(store.get()).length) renderItemsTab();
        else syncReorderDisabledState();
        return;
      }

      if (e.target.closest('.stqm-item-rename')) {
        if (tok.startsWith('builtin:')) {
          const id = tok.slice(8);
          const meta = BUILTIN_MAP[id];
          const isDual = id === 'fullscreen';
          const res = await openIconLabelDialog({
            title: '自定义图标与文字',
            subtitle: isDual
              ? `动态双态项：文字可用 | 或 / 分隔（如：全屏/退出），下方可分别选择两个状态的图标`
              : `原功能：${meta.label}（默认：${meta.shortLabel || meta.label}，文字留空恢复默认）`,
            defaultLabel: (cur.customLabels && cur.customLabels[id]) || '',
            defaultIcon: (cur.customIcons && cur.customIcons[id]) || meta.icon,
            defaultAltIcon: isDual ? 'fa-solid fa-compress' : '',
            dualStateLabels: isDual ? ['全屏', '退出'] : null,
            placeholder: isDual ? '例如：全屏/退出（留空默认）' : '输入自定义文字',
          });
          if (!res) return;
          const latest = store.get();
          const nextLabels = { ...(latest.customLabels || {}) };
          const nextIcons = { ...(latest.customIcons || {}) };
          if (res.label) nextLabels[id] = res.label;
          else delete nextLabels[id];
          const isDefaultDual = isDual && res.icon === 'fa-solid fa-expand|fa-solid fa-compress';
          if (res.icon && res.icon !== meta.icon && !isDefaultDual) nextIcons[id] = res.icon;
          else delete nextIcons[id];
          store.update({ customLabels: nextLabels, customIcons: nextIcons });
        } else if (tok.startsWith('native:')) {
          const aliasKey = tok.slice(7);
          const m = (cur.mirroredNativeItems || []).find((x) => `${x.source}::${x.key}` === aliasKey);
          if (!m) return;
          const isDualHide = m.key === 'smart:toggle_hide';
          const res = await openIconLabelDialog({
            title: '自定义图标与文字',
            subtitle: isDualHide
              ? `动态双态项：文字可用 | 或 / 分隔（如：隐藏/显示），下方可分别选择隐藏和显示时的图标`
              : `原项：${m.label}（文字留空恢复默认）`,
            defaultLabel: (cur.nativeAliases && cur.nativeAliases[aliasKey]) || '',
            defaultIcon: (cur.nativeCustomIcons && cur.nativeCustomIcons[aliasKey]) || m.icon || 'fa-solid fa-puzzle-piece',
            defaultAltIcon: isDualHide ? 'fa-regular fa-eye' : '',
            dualStateLabels: isDualHide ? ['隐藏', '显示'] : null,
            placeholder: isDualHide ? '例如：隐藏/显示（留空默认）' : '输入简短名称',
          });
          if (!res) return;
          const latest = store.get();
          const nextAliases = { ...(latest.nativeAliases || {}) };
          const nextIcons = { ...(latest.nativeCustomIcons || {}) };
          if (res.label) nextAliases[aliasKey] = res.label;
          else delete nextAliases[aliasKey];
          const isDefaultDualHide = isDualHide && res.icon === 'fa-regular fa-eye-slash|fa-regular fa-eye';
          if (res.icon && res.icon !== m.icon && !isDefaultDualHide) nextIcons[aliasKey] = res.icon;
          else delete nextIcons[aliasKey];
          store.update({ nativeAliases: nextAliases, nativeCustomIcons: nextIcons });
        } else if (tok.startsWith('custom:')) {
          const cid = tok.slice(7);
          const c = (cur.customButtons || []).find((x) => x.id === cid);
          if (!c) return;
          const res = await openIconLabelDialog({
            title: '自定义图标与名称',
            defaultLabel: c.label,
            defaultIcon: c.icon || 'fa-solid fa-bolt',
            placeholder: '按钮名称',
          });
          if (!res) return;
          const latest = store.get();
          store.update({
            customButtons: (latest.customButtons || []).map((x) =>
              x.id === cid ? { ...x, label: res.label || c.label, icon: res.icon || c.icon } : x
            ),
          });
        }

        const updatedInfo = resolveTokenDisplay(store.get(), tok);
        if (updatedInfo) {
          const nameEl = row.querySelector('.stqm-item-name');
          const icoEl = row.querySelector('.stqm-item-ico');
          if (nameEl) nameEl.textContent = updatedInfo.name;
          if (icoEl) icoEl.className = `${updatedInfo.icon} stqm-item-ico`;
        }
        return;
      }

      const dockBtn = e.target.closest('.stqm-item-dock');
      if (dockBtn) {
        const nextVal = !isTokenInGrid(cur, tok);
        const nextGrid = { ...(cur.gridItems || {}), [tok]: nextVal };
        if (tok.startsWith('builtin:')) delete nextGrid[tok.slice(8)];
        store.update({ gridItems: nextGrid });
        dockBtn.classList.toggle('is-active', nextVal);
        return;
      }

      if (e.target.closest('.stqm-item-up')) {
        const order = getUnifiedMenuOrder(cur);
        const idx = order.indexOf(tok);
        if (idx > 0) {
          [order[idx - 1], order[idx]] = [order[idx], order[idx - 1]];
          store.update({ menuOrder: order });
          const prevRow = row.previousElementSibling;
          if (prevRow) listEl.insertBefore(row, prevRow);
          syncReorderDisabledState();
        }
        return;
      }

      if (e.target.closest('.stqm-item-down')) {
        const order = getUnifiedMenuOrder(cur);
        const idx = order.indexOf(tok);
        if (idx >= 0 && idx < order.length - 1) {
          [order[idx + 1], order[idx]] = [order[idx], order[idx + 1]];
          store.update({ menuOrder: order });
          const nextRow = row.nextElementSibling;
          if (nextRow) listEl.insertBefore(nextRow, row);
          syncReorderDisabledState();
        }
      }
    });

    populateItemRows();
  }

  // === Tab 3: Native Hamburger, Wand & Message Bar Customizer (in-place toggles, zero scroll jump) ===
  function renderNativeTab() {
    const s = store.get();
    const { hamburger, wand, mesbar } = scanNativeMenus();
    const mirroredSet = new Set((s.mirroredNativeItems || []).map((m) => `${m.source}::${m.key}`));

    const getHiddenMap = (curState, source) => {
      if (source === 'hamburger') return curState.hiddenHamburger || {};
      if (source === 'wand') return curState.hiddenWand || {};
      return curState.hiddenMesbar || {};
    };

    const getStoreMapKey = (source) => {
      if (source === 'hamburger') return 'hiddenHamburger';
      if (source === 'wand') return 'hiddenWand';
      return 'hiddenMesbar';
    };

    const getListBySource = (source) => {
      if (source === 'hamburger') return hamburger;
      if (source === 'wand') return wand;
      return mesbar;
    };

    const buildGroupHtml = (title, icon, source, items) => {
      const hiddenMap = getHiddenMap(s, source);
      const hiddenCount = items.filter((it) => hiddenMap[it.key]).length;
      const rows = items.length
        ? items
            .map((it) => {
              const showInNative = !hiddenMap[it.key];
              const inContext = mirroredSet.has(`${source}::${it.key}`);
              return `
                <div class="stqm-native-row" data-source="${source}" data-key="${escapeHtml(it.key)}" data-label="${escapeHtml(it.label)}" data-raw="${escapeHtml(it.rawLabel)}" data-icon="${escapeHtml(it.icon)}" data-selector="${escapeHtml(it.selector || '')}" data-danger="${it.isDanger ? '1' : ''}">
                  <div class="stqm-native-label" title="${escapeHtml(it.rawLabel)}">
                    <i class="${escapeHtml(it.icon)}"></i>
                    <span class="stqm-nat-text">${escapeHtml(it.label)}</span>
                  </div>
                  <div class="stqm-native-toggles">
                    <button type="button" class="stqm-icon-btn stqm-nat-rename" title="自定义中文备注名">
                      <i class="fa-solid fa-pen"></i>
                    </button>
                    <button type="button" class="stqm-chip-btn stqm-nat-vis ${showInNative ? 'is-active' : ''}" title="是否在原生界面中显示">
                      ${showInNative ? '显示' : '已隐藏'}
                    </button>
                    <button type="button" class="stqm-chip-btn stqm-nat-mirror ${inContext ? 'is-active' : ''}" title="同步到长按菜单（与原生显隐互不影响）">
                      ${inContext ? '在长按中' : '+长按'}
                    </button>
                  </div>
                </div>
              `;
            })
            .join('')
        : `<div class="stqm-empty-hint">${source === 'mesbar' ? '当前聊天暂无消息，发送或打开对话后点右上角重扫' : '未检测到条目'}</div>`;

      return `
        <div class="stqm-card stqm-card-tight" data-native-group="${source}">
          <div class="stqm-group-title">
            <span class="stqm-group-heading">
              <i class="${icon}"></i> ${title}
              <span class="stqm-mini-tag stqm-group-stat">${items.length}项 · 隐藏${hiddenCount}</span>
            </span>
            <div class="stqm-group-mini-actions">
              <button type="button" class="stqm-link-btn" data-bulk="${source}:showAll">全显</button>
              <button type="button" class="stqm-link-btn" data-bulk="${source}:hideAll">全隐</button>
            </div>
          </div>
          <div class="stqm-native-list">${rows}</div>
        </div>
      `;
    };

    contentEl.innerHTML = `
      <div class="stqm-hint-bar">
        <span>原生菜单显隐与长按菜单<b>互不干扰</b>；隐藏后依然可在长按菜单中触发。</span>
        <button type="button" class="stqm-icon-btn stqm-nat-rescan" title="重新扫描所有原生菜单">
          <i class="fa-solid fa-arrows-rotate"></i>
        </button>
      </div>
      ${buildGroupHtml('消息更多操作栏', 'fa-solid fa-ellipsis', 'mesbar', mesbar)}
      ${buildGroupHtml('汉堡菜单', 'fa-solid fa-bars', 'hamburger', hamburger)}
      ${buildGroupHtml('魔法棒菜单', 'fa-solid fa-wand-magic-sparkles', 'wand', wand)}
    `;

    function updateGroupStat(source) {
      const groupEl = contentEl.querySelector(`[data-native-group="${source}"]`);
      if (!groupEl) return;
      const cur = store.get();
      const hiddenMap = getHiddenMap(cur, source);
      const list = getListBySource(source);
      const hiddenCount = list.filter((it) => hiddenMap[it.key]).length;
      const statEl = groupEl.querySelector('.stqm-group-stat');
      if (statEl) statEl.textContent = `${list.length}项 · 隐藏${hiddenCount}`;
    }

    contentEl.querySelector('.stqm-nat-rescan').addEventListener('click', () => {
      applyNativeMenuFilters();
      renderNativeTab();
      notify('info', '已重新扫描消息栏、汉堡与魔法棒菜单');
    });

    contentEl.querySelectorAll('button[data-bulk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [source, action] = btn.dataset.bulk.split(':');
        const list = getListBySource(source);
        const nextHidden = {};
        if (action === 'hideAll') {
          list.forEach((it) => { nextHidden[it.key] = true; });
        }
        store.update({ [getStoreMapKey(source)]: nextHidden });
        applyNativeMenuFilters();
        const groupEl = contentEl.querySelector(`[data-native-group="${source}"]`);
        groupEl?.querySelectorAll('.stqm-nat-vis').forEach((vBtn) => {
          const show = action !== 'hideAll';
          vBtn.classList.toggle('is-active', show);
          vBtn.textContent = show ? '显示' : '已隐藏';
        });
        updateGroupStat(source);
      });
    });

    contentEl.querySelectorAll('.stqm-native-row').forEach((row) => {
      const source = row.dataset.source;
      const key = row.dataset.key;
      const label = row.dataset.label;
      const icon = row.dataset.icon;
      const selector = row.dataset.selector || '';
      const isDanger = row.dataset.danger === '1';

      const visBtn = row.querySelector('.stqm-nat-vis');
      visBtn.addEventListener('click', () => {
        const cur = store.get();
        const mapKey = getStoreMapKey(source);
        const nextMap = { ...(cur[mapKey] || {}) };
        const willShow = !!nextMap[key];
        if (willShow) delete nextMap[key];
        else nextMap[key] = true;
        store.update({ [mapKey]: nextMap });
        applyNativeMenuFilters();
        visBtn.classList.toggle('is-active', willShow);
        visBtn.textContent = willShow ? '显示' : '已隐藏';
        updateGroupStat(source);
      });

      const mirrorBtn = row.querySelector('.stqm-nat-mirror');
      mirrorBtn.addEventListener('click', () => {
        const cur = store.get();
        const list = (cur.mirroredNativeItems || []).slice();
        const idx = list.findIndex((m) => m.source === source && m.key === key);
        const nowIn = idx < 0;
        const latestLabel = row.dataset.label || label;
        if (nowIn) {
          list.push({ source, key, label: latestLabel, icon, selector, isDanger });
        } else {
          list.splice(idx, 1);
        }
        store.update({ mirroredNativeItems: list });
        mirrorBtn.classList.toggle('is-active', nowIn);
        mirrorBtn.textContent = nowIn ? '在长按中' : '+长按';
      });

      const renameBtn = row.querySelector('.stqm-nat-rename');
      renameBtn.addEventListener('click', async () => {
        const cur = store.get();
        const aliasKey = `${source}::${key}`;
        const isDualHide = key === 'smart:toggle_hide';
        const defaultIco = row.dataset.icon || icon;
        const res = await openIconLabelDialog({
          title: '自定义图标与文字',
          subtitle: isDualHide
            ? '动态双态项：文字可用 | 或 / 分隔（如：隐藏/显示），下方可分别选择隐藏和显示时的图标'
            : `原文：${row.dataset.raw || label}（文字留空恢复默认）`,
          defaultLabel: cur.nativeAliases?.[aliasKey] || '',
          defaultIcon: cur.nativeCustomIcons?.[aliasKey] || defaultIco,
          defaultAltIcon: isDualHide ? 'fa-regular fa-eye' : '',
          dualStateLabels: isDualHide ? ['隐藏', '显示'] : null,
          placeholder: isDualHide ? '例如：隐藏/显示（留空默认）' : '输入便于识别的简短中文名',
        });
        if (!res) return;
        const nextAliases = { ...(cur.nativeAliases || {}) };
        const nextIcons = { ...(cur.nativeCustomIcons || {}) };
        if (res.label) nextAliases[aliasKey] = res.label;
        else delete nextAliases[aliasKey];
        const isDefaultDualHide = isDualHide && res.icon === 'fa-regular fa-eye-slash|fa-regular fa-eye';
        if (res.icon && res.icon !== icon && !isDefaultDualHide) nextIcons[aliasKey] = res.icon;
        else delete nextIcons[aliasKey];
        store.update({ nativeAliases: nextAliases, nativeCustomIcons: nextIcons });
        const display = res.label || translateNativeLabel(row.dataset.raw || label);
        const primaryIco = res.primaryIcon || res.icon || icon;
        row.dataset.label = display;
        row.dataset.icon = primaryIco;
        const textEl = row.querySelector('.stqm-nat-text');
        const icoEl = row.querySelector('.stqm-native-label i');
        if (textEl) textEl.textContent = display;
        if (icoEl) icoEl.className = primaryIco;
      });
    });
  }

  // === Custom JS Button Modal ===
  function openCustomJsModal(existingBtn, onSaved) {
    const old = doc.getElementById('stqm-js-modal-overlay');
    if (old) old.remove();

    const isEdit = Boolean(existingBtn);
    const overlay = doc.createElement('div');
    overlay.id = 'stqm-js-modal-overlay';
    overlay.className = 'stqm-modal-overlay';
    overlay.innerHTML = `
      <div class="stqm-panel stqm-catalog-panel" role="dialog" aria-modal="true">
        <div class="stqm-panel-header">
          <div class="stqm-panel-title">
            <i class="fa-solid fa-code"></i>
            <span>${isEdit ? '编辑 JS 快捷按钮' : '添加自定义 JS 按钮'}</span>
          </div>
          <button type="button" class="stqm-icon-btn stqm-js-close" aria-label="关闭">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="stqm-cat-body" style="gap:10px;">
          <div class="stqm-field-row">
            <span class="stqm-row-label">按钮名称</span>
            <input type="text" class="stqm-input stqm-js-name" style="max-width:220px;" placeholder="例如：API / 生图" />
          </div>
          <div class="stqm-field-row">
            <span class="stqm-row-label">显示范围</span>
            <select class="stqm-select stqm-select-compact stqm-js-scope">
              <option value="global">全局可用（空白处也显示）</option>
              <option value="message">仅长按某条消息时显示</option>
            </select>
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span class="stqm-row-desc">可用变量：<code>host</code>、<code>doc</code>、<code>mesId</code>、<code>mesEl</code>、<code>isUser</code>、<code>notify</code>、<code>getContext()</code></span>
            <textarea class="stqm-textarea stqm-js-code" rows="8" placeholder="在此粘贴 JS 代码..."></textarea>
          </div>
        </div>
        <div class="stqm-panel-footer" style="justify-content:flex-end;">
          <button type="button" class="stqm-btn stqm-btn-ghost stqm-js-cancel">取消</button>
          <button type="button" class="stqm-btn stqm-btn-primary stqm-js-save">保存</button>
        </div>
      </div>
    `;

    const nameInp = overlay.querySelector('.stqm-js-name');
    const scopeSel = overlay.querySelector('.stqm-js-scope');
    const codeTa = overlay.querySelector('.stqm-js-code');
    if (existingBtn) {
      nameInp.value = existingBtn.label || '';
      scopeSel.value = existingBtn.scope || 'global';
      codeTa.value = existingBtn.code || '';
    }

    const close = () => {
      doc.removeEventListener('keydown', onKey, true);
      overlay.classList.remove('is-open');
      setTimeout(() => overlay.remove(), 140);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    };

    overlay.querySelector('.stqm-js-save').addEventListener('click', () => {
      const label = nameInp.value.trim();
      const code = codeTa.value.trim();
      if (!label) { notify('warning', '请填写按钮名称'); return; }
      if (!code) { notify('warning', '请粘贴 JS 代码'); return; }

      const cur = store.get();
      if (isEdit) {
        const next = cur.customButtons.map((b) =>
          b.id === existingBtn.id ? { ...b, label, scope: scopeSel.value, code } : b
        );
        store.update({ customButtons: next });
      } else {
        store.update({
          customButtons: [
            ...cur.customButtons,
            {
              id: 'custom_' + Date.now().toString(36),
              label,
              icon: 'fa-solid fa-code',
              type: 'js',
              scope: scopeSel.value,
              code,
            },
          ],
        });
      }
      close();
      notify('success', isEdit ? `已更新「${label}」` : `已添加 JS 按钮「${label}」`);
      if (typeof onSaved === 'function') onSaved();
    });

    isolateOverlayFromSTDrawer(overlay);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    overlay.querySelector('.stqm-js-close').addEventListener('click', close);
    overlay.querySelector('.stqm-js-cancel').addEventListener('click', close);
    doc.addEventListener('keydown', onKey, true);

    doc.body.appendChild(overlay);
    void overlay.offsetWidth;
    overlay.classList.add('is-open');
    setTimeout(() => nameInp.focus(), 30);
  }

  // === Tab 4: Custom Buttons (JS code, Click Recorder, Slash Command) ===
  function renderCustomTab() {
    const s = store.get();
    const btns = s.customButtons || [];

    const listHtml = btns.length
      ? btns
          .map((b) => {
            const typeTag =
              b.type === 'js'
                ? b.scope === 'message'
                  ? 'JS·消息'
                  : 'JS·全局'
                : b.type === 'slash'
                  ? '斜杠命令'
                  : b.onlyLastStep
                    ? '直达末步'
                    : `${(b.steps || []).length}步录制`;
            const detail =
              b.type === 'js'
                ? (b.code || '').replace(/\s+/g, ' ').slice(0, 80)
                : b.type === 'slash'
                  ? b.command || ''
                  : (b.steps || []).join(' -> ');
            return `
              <div class="stqm-custom-row" data-cid="${escapeHtml(b.id)}">
                <div class="stqm-custom-head">
                  <div class="stqm-custom-info">
                    <button type="button" class="stqm-icon-badge" data-cop="icon" title="点击切换图标">
                      <i class="${escapeHtml(b.icon || 'fa-solid fa-bolt')}"></i>
                    </button>
                    <div class="stqm-custom-titles">
                      <strong>${escapeHtml(b.label)}</strong>
                      <span class="stqm-mini-tag">${typeTag}</span>
                    </div>
                  </div>
                  <div class="stqm-custom-ops">
                    <button type="button" class="stqm-icon-btn" data-cop="test" title="测试执行"><i class="fa-solid fa-play"></i></button>
                    <button type="button" class="stqm-icon-btn" data-cop="edit" title="${b.type === 'js' ? '编辑代码' : '改名'}"><i class="fa-solid fa-pen"></i></button>
                    ${
                      b.type === 'steps' && (b.steps || []).length > 1
                        ? `<button type="button" class="stqm-icon-btn" data-cop="toggleMode" title="切换直达末步 / 完整路径"><i class="fa-solid fa-route"></i></button>`
                        : ''
                    }
                    <button type="button" class="stqm-icon-btn is-danger" data-cop="delete" title="删除"><i class="fa-regular fa-trash-can"></i></button>
                  </div>
                </div>
                <div class="stqm-custom-detail">
                  <code>${escapeHtml(detail)}</code>
                </div>
              </div>
            `;
          })
          .join('')
      : '<div class="stqm-empty-hint">暂无自定义按钮。可粘贴外部扩展联动 JS 代码、录制深层页面按钮，或绑定斜杠命令。</div>';

    contentEl.innerHTML = `
      <div class="stqm-card stqm-card-tight">
        <div class="stqm-custom-add-bar" style="flex-wrap:wrap;">
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-primary stqm-act-add-js" style="flex:1;">
            <i class="fa-solid fa-code"></i> 添加 JS 代码
          </button>
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-act-record" style="flex:1;">
            <i class="fa-solid fa-record-vinyl"></i> 录制按钮
          </button>
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-act-add-slash" style="flex:1;">
            <i class="fa-solid fa-terminal"></i> 斜杠命令
          </button>
        </div>
        <div class="stqm-row-desc" style="margin-bottom:6px;">
          外部扩展联动推荐使用「添加 JS 代码」；点击按钮左侧图标可循环切换图标。
        </div>
        <div class="stqm-custom-list">${listHtml}</div>
      </div>
    `;

    contentEl.querySelector('.stqm-act-add-js').addEventListener('click', () => {
      openCustomJsModal(null, () => {
        if (activeTab === 'custom') renderCustomTab();
      });
    });

    contentEl.querySelector('.stqm-act-record').addEventListener('click', () => {
      startClickRecorder(() => {
        if (activeTab === 'custom') renderCustomTab();
      });
    });

    contentEl.querySelector('.stqm-act-add-slash').addEventListener('click', async () => {
      const label = await openPromptDialog({
        title: '新建斜杠命令按钮 (1/2)',
        message: '请输入显示在长按菜单上的按钮名称：',
        placeholder: '例如：切换背景',
      });
      if (!label || !label.trim()) return;
      const command = await openPromptDialog({
        title: '新建斜杠命令按钮 (2/2)',
        message: '请输入要执行的 SillyTavern 斜杠命令：',
        placeholder: '例如：/bg 或 /hide 0',
      });
      if (!command || !command.trim()) return;
      const cur = store.get();
      store.update({
        customButtons: [
          ...cur.customButtons,
          {
            id: 'custom_' + Date.now().toString(36),
            label: label.trim(),
            icon: 'fa-solid fa-terminal',
            type: 'slash',
            command: command.trim(),
          },
        ],
      });
      renderCustomTab();
      notify('success', `已添加斜杠命令按钮「${label.trim()}」`);
    });

    contentEl.querySelector('.stqm-custom-list').addEventListener('click', async (e) => {
      const btn = e.target.closest('button[data-cop]');
      if (!btn) return;
      const row = btn.closest('.stqm-custom-row');
      const cid = row?.dataset.cid;
      const cur = store.get();
      const target = cur.customButtons.find((x) => x.id === cid);
      if (!target) return;

      const op = btn.dataset.cop;
      if (op === 'test') {
        if (target.type === 'slash') await runSlashCommand(target.command);
        else if (target.type === 'js') await runCustomJs(target, {});
        else await runRecordedSteps(target);
      } else if (op === 'icon') {
        const res = await openIconLabelDialog({
          title: '自定义图标与名称',
          defaultLabel: target.label,
          defaultIcon: target.icon || 'fa-solid fa-bolt',
          placeholder: '按钮名称',
        });
        if (res) {
          const nextLabel = res.label || target.label;
          const nextIcon = res.icon || target.icon || 'fa-solid fa-bolt';
          const next = cur.customButtons.map((x) =>
            x.id === cid ? { ...x, label: nextLabel, icon: nextIcon } : x
          );
          store.update({ customButtons: next });
          renderCustomTab();
        }
      } else if (op === 'edit') {
        if (target.type === 'js') {
          openCustomJsModal(target, () => {
            if (activeTab === 'custom') renderCustomTab();
          });
        } else {
          const nextName = await openPromptDialog({
            title: '重命名快捷按钮',
            defaultValue: target.label,
            placeholder: '按钮名称',
          });
          if (nextName && nextName.trim()) {
            const next = cur.customButtons.map((x) => (x.id === cid ? { ...x, label: nextName.trim() } : x));
            store.update({ customButtons: next });
            renderCustomTab();
          }
        }
      } else if (op === 'toggleMode') {
        const next = cur.customButtons.map((x) => (x.id === cid ? { ...x, onlyLastStep: !x.onlyLastStep } : x));
        store.update({ customButtons: next });
        renderCustomTab();
      } else if (op === 'delete') {
        const ok = await openConfirmDialog({
          title: '删除自定义按钮',
          message: `确定要删除「${target.label}」吗？`,
          confirmText: '删除',
          cancelText: '取消',
          danger: true,
        });
        if (!ok) return;
        store.update({ customButtons: cur.customButtons.filter((x) => x.id !== cid) });
        renderCustomTab();
      }
    });
  }

  function renderActiveTab() {
    tabButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.tab === activeTab));
    if (activeTab === 'general') renderGeneralTab();
    else if (activeTab === 'items') renderItemsTab();
    else if (activeTab === 'native') renderNativeTab();
    else if (activeTab === 'custom') renderCustomTab();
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
