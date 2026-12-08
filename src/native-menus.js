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

// 目录修订号：任何扫描结果/配置变化都会 +1，companion 脚本据此决定是否重新解析按钮元数据。
let catalogRevision = 1;
function bumpCatalogRevision() {
  catalogRevision += 1;
}
function getCatalogRevision() {
  return catalogRevision;
}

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

// === QR bar scanning ===
// 真 Quick Reply 通过 ST 公开 API 拿「集名 + 数字 id」作为身份，执行也走 API；
// 扩展自己塞进 QR 栏的裸按钮在 DOM 里没有任何 id，只能用可见文字当身份，标记为外部按钮。
function getQuickReplyApi() {
  try {
    const api = host.quickReplyApi;
    if (api && typeof api.listQuickReplies === 'function' && typeof api.getQrByLabel === 'function') return api;
  } catch {}
  return null;
}

function qrIconName(icon) {
  const raw = String(icon || '').trim();
  if (!raw) return '';
  if (/\bfa-(solid|regular|brands|light|thin|duotone)\b/.test(raw)) return raw;
  return `fa-solid ${raw}`;
}

const FA_STYLE_CLASSES = new Set(['fa-solid', 'fa-regular', 'fa-light', 'fa-thin', 'fa-duotone', 'fa-brands', 'fas', 'far', 'fab']);
const FA_HELPER_RE = /^fa-(?:fw|spin|pulse|beat|fade|beat-fade|bounce|shake|flip|rotate|border|lg|sm|xs|2x|3x|4x|5x|6x|7x|8x|9x|10x|inverse|stack|layers|ul|li|pull-left|pull-right)$/;

// 从任意节点读出 FontAwesome 图标名（如 fa-solid fa-wallet）；没有图标返回空串。
function faIconOf(node) {
  if (!node || !node.classList) return '';
  const classes = Array.from(node.classList);
  const name = classes.find((c) => /^fa-/.test(c) && !FA_STYLE_CLASSES.has(c) && !FA_HELPER_RE.test(c));
  if (!name) return '';
  const style = classes.find((c) => FA_STYLE_CLASSES.has(c));
  return `${style || 'fa-solid'} ${name}`;
}

function qrButtonLabel(el) {
  const lbl = el.querySelector('.qr--button-label');
  const text = ((lbl ? lbl.textContent : '') || el.textContent || '').replace(/\s+/g, ' ').trim();
  if (text) return text;
  return String(el.getAttribute('title') || '').split('\n')[0].trim();
}

// 真 QR 的图标在 .qr--button-icon；扩展自己塞的裸按钮通常直接写 <i class="fa-solid fa-x">，
// 也可能把图标类挂在按钮自身上，这里三种都找，找不到返回空串交给调用方用文字首字代替。
function qrButtonIcon(el) {
  const ico = el.querySelector('.qr--button-icon');
  if (ico && !ico.classList.contains('qr--hidden')) {
    const name = faIconOf(ico);
    if (name) return name;
  }
  const own = faIconOf(el);
  if (own) return own;
  const nodes = el.querySelectorAll('i, svg, [class*="fa-"]');
  for (const node of nodes) {
    if (node.classList && node.classList.contains('qr--button-expander')) continue;
    if (node.classList && node.classList.contains('qr--button-label')) continue;
    const name = faIconOf(node);
    if (name) return name;
  }
  return '';
}

// —— QR 栏 DOM 结构 ——
// ST 每个可见 QR 集渲染一个 .qr--buttons 容器（合并模式外层还有一个包装容器），
// 集顺序与设置里的链接顺序一致；用容器做映射可以避免不同集的同名标签互相认领。
function qrRoot() {
  const bar = doc.getElementById('qr--bar');
  const popout = doc.getElementById('qr--popout');
  if (bar && bar.querySelector('.qr--button')) return bar;
  if (popout && popout.querySelector('.qr--button')) return popout;
  return bar || popout || null;
}

function collectQrSetContainers(root = qrRoot()) {
  if (!root) return [];
  const containers = [];
  for (const list of root.querySelectorAll('.qr--buttons')) {
    const kids = Array.from(list.children);
    if (kids.some((k) => k.classList && k.classList.contains('qr--buttons'))) continue; // 合并模式的外层包装
    containers.push({
      el: list,
      buttons: kids.filter((k) => k.classList && k.classList.contains('qr--button')),
    });
  }
  return containers;
}

