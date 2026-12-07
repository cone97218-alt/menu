// Built-in SmartTheme-adaptive modals (zero native confirm/prompt/alert)
// All overlays stop click/pointer propagation so closing a modal NEVER collapses ST's top-bar Extensions drawer.

function isolateOverlayFromSTDrawer(overlay) {
  if ((store.get().menuTheme || 'auto') === 'auto') {
    applyMenuTheme('auto');
  }
  const stop = (e) => e.stopPropagation();
  overlay.addEventListener('pointerdown', stop);
  overlay.addEventListener('mousedown', stop);
  overlay.addEventListener('touchstart', stop, { passive: true });
  overlay.addEventListener('click', stop);
}

function openConfirmDialog({
  title = '确认操作',
  message = '',
  confirmText = '确定',
  cancelText = '取消',
  danger = false,
} = {}) {
  return new Promise((resolve) => {
    const overlay = doc.createElement('div');
    overlay.className = 'stqm-modal-overlay';
    overlay.innerHTML = `
      <div class="stqm-dialog" role="dialog" aria-modal="true">
        <div class="stqm-dialog-header">
          <span class="stqm-dialog-title">${escapeHtml(title)}</span>
          <button type="button" class="stqm-icon-btn stqm-dialog-close" aria-label="关闭">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="stqm-dialog-body">${escapeHtml(message)}</div>
        <div class="stqm-dialog-footer">
          <button type="button" class="stqm-btn stqm-btn-ghost stqm-dialog-cancel">${escapeHtml(cancelText)}</button>
          <button type="button" class="stqm-btn ${danger ? 'stqm-btn-danger' : 'stqm-btn-primary'} stqm-dialog-ok">${escapeHtml(confirmText)}</button>
        </div>
      </div>
    `;

    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      doc.removeEventListener('keydown', onKeyDown, true);
      overlay.classList.remove('is-open');
      setTimeout(() => overlay.remove(), 140);
      resolve(result);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        finish(false);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        finish(true);
      }
    };

    isolateOverlayFromSTDrawer(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) finish(false);
    });
    overlay.querySelector('.stqm-dialog-close').addEventListener('click', () => finish(false));
    overlay.querySelector('.stqm-dialog-cancel').addEventListener('click', () => finish(false));
    overlay.querySelector('.stqm-dialog-ok').addEventListener('click', () => finish(true));

    doc.addEventListener('keydown', onKeyDown, true);
    doc.body.appendChild(overlay);
    void overlay.offsetWidth;
    overlay.classList.add('is-open');
  });
}

function openPromptDialog({
  title = '请输入',
  message = '',
  placeholder = '',
  defaultValue = '',
  confirmText = '确定',
  cancelText = '取消',
} = {}) {
  return new Promise((resolve) => {
    const overlay = doc.createElement('div');
    overlay.className = 'stqm-modal-overlay';
    overlay.innerHTML = `
      <div class="stqm-dialog" role="dialog" aria-modal="true">
        <div class="stqm-dialog-header">
          <span class="stqm-dialog-title">${escapeHtml(title)}</span>
          <button type="button" class="stqm-icon-btn stqm-dialog-close" aria-label="关闭">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="stqm-dialog-body">
          ${message ? `<div class="stqm-dialog-msg">${escapeHtml(message)}</div>` : ''}
          <input type="text" class="stqm-input stqm-dialog-input" placeholder="${escapeHtml(placeholder)}" />
        </div>
        <div class="stqm-dialog-footer">
          <button type="button" class="stqm-btn stqm-btn-ghost stqm-dialog-cancel">${escapeHtml(cancelText)}</button>
          <button type="button" class="stqm-btn stqm-btn-primary stqm-dialog-ok">${escapeHtml(confirmText)}</button>
        </div>
      </div>
    `;

    const input = overlay.querySelector('.stqm-dialog-input');
    input.value = defaultValue;

    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      doc.removeEventListener('keydown', onKeyDown, true);
      overlay.classList.remove('is-open');
      setTimeout(() => overlay.remove(), 140);
      resolve(result);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        finish(null);
      } else if (e.key === 'Enter' && doc.activeElement === input) {
        e.preventDefault();
        e.stopPropagation();
        finish(input.value);
      }
    };

    isolateOverlayFromSTDrawer(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) finish(null);
    });
    overlay.querySelector('.stqm-dialog-close').addEventListener('click', () => finish(null));
    overlay.querySelector('.stqm-dialog-cancel').addEventListener('click', () => finish(null));
    overlay.querySelector('.stqm-dialog-ok').addEventListener('click', () => finish(input.value));

    doc.addEventListener('keydown', onKeyDown, true);
    doc.body.appendChild(overlay);
    void overlay.offsetWidth;
    overlay.classList.add('is-open');
    setTimeout(() => {
      input.focus();
      input.select();
    }, 30);
  });
}

