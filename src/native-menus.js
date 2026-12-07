// Native SillyTavern Menu Scanner, Filter & Mirror Trigger
// Covers 3 native surfaces:
//   1. Hamburger menu (#options)
//   2. Wand menu (#extensionsMenu)
//   3. Message action / "More" bar (.mes_buttons & .extraMesButtons inside .mes)
// Hiding uses pure CSS so DOM stays intact and mirrored clicks work seamlessly.

const NATIVE_LABEL_ZH = {
  'start new chat': '开始新对话',
  'manage chat files': '管理聊天记录',
  'close chat': '关闭当前聊天',
  'regenerate': '重新生成',
  'continue': '继续生成',
  'impersonate': '代写回复',
  'delete messages': '删除消息',
  'delete message': '删除消息',
  'edit message': '编辑消息',
  'edit': '编辑',
  'copy': '复制消息',
  'copy message': '复制消息',
  'hide': '隐藏消息',
  'unhide': '显示消息',
  'hide message': '隐藏消息',
  'unhide message': '显示消息',
  'create branch': '创建分支',
  'branch': '创建分支',
  'create checkpoint': '创建检查点',
  'checkpoint': '创建检查点',
  'narrate': '朗读消息',
  'tts': '语音朗读',
  'translate': '翻译',
  'translate message': '翻译消息',
  'translate chat': '翻译聊天',
  'swipe': '滑动回复',
  'prompt': '查看提示词',
  "author's note": '作者注释',
  'authors note': '作者注释',
  'cfg scale': 'CFG 缩放',
  'convert to group': '转为群聊',
  'back to parent chat': '返回父对话',
  'summarize': '聊天总结',
  'summary': '聊天总结',
  'image captioning': '图片识别',
  'caption image': '图片识别',
  'generate image': '生成图片',
  'image generation': '图像生成',
  'stable diffusion': 'AI 绘图',
  'vector storage': '向量记忆',
  'quick replies': '快速回复',
  'regex': '正则脚本',
  'objective': '目标追踪',
  'dice': '掷骰子',
  'roll dice': '掷骰子',
  'attachments': '附件管理',
  'attach a file': '添加附件',
  'data bank': '知识库',
  'character expressions': '角色表情',
  'gallery': '画廊',
  'prompt inspector': '提示词查看器',
  'chat lore': '聊天世界书',
  'world info': '世界书',
  'memory': '记忆',
  'web search': '联网搜索',
  'connection profile': '连接配置',
};

const MESBAR_CLASS_ZH = {
  mes_edit: '编辑消息',
  mes_copy: '复制消息',
  mes_hide: '隐藏消息',
  mes_unhide: '显示消息',
  mes_del: '删除消息',
  mes_create_branch: '创建分支',
  mes_create_bookmark: '创建检查点',
  mes_open_bookmark: '打开检查点',
  mes_narrate: '朗读消息',
  mes_translate: '翻译消息',
  mes_prompt: '查看提示词',
  mes_sd: '生成插图',
  mes_bookmark: '书签',
  mes_pin: '置顶消息',
};