function collectQrElements(root = qrRoot()) {
  if (!root) return [];
  const out = [];
  root.querySelectorAll('.qr--button').forEach((el) => {
    if (!el || el.classList.contains('qr--button-expander')) return;
    if (el.classList.contains('stqm-ignore')) return;
    if (el.classList.contains('displayNone') || el.classList.contains('hidden')) return;
    out.push(el);
  });
  return out;
}

// 当前真正显示在 QR 栏里的集名（全局 + 聊天 + 角色）。优先读 ST 的链接表以拿到角色集，
// 读不到时退回官方 API 的两个列表。可见性与 ST 自身口径一致：只认 isVisible 为真。
function collectVisibleQrSetNames(api) {
  try {
    const settings = api.settings;
    if (settings) {
      const links = [
        ...(settings.config?.setList || []),
        ...(settings.chatConfig?.setList || []),
        ...(settings.charConfig?.setList || []),
      ].filter((link) => link && link.isVisible && link.set && link.set.name);
      if (links.length) {
        const names = [];
        for (const link of links) {
          if (!names.includes(link.set.name)) names.push(link.set.name);
        }
        return names;
      }
    }
  } catch {}
  const names = [];
  for (const fn of ['listGlobalSets', 'listChatSets']) {
    try {
      for (const name of (api[fn]() || [])) {
        if (name && !names.includes(name)) names.push(name);
      }
    } catch {}
  }
  return names;
}

const BARE_SKIP_DATA = /^data-(?:i18n|tooltip|theme|stqm|.*(?:index|idx|count|order))$/;

// 裸按钮身份：优先 id / data-*，实在没有再退回可见文字（顺序无关性最差）。
function bareQrKey(el, label) {
  if (el.id) return `rawid:${String(el.id).slice(0, 80)}`;
  try {
    for (const attr of Array.from(el.attributes || [])) {
      if (!attr.name.startsWith('data-')) continue;
      if (BARE_SKIP_DATA.test(attr.name)) continue;
      const value = String(attr.value || '').trim();
      if (value && value.length <= 60) return `rawdata:${attr.name}=${value}`;
    }
  } catch {}
  return `raw:${label.slice(0, 60)}`;
}

function scanQrButtons() {
  const api = getQuickReplyApi();
  const root = qrRoot();
  const containers = collectQrSetContainers(root);
  const elements = collectQrElements(root);
  const usedEls = new Set();
  const seenKeys = new Set();
  const items = [];
  const state = store.get();
  const aliases = state.nativeAliases || {};
  const customIcons = state.nativeCustomIcons || {};

  const push = (item) => {
    if (seenKeys.has(item.key)) return;
    seenKeys.add(item.key);
    items.push(item);
  };
  const baseMeta = (key, label, icon, external) => ({
    source: 'qr',
    key,
    rawLabel: label.slice(0, 48),
    label: (aliases[`qr::${key}`] || label).slice(0, 48),
    icon: customIcons[`qr::${key}`] || icon || '',
    selector: '',
    isDanger: false,
    external: Boolean(external),
  });

  // 1) 真 Quick Reply：以「集名 + 数字 id」为身份；优先在“该集自己的容器”里找 DOM，
  //    找不到（集不可见）就不收录，但已钉在顶栏的按钮仍会由 API 直接解析。
  if (api) {
    const setNames = collectVisibleQrSetNames(api);
    const useContainers = containers.length > 0 && containers.length === setNames.length;
    setNames.forEach((setName, index) => {
      let labels = [];
      try { labels = api.listQuickReplies(setName) || []; } catch { return; }
      const pool = useContainers ? containers[index].buttons : elements;
      for (const rawLabel of labels) {
        let qr = null;
        try { qr = api.getQrByLabel(setName, rawLabel); } catch {}
        if (!qr || qr.isHidden) continue;
        const key = `set:${setName}|id:${qr.id}`;
        if (seenKeys.has(key)) continue;
        const label = String(qr.label ?? rawLabel);
        let el = null;
        for (const cand of pool) {
          if (usedEls.has(cand)) continue;
          if (qrButtonLabel(cand) === label) { el = cand; break; }
        }
        if (!el) continue;
        usedEls.add(el);
        push(Object.assign({ key, el, stable: true }, baseMeta(key, label, qrIconName(qr.icon) || qrButtonIcon(el), false)));
      }
    });
  }

  // 2) 外部注入的裸按钮：优先 id / data-* 做身份，只有最后才退回文字。
  for (const el of elements) {
    if (usedEls.has(el)) continue;
    const label = qrButtonLabel(el) || 'QR 按钮';
    const base = bareQrKey(el, label);
    let key = base;
    let n = 2;
    while (seenKeys.has(key)) key = `${base}#${n++}`;
    // id / data-* 天生稳定；同名冲突被迫加序号的、以及退回文字的都算不稳定
    const stable = key === base && (key.startsWith('rawid:') || key.startsWith('rawdata:'));
    push(Object.assign({ key, el, stable }, baseMeta(key, label, qrButtonIcon(el), true)));
  }

  return items;
}

