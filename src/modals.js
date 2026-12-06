// Built-in SmartTheme-adaptive modals (zero native confirm/prompt/alert)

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

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) finish(false);
    });
    overlay.querySelector('.stqm-dialog-close').addEventListener('click', () => finish(false));
    overlay.querySelector('.stqm-dialog-cancel').addEventListener('click', () => finish(false));
    overlay.querySelector('.stqm-dialog-ok').addEventListener('click', () => finish(true));

    doc.addEventListener('keydown', onKeyDown, true);
    doc.body.appendChild(overlay);
    // Synchronous reflow to avoid cross-iframe rAF throttling on mobile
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