function translateNativeLabel(rawLabel) {
  const clean = String(rawLabel || '').trim();
  if (!clean) return '';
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

function extractFaIcon(el) {
  const iconEl = el.matches && el.matches('i[class*="fa-"]') ? el : el.querySelector('i[class*="fa-"]') || el;
  if (!iconEl || !iconEl.classList) return 'fa-solid fa-puzzle-piece';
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
  if (!classes.length) return 'fa-solid fa-puzzle-piece';
  const normalized = classes.map((c) => (c === 'fas' ? 'fa-solid' : c === 'far' ? 'fa-regular' : c === 'fab' ? 'fa-brands' : c));
  if (!normalized.some((c) => c === 'fa-solid' || c === 'fa-regular' || c === 'fa-brands')) {
    normalized.unshift('fa-solid');
  }
  return normalized.join(' ');
}

function extractItemMeta(el, source, index) {
  const id = el.id ? el.id.trim() : '';
  const i18nEl = el.querySelector('[data-i18n]');
  const i18nKey = el.getAttribute('data-i18n') || (i18nEl ? i18nEl.getAttribute('data-i18n') : '') || '';
  const rawText = (el.textContent || '').replace(/\s+/g, ' ').trim();
  const titleAttr = (el.getAttribute('title') || '').trim();
  const rawLabel = rawText || titleAttr || id || `未命名项 #${index + 1}`;
  const icon = extractFaIcon(el);

  let key = '';
  if (id) key = `id:${id}`;
  else if (i18nKey) key = `i18n:${i18nKey}`;
  else key = `text:${rawLabel.slice(0, 60)}`;

  const aliases = store.get().nativeAliases || {};
  const customIcons = store.get().nativeCustomIcons || {};
  const customAlias = aliases[`${source}::${key}`];
  const customIcon = customIcons[`${source}::${key}`];
  const displayLabel = customAlias || translateNativeLabel(rawLabel);

  return {
    key,
    source,
    rawLabel: rawLabel.slice(0, 48),
    label: displayLabel.slice(0, 48),
    icon: customIcon || icon,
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

// Scan message action buttons (.mes_buttons & .extraMesButtons) across visible .mes blocks
const GENERIC_MES_CLASSES = new Set([
  'mes_button',
  'interactable',
  'fa-solid',
  'fa-regular',
  'fa-brands',
  'fas',
  'far',
  'fab',
  'fa-fw',
  'extraMesButtonsHint',
  'displayNone',
  'hidden',
]);

function extractMesbarSelector(el) {
  // Prefer specific non-FA class (e.g. mes_copy, mes_hide, mes_del, mes_create_branch, bbi-tag-action)
  const specificClasses = Array.from(el.classList).filter(
    (c) => c && !GENERIC_MES_CLASSES.has(c) && !c.startsWith('fa-') && !c.startsWith('stqm-')
  );
  if (specificClasses.length) {
    return '.' + cssEscape(specificClasses[0]);
  }
  const i18n = el.getAttribute('data-i18n');
  if (i18n) {
    return `[data-i18n="${i18n.replace(/"/g, '\\"')}"]`;
  }
  const title = el.getAttribute('title');
  if (title) {
    return `[title="${title.replace(/"/g, '\\"')}"]`;
  }
  return '';
}

function scanMesbarButtons() {
  const mesNodes = Array.from(doc.querySelectorAll('#chat .mes'));
  // Inspect up to last 5 messages to catch both AI and user buttons
  const sample = mesNodes.slice(-5).reverse();
  const items = [];
  const seen = new Set();
  const aliases = store.get().nativeAliases || {};
  const customIcons = store.get().nativeCustomIcons || {};

  for (const mesEl of sample) {
    const btns = mesEl.querySelectorAll('.extraMesButtons > .mes_button, .extraMesButtons > button, .extraMesButtons > div, .mes_buttons > .mes_button');
    for (const btn of btns) {
      if (btn.classList.contains('extraMesButtonsHint')) continue;
      if (btn.classList.contains('mes_edit_done') || btn.classList.contains('mes_edit_cancel')) continue;
      if (btn.classList.contains('mes_edit_delete') || btn.classList.contains('mes_edit_add')) continue;

      // Smart-merge native .mes_hide and .mes_unhide into a single toggle entry
      if (btn.classList.contains('mes_hide') || btn.classList.contains('mes_unhide')) {
        const smartKey = 'smart:toggle_hide';
        if (seen.has(smartKey)) continue;
        seen.add(smartKey);
        const displayLabel = aliases[`mesbar::${smartKey}`] || '隐藏/显示消息';
        const displayIcon = customIcons[`mesbar::${smartKey}`] || 'fa-regular fa-eye-slash';
        items.push({
          key: smartKey,
          source: 'mesbar',
          selector: '.mes_hide, .mes_unhide',
          rawLabel: '隐藏/显示消息',
          label: displayLabel.slice(0, 48),
          icon: displayIcon,
          isDanger: false,
        });
        continue;
      }

      const selector = extractMesbarSelector(btn);
      if (!selector) continue;
      const key = `sel:${selector}`;
      if (seen.has(key)) continue;
      seen.add(key);

      const firstSpecificClass = Array.from(btn.classList).find((c) => MESBAR_CLASS_ZH[c]);
      const titleAttr = (btn.getAttribute('title') || btn.getAttribute('aria-label') || '').trim();
      const textAttr = (btn.textContent || '').replace(/\s+/g, ' ').trim();
      const rawLabel = titleAttr || textAttr || firstSpecificClass || selector.replace(/^\./, '');
      const defaultLabel = (firstSpecificClass && MESBAR_CLASS_ZH[firstSpecificClass]) || translateNativeLabel(rawLabel);
      const displayLabel = aliases[`mesbar::${key}`] || defaultLabel;
      const displayIcon = customIcons[`mesbar::${key}`] || extractFaIcon(btn);

      items.push({
        key,
        source: 'mesbar',
        selector,
        rawLabel: rawLabel.slice(0, 48),
        label: displayLabel.slice(0, 48),
        icon: displayIcon,
        isDanger: selector === '.mes_del',
      });
    }
  }
  return items;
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

  const mesbar = scanMesbarButtons();
  return { hamburger, wand, mesbar };
}

function applyMesbarFilterStyle(hiddenMesbar) {
  const rules = [];
  for (const [k, hidden] of Object.entries(hiddenMesbar || {})) {
    if (!hidden) continue;
    if (k === 'smart:toggle_hide') {
      rules.push('#chat .mes .mes_hide, #chat .mes .mes_unhide { display: none !important; }');
    } else if (k.startsWith('sel:')) {
      rules.push(`#chat .mes ${k.slice(4)} { display: none !important; }`);
    }
  }
  trackStyle('stqm-mesbar-filter-style', rules.join('\n'));
}

function applyNativeMenuFilters() {
  const state = store.get();
  const hiddenH = state.hiddenHamburger || {};
  const hiddenW = state.hiddenWand || {};
  const { hamburger, wand } = scanNativeMenus();

  for (const item of hamburger) {
    if (hiddenH[item.key]) item.el.setAttribute('data-stqm-native-hidden', '1');
    else item.el.removeAttribute('data-stqm-native-hidden');
  }

  for (const item of wand) {
    if (hiddenW[item.key]) item.el.setAttribute('data-stqm-native-hidden', '1');
    else item.el.removeAttribute('data-stqm-native-hidden');
  }

  applyMesbarFilterStyle(state.hiddenMesbar || {});
}

function clearNativeMenuFilters() {
  doc.querySelectorAll('[data-stqm-native-hidden="1"]').forEach((el) => {
    el.removeAttribute('data-stqm-native-hidden');
  });
  const st = doc.getElementById('stqm-mesbar-filter-style');
  if (st) st.remove();
}

async function triggerMirroredNativeItem(mirrorItem, ctxInfo) {
  if (mirrorItem.source === 'mesbar') {
    const mesEl = ctxInfo && ctxInfo.mesEl;
    const mesId = ctxInfo && ctxInfo.mesId;

    // Smart hide/unhide toggle for merged .mes_hide / .mes_unhide
    if (mirrorItem.key === 'smart:toggle_hide' || mirrorItem.key === 'sel:.mes_hide' || mirrorItem.key === 'sel:.mes_unhide') {
      if (!mesEl || mesId == null) {
        notify('warning', '请在消息上长按以隐藏/显示消息');
        return false;
      }
      const stCtx = getSTContext();
      const msg = stCtx?.chat?.[mesId];
      const isHidden = Boolean(
        mesEl.getAttribute('is_system') === 'true' ||
          (msg && (msg.is_system || msg.extra?.is_system))
      );
      const targetBtn = mesEl.querySelector(isHidden ? '.mes_unhide' : '.mes_hide');
      if (targetBtn) {
        triggerClick(targetBtn);
        return true;
      }
      try {
        const chatsMod = await importST('/scripts/chats.js');
        if (chatsMod && typeof chatsMod.hideChatMessageRange === 'function') {
          await chatsMod.hideChatMessageRange(mesId, mesId, isHidden);
          return true;
        }
      } catch {}
      notify('warning', '未找到当前楼层的隐藏/显示按钮');
      return false;
    }

    const selector = mirrorItem.selector || (mirrorItem.key?.startsWith('sel:') ? mirrorItem.key.slice(4) : '');
    if (!mesEl || !selector) {
      notify('warning', `请在消息上长按以使用「${mirrorItem.label || selector}」`);
      return false;
    }
    let btn = null;
    try {
      btn = mesEl.querySelector(selector);
    } catch {}
    if (!btn) {
      notify('warning', `当前楼层未找到「${mirrorItem.label || selector}」按钮`);
      return false;
    }
    triggerClick(btn);
    return true;
  }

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
