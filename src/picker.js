// Multi-step Click Recorder: solves deep/nested UI targets without asking users to write CSS selectors

let activeRecorderStop = null;

function buildStableSelector(el) {
  if (!el || el.nodeType !== 1) return '';
  if (el.id) {
    const idSel = '#' + cssEscape(el.id);
    if (doc.querySelectorAll(idSel).length === 1) return idSel;
  }

  const i18n = el.getAttribute('data-i18n');
  if (i18n) {
    const sel = `${el.tagName.toLowerCase()}[data-i18n="${i18n.replace(/"/g, '\\"')}"]`;
    if (doc.querySelectorAll(sel).length === 1) return sel;
  }

  const parts = [];
  let cur = el;
  let depth = 0;
  while (cur && cur.nodeType === 1 && cur !== doc.body && depth < 6) {
    if (cur.id) {
      parts.unshift('#' + cssEscape(cur.id));
      break;
    }
    let seg = cur.tagName.toLowerCase();
    const classes = Array.from(cur.classList)
      .filter((c) => c && !c.startsWith('stqm-') && !c.includes('hover') && !c.includes('active') && !c.includes('open') && !c.includes('selected'))
      .slice(0, 2);
    if (classes.length) {
      seg += '.' + classes.map(cssEscape).join('.');
    }
    const parent = cur.parentElement;
    if (parent) {
      const sameTag = Array.from(parent.children).filter((c) => c.tagName === cur.tagName);
      if (sameTag.length > 1) {
        const nth = sameTag.indexOf(cur) + 1;
        seg += `:nth-of-type(${nth})`;
      }
    }
    parts.unshift(seg);
    const candidate = parts.join(' > ');
    try {
      if (doc.querySelectorAll(candidate).length === 1) return candidate;
    } catch {}
    cur = parent;
    depth++;
  }
  return parts.join(' > ');
}

function getElementLabel(el) {
  if (!el) return '元素';
  const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
  const title = (el.getAttribute('title') || el.getAttribute('aria-label') || '').trim();
  return (text || title || el.id || el.tagName.toLowerCase()).slice(0, 24);
}

function startClickRecorder(onSaved) {
  if (activeRecorderStop) activeRecorderStop();

  const recorded = []; // { selector, label }
  let dockedTop = false;
  const bar = doc.createElement('div');
  bar.id = 'stqm-recorder-bar';
  bar.className = 'stqm-recorder-bar';
  bar.innerHTML = `
    <div class="stqm-rec-top-row">
      <div class="stqm-rec-info">
        <span class="stqm-rec-dot"></span>
        <span class="stqm-rec-text">录制模式：请点击目标路径（0 步）</span>
      </div>
      <button type="button" class="stqm-icon-btn stqm-rec-dock-toggle" data-rec="toggleDock" title="切换停靠顶部 / 底部">
        <i class="fa-solid fa-up-down"></i>
      </button>
    </div>
    <div class="stqm-rec-actions">
      <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost" data-rec="undo">撤销</button>
      <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost" data-rec="last" title="仅直接触发最后一步目标元素">仅末步</button>
      <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-primary" data-rec="done">完成</button>
      <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-danger" data-rec="cancel">取消</button>
    </div>
  `;

  isolateOverlayFromSTDrawer(bar);
  const infoText = bar.querySelector('.stqm-rec-text');

  function refreshBar() {
    if (!recorded.length) {
      infoText.textContent = '录制模式：请正常点击目标按钮（0 步）';
    } else {
      const last = recorded[recorded.length - 1];
      infoText.textContent = `已录 ${recorded.length} 步 · ${last.label}`;
    }
  }

  function onCaptureClick(e) {
    if (bar.contains(e.target)) return;
    if (e.target.closest('.stqm-modal-overlay')) return;

    const target = e.target.closest('button, a, .list-group-item, .menu_button, .interactable, [role="button"], .inline-drawer-toggle, .drawer-toggle') || e.target;
    const selector = buildStableSelector(target);
    if (!selector) return;

    recorded.push({ selector, label: getElementLabel(target) });
    refreshBar();

    // Subtle visual flash on clicked element
    target.classList.add('stqm-rec-flash');
    setTimeout(() => target.classList.remove('stqm-rec-flash'), 350);
  }

  function stop() {
    doc.removeEventListener('click', onCaptureClick, true);
    bar.remove();
    activeRecorderStop = null;
  }

  activeRecorderStop = stop;
  addCleanup(() => {
    if (activeRecorderStop === stop) stop();
  });

  bar.addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-rec]');
    if (!btn) return;
    e.stopPropagation();
    const act = btn.dataset.rec;

    if (act === 'toggleDock') {
      dockedTop = !dockedTop;
      bar.classList.toggle('is-docked-top', dockedTop);
      return;
    }
    if (act === 'cancel') {
      stop();
      notify('info', '已取消录制');
      return;
    }
    if (act === 'undo') {
      recorded.pop();
      refreshBar();
      return;
    }
    if (act === 'done' || act === 'last') {
      if (!recorded.length) {
        notify('warning', '还没有录制到任何点击步骤');
        return;
      }
      const onlyLastStep = act === 'last';
      const snapshot = recorded.slice();
      stop();

      const defaultName = snapshot[snapshot.length - 1].label || '自定义快捷方式';
      const name = await openPromptDialog({
        title: '保存快捷按钮',
        message: onlyLastStep
          ? '将仅触发最后一步目标元素。请为按钮起个名称：'
          : `将按顺序依次执行 ${snapshot.length} 步点击。请为按钮起个名称：`,
        defaultValue: defaultName,
        placeholder: '例如：打开世界书',
        confirmText: '保存',
      });

      if (name === null) return;
      const finalName = name.trim() || defaultName;
      const newBtn = {
        id: 'custom_' + Date.now().toString(36),
        label: finalName,
        icon: 'fa-solid fa-bolt',
        type: 'steps',
        steps: snapshot.map((s) => s.selector),
        onlyLastStep,
        delayMs: 140,
      };
      const cur = store.get();
      store.update({ customButtons: [...cur.customButtons, newBtn] });
      notify('success', `已添加快捷按钮「${finalName}」`);
      if (typeof onSaved === 'function') onSaved(newBtn);
    }
  });

  doc.addEventListener('click', onCaptureClick, true);
  doc.body.appendChild(bar);
  notify('info', '已开启录制：现在可以正常点开抽屉并点击目标按钮');
}