// Unified Icon + Label Customization Dialog (supports optional dual-state icon pair via dualStateLabels)
function openIconLabelDialog({
  title = '自定义图标与文字',
  subtitle = '',
  defaultLabel = '',
  defaultIcon = 'fa-solid fa-bolt',
  defaultAltIcon = '',
  dualStateLabels = null, // e.g. ['隐藏时', '显示时']
  placeholder = '留空则恢复默认文字',
  hideLabelInput = false,
} = {}) {
  return new Promise((resolve) => {
    const overlay = doc.createElement('div');
    overlay.className = 'stqm-modal-overlay';

    const isDual = Array.isArray(dualStateLabels) && dualStateLabels.length === 2;
    let iconA = defaultIcon || 'fa-solid fa-bolt';
    let iconB = defaultAltIcon || iconA;
    if (isDual && iconA.includes('|')) {
      const [a, b] = iconA.split('|').map((s) => s.trim());
      iconA = a || 'fa-solid fa-bolt';
      iconB = b || defaultAltIcon || iconA;
    }
    let activeSlot = 0; // 0 = iconA, 1 = iconB
    const getCurIcon = () => (activeSlot === 1 ? iconB : iconA);

    const gridHtml = ICON_PRESETS.map(
      (ic) => `
        <button type="button" class="stqm-icon-pick-btn ${ic === iconA ? 'is-selected' : ''}" data-ic="${escapeHtml(ic)}" title="${escapeHtml(ic)}">
          <i class="${escapeHtml(ic)}"></i>
        </button>
      `
    ).join('');

    const dualTabsHtml = isDual
      ? `
        <div class="stqm-segmented-tabs stqm-dual-icon-tabs">
          <button type="button" class="stqm-tab-btn is-active" data-slot="0">${escapeHtml(dualStateLabels[0])}图标</button>
          <button type="button" class="stqm-tab-btn" data-slot="1">${escapeHtml(dualStateLabels[1])}图标</button>
        </div>
      `
      : '';

    overlay.innerHTML = `
      <div class="stqm-dialog stqm-icon-dialog" role="dialog" aria-modal="true">
        <div class="stqm-dialog-header">
          <span class="stqm-dialog-title">${escapeHtml(title)}</span>
          <button type="button" class="stqm-icon-btn stqm-dialog-close" aria-label="关闭">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="stqm-dialog-body" style="display:flex;flex-direction:column;gap:12px;">
          ${subtitle ? `<div class="stqm-row-desc">${escapeHtml(subtitle)}</div>` : ''}
          ${
            hideLabelInput
              ? ''
              : `<div style="display:flex;flex-direction:column;gap:5px;">
                   <span class="stqm-row-label">显示文字</span>
                   <input type="text" class="stqm-input stqm-il-label" placeholder="${escapeHtml(placeholder)}" />
                 </div>`
          }
          <div style="display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              ${isDual ? dualTabsHtml : '<span class="stqm-row-label">选择图标</span>'}
              <span class="stqm-il-preview"><i class="${escapeHtml(iconA)}"></i></span>
            </div>
            <div class="stqm-icon-grid">${gridHtml}</div>
            <input type="text" class="stqm-input stqm-il-custom-icon" placeholder="或手动输入 Font Awesome 类名，如 fa-solid fa-star" />
          </div>
        </div>
        <div class="stqm-dialog-footer">
          <button type="button" class="stqm-btn stqm-btn-ghost stqm-dialog-cancel">取消</button>
          <button type="button" class="stqm-btn stqm-btn-primary stqm-dialog-ok">保存</button>
        </div>
      </div>
    `;

    const labelInput = overlay.querySelector('.stqm-il-label');
    const customIconInput = overlay.querySelector('.stqm-il-custom-icon');
    const previewIco = overlay.querySelector('.stqm-il-preview i');
    if (labelInput) labelInput.value = defaultLabel || '';
    customIconInput.value = iconA;

    const refreshIconUI = () => {
      const cur = getCurIcon();
      if (previewIco) previewIco.className = cur;
      customIconInput.value = cur;
      overlay.querySelectorAll('.stqm-icon-pick-btn').forEach((b) => {
        b.classList.toggle('is-selected', b.dataset.ic === cur);
      });
    };

    const setCurIcon = (ic) => {
      const clean = ic.trim() || (activeSlot === 1 ? defaultAltIcon || defaultIcon : defaultIcon) || 'fa-solid fa-bolt';
      if (activeSlot === 1) iconB = clean;
      else iconA = clean;
      if (previewIco) previewIco.className = clean;
      overlay.querySelectorAll('.stqm-icon-pick-btn').forEach((b) => {
        b.classList.toggle('is-selected', b.dataset.ic === clean);
      });
    };

    if (isDual) {
      overlay.querySelectorAll('.stqm-dual-icon-tabs .stqm-tab-btn').forEach((tab) => {
        tab.addEventListener('click', () => {
          activeSlot = Number(tab.dataset.slot) || 0;
          overlay.querySelectorAll('.stqm-dual-icon-tabs .stqm-tab-btn').forEach((t) =>
            t.classList.toggle('is-active', t === tab)
          );
          refreshIconUI();
        });
      });
    }

    overlay.querySelector('.stqm-icon-grid').addEventListener('click', (e) => {
      const btn = e.target.closest('.stqm-icon-pick-btn');
      if (!btn) return;
      customIconInput.value = btn.dataset.ic;
      setCurIcon(btn.dataset.ic);
    });

    customIconInput.addEventListener('input', () => {
      setCurIcon(customIconInput.value);
    });

    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      doc.removeEventListener('keydown', onKeyDown, true);
      overlay.classList.remove('is-open');
      setTimeout(() => overlay.remove(), 140);
      resolve(result);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        finish(null);
      }
    };

    isolateOverlayFromSTDrawer(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) finish(null);
    });
    overlay.querySelector('.stqm-dialog-close').addEventListener('click', () => finish(null));
    overlay.querySelector('.stqm-dialog-cancel').addEventListener('click', () => finish(null));
    overlay.querySelector('.stqm-dialog-ok').addEventListener('click', () => {
      finish({
        label: labelInput ? labelInput.value.trim() : defaultLabel,
        icon: isDual ? `${iconA}|${iconB}` : iconA,
        primaryIcon: iconA,
      });
    });

    doc.addEventListener('keydown', onKeyDown, true);
    doc.body.appendChild(overlay);
    void overlay.offsetWidth;
    overlay.classList.add('is-open');
    if (labelInput) setTimeout(() => labelInput.focus(), 30);
  });
}
