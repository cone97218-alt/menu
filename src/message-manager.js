// Batch message manager modal (select, range-select, batch hide/show, high-speed batch delete)

async function deleteMessagesBatch(targetIds) {
  if (!targetIds || targetIds.length === 0) return;
  const ctx = getSTContext();
  const chat = ctx?.chat;
  if (!chat || !chat.length) return;

  let scriptMod = null;
  try {
    scriptMod = await importST('/script.js');
  } catch {}

  if (scriptMod && typeof scriptMod.closeMessageEditor === 'function') {
    scriptMod.closeMessageEditor('all');
  }

  const sortedDescIds = [...new Set(targetIds)].sort((a, b) => b - a);
  const chatEl = doc.getElementById('chat');
  for (const id of sortedDescIds) {
    const mesEl = chatEl?.querySelector(`.mes[mesid="${id}"]`);
    if (mesEl) mesEl.remove();
    if (id >= 0 && id < chat.length) {
      chat.splice(id, 1);
    }
  }

  if (ctx.chatMetadata) {
    ctx.chatMetadata.tainted = true;
  }

  if (scriptMod && typeof scriptMod.updateViewMessageIds === 'function') {
    scriptMod.updateViewMessageIds(0);
  }
  if (scriptMod && typeof scriptMod.refreshSwipeButtons === 'function') {
    scriptMod.refreshSwipeButtons();
  }

  if (ctx.eventSource && ctx.eventTypes?.MESSAGE_DELETED) {
    ctx.eventSource.emit(ctx.eventTypes.MESSAGE_DELETED, chat.length);
  }
  if (typeof ctx.saveChat === 'function') {
    await ctx.saveChat();
  }
}

async function setMessagesHiddenBatch(targetIds, unhide) {
  if (!targetIds || targetIds.length === 0) return;
  const sorted = [...new Set(targetIds)].sort((a, b) => a - b);
  let chatsMod = null;
  try {
    chatsMod = await importST('/scripts/chats.js');
  } catch {}

  if (chatsMod && typeof chatsMod.hideChatMessageRange === 'function') {
    // Group contiguous ranges to minimize rerenders
    let start = sorted[0];
    let prev = sorted[0];
    for (let i = 1; i <= sorted.length; i++) {
      const cur = sorted[i];
      if (cur === prev + 1) {
        prev = cur;
      } else {
        await chatsMod.hideChatMessageRange(start, prev, unhide);
        start = cur;
        prev = cur;
      }
    }
    return;
  }

  notify('error', '无法调用 ST 隐藏消息接口');
}

