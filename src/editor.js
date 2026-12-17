// Dual-mode Enhanced Message Editor:
// 1. Segmented Card View (lossless source-based splitting with code-fence & <think> protection)
// 2. Full-Text View (search & replace, char count, jump top/bottom)

function parseSourceIntoSegments(rawText) {
  const text = String(rawText ?? '');
  if (!text) return [{ text: '', sep: '', kind: 'text' }];

  const lines = text.split('\n');
  const blocks = [];
  let buf = [];
  let inCodeFence = false;
  let fenceChar = '';
  let openXmlTag = null; // e.g. 'think', 'thinking', 'details'
  const protectedTags = ['think', 'thinking', 'thought', 'details'];

  const flushBlock = (sep, kind = 'text') => {
    if (buf.length === 0) return;
    blocks.push({ text: buf.join('\n'), sep, kind });
    buf = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Detect fenced code blocks
    if (!openXmlTag) {
      const fenceMatch = trimmed.match(/^(`{3,}|~{3,})/);
      if (fenceMatch) {
        if (!inCodeFence) {
          if (buf.length) flushBlock('\n', 'text');
          inCodeFence = true;
          fenceChar = fenceMatch[1][0];
          buf.push(line);
          continue;
        } else if (trimmed.startsWith(fenceChar.repeat(3))) {
          buf.push(line);
          inCodeFence = false;
          fenceChar = '';
          const nextIsBlank = i + 1 < lines.length && lines[i + 1].trim() === '';
          flushBlock(nextIsBlank ? '\n\n' : (i + 1 < lines.length ? '\n' : ''), 'code');
          if (nextIsBlank) i++;
          continue;
        }
      }
    }

    if (inCodeFence) {
      buf.push(line);
      continue;
    }

    // Detect protected XML-like blocks (<think>...</think>, <details>...</details>)
    if (!openXmlTag) {
      let matchedOpen = null;
      for (const tag of protectedTags) {
        const openRe = new RegExp(`<${tag}(?:\\s[^>]*)?>`, 'i');
        const closeRe = new RegExp(`</${tag}>`, 'i');
        if (openRe.test(line)) {
          if (!closeRe.test(line)) {
            matchedOpen = tag;
          } else {
            // Single-line protected tag
            if (buf.length) flushBlock('\n', 'text');
            buf.push(line);
            const nextIsBlank = i + 1 < lines.length && lines[i + 1].trim() === '';
            flushBlock(nextIsBlank ? '\n\n' : (i + 1 < lines.length ? '\n' : ''), tag);
            if (nextIsBlank) i++;
            matchedOpen = '__DONE__';
          }
          break;
        }
      }
      if (matchedOpen === '__DONE__') continue;
      if (matchedOpen) {
        if (buf.length) flushBlock('\n', 'text');
        openXmlTag = matchedOpen;
        buf.push(line);
        continue;
      }
    } else {
      buf.push(line);
      const closeRe = new RegExp(`</${openXmlTag}>`, 'i');
      if (closeRe.test(line)) {
        const kind = openXmlTag;
        openXmlTag = null;
        const nextIsBlank = i + 1 < lines.length && lines[i + 1].trim() === '';
        flushBlock(nextIsBlank ? '\n\n' : (i + 1 < lines.length ? '\n' : ''), kind);
        if (nextIsBlank) i++;
      }
      continue;
    }

    // Normal paragraph boundary: blank line or single newline per paragraph
    if (trimmed === '') {
      if (buf.length) {
        // Count consecutive blank lines to preserve exact spacing
        let sep = '\n';
        while (i < lines.length && lines[i].trim() === '') {
          sep += '\n';
          i++;
        }
        i--;
        flushBlock(sep, 'text');
      } else {
        blocks.push({ text: '', sep: '\n', kind: 'text' });
      }
    } else {
      // Split by each non-empty line so novels without blank lines still split cleanly into paragraphs
      buf.push(line);
      const nextLine = lines[i + 1];
      if (nextLine === undefined) {
        flushBlock('', 'text');
      } else if (nextLine.trim() === '') {
        let sep = '\n';
        let j = i + 1;
        while (j < lines.length && lines[j].trim() === '') {
          sep += '\n';
          j++;
        }
        flushBlock(sep, 'text');
        i = j - 1;
      } else {
        flushBlock('\n', 'text');
      }
    }
  }

  if (buf.length) {
    flushBlock('', inCodeFence ? 'code' : (openXmlTag || 'text'));
  }

  return blocks.length ? blocks : [{ text: '', sep: '', kind: 'text' }];
}

const ICON_DELETE_ABOVE =
  '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12.5h11M5.5 3.5l5 5M10.5 3.5l-5 5"/></svg>';
const ICON_DELETE_BELOW =
  '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3.5h11M5.5 7.5l5 5M10.5 7.5l-5 5"/></svg>';

function joinSegmentsToSource(segments) {
  let out = '';
  for (let i = 0; i < segments.length; i++) {
    out += segments[i].text;
    if (i < segments.length - 1) {
      out += segments[i].sep || '\n\n';
    }
  }
  return out;
}

function findMatchingSegmentIndex(segments, snippet) {
  if (!snippet || snippet.length < 2) return -1;
  const clean = snippet.replace(/\s+/g, '').slice(0, 32);
  if (!clean) return -1;
  for (let i = 0; i < segments.length; i++) {
    const segClean = segments[i].text.replace(/\s+/g, '');
    if (segClean.includes(clean)) return i;
  }
  const shortClean = clean.slice(0, 12);
  if (shortClean.length >= 3) {
    for (let i = 0; i < segments.length; i++) {
      const segClean = segments[i].text.replace(/\s+/g, '');
      if (segClean.includes(shortClean)) return i;
    }
  }
  return -1;
}

function openEnhancedEditor(mesId, options = {}) {
  const ctx = getSTContext();
  const chat = ctx?.chat;
  if (!chat || !chat[mesId]) {
    notify('warning', '未找到目标消息');
    return;
  }

  const existing = doc.getElementById('stqm-editor-overlay');
  if (existing) existing.remove();

  const message = chat[mesId];
  const originalText = String(message.mes ?? '');
  const charName = message.name || (message.is_user ? 'User' : 'AI');

  let mode = options.mode || store.get().lastEditorMode || 'segmented';
  let currentText = originalText;
  let segments = parseSourceIntoSegments(currentText);
  let activeSegIdx = -1;
  let showFindBar = false;

  const overlay = doc.createElement('div');
  overlay.id = 'stqm-editor-overlay';
  overlay.className = 'stqm-modal-overlay';
  overlay.innerHTML = `
    <div class="stqm-panel stqm-editor-panel" role="dialog" aria-modal="true" aria-label="编辑消息">
      <div class="stqm-panel-header">
        <div class="stqm-panel-title stqm-ed-title">
          <i class="fa-solid fa-pen-to-square" aria-hidden="true"></i>
          <span class="stqm-badge" title="#${mesId} · ${escapeHtml(charName)}">#${mesId} · ${escapeHtml(charName)}</span>
        </div>
        <div class="stqm-editor-header-right">
          <div class="stqm-segmented-tabs">
            <button type="button" class="stqm-tab-btn" data-mode="segmented">分段</button>
            <button type="button" class="stqm-tab-btn" data-mode="full">全文</button>
          </div>
          <button type="button" class="stqm-icon-btn stqm-ed-find-toggle" title="查找与替换">
            <i class="fa-solid fa-magnifying-glass"></i>
          </button>
          <button type="button" class="stqm-icon-btn stqm-ed-strip" title="批量清理标签内容">
            <i class="fa-solid fa-broom"></i>
          </button>
          <button type="button" class="stqm-icon-btn stqm-ed-close" aria-label="关闭">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>

      <div class="stqm-ed-findbar" style="display: none;">
        <input type="text" class="stqm-input stqm-ed-find-input" placeholder="查找内容..." />
        <input type="text" class="stqm-input stqm-ed-replace-input" placeholder="替换为..." />
        <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-primary stqm-ed-replace-all">全部替换</button>
      </div>

      <div class="stqm-ed-body">
        <div class="stqm-ed-seg-wrap"></div>
        <div class="stqm-ed-full-wrap" style="display: none;">
          <div class="stqm-ed-full-tools">
            <span class="stqm-ed-charcount"></span>
            <div class="stqm-ed-full-btns">
              <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-ed-top" title="回到顶部">
                <i class="fa-solid fa-angles-up"></i>
              </button>
              <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-ed-bottom" title="回到底部">
                <i class="fa-solid fa-angles-down"></i>
              </button>
            </div>
          </div>
          <textarea class="stqm-textarea stqm-ed-textarea" placeholder="输入消息内容..."></textarea>
        </div>
      </div>

      <div class="stqm-panel-footer">
        <div class="stqm-ed-footer-info">
          <span class="stqm-ed-status"></span>
        </div>
        <div class="stqm-ed-footer-btns">
          <button type="button" class="stqm-btn stqm-btn-ghost stqm-ed-revert" title="还原为未修改前的内容">还原</button>
          <button type="button" class="stqm-btn stqm-btn-ghost stqm-ed-cancel">取消</button>
          <button type="button" class="stqm-btn stqm-btn-primary stqm-ed-save">
            <i class="fa-solid fa-check"></i> 保存
          </button>
        </div>
      </div>
    </div>
  `;

  const segWrap = overlay.querySelector('.stqm-ed-seg-wrap');
  const fullWrap = overlay.querySelector('.stqm-ed-full-wrap');
  const fullTextarea = overlay.querySelector('.stqm-ed-textarea');
  const charCountEl = overlay.querySelector('.stqm-ed-charcount');
  const statusEl = overlay.querySelector('.stqm-ed-status');
  const findBar = overlay.querySelector('.stqm-ed-findbar');
  const findInput = overlay.querySelector('.stqm-ed-find-input');
  const replaceInput = overlay.querySelector('.stqm-ed-replace-input');
  const tabBtns = overlay.querySelectorAll('.stqm-tab-btn');

  function getLatestText() {
    if (mode === 'full') return fullTextarea.value;
    return joinSegmentsToSource(segments);
  }

  function updateStatus() {
    const text = getLatestText();
    const dirty = text !== originalText;
    charCountEl.textContent = `字数: ${text.length}`;
    statusEl.textContent = dirty
      ? `已修改 · ${text.length} 字 · ${segments.length} 段`
      : `${text.length} 字 · ${segments.length} 段`;
    statusEl.classList.toggle('is-dirty', dirty);
  }

  function autoResizeTextarea(ta) {
    ta.style.height = 'auto';
    ta.style.height = Math.max(54, Math.min(ta.scrollHeight + 4, 320)) + 'px';
  }

  function renderSegments(highlightIdx = -1) {
    segWrap.innerHTML = '';
    segments.forEach((seg, idx) => {
      const card = doc.createElement('div');
      card.className = 'stqm-seg-card';
      if (idx === activeSegIdx) card.classList.add('is-editing');
      if (idx === highlightIdx) card.classList.add('is-flash');

      const kindTag =
        seg.kind === 'code'
          ? '<span class="stqm-seg-tag">代码块</span>'
          : seg.kind !== 'text'
            ? `<span class="stqm-seg-tag">&lt;${escapeHtml(seg.kind)}&gt;</span>`
            : '';

      if (idx === activeSegIdx) {
        card.innerHTML = `
          <div class="stqm-seg-head">
            <span class="stqm-seg-num">第 ${idx + 1} 段 ${kindTag}</span>
            <div class="stqm-seg-actions">
              <button type="button" class="stqm-icon-btn" data-act="up" title="上移" ${idx === 0 ? 'disabled' : ''}><i class="fa-solid fa-arrow-up"></i></button>
              <button type="button" class="stqm-icon-btn" data-act="down" title="下移" ${idx === segments.length - 1 ? 'disabled' : ''}><i class="fa-solid fa-arrow-down"></i></button>
              <button type="button" class="stqm-icon-btn" data-act="insert" title="在下方插入段落"><i class="fa-solid fa-plus"></i></button>
              <button type="button" class="stqm-icon-btn" data-act="merge" title="与下一段合并" ${idx === segments.length - 1 ? 'disabled' : ''}><i class="fa-solid fa-object-group"></i></button>
              <button type="button" class="stqm-icon-btn is-danger" data-act="delete-above" title="删除这段以上" ${idx === 0 ? 'disabled' : ''}>${ICON_DELETE_ABOVE}</button>
              <button type="button" class="stqm-icon-btn is-danger" data-act="delete-below" title="删除这段以下" ${idx === segments.length - 1 ? 'disabled' : ''}>${ICON_DELETE_BELOW}</button>
              <button type="button" class="stqm-icon-btn is-danger" data-act="delete" title="删除本段"><i class="fa-regular fa-trash-can"></i></button>
              <button type="button" class="stqm-icon-btn is-ok" data-act="done" title="收起"><i class="fa-solid fa-check"></i></button>
            </div>
          </div>
          <textarea class="stqm-textarea stqm-seg-ta"></textarea>
        `;
        const ta = card.querySelector('.stqm-seg-ta');
        ta.value = seg.text;
        ta.addEventListener('input', () => {
          segments[idx].text = ta.value;
          autoResizeTextarea(ta);
          updateStatus();
        });
        setTimeout(() => {
          autoResizeTextarea(ta);
          ta.focus();
        }, 10);
      } else {
        const preview = seg.text.trim() ? seg.text : '(空行)';
        card.innerHTML = `
          <div class="stqm-seg-head">
            <span class="stqm-seg-num">第 ${idx + 1} 段 ${kindTag}</span>
            <div class="stqm-seg-actions">
              <button type="button" class="stqm-icon-btn" data-act="insert" title="在下方插入段落"><i class="fa-solid fa-plus"></i></button>
              <button type="button" class="stqm-icon-btn is-danger" data-act="delete-above" title="删除这段以上" ${idx === 0 ? 'disabled' : ''}>${ICON_DELETE_ABOVE}</button>
              <button type="button" class="stqm-icon-btn is-danger" data-act="delete-below" title="删除这段以下" ${idx === segments.length - 1 ? 'disabled' : ''}>${ICON_DELETE_BELOW}</button>
              <button type="button" class="stqm-icon-btn is-danger" data-act="delete" title="删除本段"><i class="fa-regular fa-trash-can"></i></button>
            </div>
          </div>
          <div class="stqm-seg-preview">${escapeHtml(preview)}</div>
        `;
      }

      card.addEventListener('click', (e) => {
        const actBtn = e.target.closest('button[data-act]');
        if (actBtn) {
          e.stopPropagation();
          const act = actBtn.dataset.act;
          if (act === 'done') {
            activeSegIdx = -1;
            renderSegments();
          } else if (act === 'insert') {
            segments.splice(idx + 1, 0, { text: '', sep: seg.sep || '\n\n', kind: 'text' });
            activeSegIdx = idx + 1;
            renderSegments();
            updateStatus();
          } else if (act === 'delete-above' && idx > 0) {
            segments.splice(0, idx);
            activeSegIdx = activeSegIdx >= idx ? activeSegIdx - idx : -1;
            renderSegments();
            updateStatus();
          } else if (act === 'delete-below' && idx < segments.length - 1) {
            segments.splice(idx + 1);
            if (activeSegIdx > idx) activeSegIdx = -1;
            renderSegments();
            updateStatus();
          } else if (act === 'delete') {
            if (segments.length === 1) {
              segments[0].text = '';
            } else {
              segments.splice(idx, 1);
            }
            activeSegIdx = -1;
            renderSegments();
            updateStatus();
          } else if (act === 'merge' && idx < segments.length - 1) {
            const joiner = segments[idx].sep || '\n';
            segments[idx].text = segments[idx].text + joiner + segments[idx + 1].text;
            segments[idx].sep = segments[idx + 1].sep;
            segments.splice(idx + 1, 1);
            activeSegIdx = idx;
            renderSegments();
            updateStatus();
          } else if (act === 'up' && idx > 0) {
            const tmp = segments[idx - 1];
            segments[idx - 1] = segments[idx];
            segments[idx] = tmp;
            activeSegIdx = idx - 1;
            renderSegments();
            updateStatus();
          } else if (act === 'down' && idx < segments.length - 1) {
            const tmp = segments[idx + 1];
            segments[idx + 1] = segments[idx];
            segments[idx] = tmp;
            activeSegIdx = idx + 1;
            renderSegments();
            updateStatus();
          }
          return;
        }

        if (idx !== activeSegIdx) {
          activeSegIdx = idx;
          renderSegments();
        }
      });

      segWrap.appendChild(card);
    });

    if (highlightIdx >= 0) {
      const targetCard = segWrap.children[highlightIdx];
      if (targetCard) {
        // Instant jump without slow smooth-scroll animation
        targetCard.scrollIntoView({ block: 'center', behavior: 'instant' });
      }
    }
  }

  function switchMode(nextMode) {
    if (nextMode === mode && (segWrap.children.length || fullWrap.style.display !== 'none')) return;
    currentText = getLatestText();
    mode = nextMode;
    store.update({ lastEditorMode: mode });

    tabBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.mode === mode));
    if (mode === 'segmented') {
      segments = parseSourceIntoSegments(currentText);
      activeSegIdx = -1;
      fullWrap.style.display = 'none';
      segWrap.style.display = 'flex';
      renderSegments();
    } else {
      fullTextarea.value = currentText;
      segWrap.style.display = 'none';
      fullWrap.style.display = 'flex';
      setTimeout(() => fullTextarea.focus(), 20);
    }
    updateStatus();
  }

  async function tryClose() {
    const latest = getLatestText();
    if (latest !== originalText) {
      const ok = await openConfirmDialog({
        title: '放弃未保存的修改',
        message: '消息内容已修改但尚未保存，确定要关闭编辑器吗？',
        confirmText: '放弃修改',
        cancelText: '继续编辑',
        danger: true,
      });
      if (!ok) return;
    }
    doc.removeEventListener('keydown', onKeyDown, true);
    overlay.classList.remove('is-open');
    setTimeout(() => overlay.remove(), 140);
  }

  async function handleSave() {
    const newText = getLatestText();
    doc.removeEventListener('keydown', onKeyDown, true);
    overlay.classList.remove('is-open');
    setTimeout(() => overlay.remove(), 140);

    if (newText === originalText) return;
    try {
      message.mes = newText;
      if (typeof ctx.updateMessageBlock === 'function') {
        await ctx.updateMessageBlock(mesId, message, { rerenderMessage: true });
      }
      if (typeof ctx.saveChat === 'function') {
        await ctx.saveChat();
      }
      notify('success', `第 #${mesId} 楼消息已保存`);
    } catch (err) {
      console.error('[ST-Menu] Save edited message failed:', err);
      notify('error', '保存消息失败: ' + (err?.message || String(err)));
    }
  }

  const onKeyDown = (e) => {
    // A nested dialog (e.g. batch tag cleaner) owns the keyboard while it is open
    if (doc.querySelector('.stqm-strip-dialog')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      tryClose();
    } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      e.stopPropagation();
      handleSave();
    }
  };

  tabBtns.forEach((b) => {
    b.addEventListener('click', () => switchMode(b.dataset.mode));
  });

  overlay.querySelector('.stqm-ed-find-toggle').addEventListener('click', () => {
    showFindBar = !showFindBar;
    findBar.style.display = showFindBar ? 'flex' : 'none';
    if (showFindBar) findInput.focus();
  });

  overlay.querySelector('.stqm-ed-replace-all').addEventListener('click', () => {
    const needle = findInput.value;
    if (!needle) {
      notify('info', '请输入要查找的内容');
      return;
    }
    const replacement = replaceInput.value;
    const before = getLatestText();
    const parts = before.split(needle);
    const count = parts.length - 1;
    if (count === 0) {
      notify('info', '未找到匹配内容');
      return;
    }
    const after = parts.join(replacement);
    currentText = after;
    segments = parseSourceIntoSegments(after);
    activeSegIdx = -1;
    if (mode === 'full') {
      fullTextarea.value = after;
    } else {
      renderSegments();
    }
    updateStatus();
    notify('success', `已替换 ${count} 处`);
  });

  overlay.querySelector('.stqm-ed-strip').addEventListener('click', async () => {
    const parsed = parseStripTagGroups(store.get().stripTagGroups);
    if (!parsed.groups.length) {
      notify('warning', '还没有配置清理规则：设置 → 消息菜单 → 常规 → 批量清理标签');
      return;
    }
    const before = getLatestText();
    const result = await openStripTagDialog({
      text: before,
      groups: parsed.groups,
      invalid: parsed.invalid,
    });
    if (!result) return;
    const after = result.text;
    if (after === before) {
      notify('info', '没有匹配到需要清理的标签块');
      return;
    }
    currentText = after;
    segments = parseSourceIntoSegments(after);
    activeSegIdx = -1;
    if (mode === 'full') {
      fullTextarea.value = after;
    } else {
      renderSegments();
    }
    updateStatus();
    notify('success', `已清理 ${result.stats.total} 处标签内容，减少 ${before.length - after.length} 字`);
  });

  fullTextarea.addEventListener('input', updateStatus);

  overlay.querySelector('.stqm-ed-top').addEventListener('click', () => {
    fullTextarea.scrollTo({ top: 0, behavior: 'smooth' });
    fullTextarea.focus();
    fullTextarea.setSelectionRange(0, 0);
  });

  overlay.querySelector('.stqm-ed-bottom').addEventListener('click', () => {
    fullTextarea.scrollTo({ top: fullTextarea.scrollHeight, behavior: 'smooth' });
    fullTextarea.focus();
    const len = fullTextarea.value.length;
    fullTextarea.setSelectionRange(len, len);
  });

  overlay.querySelector('.stqm-ed-revert').addEventListener('click', async () => {
    if (getLatestText() === originalText) return;
    const ok = await openConfirmDialog({
      title: '还原内容',
      message: '确定要撤销本次所有编辑并还原为原始内容吗？',
      confirmText: '还原',
      cancelText: '取消',
      danger: true,
    });
    if (!ok) return;
    currentText = originalText;
    if (mode === 'full') {
      fullTextarea.value = originalText;
    } else {
      segments = parseSourceIntoSegments(originalText);
      activeSegIdx = -1;
      renderSegments();
    }
    updateStatus();
  });

  overlay.querySelector('.stqm-ed-cancel').addEventListener('click', tryClose);
  overlay.querySelector('.stqm-ed-close').addEventListener('click', tryClose);
  overlay.querySelector('.stqm-ed-save').addEventListener('click', handleSave);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) tryClose();
  });
  doc.addEventListener('keydown', onKeyDown, true);

  // Initial render
  tabBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.mode === mode));
  if (mode === 'segmented') {
    const matchedIdx = findMatchingSegmentIndex(segments, options.clickedTextSnippet);
    if (matchedIdx >= 0) activeSegIdx = matchedIdx;
    segWrap.style.display = 'flex';
    fullWrap.style.display = 'none';
    renderSegments(matchedIdx);
  } else {
    fullTextarea.value = currentText;
    segWrap.style.display = 'none';
    fullWrap.style.display = 'flex';
  }
  updateStatus();

  doc.body.appendChild(overlay);
  void overlay.offsetWidth;
  overlay.classList.add('is-open');

  // Instant scroll to matched paragraph right after overlay is mounted
  if (mode === 'segmented' && activeSegIdx >= 0) {
    const targetCard = segWrap.children[activeSegIdx];
    if (targetCard) {
      targetCard.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
  }
}