// 定点查找（不给每个按钮做完整扫描），供顶栏按 id 解析使用
function findNativeItemByKey(source, key, ctxInfo) {
  if (!key) return null;
  if (source === 'wand') {
    const container = doc.getElementById('extensionsMenu');
    if (!container) return null;
    const kids = Array.from(container.children);
    for (let i = 0; i < kids.length; i++) {
      const meta = extractItemMeta(kids[i], 'wand', i);
      if (meta.key === key) return meta;
    }
    return null;
  }
  if (source === 'hamburger') {
    const container = doc.querySelector('#options .options-content') || doc.getElementById('options');
    if (!container) return null;
    const kids = Array.from(container.children);
    for (let i = 0; i < kids.length; i++) {
      const meta = extractItemMeta(kids[i], 'hamburger', i);
      if (meta.key === key) return meta;
    }
    return null;
  }
  if (source === 'mesbar') {
    const mesEl = ctxInfo && ctxInfo.mesEl;
    if (!mesEl) return null;
    const nodes = mesEl.querySelectorAll('.extraMesButtons > .mes_button, .extraMesButtons > button, .extraMesButtons > div, .mes_buttons > .mes_button');
    for (const btn of nodes) {
      if (btn.classList.contains('extraMesButtonsHint')) continue;
      if (btn.classList.contains('mes_edit_done') || btn.classList.contains('mes_edit_cancel')) continue;
      if (btn.classList.contains('mes_edit_delete') || btn.classList.contains('mes_edit_add')) continue;
      if (btn.classList.contains('mes_hide') || btn.classList.contains('mes_unhide')) {
        if (key === 'smart:toggle_hide' || key === 'sel:.mes_hide' || key === 'sel:.mes_unhide') {
          return {
            key,
            source: 'mesbar',
            label: '隐藏/显示消息',
            rawLabel: '隐藏/显示消息',
            icon: 'fa-regular fa-eye-slash',
            selector: '.mes_hide, .mes_unhide',
            el: btn,
            isDanger: false,
            stable: true,
          };
        }
        continue;
      }
      const selector = extractMesbarSelector(btn);
      if (!selector) continue;
      const itemKey = `sel:${selector}`;
      if (itemKey !== key) continue;
      const firstSpecificClass = Array.from(btn.classList).find((c) => MESBAR_CLASS_ZH[c]);
      const titleAttr = (btn.getAttribute('title') || btn.getAttribute('aria-label') || '').trim();
      const textAttr = (btn.textContent || '').replace(/\s+/g, ' ').trim();
      const rawLabel = titleAttr || textAttr || firstSpecificClass || selector.replace(/^\./, '');
      const label = (store.get().nativeAliases || {})[`mesbar::${key}`]
        || (firstSpecificClass && MESBAR_CLASS_ZH[firstSpecificClass])
        || translateNativeLabel(rawLabel);
      return {
        key,
        source: 'mesbar',
        label: String(label).slice(0, 48),
        rawLabel: rawLabel.slice(0, 48),
        icon: (store.get().nativeCustomIcons || {})[`mesbar::${key}`] || extractFaIcon(btn),
        selector,
        el: btn,
        isDanger: selector === '.mes_del',
        stable: true,
      };
    }
    return null;
  }
  if (source === 'qr') {
    const match = String(key).match(/^set:(.+)\|id:(\d+)$/);
    if (match) {
      const api = getQuickReplyApi();
      if (!api) return null;
      let qr = null;
      try { qr = api.getQrByLabel(match[1], Number(match[2])); } catch {}
      if (!qr) return null;
      const label = String(qr.label || '');
      return {
        key,
        source: 'qr',
        label: ((store.get().nativeAliases || {})[`qr::${key}`] || label).slice(0, 48),
        rawLabel: label.slice(0, 48),
        icon: (store.get().nativeCustomIcons || {})[`qr::${key}`] || qrIconName(qr.icon) || '',
        el: null,
        selector: '',
        isDanger: false,
        stable: true,
        external: false,
      };
    }
    return scanQrButtons().find((it) => it.key === key) || null;
  }
  return null;
}

