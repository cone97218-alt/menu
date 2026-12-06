// Native SillyTavern Hamburger (#options) & Wand (#extensionsMenu) scanner, filter, and mirror trigger
// Note: Hiding uses pure CSS attribute [data-stqm-native-hidden="1"] so DOM stays intact and
// mirrored/context-menu clicks continue working seamlessly.

// Built-in English -> Chinese dictionary for common ST native & wand extension items
const NATIVE_LABEL_ZH = {
  'start new chat': '开始新对话',
  'manage chat files': '管理聊天记录',
  'close chat': '关闭当前聊天',
  'regenerate': '重新生成',
  'continue': '继续生成',
  'impersonate': '代写回复',
  'delete messages': '删除消息',
  "author's note": '作者注释',
  'authors note': '作者注释',
  'cfg scale': 'CFG 缩放',
  'toggle panels': '切换面板',
  'convert to group': '转为群聊',
  'back to parent chat': '返回父对话',
  'summarize': '聊天总结',
  'summary': '聊天总结',
  'translate': '消息翻译',
  'translate chat': '翻译聊天',
  'image captioning': '图片识别',
  'caption image': '图片识别',
  'generate image': '生成图片',
  'image generation': '图像生成',
  'stable diffusion': 'AI 绘图',
  'vector storage': '向量记忆',
  'tts': '语音朗读 (TTS)',
  'narrate': '语音朗读',
  'quick replies': '快速回复',
  'regex': '正则脚本',
  'objective': '目标追踪',
  'dice': '掷骰子',
  'roll dice': '掷骰子',
  'attachments': '附件管理',
  'attach a file': '添加附件',
  'data bank': '知识库 (Data Bank)',
  'character expressions': '角色表情',
  'gallery': '画廊',
  'prompt inspector': '提示词查看器',
  'chat lore': '聊天世界书',
  'world info': '世界书',
  'memory': '记忆',
  'web search': '联网搜索',
  'chromadb': '向量数据库',
  'connection profile': '连接配置',
};

// Map native hamburger/wand items to their equivalent built-in menu item ID so they never duplicate
const NATIVE_KEY_TO_BUILTIN = {
  'id:option_start_new_chat': 'newChat',
  'id:option_select_chat': 'manageChats',
  'id:option_close_chat': 'closeChat',
  'id:option_regenerate': 'regenerate',
  'id:option_continue': 'continueGen',
  'id:option_impersonate': 'impersonate',
  'id:option_toggle_AN': 'authorNote',
  'id:option_toggle_CFG': 'characterNote',
  'id:blai-wand-btn': 'extPurifier',
  'id:bl-wand-btn': 'extPurifier',
  'id:blai-wand-btn-panel': 'extPurifier',
  'id:bl-wand-btn-panel': 'extPurifier',
};

function resolveMappedBuiltinId(item) {
  if (!item) return null;
  if (item.key && NATIVE_KEY_TO_BUILTIN[item.key]) {
    return NATIVE_KEY_TO_BUILTIN[item.key];
  }
  const raw = String(item.rawLabel || item.label || '').toLowerCase();
  if (raw.includes('提示词查看器') || raw.includes('prompt inspector')) return 'extPromptViewer';
  if (raw.includes('词汇映射') || raw.includes('屏蔽词净化')) return 'extPurifier';
  return null;
}

function translateNativeLabel(rawLabel) {
  const clean = String(rawLabel || '').trim();
  if (!clean) return '';
  // If already contains Chinese characters, keep as-is
  if (/[\u4e00-\u9fff]/.test(clean)) return clean;
  const lower = clean.toLowerCase();
  if (NATIVE_LABEL_ZH[lower]) {
    return `${NATIVE_LABEL_ZH[lower]} (${clean})`;
  }
  for (const [en, zh] of Object.entries(NATIVE_LABEL_ZH)) {
    if (lower.includes(en)) {
      return `${zh} (${clean})`;
    }
  }
  return clean;
}

function isHiddenBySillyTavernItself(el) {
  if (!el || el.getAttribute('data-stqm-native-hidden') === '1') return false;
  if (el.hidden) return true;
  if (el.classList.contains('displayNone') || el.classList.contains('hidden')) return true;
  if (el.style && el.style.display === 'none') return true;
  try {
    const cs = host.getComputedStyle(el);
    if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return true;
  } catch {}
  return false;
}

function extractItemMeta(el, source, index) {
  const id = el.id ? el.id.trim() : '';
  const i18nEl = el.querySelector('[data-i18n]');
  const i18nKey = el.getAttribute('data-i18n') || (i18nEl ? i18nEl.getAttribute('data-i18n') : '') || '';
  const rawText = (el.textContent || '').replace(/\s+/g, ' ').trim();
  const titleAttr = (el.getAttribute('title') || '').trim();
  const rawLabel = rawText || titleAttr || id || `未命名项 #${index + 1}`;

  // Extract Font Awesome icon class if available
  const iconEl = el.querySelector('i[class*="fa-"]');
  let icon = 'fa-solid fa-puzzle-piece';
  if (iconEl) {
    const classes = Array.from(iconEl.classList).filter(
      (c) =>
        c === 'fa-solid' ||
        c === 'fa-regular' ||
        c === 'fa-brands' ||
        c === 'fas' ||
        c === 'far' ||
        c === 'fab' ||
        (c.startsWith('fa-') && c !== 'fa-fw' && c !== 'fa-lg' && c !== 'fa-sm')
    );
    if (classes.length) {
      const normalized = classes.map((c) => (c === 'fas' ? 'fa-solid' : c === 'far' ? 'fa-regular' : c === 'fab' ? 'fa-brands' : c));
      if (!normalized.some((c) => c === 'fa-solid' || c === 'fa-regular' || c === 'fa-brands')) {
        normalized.unshift('fa-solid');
      }
      icon = normalized.join(' ');
    }
  }

  let key = '';
  if (id) {
    key = `id:${id}`;
  } else if (i18nKey) {
    key = `i18n:${i18nKey}`;
  } else {
    key = `text:${rawLabel.slice(0, 60)}`;
  }

  const aliases = store.get().nativeAliases || {};
  const customAlias = aliases[`${source}::${key}`];
  const displayLabel = customAlias || translateNativeLabel(rawLabel);

  return {
    key,
    source, // 'hamburger' | 'wand'
    rawLabel: rawLabel.slice(0, 48),
    label: displayLabel.slice(0, 48),
    icon,
    el,
  };
}

