// Batch tag-block cleaner for the enhanced editor (works in BOTH segmented & full mode).
// Rules are user-maintained in Settings > 常规 > 批量清理标签 (store key: stripTagGroups).
//
// Rule syntax, one rule per line:
//   think                      -> removes <think ...>...</think> (attributes allowed)
//   <状态栏> => </状态栏>       -> removes anything wrapped by those literal markers
//   《设定》 -> 《/设定》        -> same, '->' / '→' also accepted
// Blank lines and lines starting with '#' or '//' are ignored.

const STRIP_TAG_ARROW_RE = /\s*(?:=>|->|→|＝＞)\s*/;
const STRIP_TAG_NAME_RE = /^[A-Za-z][\w.:-]*$/;

function escapeRegExpString(str) {
  return String(str == null ? '' : str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseStripTagGroups(raw) {
  const groups = [];
  const invalid = [];
  const lines = String(raw == null ? '' : raw).split(/\r?\n/);

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    if (trimmed.startsWith('#') || trimmed.startsWith('//')) return;

    if (STRIP_TAG_ARROW_RE.test(trimmed)) {
      const parts = trimmed.split(STRIP_TAG_ARROW_RE);
      const open = (parts[0] || '').trim();
      const close = (parts[1] || '').trim();
      if (!open || !close) {
        invalid.push({ line: idx + 1, raw: trimmed, reason: '箭头两侧都要写完整' });
        return;
      }
      groups.push({
        mode: 'literal',
        label: `${open} … ${close}`,
        open,
        close,
        line: idx + 1,
      });
      return;
    }

    if (!STRIP_TAG_NAME_RE.test(trimmed)) {
      invalid.push({ line: idx + 1, raw: trimmed, reason: '标签名只能是字母、数字、下划线、冒号或连字符' });
      return;
    }

    groups.push({
      mode: 'name',
      label: `<${trimmed}> … </${trimmed}>`,
      name: trimmed,
      line: idx + 1,
    });
  });

  return { groups, invalid };
}

// Locate an opening marker that has no matching closing marker anywhere after it.
function findUnclosedStart(str, openToken, closeToken, openIsRegex) {
  const lower = str.toLowerCase();
  const openRe = openIsRegex
    ? new RegExp(openToken, 'gi')
    : null;
  const closeNeedle = closeToken.toLowerCase();

  if (!openIsRegex) {
    let from = 0;
    while (from < lower.length) {
      const openIdx = lower.indexOf(openToken.toLowerCase(), from);
      if (openIdx === -1) return null;
      const after = openIdx + openToken.length;
      const closeIdx = lower.indexOf(closeNeedle, after);
      if (closeIdx === -1) return { start: openIdx, openText: str.slice(openIdx, after) };
      from = closeIdx + closeNeedle.length;
    }
    return null;
  }

  let m;
  while ((m = openRe.exec(str))) {
    const after = m.index + m[0].length;
    const closeIdx = lower.indexOf(closeNeedle, after);
    if (closeIdx === -1) return { start: m.index, openText: m[0] };
    openRe.lastIndex = closeIdx + closeNeedle.length;
  }
  return null;
}

// Stack-based matcher for <tag ...> ... </tag>, so same-name nesting is removed as one block.
function stripNameTagBlocks(str, name, keepShell, includeUnclosed) {
  const re = new RegExp('<' + name + '(?:\\s[^>]*)?>|</' + name + '\\s*>', 'gi');
  const ranges = [];
  let depth = 0;
  let start = -1;
  let openText = '';
  let m;

  while ((m = re.exec(str))) {
    const isClose = m[0].charAt(1) === '/';
    if (!isClose) {
      if (depth === 0) {
        start = m.index;
        openText = m[0];
      }
      depth += 1;
    } else if (depth > 0) {
      depth -= 1;
      if (depth === 0) {
        ranges.push({ start, end: m.index + m[0].length, openText, closeText: m[0] });
      }
    }
  }

  if (includeUnclosed && depth > 0 && start >= 0) {
    ranges.push({ start, end: str.length, openText, closeText: '' });
  }

  if (!ranges.length) return { text: str, hits: 0 };

  let out = '';
  let cursor = 0;
  for (const r of ranges) {
    out += str.slice(cursor, r.start);
    if (keepShell) out += r.openText + r.closeText;
    cursor = r.end;
  }
  out += str.slice(cursor);

  return { text: out, hits: ranges.length };
}