function scanHamburgerItems() {
  const seen = new Set();
  const out = [];
  collectHamburgerElements().forEach((el, idx) => {
    const meta = extractItemMeta(el, 'hamburger', idx);
    if (seen.has(meta.key)) return;
    seen.add(meta.key);
    out.push(meta);
  });
  return out;
}

function scanWandItems() {
  const seen = new Set();
  const out = [];
  collectWandElements().forEach((el, idx) => {
    const meta = extractItemMeta(el, 'wand', idx);
    if (seen.has(meta.key)) return;
    seen.add(meta.key);
    out.push(meta);
  });
  return out;
}

function scanNativeMenus() {
  const hamburger = scanHamburgerItems();
  const wand = scanWandItems();
  const mesbar = scanMesbarButtons();
  const qr = scanQrButtons();
  return { hamburger, wand, mesbar, qr };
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
  const hiddenQ = state.hiddenQr || {};
  const { hamburger, wand, qr } = scanNativeMenus();

  for (const item of hamburger) {
    if (hiddenH[item.key]) item.el.setAttribute('data-stqm-native-hidden', '1');
    else item.el.removeAttribute('data-stqm-native-hidden');
  }

  for (const item of wand) {
    if (hiddenW[item.key]) item.el.setAttribute('data-stqm-native-hidden', '1');
    else item.el.removeAttribute('data-stqm-native-hidden');
  }

  // QR 按钮会在切换 QR 集时整组重建，所以每次扫描都重新贴一遍隐藏标记
  for (const item of qr) {
    if (!item.el) continue;
    if (hiddenQ[item.key]) item.el.setAttribute('data-stqm-native-hidden', '1');
    else item.el.removeAttribute('data-stqm-native-hidden');
  }

  applyMesbarFilterStyle(state.hiddenMesbar || {});
  bumpCatalogRevision();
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

  if (mirrorItem.source === 'qr') {
    const key = String(mirrorItem.key || '');
    const match = key.match(/^set:(.+)\|id:(\d+)$/);
    if (match) {
      const api = getQuickReplyApi();
      if (api && typeof api.executeQuickReply === 'function') {
        let qr = null;
        try { qr = api.getQrByLabel(match[1], Number(match[2])); } catch {}
        if (!qr) {
          notify('warning', `未找到 QR「${mirrorItem.label || key}」，该 QR 集可能已切换`);
          return false;
        }
        try {
          await api.executeQuickReply(match[1], Number(match[2]));
          return true;
        } catch (err) {
          notify('error', `QR「${mirrorItem.label || key}」执行失败: ${(err && err.message) || err}`);
          return false;
        }
      }
    }
    // 外部裸按钮：只能按当前 DOM 里的同名按钮点击
    const items = scanQrButtons();
    const hit = items.find((it) => it.key === key)
      || (mirrorItem.label ? items.find((it) => it.label === mirrorItem.label || it.rawLabel === mirrorItem.label) : null);
    if (hit && hit.el) {
      triggerClick(hit.el);
      return true;
    }
    notify('warning', `未找到 QR 按钮「${mirrorItem.label || key}」`);
    return false;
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
  const observed = new WeakSet();
  const scheduleApply = () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      if (!lifecycle.disposed) applyNativeMenuFilters();
    }, 120);
  };

  const observeTarget = (el) => {
    if (!el || observed.has(el)) return;
    observed.add(el);
    const obs = new host.MutationObserver(scheduleApply);
    obs.observe(el, { childList: true, subtree: true });
    trackObserver(obs);
  };

  const observeAll = () => {
    observeTarget(doc.getElementById('options'));
    observeTarget(doc.getElementById('extensionsMenu'));
    observeTarget(doc.getElementById('qr--bar'));
    observeTarget(doc.getElementById('qr--popout'));
  };

  observeAll();

  // QR 栏与魔法棒由其他扩展延后创建，补挂两次观察器
  const t1 = setTimeout(() => { if (!lifecycle.disposed) { observeAll(); applyNativeMenuFilters(); } }, 1000);
  const t2 = setTimeout(() => { if (!lifecycle.disposed) { observeAll(); applyNativeMenuFilters(); } }, 3000);
  addCleanup(() => {
    clearTimeout(debounceTimer);
    clearTimeout(t1);
    clearTimeout(t2);
    clearNativeMenuFilters();
  });

  applyNativeMenuFilters();
}
