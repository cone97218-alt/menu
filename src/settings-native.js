// Settings Tab 3: Native Message Bar, Hamburger & Wand Customizer (in-place toggles, zero scroll jump)

function renderSettingsNativeTab(contentEl, onRerender) {
  const s = store.get();
  const { hamburger, wand, mesbar, qr } = scanNativeMenus();
  const mirroredSet = new Set((s.mirroredNativeItems || []).map((m) => `${m.source}::${m.key}`));

  const getHiddenMap = (curState, source) => {
    if (source === 'hamburger') return curState.hiddenHamburger || {};
    if (source === 'wand') return curState.hiddenWand || {};
    if (source === 'qr') return curState.hiddenQr || {};
    return curState.hiddenMesbar || {};
  };

  const getStoreMapKey = (source) => {
    if (source === 'hamburger') return 'hiddenHamburger';
    if (source === 'wand') return 'hiddenWand';
    if (source === 'qr') return 'hiddenQr';
    return 'hiddenMesbar';
  };

  const getListBySource = (source) => {
    if (source === 'hamburger') return hamburger;
    if (source === 'wand') return wand;
    if (source === 'qr') return qr;
    return mesbar;
  };

  const buildGroupHtml = (title, icon, source, items) => {
    const hiddenMap = getHiddenMap(s, source);
    const hiddenCount = items.filter((it) => hiddenMap[it.key]).length;
    // 默认折叠，只有显式记成 false 才展开
    const collapsed = (s.nativeGroupCollapsed || {})[source] !== false;
    const rows = items.length
      ? items
          .map((it) => {
            const showInNative = !hiddenMap[it.key];
            const inContext = mirroredSet.has(`${source}::${it.key}`);
            const primaryIco = it.icon && it.icon.includes('|') ? it.icon.split('|')[0].trim() : it.icon;
            return `
              <div class="stqm-native-row" data-source="${source}" data-key="${escapeHtml(it.key)}" data-label="${escapeHtml(it.label)}" data-raw="${escapeHtml(it.rawLabel)}" data-icon="${escapeHtml(primaryIco)}" data-selector="${escapeHtml(it.selector || '')}" data-danger="${it.isDanger ? '1' : ''}">
                <div class="stqm-native-label" title="${escapeHtml(it.rawLabel)}">
                  <i class="${escapeHtml(primaryIco)}"></i>
                  <span class="stqm-nat-text">${escapeHtml(it.label)}</span>
                </div>
                <div class="stqm-native-toggles">
                  <button type="button" class="stqm-icon-btn stqm-nat-rename" title="自定义图标与文字">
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
      : `<div class="stqm-empty-hint">${source === 'mesbar' ? '当前聊天暂无消息，发送或打开对话后点右上角重扫' : (source === 'qr' ? '未检测到 QR 按钮，请确认 QR 栏已开启后点右上角重扫' : '未检测到条目')}</div>`;

    return `
      <div class="stqm-card stqm-card-tight${collapsed ? ' is-collapsed' : ''}" data-native-group="${source}">
        <div class="stqm-group-title">
          <span class="stqm-group-heading">
            <i class="fa-solid fa-chevron-down stqm-group-chevron"></i>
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
    ${buildGroupHtml('QR 快捷按钮', 'fa-solid fa-bolt', 'qr', qr)}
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
    if (typeof onRerender === 'function') onRerender();
    notify('info', '已重新扫描消息栏、汉堡、魔法棒与 QR 栏');
  });

  // 分组折叠：点标题栏切换，状态写入 store（下次打开保持）
  contentEl.querySelectorAll('[data-native-group]').forEach((card) => {
    const source = card.dataset.nativeGroup;
    const head = card.querySelector('.stqm-group-title');
    if (!head) return;
    head.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const collapsed = card.classList.toggle('is-collapsed');
      const map = { ...(store.get().nativeGroupCollapsed || {}), [source]: collapsed };
      store.update({ nativeGroupCollapsed: map });
    });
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

    row.querySelector('.stqm-nat-rename').addEventListener('click', async () => {
      const res = await editNativeItemAppearance({
        source,
        key,
        rawLabel: row.dataset.raw || label,
        defaultIcon: icon,
      });
      if (!res) return;
      row.dataset.label = res.displayLabel;
      row.dataset.icon = res.primaryIcon;
      const textEl = row.querySelector('.stqm-nat-text');
      const icoEl = row.querySelector('.stqm-native-label i');
      if (textEl) textEl.textContent = res.displayLabel;
      if (icoEl) icoEl.className = res.primaryIcon;
    });
  });
}