function stripTagBlocks(text, groups, options) {
  const opts = options || {};
  const includeUnclosed = !!opts.includeUnclosed;
  const keepShell = !!opts.keepShell;
  const source = String(text == null ? '' : text);

  let out = source;
  const details = [];
  let total = 0;
  let removedChars = 0;

  for (const g of groups) {
    const lenBefore = out.length;
    let hits = 0;

    if (g.mode === 'name') {
      const res = stripNameTagBlocks(out, g.name, keepShell, includeUnclosed);
      out = res.text;
      hits = res.hits;
    } else {
      const openSrc = escapeRegExpString(g.open);
      const closeSrc = escapeRegExpString(g.close);
      const re = new RegExp('(' + openSrc + ')[\\s\\S]*?(' + closeSrc + ')', 'g');
      for (let pass = 0; pass < 6; pass++) {
        let passHits = 0;
        out = out.replace(re, (_m, openText, closeText) => {
          passHits += 1;
          return keepShell ? openText + closeText : '';
        });
        hits += passHits;
        if (passHits === 0 || keepShell) break;
      }

      if (includeUnclosed) {
        const cut = findUnclosedStart(out, g.open, g.close, false);
        if (cut) {
          out = out.slice(0, cut.start) + (keepShell ? cut.openText : '');
          hits += 1;
        }
      }
    }

    if (hits > 0) {
      total += hits;
      removedChars += lenBefore - out.length;
    }
    details.push({ group: g, count: hits });
  }

  return { text: out, total, removedChars, details };
}

