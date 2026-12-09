// Settings Tab 1: General & Appearance

function renderSettingsGeneralTab(contentEl, onRerender) {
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

      <div class="stqm-theme-block">
        <div class="stqm-row-meta">
          <span class="stqm-row-label">菜单配色主题</span>
          <span class="stqm-row-desc">跟随酒馆已内置透明底防变黑；若美化配色不协调可直接选内置色</span>
        </div>
        <div class="stqm-theme-grid">
          ${MENU_THEME_PRESETS.map(
            (t) => `
              <button
                type="button"
                class="stqm-theme-chip ${(s.menuTheme || 'auto') === t.id ? 'is-active' : ''}"
                data-theme-id="${escapeHtml(t.id)}"
              >
                <span class="stqm-theme-dot" style="background:${t.swatchBg};border-color:${t.swatchBorder};"></span>
                <span>${escapeHtml(t.name)}</span>
              </button>
            `
          ).join('')}
        </div>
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

    <div class="stqm-card">
      <div class="stqm-card-title">批量清理标签</div>
      <div class="stqm-row-desc" style="margin-bottom:8px;">
        编辑器顶部扫帚按钮会按下列规则删掉整块内容（分段 / 全文两种模式都可用）。清理时可逐条勾选本次只清哪几组，默认全选。每行一组：只写标签名时匹配带任意属性的同名标签；也可写「开标签 =&gt; 闭标签」匹配任意包裹标记。
      </div>
      <textarea class="stqm-textarea stqm-strip-tags-input" rows="6" placeholder="think&#10;&lt;状态栏&gt; =&gt; &lt;/状态栏&gt;"></textarea>
      <div class="stqm-row-desc" style="margin-top:6px;"># 或 // 开头的行视为注释；失焦即保存。</div>
      <div class="stqm-field-row">
        <span class="stqm-row-label">快捷操作</span>
        <div class="stqm-strip-btns">
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-strip-example">填入示例</button>
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-strip-clear">清空</button>
        </div>
      </div>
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

  const stripInput = contentEl.querySelector('.stqm-strip-tags-input');
  if (stripInput) {
    stripInput.value = store.get().stripTagGroups || '';
    const commitStripGroups = () => {
      if (stripInput.value === store.get().stripTagGroups) return;
      store.update({ stripTagGroups: stripInput.value });
    };
    stripInput.addEventListener('change', commitStripGroups);
    stripInput.addEventListener('blur', commitStripGroups);

    const exampleBtn = contentEl.querySelector('.stqm-strip-example');
    if (exampleBtn) {
      exampleBtn.addEventListener('click', () => {
        stripInput.value = '# 每行一组清理规则，示例：\nthink\n<状态栏> => </状态栏>';
        store.update({ stripTagGroups: stripInput.value });
        notify('info', '已填入示例规则，可按需增删');
      });
    }

    const clearBtn = contentEl.querySelector('.stqm-strip-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        stripInput.value = '';
        store.update({ stripTagGroups: '' });
      });
    }
  }

  contentEl.querySelectorAll('.stqm-theme-chip[data-theme-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const themeId = btn.dataset.themeId;
      store.update({ menuTheme: themeId });
      applyMenuTheme(themeId);
      contentEl.querySelectorAll('.stqm-theme-chip').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.themeId === themeId);
      });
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
    applyMenuTheme();
    applyNativeMenuFilters();
    applyFullscreenMode(false, false);
    if (typeof onRerender === 'function') onRerender();
    notify('success', '已恢复默认设置');
  });
}