function openMessageManagerModal(initialMesId) {
  const ctx = getSTContext();
  const chat = ctx?.chat;
  if (!chat || !chat.length) {
    notify('info', '当前对话暂无消息');
    return;
  }

  const existing = doc.getElementById('stqm-manager-overlay');
  if (existing) existing.remove();

  let rangeMode = false;
  let rangeStart = null;
  let searchQuery = '';
  const selectedIds = new Set();
  if (initialMesId != null && initialMesId >= 0 && initialMesId < chat.length) {
    selectedIds.add(initialMesId);
  }

  const overlay = doc.createElement('div');
  overlay.id = 'stqm-manager-overlay';
  overlay.className = 'stqm-modal-overlay';
  overlay.innerHTML = `
    <div class="stqm-panel stqm-manager-panel" role="dialog" aria-modal="true">
      <div class="stqm-panel-header">
        <div class="stqm-panel-title">
          <i class="fa-solid fa-list-check"></i>
          <span>批量管理消息</span>
          <span class="stqm-badge stqm-mgr-count">已选 0 / ${chat.length}</span>
        </div>
        <button type="button" class="stqm-icon-btn stqm-mgr-close" aria-label="关闭">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="stqm-mgr-toolbar">
        <div class="stqm-search-wrap">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" class="stqm-input stqm-mgr-search" placeholder="搜索楼层号、角色名或内容..." />
        </div>
        <div class="stqm-mgr-quick-btns">
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost" data-act="all">全选</button>
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost" data-act="invert">反选</button>
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost" data-act="clear">清空</button>
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-mgr-range-btn" data-act="range" title="点击起点楼层再点终点楼层即可连选">
            <i class="fa-solid fa-arrows-left-right-to-line"></i> 连选区间
          </button>
        </div>
      </div>

      <div class="stqm-mgr-list"></div>

      <div class="stqm-panel-footer">
        <div class="stqm-mgr-footer-left">
          <button type="button" class="stqm-btn stqm-btn-ghost" data-op="hide">
            <i class="fa-regular fa-eye-slash"></i> 隐藏所选
          </button>
          <button type="button" class="stqm-btn stqm-btn-ghost" data-op="show">
            <i class="fa-regular fa-eye"></i> 显示所选
          </button>
        </div>
        <button type="button" class="stqm-btn stqm-btn-danger" data-op="delete">
          <i class="fa-regular fa-trash-can"></i> 删除所选
        </button>
      </div>
    </div>
  `;

  const listEl = overlay.querySelector('.stqm-mgr-list');
  const countEl = overlay.querySelector('.stqm-mgr-count');
  const searchInput = overlay.querySelector('.stqm-mgr-search');
  const rangeBtn = overlay.querySelector('.stqm-mgr-range-btn');

  function getFilteredIndices() {
    const curChat = ctx.chat || [];
    const q = searchQuery.trim().toLowerCase();
    const res = [];
    for (let i = 0; i < curChat.length; i++) {
      const m = curChat[i];
      const name = (m.name || (m.is_user ? 'User' : 'AI')).toLowerCase();
      const text = (m.mes || '').toLowerCase();
      if (!q || String(i).includes(q) || name.includes(q) || text.includes(q)) {
        res.push(i);
      }
    }
    return res;
  }

  function updateCount() {
    const total = (ctx.chat || []).length;
    countEl.textContent = `已选 ${selectedIds.size} / ${total}`;
  }

  function renderList() {
    const curChat = ctx.chat || [];
    const indices = getFilteredIndices();
    if (!indices.length) {
      listEl.innerHTML = '<div class="stqm-empty-hint">没有匹配的消息</div>';
      updateCount();
      return;
    }

    const parts = indices.map((idx) => {
      const msg = curChat[idx];
      const name = msg.name || (msg.is_user ? 'User' : 'AI');
      const raw = (msg.mes || '').replace(/\s+/g, ' ').trim();
      const preview = raw.length > 48 ? raw.slice(0, 48) + '...' : (raw || '(空消息)');
      const isHidden = Boolean(msg.is_system || msg.extra?.is_system);
      const checked = selectedIds.has(idx);
      const isStart = rangeMode && rangeStart === idx;
      return `
        <div class="stqm-mgr-row ${isHidden ? 'is-hidden' : ''} ${checked ? 'is-selected' : ''} ${isStart ? 'is-range-start' : ''}" data-idx="${idx}">
          <input type="checkbox" class="stqm-checkbox" ${checked ? 'checked' : ''} tabindex="-1" />
          <span class="stqm-mgr-id">#${idx}</span>
          <span class="stqm-mgr-name">${escapeHtml(name)}</span>
          ${isHidden ? '<span class="stqm-tag-hidden">已隐藏</span>' : ''}
          <span class="stqm-mgr-preview">${escapeHtml(preview)}</span>
        </div>
      `;
    });
    listEl.innerHTML = parts.join('');
    updateCount();
  }

  function closeModal() {
    doc.removeEventListener('keydown', onKeyDown, true);
    overlay.classList.remove('is-open');
    setTimeout(() => overlay.remove(), 140);
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeModal();
    }
  };

  listEl.addEventListener('click', (e) => {
    const row = e.target.closest('.stqm-mgr-row');
    if (!row) return;
    const idx = Number(row.dataset.idx);
    if (Number.isNaN(idx)) return;

    if (rangeMode) {
      if (rangeStart === null) {
        rangeStart = idx;
        selectedIds.add(idx);
        notify('info', `已选起点 #${idx}，请再点终点楼层`);
      } else {
        const a = Math.min(rangeStart, idx);
        const b = Math.max(rangeStart, idx);
        for (let k = a; k <= b; k++) selectedIds.add(k);
        rangeStart = null;
        rangeMode = false;
        rangeBtn.classList.remove('is-active');
      }
    } else if (e.shiftKey && rangeStart !== null) {
      const a = Math.min(rangeStart, idx);
      const b = Math.max(rangeStart, idx);
      for (let k = a; k <= b; k++) selectedIds.add(k);
      rangeStart = idx;
    } else {
      if (selectedIds.has(idx)) selectedIds.delete(idx);
      else selectedIds.add(idx);
      rangeStart = idx;
    }
    renderList();
  });

  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value;
    renderList();
  });

  overlay.querySelector('.stqm-mgr-quick-btns').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;
    const filtered = getFilteredIndices();
    if (act === 'all') {
      filtered.forEach((i) => selectedIds.add(i));
    } else if (act === 'invert') {
      filtered.forEach((i) => {
        if (selectedIds.has(i)) selectedIds.delete(i);
        else selectedIds.add(i);
      });
    } else if (act === 'clear') {
      selectedIds.clear();
      rangeStart = null;
    } else if (act === 'range') {
      rangeMode = !rangeMode;
      rangeStart = null;
      rangeBtn.classList.toggle('is-active', rangeMode);
      if (rangeMode) notify('info', '连选已开启：请依次点击起点和终点楼层');
    }
    renderList();
  });

  overlay.querySelector('.stqm-panel-footer').addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-op]');
    if (!btn) return;
    const op = btn.dataset.op;
    const ids = Array.from(selectedIds).sort((a, b) => a - b);
    if (!ids.length) {
      notify('info', '请先选择至少一条消息');
      return;
    }

    if (op === 'hide') {
      await setMessagesHiddenBatch(ids, false);
      notify('success', `已隐藏 ${ids.length} 条消息`);
      renderList();
    } else if (op === 'show') {
      await setMessagesHiddenBatch(ids, true);
      notify('success', `已显示 ${ids.length} 条消息`);
      renderList();
    } else if (op === 'delete') {
      const ok = await openConfirmDialog({
        title: '批量删除消息',
        message: `确定要永久删除选中的 ${ids.length} 条消息吗？此操作无法撤销。`,
        confirmText: `删除 ${ids.length} 条`,
        cancelText: '取消',
        danger: true,
      });
      if (!ok) return;
      await deleteMessagesBatch(ids);
      selectedIds.clear();
      notify('success', `已批量删除 ${ids.length} 条消息`);
      if (!(ctx.chat || []).length) {
        closeModal();
      } else {
        renderList();
      }
    }
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  overlay.querySelector('.stqm-mgr-close').addEventListener('click', closeModal);
  doc.addEventListener('keydown', onKeyDown, true);

  renderList();
  doc.body.appendChild(overlay);
  void overlay.offsetWidth;
  overlay.classList.add('is-open');

  // Scroll initial selected message into view
  if (initialMesId != null) {
    const targetRow = listEl.querySelector(`.stqm-mgr-row[data-idx="${initialMesId}"]`);
    if (targetRow) targetRow.scrollIntoView({ block: 'center' });
  }
}
