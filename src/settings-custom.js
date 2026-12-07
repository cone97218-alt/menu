// Settings Tab 4: Custom Buttons (JS code snippets, Click Recorder, Slash Commands)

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

function renderSettingsCustomTab(contentEl, onRerender) {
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
                  <button type="button" class="stqm-icon-badge" data-cop="icon" title="自定义图标与名称">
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
        外部扩展联动推荐使用「添加 JS 代码」；点击按钮左侧图标可自定义图标与名称。
      </div>
      <div class="stqm-custom-list">${listHtml}</div>
    </div>
  `;

  contentEl.querySelector('.stqm-act-add-js').addEventListener('click', () => {
    openCustomJsModal(null, () => {
      if (typeof onRerender === 'function') onRerender();
    });
  });

  contentEl.querySelector('.stqm-act-record').addEventListener('click', () => {
    startClickRecorder(() => {
      if (typeof onRerender === 'function') onRerender();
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
    if (typeof onRerender === 'function') onRerender();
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
        const next = cur.customButtons.map((x) =>
          x.id === cid ? { ...x, label: res.label || target.label, icon: res.icon || target.icon } : x
        );
        store.update({ customButtons: next });
        if (typeof onRerender === 'function') onRerender();
      }
    } else if (op === 'edit') {
      if (target.type === 'js') {
        openCustomJsModal(target, () => {
          if (typeof onRerender === 'function') onRerender();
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
          if (typeof onRerender === 'function') onRerender();
        }
      }
    } else if (op === 'toggleMode') {
      const next = cur.customButtons.map((x) => (x.id === cid ? { ...x, onlyLastStep: !x.onlyLastStep } : x));
      store.update({ customButtons: next });
      if (typeof onRerender === 'function') onRerender();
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
      if (typeof onRerender === 'function') onRerender();
    }
  });
}
