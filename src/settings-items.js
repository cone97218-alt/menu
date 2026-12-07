// Settings Tab 2: Unified Menu Items Manager + Built-in Catalog Picker + Shared Appearance Editor

// Shared helper to edit icon & label for a native mirrored item (used by both Items and Native tabs)
async function editNativeItemAppearance({ source, key, rawLabel, defaultIcon }) {
  const cur = store.get();
  const aliasKey = `${source}::${key}`;
  const isDualHide = key === 'smart:toggle_hide';
  const res = await openIconLabelDialog({
    title: '自定义图标与文字',
    subtitle: isDualHide
      ? '动态双态项：文字可用 | 或 / 分隔（如：隐藏/显示），下方可分别选择隐藏和显示时的图标'
      : `原项：${rawLabel}（文字留空恢复默认）`,
    defaultLabel: (cur.nativeAliases && cur.nativeAliases[aliasKey]) || '',
    defaultIcon: (cur.nativeCustomIcons && cur.nativeCustomIcons[aliasKey]) || defaultIcon || 'fa-solid fa-puzzle-piece',
    defaultAltIcon: isDualHide ? 'fa-regular fa-eye' : '',
    dualStateLabels: isDualHide ? ['隐藏', '显示'] : null,
    placeholder: isDualHide ? '例如：隐藏/显示（留空默认）' : '输入简短名称',
  });
  if (!res) return null;

  const latest = store.get();
  const nextAliases = { ...(latest.nativeAliases || {}) };
  const nextIcons = { ...(latest.nativeCustomIcons || {}) };
  if (res.label) nextAliases[aliasKey] = res.label;
  else delete nextAliases[aliasKey];

  const isDefaultDualHide = isDualHide && res.icon === 'fa-regular fa-eye-slash|fa-regular fa-eye';
  if (res.icon && res.icon !== defaultIcon && !isDefaultDualHide) nextIcons[aliasKey] = res.icon;
  else delete nextIcons[aliasKey];

  store.update({ nativeAliases: nextAliases, nativeCustomIcons: nextIcons });
  return {
    displayLabel: res.label || translateNativeLabel(rawLabel),
    primaryIcon: res.primaryIcon || res.icon || defaultIcon || 'fa-solid fa-puzzle-piece',
  };
}

function openBuiltinCatalogModal(onChanged) {
  const existingModal = doc.getElementById('stqm-catalog-overlay');
  if (existingModal) existingModal.remove();

  const overlay = doc.createElement('div');
  overlay.id = 'stqm-catalog-overlay';
  overlay.className = 'stqm-modal-overlay';

  const cats = ['quick', 'tools'];
  const activeSet = new Set(store.get().activeBuiltinIds || []);
  const groupsHtml = cats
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
      <div class="stqm-cat-body">${groupsHtml}</div>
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

function renderSettingsItemsTab(contentEl, onRerender) {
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
      if (typeof onRerender === 'function') onRerender();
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
      if (typeof onRerender === 'function') onRerender();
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
      if (!getUnifiedMenuOrder(store.get()).length) {
        if (typeof onRerender === 'function') onRerender();
      } else {
        syncReorderDisabledState();
      }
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
            ? '动态双态项：文字可用 | 或 / 分隔（如：全屏/退出），下方可分别选择两个状态的图标'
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
        const res = await editNativeItemAppearance({
          source: m.source,
          key: m.key,
          rawLabel: m.label,
          defaultIcon: m.icon,
        });
        if (!res) return;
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