function collectHamburgerElements() {
  const container = doc.querySelector('#options .options-content') || doc.getElementById('options');
  if (!container) return [];
  return Array.from(container.children).filter((el) => {
    if (el.tagName === 'HR' || el.classList.contains('stqm-ignore')) return false;
    if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return false;
    if (isHiddenBySillyTavernItself(el)) return false;
    const tag = el.tagName;
    if (tag === 'A' || tag === 'BUTTON' || el.classList.contains('list-group-item') || el.id?.startsWith('option_') || el.classList.contains('interactable')) {
      return true;
    }
    return el.textContent && el.textContent.trim().length > 0;
  });
}

function collectWandElements() {
  const container = doc.getElementById('extensionsMenu');
  if (!container) return [];
  const results = [];
  for (const child of Array.from(container.children)) {
    if (child.tagName === 'HR' || child.tagName === 'SCRIPT' || child.tagName === 'STYLE') continue;
    if (child.classList.contains('stqm-ignore')) continue;
    if (isHiddenBySillyTavernItself(child)) continue;
    const innerItems = child.querySelectorAll(':scope > .list-group-item, :scope > .extensionsMenuExtensionButton');
    if (innerItems.length > 1) {
      innerItems.forEach((it) => {
        if (!isHiddenBySillyTavernItself(it)) results.push(it);
      });
    } else if ((child.textContent && child.textContent.trim().length > 0) || child.id || child.querySelector('i[class*="fa-"]')) {
      results.push(child);
    }
  }
  return results;
}

function scanNativeMenus() {
  const hamburger = [];
  const wand = [];
  const seenH = new Set();
  const seenW = new Set();

  collectHamburgerElements().forEach((el, idx) => {
    const meta = extractItemMeta(el, 'hamburger', idx);
    if (!seenH.has(meta.key)) {
      seenH.add(meta.key);
      hamburger.push(meta);
    }
  });

  collectWandElements().forEach((el, idx) => {
    const meta = extractItemMeta(el, 'wand', idx);
    if (!seenW.has(meta.key)) {
      seenW.add(meta.key);
      wand.push(meta);
    }
  });

  return { hamburger, wand };
}

function applyNativeMenuFilters() {
  const state = store.get();
  const hiddenH = state.hiddenHamburger || {};
  const hiddenW = state.hiddenWand || {};
  const { hamburger, wand } = scanNativeMenus();

  for (const item of hamburger) {
    if (hiddenH[item.key]) {
      item.el.setAttribute('data-stqm-native-hidden', '1');
    } else {
      item.el.removeAttribute('data-stqm-native-hidden');
    }
  }

  for (const item of wand) {
    if (hiddenW[item.key]) {
      item.el.setAttribute('data-stqm-native-hidden', '1');
    } else {
      item.el.removeAttribute('data-stqm-native-hidden');
    }
  }
}

function clearNativeMenuFilters() {
  doc.querySelectorAll('[data-stqm-native-hidden="1"]').forEach((el) => {
    el.removeAttribute('data-stqm-native-hidden');
  });
}

function triggerMirroredNativeItem(mirrorItem) {
  const { hamburger, wand } = scanNativeMenus();
  const list = mirrorItem.source === 'hamburger' ? hamburger : wand;
  let target = list.find((it) => it.key === mirrorItem.key);

  if (!target && mirrorItem.label) {
    target = list.find((it) => it.label === mirrorItem.label || it.rawLabel === mirrorItem.label);
  }

  if (!target || !target.el) {
    notify('warning', `未找到「${mirrorItem.label || mirrorItem.key}」，对应扩展可能未启用`);
    return false;
  }

  const clickable =
    target.el.matches('a, button, .list-group-item, .interactable')
      ? target.el
      : target.el.querySelector('.list-group-item, button, a, .interactable') || target.el;

  triggerClick(clickable);
  return true;
}

function setupNativeMenuObservers() {
  let debounceTimer = null;
  const scheduleApply = () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      if (!lifecycle.disposed) applyNativeMenuFilters();
    }, 120);
  };

  const observeTarget = (el) => {
    if (!el) return;
    const obs = new host.MutationObserver(scheduleApply);
    obs.observe(el, { childList: true, subtree: true });
    trackObserver(obs);
  };

  observeTarget(doc.getElementById('options'));
  observeTarget(doc.getElementById('extensionsMenu'));

  const t1 = setTimeout(() => { if (!lifecycle.disposed) applyNativeMenuFilters(); }, 1000);
  const t2 = setTimeout(() => { if (!lifecycle.disposed) applyNativeMenuFilters(); }, 3000);
  addCleanup(() => {
    clearTimeout(debounceTimer);
    clearTimeout(t1);
    clearTimeout(t2);
    clearNativeMenuFilters();
  });

  applyNativeMenuFilters();
}