function openStripTagDialog({ text, groups, invalid }) {
  return new Promise((resolve) => {
    const overlay = doc.createElement('div');
    overlay.className = 'stqm-modal-overlay';
    overlay.innerHTML = `
      <div class="stqm-dialog stqm-strip-dialog" role="dialog" aria-modal="true">
        <div class="stqm-dialog-header">
          <span class="stqm-dialog-title"><i class="fa-solid fa-broom"></i> 批量清理标签内容</span>
          <button type="button" class="stqm-icon-btn stqm-dialog-close" aria-label="关闭">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="stqm-dialog-body">
          <div class="stqm-row-desc stqm-strip-summary"></div>
          <div class="stqm-strip-pickbar">
            <span class="stqm-strip-pickinfo"></span>
            <div class="stqm-strip-pickbtns">
              <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-strip-all">全选</button>
              <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-strip-none">全不选</button>
            </div>
          </div>
          <div class="stqm-strip-list"></div>
          <label class="stqm-strip-opt">
            <input type="checkbox" class="stqm-strip-opt-shell" />
            <span class="stqm-strip-opt-meta">
              <span class="stqm-strip-opt-title">保留标签外壳</span>
              <span class="stqm-strip-opt-desc">只删标签内部内容，保留开始与结束标记</span>
            </span>
          </label>
          <label class="stqm-strip-opt">
            <input type="checkbox" class="stqm-strip-opt-unclosed" />
            <span class="stqm-strip-opt-meta">
              <span class="stqm-strip-opt-title">同时清理未闭合标签</span>
              <span class="stqm-strip-opt-desc">从没有结束标记的开标签一直删到文末</span>
            </span>
          </label>
          <div class="stqm-row-desc stqm-strip-hint">逐条勾选本次要清的规则组即可（默认全选）；规则在 「设置 → 消息菜单 → 常规 → 批量清理标签」 中维护，清理后可点底部「还原」回到修改前。</div>
        </div>
        <div class="stqm-dialog-footer">
          <button type="button" class="stqm-btn stqm-btn-ghost stqm-dialog-cancel">取消</button>
          <button type="button" class="stqm-btn stqm-btn-primary stqm-strip-apply">清理</button>
        </div>
      </div>
    `;

    const summaryEl = overlay.querySelector('.stqm-strip-summary');
    const listEl = overlay.querySelector('.stqm-strip-list');
    const pickInfoEl = overlay.querySelector('.stqm-strip-pickinfo');
    const shellCb = overlay.querySelector('.stqm-strip-opt-shell');
    const unclosedCb = overlay.querySelector('.stqm-strip-opt-unclosed');
    const applyBtn = overlay.querySelector('.stqm-strip-apply');

    // Selection is per-run: nothing is remembered, the dialog always starts with all groups on.
    const selected = new Set(groups.map((_g, i) => i));
    let current = null;

    listEl.innerHTML =
      groups
        .map(
          (g, i) => `
            <label class="stqm-strip-row is-on" data-idx="${i}">
              <input type="checkbox" class="stqm-strip-row-cb" data-idx="${i}" checked />
              <span class="stqm-strip-row-label" title="${escapeHtml(g.label)}">${escapeHtml(g.label)}</span>
              <span class="stqm-strip-row-count"></span>
            </label>
          `
        )
        .join('') +
      (invalid && invalid.length
        ? `<div class="stqm-strip-warn">有 ${invalid.length} 行规则无法识别：${invalid
            .map((i) => `第 ${i.line} 行（${i.reason}）`)
            .join('、')}</div>`
        : '');

    const getOpts = () => ({
      keepShell: shellCb.checked,
      includeUnclosed: unclosedCb.checked,
    });

    const refresh = () => {
      const opts = getOpts();
      const rowCounts = groups.map((g) => stripTagBlocks(text, [g], opts).total);

      listEl.querySelectorAll('.stqm-strip-row').forEach((row) => {
        const idx = Number(row.dataset.idx);
        const countEl = row.querySelector('.stqm-strip-row-count');
        if (countEl) countEl.textContent = `${rowCounts[idx]} 处`;
      });

      const selGroups = groups.filter((_g, i) => selected.has(i));
      current = stripTagBlocks(text, selGroups, opts);

      if (!selGroups.length) {
        summaryEl.textContent = '没有勾选任何规则组，请至少选择一组';
      } else if (current.total > 0) {
        summaryEl.textContent = `将删除 ${current.total} 处，减少 ${current.removedChars} 字（原文 ${text.length} 字）`;
      } else {
        summaryEl.textContent = '勾选的规则组在当前内容中没有匹配到标签块';
      }

      pickInfoEl.textContent = `已选 ${selected.size}/${groups.length} 组`;
      applyBtn.disabled = current.total === 0;
      applyBtn.style.opacity = current.total === 0 ? '0.55' : '1';
      applyBtn.style.cursor = current.total === 0 ? 'not-allowed' : 'pointer';
    };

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

    shellCb.addEventListener('change', refresh);
    unclosedCb.addEventListener('change', refresh);

    listEl.addEventListener('change', (e) => {
      const cb = e.target.closest('.stqm-strip-row-cb');
      if (!cb) return;
      const idx = Number(cb.dataset.idx);
      if (cb.checked) selected.add(idx);
      else selected.delete(idx);
      const row = cb.closest('.stqm-strip-row');
      if (row) row.classList.toggle('is-on', cb.checked);
      refresh();
    });

    overlay.querySelector('.stqm-strip-all').addEventListener('click', () => {
      groups.forEach((_g, i) => selected.add(i));
      listEl.querySelectorAll('.stqm-strip-row').forEach((row) => {
        row.classList.add('is-on');
        const cb = row.querySelector('.stqm-strip-row-cb');
        if (cb) cb.checked = true;
      });
      refresh();
    });

    overlay.querySelector('.stqm-strip-none').addEventListener('click', () => {
      selected.clear();
      listEl.querySelectorAll('.stqm-strip-row').forEach((row) => {
        row.classList.remove('is-on');
        const cb = row.querySelector('.stqm-strip-row-cb');
        if (cb) cb.checked = false;
      });
      refresh();
    });

    isolateOverlayFromSTDrawer(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) finish(null);
    });
    overlay.querySelector('.stqm-dialog-close').addEventListener('click', () => finish(null));
    overlay.querySelector('.stqm-dialog-cancel').addEventListener('click', () => finish(null));
    applyBtn.addEventListener('click', () => {
      if (!current || current.total === 0) return;
      finish({ text: current.text, stats: current });
    });

    refresh();

    doc.addEventListener('keydown', onKeyDown, true);
    doc.body.appendChild(overlay);
    void overlay.offsetWidth;
    overlay.classList.add('is-open');
  });
}
