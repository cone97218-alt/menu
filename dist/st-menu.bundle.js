/* ST Quick Menu Bundle | Build: 374ca1ce14 | 2026-12-06T21:01:53.516Z */
(function () {
  'use strict';
  const BUILD_HASH = "374ca1ce14";
  const BUILD_TIME = "2026-12-06T21:01:53.516Z";
// ===== MODULE: constants.js =====
const SCRIPT_ID = 'st-quick-menu';
const RUNTIME_SYM = Symbol.for('st-quick-menu-runtime');
const LOADER_SYM = Symbol.for('st-quick-menu-loader');
const STORAGE_KEY = 'st_quick_menu_prefs_v1';

// Built-in menu items catalog
// scope: 'message' (needs .mes), 'latestAi' (needs .mes.last_mes and !is_user), 'global' (works anywhere)
// category: 'native-gen' | 'native-mes' | 'native-chat' | 'preset-ext'
const BUILTIN_ITEMS = [
  // Generation controls
  {
    id: 'startGen',
    label: '开始生成',
    shortLabel: '开始',
    icon: 'fa-solid fa-play',
    scope: 'global',
    category: 'native-gen',
    defaultEnabled: true,
    defaultGrid: true,
  },
  {
    id: 'stopGen',
    label: '暂停生成',
    shortLabel: '暂停',
    icon: 'fa-solid fa-stop',
    scope: 'global',
    category: 'native-gen',
    defaultEnabled: true,
    defaultGrid: true,
  },
  {
    id: 'continueGen',
    label: '继续生成',
    shortLabel: '继续',
    icon: 'fa-solid fa-forward',
    scope: 'global',
    category: 'native-gen',
    defaultEnabled: false,
    defaultGrid: true,
  },
  {
    id: 'regenerate',
    label: '重新生成',
    shortLabel: '重生成',
    icon: 'fa-solid fa-rotate-right',
    scope: 'latestAi',
    category: 'native-gen',
    defaultEnabled: true,
    defaultGrid: true,
  },
  {
    id: 'swipeLeft',
    label: '上一条回复',
    shortLabel: '上条',
    icon: 'fa-solid fa-chevron-left',
    scope: 'latestAi',
    category: 'native-gen',
    defaultEnabled: false,
    defaultGrid: true,
  },
  {
    id: 'swipeRight',
    label: '下一条回复',
    shortLabel: '滑动',
    icon: 'fa-solid fa-chevron-right',
    scope: 'latestAi',
    category: 'native-gen',
    defaultEnabled: true,
    defaultGrid: true,
  },
  {
    id: 'impersonate',
    label: '代写回复',
    shortLabel: '代写',
    icon: 'fa-solid fa-user-pen',
    scope: 'global',
    category: 'native-gen',
    defaultEnabled: false,
    defaultGrid: false,
  },

  // Message actions
  {
    id: 'editSegmented',
    label: '分段编辑',
    shortLabel: '分段',
    icon: 'fa-solid fa-bars-staggered',
    scope: 'message',
    category: 'native-mes',
    defaultEnabled: true,
    defaultGrid: true,
  },
  {
    id: 'editFull',
    label: '全文编辑',
    shortLabel: '全文',
    icon: 'fa-solid fa-file-pen',
    scope: 'message',
    category: 'native-mes',
    defaultEnabled: true,
    defaultGrid: true,
  },
  {
    id: 'copyMessage',
    label: '复制消息',
    shortLabel: '复制',
    icon: 'fa-regular fa-copy',
    scope: 'message',
    category: 'native-mes',
    defaultEnabled: true,
    defaultGrid: true,
  },
  {
    id: 'toggleHide',
    label: '隐藏/显示消息',
    shortLabel: '隐藏',
    icon: 'fa-regular fa-eye-slash',
    scope: 'message',
    category: 'native-mes',
    defaultEnabled: true,
    defaultGrid: true,
  },
  {
    id: 'deleteMessage',
    label: '删除消息',
    shortLabel: '删除',
    icon: 'fa-regular fa-trash-can',
    scope: 'message',
    category: 'native-mes',
    isDanger: true,
    defaultEnabled: true,
    defaultGrid: true,
  },
  {
    id: 'createBranch',
    label: '创建分支',
    shortLabel: '分支',
    icon: 'fa-solid fa-code-branch',
    scope: 'message',
    category: 'native-mes',
    defaultEnabled: true,
    defaultGrid: false,
  },
  {
    id: 'createCheckpoint',
    label: '创建检查点',
    shortLabel: '检查点',
    icon: 'fa-solid fa-flag',
    scope: 'message',
    category: 'native-mes',
    defaultEnabled: false,
    defaultGrid: false,
  },
  {
    id: 'manageMessages',
    label: '批量管理消息',
    shortLabel: '管理',
    icon: 'fa-solid fa-list-check',
    scope: 'global',
    category: 'native-mes',
    defaultEnabled: true,
    defaultGrid: false,
  },

  // Chat & view actions
  {
    id: 'manageChats',
    label: '管理聊天记录',
    shortLabel: '记录',
    icon: 'fa-solid fa-clock-rotate-left',
    scope: 'global',
    category: 'native-chat',
    defaultEnabled: true,
    defaultGrid: false,
  },
  {
    id: 'newChat',
    label: '开始新对话',
    shortLabel: '新建',
    icon: 'fa-solid fa-comments',
    scope: 'global',
    category: 'native-chat',
    defaultEnabled: true,
    defaultGrid: false,
  },
  {
    id: 'closeChat',
    label: '关闭当前聊天',
    shortLabel: '关闭',
    icon: 'fa-solid fa-right-from-bracket',
    scope: 'global',
    category: 'native-chat',
    defaultEnabled: false,
    defaultGrid: false,
  },
  {
    id: 'fullscreen',
    label: '全屏模式',
    shortLabel: '全屏',
    icon: 'fa-solid fa-expand',
    scope: 'global',
    category: 'native-chat',
    defaultEnabled: true,
    defaultGrid: false,
  },
  {
    id: 'authorNote',
    label: '作者注释',
    shortLabel: '注释',
    icon: 'fa-solid fa-note-sticky',
    scope: 'global',
    category: 'native-chat',
    defaultEnabled: false,
    defaultGrid: false,
  },
  {
    id: 'characterNote',
    label: '角色世界书/CFG',
    shortLabel: 'CFG',
    icon: 'fa-solid fa-sliders',
    scope: 'global',
    category: 'native-chat',
    defaultEnabled: false,
    defaultGrid: false,
  },
  {
    id: 'scrollTop',
    label: '回到顶部',
    shortLabel: '回顶',
    icon: 'fa-solid fa-angles-up',
    scope: 'global',
    category: 'native-chat',
    defaultEnabled: false,
    defaultGrid: false,
  },
  {
    id: 'scrollBottom',
    label: '回到底部',
    shortLabel: '回底',
    icon: 'fa-solid fa-angles-down',
    scope: 'global',
    category: 'native-chat',
    defaultEnabled: false,
    defaultGrid: false,
  },

  // Built-in 3rd-party extension presets (carried over from read/menu.js)
  {
    id: 'extApi',
    label: 'API 配置管理器',
    shortLabel: 'API',
    icon: 'fa-solid fa-plug',
    scope: 'global',
    category: 'preset-ext',
    defaultEnabled: false,
    defaultGrid: false,
  },
  {
    id: 'extPurifier',
    label: '词汇映射 (净化助手)',
    shortLabel: '映射',
    icon: 'fa-solid fa-language',
    scope: 'global',
    category: 'preset-ext',
    defaultEnabled: false,
    defaultGrid: false,
  },
  {
    id: 'extPurifierDiff',
    label: '净化前文对比',
    shortLabel: '前文',
    icon: 'fa-solid fa-eye',
    scope: 'message',
    category: 'preset-ext',
    defaultEnabled: false,
    defaultGrid: false,
  },
  {
    id: 'extPromptViewer',
    label: '提示词查看器',
    shortLabel: '提示词',
    icon: 'fa-solid fa-magnifying-glass',
    scope: 'global',
    category: 'preset-ext',
    defaultEnabled: false,
    defaultGrid: false,
  },
  {
    id: 'extRandomInspect',
    label: '注入透视 (随机宏)',
    shortLabel: '透视',
    icon: 'fa-solid fa-dice',
    scope: 'global',
    category: 'preset-ext',
    defaultEnabled: false,
    defaultGrid: false,
  },
  {
    id: 'extImageTag',
    label: '生成生图 Tag (柏宝绘)',
    shortLabel: '生图',
    icon: 'fa-solid fa-palette',
    scope: 'message',
    category: 'preset-ext',
    defaultEnabled: false,
    defaultGrid: false,
  },
];

const BUILTIN_MAP = Object.fromEntries(BUILTIN_ITEMS.map((item) => [item.id, item]));

const CATEGORY_LABELS = {
  'native-gen': '生成与回复控制',
  'native-mes': '消息操作与编辑',
  'native-chat': '对话与视图控制',
  'preset-ext': '常用扩展预设',
};

const ICON_PRESETS = [
  'fa-solid fa-bolt',
  'fa-solid fa-wand-magic-sparkles',
  'fa-solid fa-puzzle-piece',
  'fa-solid fa-terminal',
  'fa-solid fa-star',
  'fa-solid fa-bookmark',
  'fa-solid fa-book-open',
  'fa-solid fa-image',
  'fa-solid fa-palette',
  'fa-solid fa-sliders',
  'fa-solid fa-gear',
  'fa-solid fa-magnifying-glass',
  'fa-solid fa-comment-dots',
  'fa-solid fa-paper-plane',
  'fa-solid fa-layer-group',
  'fa-solid fa-cube',
];


// ===== MODULE: host.js =====
const host = (window.parent && window.parent !== window) ? window.parent : window;
const doc = host.document;

const HostAbortController = host.AbortController || AbortController;

const lifecycle = {
  ac: new HostAbortController(),
  cleanups: [],
  styleEls: [],
  domEls: [],
  observers: [],
  disposed: false,
};

function addCleanup(fn) {
  if (typeof fn === 'function') lifecycle.cleanups.push(fn);
}

function trackStyle(id, cssText) {
  const existing = doc.getElementById(id);
  if (existing) existing.remove();
  const el = doc.createElement('style');
  el.id = id;
  el.textContent = cssText;
  doc.head.appendChild(el);
  lifecycle.styleEls.push(el);
  return el;
}

function trackDom(el) {
  if (el) lifecycle.domEls.push(el);
  return el;
}

function trackObserver(obs) {
  if (obs) lifecycle.observers.push(obs);
  return obs;
}

function disposeRuntime() {
  if (lifecycle.disposed) return;
  lifecycle.disposed = true;
  try { lifecycle.ac.abort(); } catch {}
  for (const fn of lifecycle.cleanups) {
    try { fn(); } catch (e) { console.warn('[ST-Menu] Cleanup fn error:', e); }
  }
  for (const obs of lifecycle.observers) {
    try { obs.disconnect(); } catch {}
  }
  for (const el of lifecycle.domEls) {
    try { if (el && el.parentNode) el.parentNode.removeChild(el); } catch {}
  }
  for (const el of lifecycle.styleEls) {
    try { if (el && el.parentNode) el.parentNode.removeChild(el); } catch {}
  }
  // Remove fullscreen body classes if active
  try {
    doc.body.classList.remove('stqm-fullscreen-mode', 'stqm-fullscreen-hide-send');
  } catch {}
  lifecycle.cleanups.length = 0;
  lifecycle.observers.length = 0;
  lifecycle.domEls.length = 0;
  lifecycle.styleEls.length = 0;
}

function getSTContext() {
  try {
    if (host.SillyTavern && typeof host.SillyTavern.getContext === 'function') {
      return host.SillyTavern.getContext();
    }
  } catch {}
  return null;
}

const _stModuleCache = new Map();
async function importST(modulePath) {
  if (_stModuleCache.has(modulePath)) return _stModuleCache.get(modulePath);
  const importer = host.Function('p', 'return import(new URL(p, location.href).href)');
  const mod = await importer(modulePath);
  _stModuleCache.set(modulePath, mod);
  return mod;
}

function notify(type, message, title = '消息操作菜单') {
  try {
    if (host.toastr && typeof host.toastr[type] === 'function') {
      host.toastr[type](message, title);
      return;
    }
  } catch {}
  console.log(`[ST-Menu][${type}] ${title}: ${message}`);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cssEscape(str) {
  if (host.CSS && typeof host.CSS.escape === 'function') {
    return host.CSS.escape(str);
  }
  return String(str).replace(/([^\w-])/g, '\\$1');
}

function triggerClick(el) {
  if (!el) return false;
  try {
    // Use native DOM click / MouseEvent so capture-phase interceptors from other scripts fire properly
    if (typeof el.click === 'function') {
      el.click();
      return true;
    }
    const evt = new host.MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      view: host,
    });
    el.dispatchEvent(evt);
    return true;
  } catch {
    try {
      if (host.jQuery) {
        host.jQuery(el).trigger('click');
        return true;
      }
    } catch {}
    return false;
  }
}


// ===== MODULE: store.js =====
const PREFS_DB_NAME = 'st_quick_menu_prefs_db';
const PREFS_STORE_NAME = 'prefs';
const PREFS_RECORD_KEY = 'user_prefs_v2';

function buildDefaultState() {
  return {
    enabled: true,
    longpressDelay: 450,
    allowBlankArea: true,
    menuStyle: 'ios-sheet', // 'ios-sheet' | 'capsule-bar' | 'hybrid' | 'hybrid-2col' | 'list'
    menuDirection: 'auto', // 'auto' | 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
    menuTextMode: 'compact', // 'compact' | 'full' | 'icon-only'
    menuFontSize: 14,
    smartFlipDock: true,
    fullscreenEnabled: false,
    fullscreenHideSendForm: false,
    interceptNativeEdit: false,
    lastEditorMode: 'segmented', // 'segmented' | 'full'
    // Empty by default: only built-in items explicitly added by the user live here (also defines order)
    activeBuiltinIds: [],
    gridItems: {},
    customLabels: {},
    // Native menu filtering: map of native item key -> true (hidden)
    hiddenHamburger: {},
    hiddenWand: {},
    // Custom Chinese aliases for native menu items: map of "source::key" -> custom label
    nativeAliases: {},
    // Native menu items mirrored into context menu: array of { key, source, label, icon }
    mirroredNativeItems: [],
    // Custom buttons: array of { id, label, icon, type: 'slash'|'steps', command?, steps?: string[], onlyLastStep?: boolean, delayMs?: number }
    customButtons: [],
    _updatedAt: 0,
  };
}

// Persist whitelist: every user-facing setting MUST be listed here
const PERSIST_KEYS = [
  'enabled',
  'longpressDelay',
  'allowBlankArea',
  'menuStyle',
  'menuDirection',
  'menuTextMode',
  'menuFontSize',
  'smartFlipDock',
  'fullscreenEnabled',
  'fullscreenHideSendForm',
  'interceptNativeEdit',
  'lastEditorMode',
  'activeBuiltinIds',
  'gridItems',
  'customLabels',
  'hiddenHamburger',
  'hiddenWand',
  'nativeAliases',
  'mirroredNativeItems',
  'customButtons',
  '_updatedAt',
];

function mergeWithDefaults(parsed) {
  const defaults = buildDefaultState();
  if (!parsed || typeof parsed !== 'object') return defaults;

  const merged = { ...defaults };
  for (const key of PERSIST_KEYS) {
    if (parsed[key] !== undefined) {
      if (key === 'gridItems' || key === 'hiddenHamburger' || key === 'hiddenWand' || key === 'nativeAliases' || key === 'customLabels') {
        merged[key] = parsed[key] && typeof parsed[key] === 'object' ? { ...parsed[key] } : {};
      } else if (key === 'activeBuiltinIds') {
        merged[key] = Array.isArray(parsed[key]) ? parsed[key].filter((id) => Boolean(BUILTIN_MAP[id])) : [];
      } else if (key === 'mirroredNativeItems' || key === 'customButtons') {
        merged[key] = Array.isArray(parsed[key]) ? parsed[key] : [];
      } else {
        merged[key] = parsed[key];
      }
    }
  }
  return merged;
}

function loadSyncFromLocalStorage() {
  try {
    const raw = host.localStorage.getItem(STORAGE_KEY + '_v2');
    if (!raw) return buildDefaultState();
    return mergeWithDefaults(JSON.parse(raw));
  } catch {
    return buildDefaultState();
  }
}

function openPrefsDB() {
  return new Promise((resolve, reject) => {
    if (!host.indexedDB) {
      reject(new Error('No IndexedDB'));
      return;
    }
    const req = host.indexedDB.open(PREFS_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(PREFS_STORE_NAME)) {
        db.createObjectStore(PREFS_STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Prefs IDB open error'));
  });
}

async function readPrefsFromIDB() {
  try {
    const db = await openPrefsDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(PREFS_STORE_NAME, 'readonly');
      const req = tx.objectStore(PREFS_STORE_NAME).get(PREFS_RECORD_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function writePrefsToIDB(payload) {
  try {
    const db = await openPrefsDB();
    await new Promise((resolve) => {
      const tx = db.transaction(PREFS_STORE_NAME, 'readwrite');
      tx.objectStore(PREFS_STORE_NAME).put(payload, PREFS_RECORD_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch (e) {
    console.warn('[ST-Menu] IDB prefs write failed:', e);
  }
}

const store = (() => {
  let state = loadSyncFromLocalStorage();
  const listeners = new Set();

  function buildPayload() {
    const payload = {};
    for (const key of PERSIST_KEYS) {
      payload[key] = state[key];
    }
    return payload;
  }

  function persistPrefs() {
    state._updatedAt = Date.now();
    const payload = buildPayload();
    writePrefsToIDB(payload);
    try {
      host.localStorage.setItem(STORAGE_KEY + '_v2', JSON.stringify(payload));
    } catch {}
  }

  function notifyListeners(changedKeys) {
    for (const fn of listeners) {
      try {
        fn(state, changedKeys);
      } catch (e) {
        console.error('[ST-Menu] Store listener error:', e);
      }
    }
  }

  return {
    get() {
      return state;
    },
    async hydrateFromIDB() {
      const idbData = await readPrefsFromIDB();
      if (!idbData || typeof idbData !== 'object') return false;
      const idbTs = Number(idbData._updatedAt) || 0;
      const lsTs = Number(state._updatedAt) || 0;
      if (idbTs > lsTs) {
        state = mergeWithDefaults(idbData);
        notifyListeners(PERSIST_KEYS);
        return true;
      }
      return false;
    },
    update(patch) {
      if (!patch || typeof patch !== 'object') return;
      let shouldPersist = false;
      const changedKeys = [];
      for (const [k, v] of Object.entries(patch)) {
        state[k] = v;
        changedKeys.push(k);
        if (PERSIST_KEYS.includes(k)) shouldPersist = true;
      }
      if (shouldPersist) persistPrefs();
      notifyListeners(changedKeys);
    },
    reset() {
      state = buildDefaultState();
      persistPrefs();
      notifyListeners(PERSIST_KEYS);
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
})();


// ===== MODULE: styles.js =====
const STQM_CSS = `
/* Native Hamburger & Wand menu CSS filter (DOM preserved so mirrored clicks still work) */
[data-stqm-native-hidden="1"] {
  display: none !important;
}

/* Font Awesome 6 Free regular weight safeguard */
#stqm-context-menu i.fa-regular,
.stqm-modal-overlay i.fa-regular,
#stqm-settings-root i.fa-regular,
#stqm-recorder-bar i.fa-regular {
  font-family: "Font Awesome 6 Free" !important;
  font-weight: 400 !important;
}

/* Fullscreen mode */
body.stqm-fullscreen-mode {
  --topBarBlockSize: 0px !important;
}
body.stqm-fullscreen-mode #top-bar,
body.stqm-fullscreen-mode #top-settings-holder {
  display: none !important;
}
body.stqm-fullscreen-mode.stqm-fullscreen-hide-send #send_form,
body.stqm-fullscreen-mode.stqm-fullscreen-hide-send #form_shell,
body.stqm-fullscreen-mode.stqm-fullscreen-hide-send #sheating {
  display: none !important;
}

/* === Floating Context Menu & Click-Swallowing Backdrop === */
#stqm-menu-backdrop.stqm-menu-backdrop {
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  height: 100dvh !important;
  z-index: 100019;
  display: none;
  background: transparent;
  touch-action: none;
}

#stqm-context-menu.stqm-menu {
  position: fixed;
  z-index: 100020;
  display: none;
  flex-direction: column;
  min-width: 188px;
  max-width: min(312px, calc(100vw - 20px));
  max-height: min(76dvh, 520px);
  padding: 7px;
  border-radius: 16px;
  background: rgb(from var(--SmartThemeChatTintColor, #1e1f24) r g b / 0.96);
  backdrop-filter: blur(18px) saturate(1.15);
  -webkit-backdrop-filter: blur(18px) saturate(1.15);
  border: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.18)) 80%, transparent);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 14px 38px rgba(0, 0, 0, 0.36),
    0 3px 10px rgba(0, 0, 0, 0.2);
  color: var(--SmartThemeBodyColor, #eaeaea);
  font-family: inherit;
  user-select: none;
  -webkit-user-select: none;
  box-sizing: border-box;
  opacity: 0;
  transform: translate3d(0, 0, 0) scale(0.92);
  transition: opacity 140ms cubic-bezier(0.2, 0.9, 0.3, 1), transform 140ms cubic-bezier(0.2, 0.9, 0.3, 1);
  overflow: hidden;
}

#stqm-context-menu.stqm-menu.is-open {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
}

#stqm-context-menu.stqm-menu.is-flipped {
  flex-direction: column-reverse;
}

#stqm-context-menu .stqm-dock {
  display: grid;
  gap: 5px;
  padding: 2px;
  flex-shrink: 0;
}

#stqm-context-menu .stqm-dock-item {
  appearance: none;
  border: 1px solid color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 7%, transparent);
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 6%, transparent);
  color: inherit;
  border-radius: 11px;
  padding: 8px 4px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
  line-height: 1.15;
  min-width: 54px;
  transition: background 120ms ease, transform 100ms ease, border-color 120ms ease;
}

#stqm-context-menu .stqm-dock-ico {
  font-size: 1.15em;
  opacity: 0.95;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

#stqm-context-menu .stqm-dock-lbl {
  font-size: 0.76em;
  opacity: 0.88;
  white-space: nowrap;
}

#stqm-context-menu .stqm-dock-item:hover,
#stqm-context-menu .stqm-dock-item:active {
  background: color-mix(in srgb, var(--SmartThemeQuoteColor, #4a9eff) 18%, transparent);
  border-color: color-mix(in srgb, var(--SmartThemeQuoteColor, #4a9eff) 35%, transparent);
}

#stqm-context-menu .stqm-dock-item:active {
  transform: scale(0.95);
}

#stqm-context-menu .stqm-dock-item.is-danger {
  color: #f05a5a;
  background: rgba(240, 90, 90, 0.1);
  border-color: rgba(240, 90, 90, 0.2);
}

#stqm-context-menu .stqm-dock-item.is-danger:hover,
#stqm-context-menu .stqm-dock-item.is-danger:active {
  background: rgba(240, 90, 90, 0.2);
}

#stqm-context-menu .stqm-list-item.is-danger {
  color: #f05a5a;
}

#stqm-context-menu .stqm-sep {
  height: 1px;
  margin: 6px 4px;
  background: color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.14)) 65%, transparent);
  flex-shrink: 0;
}

#stqm-context-menu .stqm-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow-y: auto;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}

#stqm-context-menu .stqm-list::-webkit-scrollbar {
  display: none;
}

#stqm-context-menu.stqm-layout-double-column .stqm-list,
#stqm-context-menu.stqm-layout-hybrid-2col .stqm-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 3px;
}

#stqm-context-menu .stqm-list-item {
  appearance: none;
  border: none;
  background: transparent;
  color: inherit;
  border-radius: 9px;
  padding: 8px 10px;
  display: flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  font-size: 0.9em;
  line-height: 1.25;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: background 120ms ease;
}

#stqm-context-menu .stqm-list-item i {
  width: 1.2em;
  text-align: center;
  flex-shrink: 0;
  opacity: 0.82;
}

#stqm-context-menu .stqm-list-item span {
  overflow: hidden;
  text-overflow: ellipsis;
}

#stqm-context-menu .stqm-list-item:hover,
#stqm-context-menu .stqm-list-item:active {
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 11%, transparent);
}

/* Pure icon-only compact mode */
#stqm-context-menu.is-icon-only {
  min-width: auto;
  max-width: min(260px, calc(100vw - 20px));
}

#stqm-context-menu.is-icon-only .stqm-dock-item {
  min-width: 40px;
  padding: 9px 6px;
}

#stqm-context-menu.is-icon-only .stqm-list {
  display: grid;
  grid-template-columns: repeat(4, minmax(38px, 1fr));
  gap: 4px;
}

#stqm-context-menu.is-icon-only .stqm-list-item {
  justify-content: center;
  padding: 9px 6px;
}

#stqm-context-menu.is-icon-only .stqm-list-item i {
  font-size: 1.1em;
  width: auto;
}

/* === Layout: iOS Grouped Translucent Menu === */
#stqm-context-menu.stqm-layout-ios-sheet {
  padding: 6px;
  border-radius: 16px;
}

#stqm-context-menu.stqm-layout-ios-sheet .stqm-dock-item {
  border: none;
  background: transparent;
  border-radius: 10px;
  padding: 7px 4px;
}

#stqm-context-menu.stqm-layout-ios-sheet .stqm-dock-item:hover,
#stqm-context-menu.stqm-layout-ios-sheet .stqm-dock-item:active {
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 10%, transparent);
}

#stqm-context-menu.stqm-layout-ios-sheet .stqm-ios-list {
  gap: 0;
}

#stqm-context-menu.stqm-layout-ios-sheet:not(.is-icon-only) .stqm-ios-list .stqm-list-item {
  border-radius: 0;
  padding: 9px 11px;
  position: relative;
}

#stqm-context-menu.stqm-layout-ios-sheet:not(.is-icon-only) .stqm-ios-list .stqm-list-item:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 11px;
  right: 11px;
  bottom: 0;
  height: 1px;
  background: color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.12)) 45%, transparent);
}

#stqm-context-menu.stqm-layout-ios-sheet .stqm-sep-strong {
  height: 4px;
  margin: 4px -6px;
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 6%, transparent);
}

/* === Layout: Minimal Horizontal Capsule Bar (WeRead / Safari style) === */
#stqm-context-menu.stqm-layout-capsule-bar {
  min-width: auto;
  max-width: calc(100vw - 20px);
  padding: 4px 5px;
  border-radius: 999px;
}

#stqm-context-menu .stqm-capsule-scroll {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 2px;
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}

#stqm-context-menu .stqm-capsule-scroll::-webkit-scrollbar {
  display: none;
}

#stqm-context-menu .stqm-capsule-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: inherit;
  border-radius: 999px;
  padding: 7px 11px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.86em;
  line-height: 1.1;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  transition: background 120ms ease, transform 100ms ease;
}

#stqm-context-menu .stqm-capsule-btn:hover,
#stqm-context-menu .stqm-capsule-btn:active {
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 13%, transparent);
}

#stqm-context-menu .stqm-capsule-btn:active {
  transform: scale(0.95);
}

#stqm-context-menu .stqm-capsule-btn.is-danger {
  color: #f05a5a;
}

/* === Shared Modal Overlay & Panels === */
.stqm-modal-overlay {
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  height: 100dvh !important;
  z-index: 100050;
  background: rgba(0, 0, 0, 0.56);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(14px + env(safe-area-inset-top, 0px)) 14px calc(14px + env(safe-area-inset-bottom, 0px));
  box-sizing: border-box;
  opacity: 0;
  transition: opacity 140ms ease;
}

.stqm-modal-overlay.is-open {
  opacity: 1;
}

.stqm-dialog,
.stqm-panel {
  width: 100%;
  max-width: 440px;
  background: rgb(from var(--SmartThemeChatTintColor, #1e1f24) r g b / 0.98);
  border: 1px solid var(--SmartThemeBorderColor, rgba(255,255,255,0.18));
  border-radius: 14px;
  color: var(--SmartThemeBodyColor, #eaeaea);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.45);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-sizing: border-box;
  transform: translate3d(0, 8px, 0) scale(0.97);
  transition: transform 140ms cubic-bezier(0.2, 0.9, 0.3, 1);
}

.stqm-modal-overlay.is-open .stqm-dialog,
.stqm-modal-overlay.is-open .stqm-panel {
  transform: translate3d(0, 0, 0) scale(1);
}

.stqm-manager-panel {
  max-width: 640px;
  height: min(82dvh, 660px);
}

.stqm-editor-panel {
  max-width: 820px;
  height: min(88dvh, 760px);
}

.stqm-dialog-header,
.stqm-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.15)) 75%, transparent);
  flex-shrink: 0;
}

.stqm-dialog-title,
.stqm-panel-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 15px;
  min-width: 0;
}

.stqm-badge {
  font-size: 12px;
  font-weight: 400;
  padding: 2px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 10%, transparent);
  opacity: 0.85;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.stqm-dialog-body {
  padding: 16px;
  font-size: 14px;
  line-height: 1.55;
}

.stqm-dialog-msg {
  margin-bottom: 10px;
}

.stqm-dialog-footer,
.stqm-panel-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 16px;
  border-top: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.15)) 75%, transparent);
  flex-shrink: 0;
}

.stqm-dialog-footer {
  justify-content: flex-end;
}

/* Shared controls */
.stqm-btn {
  appearance: none;
  border: 1px solid transparent;
  border-radius: 8px;
  padding: 7px 14px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: var(--SmartThemeBodyColor, #eaeaea);
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 10%, transparent);
  transition: background 120ms ease, filter 120ms ease;
}

.stqm-btn-sm {
  padding: 5px 10px;
  font-size: 12px;
  border-radius: 7px;
}

.stqm-btn-ghost {
  border-color: color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.2)) 75%, transparent);
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 6%, transparent);
}

.stqm-btn-ghost:hover {
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 14%, transparent);
}

.stqm-btn-ghost.is-active {
  background: var(--SmartThemeQuoteColor, #4a9eff);
  color: #fff;
  border-color: transparent;
}

.stqm-btn-primary {
  background: var(--SmartThemeQuoteColor, #4a9eff);
  color: #fff;
}

.stqm-btn-primary:hover {
  filter: brightness(1.08);
}

.stqm-btn-danger {
  background: #d94848;
  color: #fff;
}

.stqm-btn-danger:hover {
  background: #e55353;
}

.stqm-icon-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--SmartThemeBodyColor, #eaeaea);
  width: 28px;
  height: 28px;
  border-radius: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0.8;
  transition: background 120ms ease, opacity 120ms ease;
}

.stqm-icon-btn:hover {
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 12%, transparent);
  opacity: 1;
}

.stqm-icon-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.stqm-icon-btn.is-danger {
  color: #f05a5a;
}

.stqm-icon-btn.is-ok {
  color: #46c47e;
}

.stqm-input,
.stqm-textarea,
.stqm-select {
  width: 100%;
  box-sizing: border-box;
  border-radius: 8px;
  border: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.2)) 85%, transparent);
  background: color-mix(in srgb, var(--SmartThemeBlurTintColor, #141518) 85%, transparent);
  color: var(--SmartThemeBodyColor, #eaeaea);
  padding: 7px 10px;
  font-size: 13px;
  font-family: inherit;
  outline: none;
}

.stqm-input:focus,
.stqm-textarea:focus,
.stqm-select:focus {
  border-color: var(--SmartThemeQuoteColor, #4a9eff);
}

/* === Batch Message Manager === */
.stqm-mgr-toolbar {
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-bottom: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.12)) 60%, transparent);
}

.stqm-search-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.stqm-search-wrap i {
  position: absolute;
  left: 10px;
  opacity: 0.6;
  font-size: 12px;
}

.stqm-search-wrap .stqm-input {
  padding-left: 30px;
}

.stqm-mgr-quick-btns,
.stqm-mgr-footer-left {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.stqm-mgr-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stqm-mgr-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  transition: background 120ms ease;
}

.stqm-mgr-row:hover {
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 7%, transparent);
}

.stqm-mgr-row.is-selected {
  background: color-mix(in srgb, var(--SmartThemeQuoteColor, #4a9eff) 18%, transparent);
}

.stqm-mgr-row.is-range-start {
  outline: 2px solid var(--SmartThemeQuoteColor, #4a9eff);
}

.stqm-mgr-row.is-hidden .stqm-mgr-preview {
  text-decoration: line-through;
  opacity: 0.6;
}

.stqm-mgr-id {
  font-weight: 600;
  opacity: 0.75;
  flex-shrink: 0;
}

.stqm-mgr-name {
  font-weight: 500;
  flex-shrink: 0;
  max-width: 90px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stqm-tag-hidden {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 12%, transparent);
  flex-shrink: 0;
}

.stqm-mgr-preview {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  opacity: 0.85;
}

/* === Enhanced Dual-Mode Editor === */
.stqm-editor-header-right {
  display: flex;
  align-items: center;
  gap: 6px;
}

.stqm-segmented-tabs {
  display: inline-flex;
  padding: 2px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 10%, transparent);
}

.stqm-tab-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: inherit;
  padding: 4px 10px;
  font-size: 12px;
  border-radius: 6px;
  cursor: pointer;
  opacity: 0.75;
}

.stqm-tab-btn.is-active {
  background: var(--SmartThemeQuoteColor, #4a9eff);
  color: #fff;
  opacity: 1;
}

.stqm-ed-findbar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-bottom: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.12)) 60%, transparent);
}

.stqm-ed-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.stqm-ed-seg-wrap {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stqm-seg-card {
  border: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.16)) 75%, transparent);
  border-radius: 10px;
  padding: 9px 12px;
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 4%, transparent);
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease;
}

.stqm-seg-card:hover {
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 7%, transparent);
}

.stqm-seg-card.is-editing {
  border-color: var(--SmartThemeQuoteColor, #4a9eff);
  background: color-mix(in srgb, var(--SmartThemeQuoteColor, #4a9eff) 7%, transparent);
  cursor: default;
}

.stqm-seg-card.is-flash {
  box-shadow: 0 0 0 2px var(--SmartThemeQuoteColor, #4a9eff);
}

.stqm-seg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 5px;
}

.stqm-seg-num {
  font-size: 11px;
  opacity: 0.65;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.stqm-seg-tag {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--SmartThemeQuoteColor, #4a9eff) 25%, transparent);
}

.stqm-seg-actions {
  display: flex;
  align-items: center;
  gap: 2px;
}

.stqm-seg-preview {
  font-size: 14px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
}

.stqm-seg-ta {
  resize: vertical;
  line-height: 1.65;
  font-size: 14px;
  min-height: 60px;
}

.stqm-ed-full-wrap {
  flex: 1;
  min-height: 0;
  padding: 10px 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stqm-ed-full-tools {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  opacity: 0.8;
}

.stqm-ed-full-btns,
.stqm-ed-footer-btns {
  display: flex;
  align-items: center;
  gap: 6px;
}

.stqm-ed-textarea {
  flex: 1;
  min-height: 0;
  resize: none;
  line-height: 1.7;
  font-size: 14px;
}

.stqm-ed-status {
  font-size: 12px;
  opacity: 0.75;
}

.stqm-ed-status.is-dirty {
  color: var(--SmartThemeQuoteColor, #4a9eff);
  opacity: 1;
  font-weight: 500;
}

/* === Click Recorder Bar === */
#stqm-recorder-bar.stqm-recorder-bar {
  position: fixed;
  top: calc(10px + env(safe-area-inset-top, 0px));
  left: 50%;
  transform: translateX(-50%);
  z-index: 100080;
  max-width: calc(100vw - 20px);
  padding: 8px 12px;
  border-radius: 12px;
  background: rgb(from var(--SmartThemeChatTintColor, #1e1f24) r g b / 0.98);
  border: 1px solid var(--SmartThemeQuoteColor, #4a9eff);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
  color: var(--SmartThemeBodyColor, #eaeaea);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  font-size: 13px;
}

.stqm-rec-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stqm-rec-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #f05a5a;
  box-shadow: 0 0 8px #f05a5a;
}

.stqm-rec-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.stqm-rec-flash {
  outline: 2px solid var(--SmartThemeQuoteColor, #4a9eff) !important;
  outline-offset: 2px !important;
}

/* === Top-bar Extensions Drawer Settings === */
#stqm-settings-root .stqm-drawer-title {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

#stqm-settings-root .stqm-drawer-body {
  padding: 10px 4px 8px;
}

#stqm-settings-root .stqm-set-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 3px;
  padding: 3px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 8%, transparent);
  margin-bottom: 10px;
}

#stqm-settings-root .stqm-set-tab {
  appearance: none;
  border: none;
  background: transparent;
  color: inherit;
  border-radius: 7px;
  padding: 6px 4px;
  font-size: 11.5px;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  opacity: 0.72;
  transition: background 140ms ease, color 140ms ease, opacity 140ms ease;
}

#stqm-settings-root .stqm-set-tab:hover {
  opacity: 0.95;
}

#stqm-settings-root .stqm-set-tab.is-active {
  background: var(--SmartThemeQuoteColor, #4a9eff);
  color: #fff;
  opacity: 1;
  font-weight: 600;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}

#stqm-settings-root .stqm-card {
  border-radius: 11px;
  padding: 10px 12px;
  margin-bottom: 10px;
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 4%, transparent);
  border: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.14)) 65%, transparent);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

#stqm-settings-root .stqm-card-tight {
  gap: 8px;
  padding: 9px 10px;
}

#stqm-settings-root .stqm-card-title {
  font-size: 11.5px;
  font-weight: 600;
  opacity: 0.65;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

#stqm-settings-root .stqm-switch-row,
#stqm-settings-root .stqm-field-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  cursor: pointer;
}

#stqm-settings-root .stqm-row-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

#stqm-settings-root .stqm-row-label {
  font-size: 13px;
  line-height: 1.3;
}

#stqm-settings-root .stqm-row-desc {
  font-size: 11px;
  line-height: 1.35;
  opacity: 0.62;
}

/* Custom modern toggle switch (suppress ST global checkbox ::before checkmark) */
#stqm-settings-root .stqm-toggle-input {
  appearance: none !important;
  -webkit-appearance: none !important;
  width: 36px !important;
  height: 20px !important;
  min-width: 36px !important;
  border-radius: 999px !important;
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 20%, transparent) !important;
  background-image: none !important;
  position: relative;
  cursor: pointer;
  flex-shrink: 0;
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  box-shadow: none !important;
  transition: background 160ms ease;
}

#stqm-settings-root .stqm-toggle-input::before,
#stqm-settings-root .stqm-toggle-input:checked::before {
  content: none !important;
  display: none !important;
}

#stqm-settings-root .stqm-toggle-input::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
  transition: transform 160ms cubic-bezier(0.2, 0.9, 0.3, 1);
}

#stqm-settings-root .stqm-toggle-input:checked {
  background: var(--SmartThemeQuoteColor, #4a9eff) !important;
}

#stqm-settings-root .stqm-toggle-input:checked::after {
  transform: translateX(16px);
}

#stqm-settings-root .stqm-toggle-sm {
  width: 30px !important;
  height: 17px !important;
  min-width: 30px !important;
}

#stqm-settings-root .stqm-toggle-sm::after {
  width: 13px;
  height: 13px;
}

#stqm-settings-root .stqm-toggle-sm:checked::after {
  transform: translateX(13px);
}

#stqm-settings-root .stqm-num-wrap {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
}

#stqm-settings-root .stqm-num-input {
  width: 72px;
  padding: 5px 8px;
  text-align: center;
  font-size: 13px;
}

#stqm-settings-root .stqm-num-unit {
  font-size: 12px;
  opacity: 0.65;
  white-space: nowrap;
}

#stqm-settings-root .stqm-item-quick-bar {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 0 2px;
}

#stqm-settings-root .stqm-select-compact {
  width: auto;
  min-width: 132px;
  padding: 5px 8px;
  font-size: 12.5px;
}

#stqm-settings-root .stqm-slider-block {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

#stqm-settings-root .stqm-slider-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

#stqm-settings-root .stqm-pill-val {
  font-size: 11.5px;
  font-weight: 600;
  padding: 1px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--SmartThemeQuoteColor, #4a9eff) 20%, transparent);
  color: var(--SmartThemeBodyColor, #eaeaea);
}

#stqm-settings-root .stqm-range {
  width: 100%;
  accent-color: var(--SmartThemeQuoteColor, #4a9eff);
  cursor: pointer;
  margin: 0;
}

#stqm-settings-root .stqm-set-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 6px;
}

#stqm-settings-root .stqm-version-pill {
  font-size: 11px;
  opacity: 0.65;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

#stqm-settings-root .stqm-set-footer-btns {
  display: flex;
  gap: 6px;
}

#stqm-settings-root .stqm-filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

#stqm-settings-root .stqm-filter-pill {
  appearance: none;
  border: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.16)) 70%, transparent);
  background: transparent;
  color: inherit;
  border-radius: 999px;
  padding: 3px 9px;
  font-size: 11px;
  cursor: pointer;
  opacity: 0.78;
}

#stqm-settings-root .stqm-filter-pill.is-active {
  background: var(--SmartThemeQuoteColor, #4a9eff);
  color: #fff;
  border-color: transparent;
  opacity: 1;
}

#stqm-settings-root .stqm-hint-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11.5px;
  line-height: 1.4;
  padding: 8px 10px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 6%, transparent);
  margin-bottom: 10px;
}

#stqm-settings-root .stqm-item-list,
#stqm-settings-root .stqm-native-list,
#stqm-settings-root .stqm-custom-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 340px;
  overflow-y: auto;
  scrollbar-width: none;
}

#stqm-settings-root .stqm-item-list::-webkit-scrollbar,
#stqm-settings-root .stqm-native-list::-webkit-scrollbar,
#stqm-settings-root .stqm-custom-list::-webkit-scrollbar {
  display: none;
}

#stqm-settings-root .stqm-item-row,
#stqm-settings-root .stqm-native-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 4%, transparent);
  font-size: 12.5px;
  transition: opacity 140ms ease, background 120ms ease;
}

#stqm-settings-root .stqm-item-row:hover,
#stqm-settings-root .stqm-native-row:hover {
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 8%, transparent);
}

#stqm-settings-root .stqm-item-row.is-dim {
  opacity: 0.52;
}

#stqm-settings-root .stqm-item-main,
#stqm-settings-root .stqm-native-label {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
  cursor: pointer;
}

#stqm-settings-root .stqm-item-ico {
  width: 15px;
  text-align: center;
  opacity: 0.85;
  flex-shrink: 0;
}

#stqm-settings-root .stqm-item-name,
#stqm-settings-root .stqm-native-label span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#stqm-settings-root .stqm-item-ctrls,
#stqm-settings-root .stqm-native-toggles {
  display: flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
}

#stqm-settings-root .stqm-mini-tag {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 10%, transparent);
  opacity: 0.75;
  flex-shrink: 0;
}

#stqm-settings-root .stqm-chip-btn {
  appearance: none;
  border: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.2)) 75%, transparent);
  background: transparent;
  color: inherit;
  border-radius: 6px;
  padding: 3px 7px;
  font-size: 11px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 120ms ease, color 120ms ease;
}

#stqm-settings-root .stqm-chip-btn.is-active {
  background: var(--SmartThemeQuoteColor, #4a9eff);
  color: #fff;
  border-color: transparent;
}

#stqm-settings-root .stqm-group-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  font-weight: 600;
}

#stqm-settings-root .stqm-group-heading {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

#stqm-settings-root .stqm-group-mini-actions {
  display: flex;
  gap: 8px;
}

#stqm-settings-root .stqm-link-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--SmartThemeQuoteColor, #4a9eff);
  font-size: 11.5px;
  cursor: pointer;
  padding: 0;
}

#stqm-settings-root .stqm-custom-add-bar {
  display: flex;
  gap: 8px;
}

#stqm-settings-root .stqm-custom-row {
  padding: 8px 9px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 4%, transparent);
  display: flex;
  flex-direction: column;
  gap: 5px;
}

#stqm-settings-root .stqm-custom-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

#stqm-settings-root .stqm-custom-info {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  min-width: 0;
}

#stqm-settings-root .stqm-custom-titles {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

#stqm-settings-root .stqm-icon-badge {
  appearance: none;
  border: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.18)) 75%, transparent);
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 8%, transparent);
  color: inherit;
  width: 28px;
  height: 28px;
  border-radius: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}

#stqm-settings-root .stqm-custom-ops {
  display: flex;
  align-items: center;
  gap: 2px;
}

#stqm-settings-root .stqm-custom-detail {
  font-size: 11px;
  opacity: 0.62;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stqm-empty-hint {
  text-align: center;
  font-size: 12.5px;
  line-height: 1.5;
  opacity: 0.65;
  padding: 18px 8px;
}

/* === Built-in Catalog Picker Modal === */
.stqm-catalog-panel {
  max-width: 560px;
  max-height: min(82dvh, 640px);
}

.stqm-cat-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.stqm-cat-title {
  font-size: 12px;
  font-weight: 600;
  opacity: 0.68;
  margin-bottom: 7px;
}

.stqm-cat-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.stqm-cat-chip {
  appearance: none;
  border: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.2)) 75%, transparent);
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 5%, transparent);
  color: inherit;
  border-radius: 9px;
  padding: 6px 11px;
  font-size: 12.5px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: background 120ms ease, border-color 120ms ease, color 120ms ease;
}

.stqm-cat-chip.is-selected {
  background: var(--SmartThemeQuoteColor, #4a9eff);
  color: #fff;
  border-color: transparent;
}

@media (max-width: 640px) {
  .stqm-modal-overlay {
    padding: calc(8px + env(safe-area-inset-top, 0px)) 8px calc(8px + env(safe-area-inset-bottom, 0px));
  }
  .stqm-manager-panel,
  .stqm-editor-panel {
    height: 92dvh;
    max-width: 100%;
  }
}
`;


// ===== MODULE: modals.js =====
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


// ===== MODULE: native-menus.js =====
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


// ===== MODULE: message-manager.js =====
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


// ===== MODULE: editor.js =====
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
    <div class="stqm-panel stqm-editor-panel" role="dialog" aria-modal="true">
      <div class="stqm-panel-header">
        <div class="stqm-panel-title">
          <i class="fa-solid fa-pen-to-square"></i>
          <span>编辑消息</span>
          <span class="stqm-badge">#${mesId} · ${escapeHtml(charName)}</span>
        </div>
        <div class="stqm-editor-header-right">
          <div class="stqm-segmented-tabs">
            <button type="button" class="stqm-tab-btn" data-mode="segmented">分段</button>
            <button type="button" class="stqm-tab-btn" data-mode="full">全文</button>
          </div>
          <button type="button" class="stqm-icon-btn stqm-ed-find-toggle" title="查找与替换">
            <i class="fa-solid fa-magnifying-glass"></i>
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
    if (mode === 'full') {
      fullTextarea.value = after;
    } else {
      segments = parseSourceIntoSegments(after);
      activeSegIdx = -1;
      renderSegments();
    }
    updateStatus();
    notify('success', `已替换 ${count} 处`);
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


// ===== MODULE: picker.js =====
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
  const bar = doc.createElement('div');
  bar.id = 'stqm-recorder-bar';
  bar.className = 'stqm-recorder-bar';
  bar.innerHTML = `
    <div class="stqm-rec-info">
      <span class="stqm-rec-dot"></span>
      <span class="stqm-rec-text">录制模式：请正常点击目标路径（已录 0 步）</span>
    </div>
    <div class="stqm-rec-actions">
      <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost" data-rec="undo">撤销</button>
      <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost" data-rec="last" title="很多藏在抽屉里的按钮只需直接点击最后一步即可触发">仅用最后一步</button>
      <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-primary" data-rec="done">完成</button>
      <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-danger" data-rec="cancel">取消</button>
    </div>
  `;

  const infoText = bar.querySelector('.stqm-rec-text');

  function refreshBar() {
    if (!recorded.length) {
      infoText.textContent = '录制模式：请正常点击目标按钮或路径（已录 0 步）';
    } else {
      const last = recorded[recorded.length - 1];
      infoText.textContent = `已录 ${recorded.length} 步 · 最后: ${last.label}`;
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


// ===== MODULE: actions.js =====
// Action handlers for ST native features, preset extensions, mirrored items, and custom buttons

function applyFullscreenMode(enabled, hideSendForm) {
  if (enabled) {
    doc.body.classList.add('stqm-fullscreen-mode');
    if (hideSendForm) {
      doc.body.classList.add('stqm-fullscreen-hide-send');
    } else {
      doc.body.classList.remove('stqm-fullscreen-hide-send');
    }
  } else {
    doc.body.classList.remove('stqm-fullscreen-mode', 'stqm-fullscreen-hide-send');
  }
}

async function runSlashCommand(cmd) {
  const command = String(cmd || '').trim();
  if (!command) return;
  const ctx = getSTContext();
  try {
    if (ctx && typeof ctx.executeSlashCommandsWithOptions === 'function') {
      await ctx.executeSlashCommandsWithOptions(command);
      return;
    }
    if (ctx && typeof ctx.executeSlashCommands === 'function') {
      await ctx.executeSlashCommands(command);
      return;
    }
    const parser = await importST('/scripts/slash-commands/SlashCommandParser.js').catch(() => null);
    if (parser && typeof parser.executeSlashCommandsWithOptions === 'function') {
      await parser.executeSlashCommandsWithOptions(command);
      return;
    }
  } catch (err) {
    console.error('[ST-Menu] Slash command error:', err);
    notify('error', '执行斜杠命令失败: ' + (err?.message || String(err)));
    return;
  }
  notify('warning', '当前 SillyTavern 版本不支持直接执行斜杠命令');
}

async function runRecordedSteps(btn) {
  const steps = Array.isArray(btn.steps) ? btn.steps.filter(Boolean) : [];
  if (!steps.length) {
    notify('warning', `自定义按钮「${btn.label}」未配置任何点击目标`);
    return;
  }

  const delayMs = Number(btn.delayMs) >= 0 ? Number(btn.delayMs) : 140;
  const targetSteps = btn.onlyLastStep ? [steps[steps.length - 1]] : steps;

  for (let i = 0; i < targetSteps.length; i++) {
    const selector = targetSteps[i];
    let el = null;
    try {
      el = doc.querySelector(selector);
    } catch (err) {
      notify('error', `无效的选择器: ${selector}`);
      return;
    }
    if (!el) {
      notify('warning', `第 ${i + 1} 步未找到目标元素，请确认对应扩展已加载`);
      return;
    }
    triggerClick(el);
    if (i < targetSteps.length - 1 && delayMs > 0) {
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
}

async function copyTextToClipboard(text) {
  try {
    if (host.navigator && host.navigator.clipboard && host.navigator.clipboard.writeText) {
      await host.navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = doc.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0;';
    doc.body.appendChild(ta);
    ta.select();
    doc.execCommand('copy');
    ta.remove();
    return true;
  } catch {
    return false;
  }
}

async function executeBuiltinAction(actionId, ctxInfo) {
  const { mesId, mesEl, isUser, clickedTextSnippet } = ctxInfo || {};
  const stCtx = getSTContext();

  try {
    switch (actionId) {
      case 'startGen': {
        const sendBtn = doc.getElementById('send_but');
        if (sendBtn) {
          triggerClick(sendBtn);
        } else if (stCtx && typeof stCtx.generate === 'function') {
          await stCtx.generate();
        }
        break;
      }

      case 'stopGen': {
        const stopBtn = doc.getElementById('mes_stop');
        if (stopBtn) {
          triggerClick(stopBtn);
        } else if (stCtx && typeof stCtx.stopGeneration === 'function') {
          stCtx.stopGeneration();
        }
        break;
      }

      case 'continueGen': {
        const btn = doc.getElementById('option_continue');
        if (btn) triggerClick(btn);
        else await runSlashCommand('/continue');
        break;
      }

      case 'regenerate': {
        const btn = doc.getElementById('option_regenerate');
        if (btn) triggerClick(btn);
        else await runSlashCommand('/regenerate');
        break;
      }

      case 'swipeLeft': {
        const btn = doc.querySelector('.last_mes .swipe_left');
        if (btn) triggerClick(btn);
        else notify('info', '没有可切换的上一条回复');
        break;
      }

      case 'swipeRight': {
        const btn = doc.querySelector('.last_mes .swipe_right');
        if (btn) triggerClick(btn);
        else notify('info', '当前消息无法滑动生成新回复');
        break;
      }

      case 'impersonate': {
        const btn = doc.getElementById('option_impersonate');
        if (btn) triggerClick(btn);
        else await runSlashCommand('/impersonate');
        break;
      }

      case 'editSegmented': {
        if (mesId == null) return;
        openEnhancedEditor(mesId, { mode: 'segmented', clickedTextSnippet });
        break;
      }

      case 'editFull': {
        if (mesId == null) return;
        openEnhancedEditor(mesId, { mode: 'full', clickedTextSnippet });
        break;
      }

      case 'copyMessage': {
        if (mesId == null || !stCtx?.chat?.[mesId]) return;
        const ok = await copyTextToClipboard(stCtx.chat[mesId].mes || '');
        if (ok) notify('success', `已复制第 #${mesId} 楼消息`);
        else notify('error', '复制失败，请检查剪贴板权限');
        break;
      }

      case 'toggleHide': {
        if (mesId == null || !stCtx?.chat?.[mesId]) return;
        const msg = stCtx.chat[mesId];
        const isHidden = Boolean(msg.is_system || msg.extra?.is_system);
        try {
          const chatsMod = await importST('/scripts/chats.js');
          if (chatsMod && typeof chatsMod.hideChatMessageRange === 'function') {
            await chatsMod.hideChatMessageRange(mesId, mesId, isHidden);
            notify('success', isHidden ? `已显示第 #${mesId} 楼` : `已隐藏第 #${mesId} 楼`);
            return;
          }
        } catch {}
        // Fallback: click native hide button inside message
        const hideBtn = mesEl?.querySelector('.mes_hide, .mes_unhide');
        if (hideBtn) triggerClick(hideBtn);
        else await runSlashCommand(isHidden ? `/unhide ${mesId}` : `/hide ${mesId}`);
        break;
      }

      case 'deleteMessage': {
        if (mesId == null || !stCtx?.chat?.[mesId]) return;
        const confirmed = await openConfirmDialog({
          title: '删除消息',
          message: `确定要永久删除第 #${mesId} 楼消息吗？此操作无法撤销。`,
          confirmText: '确认删除',
          cancelText: '取消',
          danger: true,
        });
        if (!confirmed) return;
        if (typeof stCtx.deleteMessage === 'function') {
          await stCtx.deleteMessage(mesId, undefined, false);
        } else {
          await deleteMessagesBatch([mesId]);
        }
        notify('success', `已删除第 #${mesId} 楼消息`);
        break;
      }

      case 'createBranch': {
        if (mesId == null) return;
        const branchBtn = mesEl?.querySelector('.mes_create_branch');
        if (branchBtn) {
          triggerClick(branchBtn);
          return;
        }
        try {
          const bm = await importST('/scripts/bookmarks.js');
          if (bm && typeof bm.branchChat === 'function') {
            await bm.branchChat(mesId);
            return;
          }
        } catch {}
        await runSlashCommand(`/branch-create ${mesId}`);
        break;
      }

      case 'createCheckpoint': {
        if (mesId == null) return;
        const cpBtn = mesEl?.querySelector('.mes_create_bookmark');
        if (cpBtn) {
          triggerClick(cpBtn);
          return;
        }
        await runSlashCommand(`/checkpoint-create ${mesId}`);
        break;
      }

      case 'manageMessages': {
        openMessageManagerModal(mesId);
        break;
      }

      case 'manageChats': {
        const btn = doc.getElementById('option_select_chat');
        if (btn) triggerClick(btn);
        else notify('warning', '未找到管理聊天记录入口');
        break;
      }

      case 'newChat': {
        const btn = doc.getElementById('option_start_new_chat');
        if (btn) triggerClick(btn);
        else await runSlashCommand('/newchat');
        break;
      }

      case 'closeChat': {
        const btn = doc.getElementById('option_close_chat');
        if (btn) triggerClick(btn);
        else await runSlashCommand('/closechat');
        break;
      }

      case 'fullscreen': {
        const cur = store.get();
        const next = !cur.fullscreenEnabled;
        store.update({ fullscreenEnabled: next });
        applyFullscreenMode(next, cur.fullscreenHideSendForm);
        break;
      }

      case 'authorNote': {
        const btn = doc.getElementById('option_toggle_AN');
        if (btn) triggerClick(btn);
        else notify('warning', '未找到作者注释入口');
        break;
      }

      case 'characterNote': {
        const btn = doc.getElementById('option_toggle_CFG');
        if (btn) triggerClick(btn);
        else notify('warning', '未找到 CFG 缩放入口');
        break;
      }

      case 'scrollTop': {
        const chat = doc.getElementById('chat');
        if (chat) chat.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      }

      case 'scrollBottom': {
        const chat = doc.getElementById('chat');
        if (chat) chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' });
        break;
      }

      // === Built-in 3rd-party Extension Presets ===
      case 'extApi': {
        if (host.ApiConfigManager && typeof host.ApiConfigManager.show === 'function') {
          host.ApiConfigManager.show();
        } else {
          notify('warning', 'API 配置管理器扩展未加载或未启用');
        }
        break;
      }

      case 'extPurifier': {
        const btn = doc.querySelector('#blai-wand-btn, #bl-wand-btn, #blai-wand-btn-panel, #bl-wand-btn-panel');
        if (btn) {
          triggerClick(btn);
        } else {
          const popup = doc.querySelector('#blai-purifier-popup, #bl-purifier-popup');
          if (popup) {
            popup.style.display = 'flex';
          } else {
            notify('warning', '屏蔽词净化助手扩展未加载或未启用');
          }
        }
        break;
      }

      case 'extPurifierDiff': {
        if (mesId == null) return;
        const diffBtn = doc.querySelector(`.blai-diff-btn[data-index="${mesId}"], .bl-diff-btn[data-index="${mesId}"]`);
        if (diffBtn) triggerClick(diffBtn);
        else notify('warning', '该消息未被修改或没有净化记录');
        break;
      }

      case 'extPromptViewer': {
        const promptBtn = Array.from(doc.querySelectorAll('.list-group-item'))
          .find((el) => el.textContent && el.textContent.includes('提示词查看器'));
        if (promptBtn) triggerClick(promptBtn);
        else notify('warning', '未找到酒馆助手(JS-Slash-Runner)提示词查看器接口');
        break;
      }

      case 'extRandomInspect': {
        const rm = host.RandomMacro || window.RandomMacro;
        if (rm && typeof rm.openInspect === 'function') {
          await rm.openInspect();
        } else {
          notify('warning', '未找到随机宏引擎扩展或未启用');
        }
        break;
      }

      case 'extImageTag': {
        if (mesId == null) return;
        const tagBtn = doc.querySelector(`#chat .mes[mesid="${mesId}"] .bbi-tag-action`);
        if (tagBtn) {
          tagBtn.click();
          return;
        }
        if (isUser) {
          notify('info', '当前消息为用户消息，生图拓展仅支持为 AI 回复生成生图 Tag');
        } else if (typeof host.STBaiBaiImage === 'undefined' && !doc.querySelector('.bbi-tag-action')) {
          notify('warning', '柏宝绘（生图拓展）未加载或未启用');
        } else {
          notify('warning', '该楼层未找到生图 Tag 生成按钮或当前聊天已被排除');
        }
        break;
      }

      default:
        notify('warning', `未知操作: ${actionId}`);
    }
  } catch (err) {
    console.error('[ST-Menu] Action error:', actionId, err);
    notify('error', `操作执行失败: ${err?.message || String(err)}`);
  }
}


// ===== MODULE: context-menu.js =====
// Context Menu: Mobile long-press & PC right-click, backdrop click-swallow (prevents page turn),
// configurable popup direction, context-aware filtering, and smart dock flip

const INTERACTIVE_SKIP_SELECTOR =
  'button, a, input, textarea, select, .mes_button, .mes_buttons, .swipe_left, .swipe_right, .swipe-button, .ch_name, img, .svg-icon, [data-bbi-slot], #bbi-app-host, #stqm-context-menu, #stqm-menu-backdrop, #stqm-recorder-bar, .stqm-modal-overlay';

let menuRootEl = null;
let menuBackdropEl = null;
let menuVisible = false;

function ensureMenuElements() {
  if (!menuBackdropEl || !doc.body.contains(menuBackdropEl)) {
    const oldBg = doc.getElementById('stqm-menu-backdrop');
    if (oldBg) oldBg.remove();
    menuBackdropEl = doc.createElement('div');
    menuBackdropEl.id = 'stqm-menu-backdrop';
    menuBackdropEl.className = 'stqm-menu-backdrop';
    doc.body.appendChild(menuBackdropEl);
    trackDom(menuBackdropEl);

    // Swallow all pointer/touch/click events so dismissing menu NEVER triggers page turn or underlying buttons
    const swallowAndClose = (e) => {
      if (e.cancelable) e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      hideContextMenu();
    };
    menuBackdropEl.addEventListener('pointerdown', swallowAndClose, { capture: true });
    menuBackdropEl.addEventListener('touchstart', swallowAndClose, { passive: false, capture: true });
    menuBackdropEl.addEventListener('touchend', (e) => {
      if (e.cancelable) e.preventDefault();
      e.stopPropagation();
    }, { passive: false, capture: true });
    menuBackdropEl.addEventListener('click', (e) => {
      if (e.cancelable) e.preventDefault();
      e.stopPropagation();
    }, { capture: true });
    menuBackdropEl.addEventListener('contextmenu', swallowAndClose, { capture: true });
  }

  if (!menuRootEl || !doc.body.contains(menuRootEl)) {
    const old = doc.getElementById('stqm-context-menu');
    if (old) old.remove();
    menuRootEl = doc.createElement('div');
    menuRootEl.id = 'stqm-context-menu';
    menuRootEl.className = 'stqm-menu';
    menuRootEl.setAttribute('role', 'menu');
    doc.body.appendChild(menuRootEl);
    trackDom(menuRootEl);

    menuRootEl.addEventListener('pointerdown', (e) => e.stopPropagation());
    menuRootEl.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
    menuRootEl.addEventListener('click', (e) => e.stopPropagation());
  }

  return { menu: menuRootEl, backdrop: menuBackdropEl };
}

function hideContextMenu() {
  if (!menuRootEl || !menuVisible) return;
  menuVisible = false;
  menuRootEl.classList.remove('is-open');
  if (menuBackdropEl) {
    // Keep backdrop blocking stray touchend/click for 120ms so mobile tap release won't bleed through to page-turn
    setTimeout(() => {
      if (!menuVisible && menuBackdropEl) {
        menuBackdropEl.style.display = 'none';
      }
    }, 120);
  }
  setTimeout(() => {
    if (!menuVisible && menuRootEl) {
      menuRootEl.style.display = 'none';
    }
  }, 150);
}

function extractClickedTextSnippet(target, mesEl) {
  if (!target || !mesEl) return '';
  const block = target.closest('p, li, blockquote, pre, div');
  if (block && mesEl.contains(block) && !block.classList.contains('mes') && !block.classList.contains('mes_text')) {
    const txt = (block.textContent || '').trim();
    if (txt.length >= 2) return txt.slice(0, 60);
  }
  const raw = (target.textContent || '').trim();
  return raw.slice(0, 60);
}

function buildContextMenuEntries(ctxInfo) {
  const state = store.get();
  const { hasMessage, isLatestAi, mesId } = ctxInfo;
  const stCtx = getSTContext();
  const curMsg = hasMessage && stCtx?.chat ? stCtx.chat[mesId] : null;
  const isCurrentHidden = curMsg ? Boolean(curMsg.is_system || curMsg.extra?.is_system) : false;
  const isHybrid = state.menuStyle === 'hybrid' || state.menuStyle === 'hybrid-2col' || state.menuStyle === 'ios-sheet';

  const dockEntries = [];
  const listEntries = [];
  const activeBuiltins = state.activeBuiltinIds || [];

  for (const id of activeBuiltins) {
    const meta = BUILTIN_MAP[id];
    if (!meta) continue;

    if (meta.scope === 'message' && !hasMessage) continue;
    if (meta.scope === 'latestAi' && !isLatestAi) continue;

    let label = meta.label;
    let shortLabel = meta.shortLabel || meta.label;
    let icon = meta.icon;

    if (id === 'toggleHide') {
      label = isCurrentHidden ? '显示消息' : '隐藏消息';
      shortLabel = isCurrentHidden ? '显示' : '隐藏';
      icon = isCurrentHidden ? 'fa-regular fa-eye' : 'fa-regular fa-eye-slash';
    } else if (id === 'fullscreen') {
      const fs = state.fullscreenEnabled;
      label = fs ? '退出全屏' : '全屏模式';
      shortLabel = fs ? '退出' : '全屏';
      icon = fs ? 'fa-solid fa-compress' : 'fa-solid fa-expand';
    }

    const customLbl = state.customLabels && state.customLabels[id];
    const textMode = state.menuTextMode || 'compact';
    const listText = customLbl ? customLbl : textMode === 'full' ? label : shortLabel;
    const dockText = customLbl ? customLbl : shortLabel;

    const entry = {
      id,
      label: listText,
      shortLabel: dockText,
      tooltip: label,
      icon,
      isDanger: !!meta.isDanger,
      onClick: () => executeBuiltinAction(id, ctxInfo),
    };

    if (isHybrid && state.gridItems[id]) {
      dockEntries.push(entry);
    } else {
      listEntries.push(entry);
    }
  }

  // Mirrored native menu items (auto-deduplicate against active built-in items)
  const aliases = state.nativeAliases || {};
  const activeSet = new Set(activeBuiltins);
  for (const mItem of state.mirroredNativeItems || []) {
    const mappedBuiltinId = resolveMappedBuiltinId(mItem);
    if (mappedBuiltinId && activeSet.has(mappedBuiltinId)) continue;
    const displayLabel = aliases[`${mItem.source}::${mItem.key}`] || mItem.label;
    listEntries.push({
      id: 'mirror_' + mItem.key,
      label: displayLabel,
      shortLabel: displayLabel,
      icon: mItem.icon || 'fa-solid fa-puzzle-piece',
      isDanger: false,
      onClick: () => triggerMirroredNativeItem(mItem),
    });
  }

  // User custom buttons
  for (const cBtn of state.customButtons || []) {
    listEntries.push({
      id: cBtn.id,
      label: cBtn.label,
      shortLabel: cBtn.label,
      icon: cBtn.icon || 'fa-solid fa-bolt',
      isDanger: false,
      onClick: () => {
        if (cBtn.type === 'slash') {
          runSlashCommand(cBtn.command);
        } else {
          runRecordedSteps(cBtn);
        }
      },
    });
  }

  return { dockEntries, listEntries };
}

function showContextMenu(clientX, clientY, target) {
  const state = store.get();
  if (!state.enabled) return;

  const mesEl = target?.closest ? target.closest('.mes') : null;
  const hasMessage = Boolean(mesEl);
  if (!hasMessage && !state.allowBlankArea) return;

  const mesId = hasMessage ? Number(mesEl.getAttribute('mesid')) : null;
  const isLatest = hasMessage ? mesEl.classList.contains('last_mes') : false;
  const isUser = hasMessage ? mesEl.getAttribute('is_user') === 'true' : false;
  const isLatestAi = hasMessage && isLatest && !isUser;

  const ctxInfo = {
    hasMessage: hasMessage && !Number.isNaN(mesId),
    mesId: hasMessage && !Number.isNaN(mesId) ? mesId : null,
    mesEl,
    isLatest,
    isUser,
    isLatestAi,
    clickedTextSnippet: hasMessage ? extractClickedTextSnippet(target, mesEl) : '',
  };

  const { dockEntries, listEntries } = buildContextMenuEntries(ctxInfo);
  if (!dockEntries.length && !listEntries.length) {
    const totalConfigured =
      (state.activeBuiltinIds || []).length +
      (state.mirroredNativeItems || []).length +
      (state.customButtons || []).length;
    if (totalConfigured === 0) {
      notify('info', '菜单当前为空，请前往顶栏扩展抽屉添加功能');
    }
    return;
  }

  const { menu, backdrop } = ensureMenuElements();
  const isIconOnly = state.menuTextMode === 'icon-only';
  const styleMode = state.menuStyle || 'ios-sheet';
  menu.innerHTML = '';
  menu.style.fontSize = `${state.menuFontSize || 14}px`;
  menu.className = `stqm-menu stqm-layout-${styleMode}${isIconOnly ? ' is-icon-only' : ''}`;

  const createDockBtn = (entry) => {
    const el = doc.createElement('button');
    el.type = 'button';
    el.className = `stqm-dock-item ${entry.isDanger ? 'is-danger' : ''}`;
    el.title = entry.tooltip || entry.label;
    el.innerHTML = isIconOnly
      ? `<span class="stqm-dock-ico"><i class="${escapeHtml(entry.icon)}"></i></span>`
      : `<span class="stqm-dock-ico"><i class="${escapeHtml(entry.icon)}"></i></span><span class="stqm-dock-lbl">${escapeHtml(entry.shortLabel)}</span>`;
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      hideContextMenu();
      entry.onClick();
    });
    return el;
  };

  const createListBtn = (entry) => {
    const el = doc.createElement('button');
    el.type = 'button';
    el.className = `stqm-list-item ${entry.isDanger ? 'is-danger' : ''}`;
    el.title = entry.tooltip || entry.label;
    el.innerHTML = isIconOnly
      ? `<i class="${escapeHtml(entry.icon)}"></i>`
      : `<i class="${escapeHtml(entry.icon)}"></i><span>${escapeHtml(entry.label)}</span>`;
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      hideContextMenu();
      entry.onClick();
    });
    return el;
  };

  let dockWrap = null;
  let listWrap = null;

  if (styleMode === 'capsule-bar') {
    // Single horizontal scrollable pill bar (like WeRead / Safari selection bar)
    const allEntries = [...dockEntries, ...listEntries];
    const barWrap = doc.createElement('div');
    barWrap.className = 'stqm-capsule-scroll';
    allEntries.forEach((e) => {
      const el = doc.createElement('button');
      el.type = 'button';
      el.className = `stqm-capsule-btn ${e.isDanger ? 'is-danger' : ''}`;
      el.title = e.tooltip || e.label;
      el.innerHTML = isIconOnly
        ? `<i class="${escapeHtml(e.icon)}"></i>`
        : `<i class="${escapeHtml(e.icon)}"></i><span>${escapeHtml(e.shortLabel || e.label)}</span>`;
      el.addEventListener('click', (ev) => {
        ev.stopPropagation();
        hideContextMenu();
        e.onClick();
      });
      barWrap.appendChild(el);
    });
    menu.appendChild(barWrap);
  } else if (styleMode === 'ios-sheet') {
    // iOS-style grouped translucent menu: top quick dock + normal items + separated danger group
    const normalDock = dockEntries.filter((e) => !e.isDanger);
    const dangerEntries = [...dockEntries.filter((e) => e.isDanger), ...listEntries.filter((e) => e.isDanger)];
    const normalList = listEntries.filter((e) => !e.isDanger);

    if (normalDock.length) {
      dockWrap = doc.createElement('div');
      dockWrap.className = 'stqm-dock';
      const cols = Math.min(normalDock.length, 4);
      dockWrap.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
      normalDock.forEach((e) => dockWrap.appendChild(createDockBtn(e)));
      menu.appendChild(dockWrap);
    }

    if (normalList.length) {
      if (dockWrap) {
        const sep = doc.createElement('div');
        sep.className = 'stqm-sep';
        menu.appendChild(sep);
      }
      listWrap = doc.createElement('div');
      listWrap.className = 'stqm-list stqm-ios-list';
      normalList.forEach((e) => listWrap.appendChild(createListBtn(e)));
      menu.appendChild(listWrap);
    }

    if (dangerEntries.length) {
      if (dockWrap || listWrap) {
        const sep2 = doc.createElement('div');
        sep2.className = 'stqm-sep stqm-sep-strong';
        menu.appendChild(sep2);
      }
      const dangerWrap = doc.createElement('div');
      dangerWrap.className = 'stqm-list stqm-ios-danger-group';
      dangerEntries.forEach((e) => dangerWrap.appendChild(createListBtn(e)));
      menu.appendChild(dangerWrap);
    }
  } else {
    if (dockEntries.length) {
      dockWrap = doc.createElement('div');
      dockWrap.className = 'stqm-dock';
      const cols = Math.min(dockEntries.length, 4);
      dockWrap.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
      dockEntries.forEach((e) => dockWrap.appendChild(createDockBtn(e)));
    }

    if (listEntries.length) {
      listWrap = doc.createElement('div');
      listWrap.className = 'stqm-list';
      listEntries.forEach((e) => listWrap.appendChild(createListBtn(e)));
    }

    if (dockWrap) menu.appendChild(dockWrap);
    if (dockWrap && listWrap) {
      const sep = doc.createElement('div');
      sep.className = 'stqm-sep';
      menu.appendChild(sep);
    }
    if (listWrap) menu.appendChild(listWrap);
  }

  // Measure offscreen
  menu.style.visibility = 'hidden';
  menu.style.display = 'flex';
  menu.style.left = '0px';
  menu.style.top = '0px';

  const rect = menu.getBoundingClientRect();
  const vw = host.innerWidth;
  const vh = host.innerHeight;
  const pad = 10;
  const offset = 8;
  const dir = state.menuDirection || 'auto';

  let preferLeft = false;
  let preferUp = false;

  if (dir === 'auto') {
    // Expand toward the quadrant with more available space
    preferLeft = clientX > vw * 0.55 && clientX - rect.width - offset >= pad;
    preferUp = clientY + rect.height + offset > vh - pad && (clientY - rect.height - offset >= pad || clientY > vh * 0.5);
  } else {
    preferLeft = dir === 'top-left' || dir === 'bottom-left';
    preferUp = dir === 'top-left' || dir === 'top-right';
  }

  let left = preferLeft ? clientX - rect.width - offset : clientX + offset;
  let top = preferUp ? clientY - rect.height - offset : clientY + offset;

  // Clamp strictly inside viewport
  if (left < pad) left = Math.min(clientX + offset, vw - rect.width - pad);
  if (left + rect.width > vw - pad) left = Math.max(pad, vw - rect.width - pad);
  if (top < pad) {
    top = Math.min(clientY + offset, vh - rect.height - pad);
    preferUp = false;
  }
  if (top + rect.height > vh - pad) {
    top = Math.max(pad, vh - rect.height - pad);
  }

  const originX = preferLeft ? 'right' : 'left';
  const originY = preferUp ? 'bottom' : 'top';

  if (preferUp && state.smartFlipDock && dockWrap && listWrap) {
    menu.classList.add('is-flipped');
  }

  backdrop.style.display = 'block';
  menu.style.left = `${Math.round(left)}px`;
  menu.style.top = `${Math.round(top)}px`;
  menu.style.transformOrigin = `${originX} ${originY}`;
  menu.style.visibility = 'visible';

  void menu.offsetWidth;
  menuVisible = true;
  menu.classList.add('is-open');
}

function setupContextMenuListeners() {
  const signal = lifecycle.ac.signal;
  let longpressTimer = null;
  let startX = 0;
  let startY = 0;
  let lastTouchTime = 0;

  const cancelLongpress = () => {
    if (longpressTimer) {
      clearTimeout(longpressTimer);
      longpressTimer = null;
    }
  };

  const isValidTriggerTarget = (target) => {
    if (!target || !target.closest) return false;
    if (!target.closest('#chat')) return false;
    if (target.closest(INTERACTIVE_SKIP_SELECTOR)) return false;
    if (doc.body.classList.contains('twt-excerpt-active')) return false;
    if (doc.getElementById('stqm-recorder-bar')) return false;
    return true;
  };

  // PC right-click (contextmenu)
  doc.addEventListener(
    'contextmenu',
    (e) => {
      if (!store.get().enabled) return;
      if (!isValidTriggerTarget(e.target)) return;

      const isTouch =
        Date.now() - lastTouchTime < 900 ||
        e.pointerType === 'touch' ||
        (e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents);

      if (isTouch) {
        e.preventDefault();
        return;
      }

      const mesEl = e.target.closest('.mes');
      if (!mesEl && !store.get().allowBlankArea) return;

      e.preventDefault();
      showContextMenu(e.clientX, e.clientY, e.target);
    },
    { signal }
  );

  // Mobile single-finger long-press
  doc.addEventListener(
    'touchstart',
    (e) => {
      lastTouchTime = Date.now();
      if (!store.get().enabled) return;
      if (e.touches.length !== 1) {
        cancelLongpress();
        return;
      }
      if (!isValidTriggerTarget(e.target)) return;

      const touch = e.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      const target = e.target;
      const delay = Math.max(150, Math.min(2000, Number(store.get().longpressDelay) || 450));

      cancelLongpress();
      longpressTimer = setTimeout(() => {
        longpressTimer = null;
        try {
          const sel = host.getSelection();
          if (sel && sel.rangeCount) sel.removeAllRanges();
        } catch {}
        showContextMenu(startX, startY, target);
      }, delay);
    },
    { passive: true, signal }
  );

  doc.addEventListener(
    'touchmove',
    (e) => {
      if (!longpressTimer || e.touches.length !== 1) return;
      const t = e.touches[0];
      if (Math.hypot(t.clientX - startX, t.clientY - startY) > 10) {
        cancelLongpress();
      }
    },
    { passive: true, signal }
  );

  doc.addEventListener('touchend', cancelLongpress, { passive: true, signal });
  doc.addEventListener('touchcancel', cancelLongpress, { passive: true, signal });

  doc.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape' && menuVisible) {
        hideContextMenu();
      }
    },
    { signal }
  );

  // Optional: intercept native message edit pencil button -> open Enhanced Editor
  doc.addEventListener(
    'click',
    (e) => {
      if (!store.get().interceptNativeEdit) return;
      const editBtn = e.target.closest('#chat .mes_edit');
      if (!editBtn) return;
      const mesEl = editBtn.closest('.mes');
      if (!mesEl) return;
      const mesId = Number(mesEl.getAttribute('mesid'));
      if (Number.isNaN(mesId)) return;
      e.preventDefault();
      e.stopPropagation();
      openEnhancedEditor(mesId, { mode: store.get().lastEditorMode || 'segmented' });
    },
    { capture: true, signal }
  );

  addCleanup(cancelLongpress);
}


// ===== MODULE: settings-panel.js =====
// Settings Panel: mounted ONLY inside SillyTavern's top-bar Extensions drawer (#extensions_settings2 / #extensions_settings)
// Architecture:
//   - Outer shell: ST native .inline-drawer mounted once
//   - Top segmented tab bar: general | items | native | custom
//   - In-place DOM updates on toggles/reordering so scroll position never jumps

function mountSettingsDrawer() {
  const existing = doc.getElementById('stqm-settings-root');
  if (existing) existing.remove();

  const container = doc.getElementById('extensions_settings2') || doc.getElementById('extensions_settings');
  if (!container) {
    const timer = setTimeout(() => {
      if (!lifecycle.disposed) mountSettingsDrawer();
    }, 800);
    addCleanup(() => clearTimeout(timer));
    return;
  }

  let activeTab = 'general';
  let itemFilterCat = 'all'; // 'all' | 'enabled' | 'native-gen' | 'native-mes' | 'native-chat' | 'preset-ext'
  let itemSearchQuery = '';

  const root = doc.createElement('div');
  root.id = 'stqm-settings-root';
  root.className = 'stqm-settings-wrapper';
  root.innerHTML = `
    <div class="inline-drawer">
      <div class="inline-drawer-toggle inline-drawer-header">
        <b class="stqm-drawer-title">消息操作菜单</b>
        <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
      </div>
      <div class="inline-drawer-content stqm-drawer-body">
        <div class="stqm-set-tabs" role="tablist">
          <button type="button" class="stqm-set-tab is-active" data-tab="general">
            <i class="fa-solid fa-sliders"></i><span>常规</span>
          </button>
          <button type="button" class="stqm-set-tab" data-tab="items">
            <i class="fa-solid fa-grip"></i><span>菜单项</span>
          </button>
          <button type="button" class="stqm-set-tab" data-tab="native">
            <i class="fa-solid fa-wand-magic-sparkles"></i><span>原生精简</span>
          </button>
          <button type="button" class="stqm-set-tab" data-tab="custom">
            <i class="fa-solid fa-bolt"></i><span>自定义</span>
          </button>
        </div>
        <div class="stqm-set-content"></div>
      </div>
    </div>
  `;

  const contentEl = root.querySelector('.stqm-set-content');
  const tabButtons = root.querySelectorAll('.stqm-set-tab');

  // === Tab 1: General & Appearance ===
  function renderGeneralTab() {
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

        <div class="stqm-field-row">
          <span class="stqm-row-label">菜单文字显示</span>
          <select class="stqm-select stqm-select-compact" data-select="menuTextMode">
            <option value="compact" ${s.menuTextMode === 'compact' ? 'selected' : ''}>精简短字 (2~3字)</option>
            <option value="full" ${s.menuTextMode === 'full' ? 'selected' : ''}>完整名称</option>
            <option value="icon-only" ${s.menuTextMode === 'icon-only' ? 'selected' : ''}>纯图标 (不显示文字)</option>
          </select>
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
      applyNativeMenuFilters();
      applyFullscreenMode(false, false);
      renderActiveTab();
      notify('success', '已恢复默认设置');
    });
  }

  // === Modal picker to add built-in items on demand ===
  function openBuiltinCatalogModal(onChanged) {
    const existingModal = doc.getElementById('stqm-catalog-overlay');
    if (existingModal) existingModal.remove();

    const overlay = doc.createElement('div');
    overlay.id = 'stqm-catalog-overlay';
    overlay.className = 'stqm-modal-overlay';

    const cats = ['native-mes', 'native-gen', 'native-chat', 'preset-ext'];
    const buildGroupsHtml = () => {
      const activeSet = new Set(store.get().activeBuiltinIds || []);
      return cats
        .map((cat) => {
          const items = BUILTIN_ITEMS.filter((it) => it.category === cat);
          const chips = items
            .map((it) => {
              const selected = activeSet.has(it.id);
              return `
                <button type="button" class="stqm-cat-chip ${selected ? 'is-selected' : ''}" data-bid="${it.id}">
                  <i class="${escapeHtml(it.icon)}"></i>
                  <span>${escapeHtml(it.label)}</span>
                </button>
              `;
            })
            .join('');
          return `
            <div class="stqm-cat-group">
              <div class="stqm-cat-title">${escapeHtml(CATEGORY_LABELS[cat] || cat)}</div>
              <div class="stqm-cat-grid">${chips}</div>
            </div>
          `;
        })
        .join('');
    };

    overlay.innerHTML = `
      <div class="stqm-panel stqm-catalog-panel" role="dialog" aria-modal="true">
        <div class="stqm-panel-header">
          <div class="stqm-panel-title">
            <i class="fa-solid fa-plus"></i>
            <span>添加内置功能到菜单</span>
          </div>
          <button type="button" class="stqm-icon-btn stqm-cat-close" aria-label="关闭">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="stqm-cat-body">${buildGroupsHtml()}</div>
        <div class="stqm-panel-footer" style="justify-content:flex-end;">
          <button type="button" class="stqm-btn stqm-btn-primary stqm-cat-done">完成</button>
        </div>
      </div>
    `;

    const close = () => {
      doc.removeEventListener('keydown', onKey, true);
      overlay.classList.remove('is-open');
      setTimeout(() => overlay.remove(), 140);
      if (typeof onChanged === 'function') onChanged();
    };

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    };

    overlay.querySelector('.stqm-cat-body').addEventListener('click', (e) => {
      const chip = e.target.closest('.stqm-cat-chip');
      if (!chip) return;
      const bid = chip.dataset.bid;
      const cur = store.get();
      const list = (cur.activeBuiltinIds || []).slice();
      const idx = list.indexOf(bid);
      if (idx >= 0) {
        list.splice(idx, 1);
        chip.classList.remove('is-selected');
      } else {
        list.push(bid);
        chip.classList.add('is-selected');
      }
      store.update({ activeBuiltinIds: list });
    });

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });
    overlay.querySelector('.stqm-cat-close').addEventListener('click', close);
    overlay.querySelector('.stqm-cat-done').addEventListener('click', close);
    doc.addEventListener('keydown', onKey, true);

    doc.body.appendChild(overlay);
    void overlay.offsetWidth;
    overlay.classList.add('is-open');
  }

  // === Tab 2: Active Menu Items (empty by default; user adds only what they want) ===
  function renderItemsTab() {
    const s = store.get();
    const activeIds = s.activeBuiltinIds || [];

    contentEl.innerHTML = `
      <div class="stqm-card stqm-card-tight">
        <div class="stqm-custom-add-bar">
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-primary stqm-act-open-catalog" style="flex:1;">
            <i class="fa-solid fa-plus"></i> 添加内置功能
          </button>
          ${
            activeIds.length
              ? `<button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-items-clear">清空</button>`
              : ''
          }
        </div>
        <div class="stqm-item-list"></div>
      </div>
    `;

    const listEl = contentEl.querySelector('.stqm-item-list');

    function populateItemRows() {
      const cur = store.get();
      const ids = cur.activeBuiltinIds || [];

      if (!ids.length) {
        listEl.innerHTML =
          '<div class="stqm-empty-hint">菜单当前为空。<br/>点击上方「添加内置功能」，或在「原生精简 / 自定义」中按需添加。</div>';
        return;
      }

      listEl.innerHTML = ids
        .map((id, idx) => {
          const meta = BUILTIN_MAP[id];
          if (!meta) return '';
          const inDock = !!cur.gridItems[id];
          const customLbl = cur.customLabels && cur.customLabels[id];
          const displayName = customLbl ? `${customLbl} (${meta.shortLabel || meta.label})` : meta.label;
          const scopeBadge =
            meta.scope === 'latestAi' ? '最新AI' : meta.scope === 'message' ? '消息' : '全局';
          return `
            <div class="stqm-item-row" data-id="${id}">
              <div class="stqm-item-main">
                <i class="${escapeHtml(meta.icon)} stqm-item-ico"></i>
                <span class="stqm-item-name" title="${escapeHtml(meta.label)}">${escapeHtml(displayName)}</span>
                <span class="stqm-mini-tag">${scopeBadge}</span>
              </div>
              <div class="stqm-item-ctrls">
                <button type="button" class="stqm-icon-btn stqm-item-rename" title="自定义显示文字">
                  <i class="fa-solid fa-pen"></i>
                </button>
                <button type="button" class="stqm-chip-btn stqm-item-dock ${inDock ? 'is-active' : ''}" title="置顶到高频宫格区">宫格</button>
                <button type="button" class="stqm-icon-btn stqm-item-up" title="上移" ${idx === 0 ? 'disabled' : ''}><i class="fa-solid fa-chevron-up"></i></button>
                <button type="button" class="stqm-icon-btn stqm-item-down" title="下移" ${idx === ids.length - 1 ? 'disabled' : ''}><i class="fa-solid fa-chevron-down"></i></button>
                <button type="button" class="stqm-icon-btn is-danger stqm-item-remove" title="从菜单移出"><i class="fa-solid fa-xmark"></i></button>
              </div>
            </div>
          `;
        })
        .join('');
    }

    function syncReorderDisabledState() {
      const rows = Array.from(listEl.querySelectorAll('.stqm-item-row'));
      rows.forEach((r, i) => {
        const up = r.querySelector('.stqm-item-up');
        const down = r.querySelector('.stqm-item-down');
        if (up) up.disabled = i === 0;
        if (down) down.disabled = i === rows.length - 1;
      });
    }

    contentEl.querySelector('.stqm-act-open-catalog').addEventListener('click', () => {
      openBuiltinCatalogModal(() => {
        if (activeTab === 'items') renderItemsTab();
      });
    });

    const clearBtn = contentEl.querySelector('.stqm-items-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        store.update({ activeBuiltinIds: [] });
        renderItemsTab();
        notify('info', '已清空内置菜单项');
      });
    }

    listEl.addEventListener('click', (e) => {
      const row = e.target.closest('.stqm-item-row');
      if (!row) return;
      const id = row.dataset.id;
      const cur = store.get();

      if (e.target.closest('.stqm-item-remove')) {
        const nextIds = (cur.activeBuiltinIds || []).filter((x) => x !== id);
        store.update({ activeBuiltinIds: nextIds });
        row.remove();
        if (!nextIds.length) renderItemsTab();
        else syncReorderDisabledState();
        return;
      }

      if (e.target.closest('.stqm-item-rename')) {
        const meta = BUILTIN_MAP[id];
        openPromptDialog({
          title: '自定义菜单显示文字',
          message: `原功能：${meta.label}（默认短字：${meta.shortLabel || meta.label}，留空恢复默认）`,
          defaultValue: (cur.customLabels && cur.customLabels[id]) || '',
          placeholder: '输入自定义短字，如：重roll',
        }).then((val) => {
          if (val === null) return;
          const trimmed = val.trim();
          const nextLabels = { ...(store.get().customLabels || {}) };
          if (trimmed) nextLabels[id] = trimmed;
          else delete nextLabels[id];
          store.update({ customLabels: nextLabels });
          const nameEl = row.querySelector('.stqm-item-name');
          if (nameEl) {
            nameEl.textContent = trimmed ? `${trimmed} (${meta.shortLabel || meta.label})` : meta.label;
          }
        });
        return;
      }

      const dockBtn = e.target.closest('.stqm-item-dock');
      if (dockBtn) {
        const nextVal = !cur.gridItems[id];
        store.update({ gridItems: { ...cur.gridItems, [id]: nextVal } });
        dockBtn.classList.toggle('is-active', nextVal);
        return;
      }

      if (e.target.closest('.stqm-item-up')) {
        const nextIds = (cur.activeBuiltinIds || []).slice();
        const idx = nextIds.indexOf(id);
        if (idx > 0) {
          [nextIds[idx - 1], nextIds[idx]] = [nextIds[idx], nextIds[idx - 1]];
          store.update({ activeBuiltinIds: nextIds });
          const prevRow = row.previousElementSibling;
          if (prevRow) listEl.insertBefore(row, prevRow);
          syncReorderDisabledState();
        }
        return;
      }

      if (e.target.closest('.stqm-item-down')) {
        const nextIds = (cur.activeBuiltinIds || []).slice();
        const idx = nextIds.indexOf(id);
        if (idx >= 0 && idx < nextIds.length - 1) {
          [nextIds[idx + 1], nextIds[idx]] = [nextIds[idx], nextIds[idx + 1]];
          store.update({ activeBuiltinIds: nextIds });
          const nextRow = row.nextElementSibling;
          if (nextRow) listEl.insertBefore(nextRow, row);
          syncReorderDisabledState();
        }
      }
    });

    populateItemRows();
  }

  // === Tab 3: Native Hamburger & Wand Menu Customizer (in-place toggles, zero scroll jump) ===
  function renderNativeTab() {
    const s = store.get();
    const { hamburger, wand } = scanNativeMenus();
    const mirroredSet = new Set((s.mirroredNativeItems || []).map((m) => `${m.source}::${m.key}`));

    const buildGroupHtml = (title, icon, source, items) => {
      const hiddenMap = source === 'hamburger' ? s.hiddenHamburger : s.hiddenWand;
      const hiddenCount = items.filter((it) => hiddenMap[it.key]).length;
      const rows = items.length
        ? items
            .map((it) => {
              const showInNative = !hiddenMap[it.key];
              const mappedBuiltinId = resolveMappedBuiltinId(it);
              const inContext = mappedBuiltinId
                ? (s.activeBuiltinIds || []).includes(mappedBuiltinId)
                : mirroredSet.has(`${source}::${it.key}`);
              return `
                <div class="stqm-native-row" data-source="${source}" data-key="${escapeHtml(it.key)}" data-label="${escapeHtml(it.label)}" data-raw="${escapeHtml(it.rawLabel)}" data-icon="${escapeHtml(it.icon)}" data-builtin="${escapeHtml(mappedBuiltinId || '')}">
                  <div class="stqm-native-label" title="${escapeHtml(it.rawLabel)}">
                    <i class="${escapeHtml(it.icon)}"></i>
                    <span class="stqm-nat-text">${escapeHtml(it.label)}</span>
                    ${mappedBuiltinId ? '<span class="stqm-mini-tag" title="与「菜单项」里的内置项自动同步，不会重复">内置联动</span>' : ''}
                  </div>
                  <div class="stqm-native-toggles">
                    <button type="button" class="stqm-icon-btn stqm-nat-rename" title="自定义中文备注名">
                      <i class="fa-solid fa-pen"></i>
                    </button>
                    <button type="button" class="stqm-chip-btn stqm-nat-vis ${showInNative ? 'is-active' : ''}" title="是否在原生菜单中显示">
                      ${showInNative ? '显示' : '已隐藏'}
                    </button>
                    <button type="button" class="stqm-chip-btn stqm-nat-mirror ${inContext ? 'is-active' : ''}" title="${mappedBuiltinId ? '直接同步开关「菜单项」中的对应内置项，绝不重复' : '同步到长按菜单（与原生显隐互不影响）'}">
                      ${inContext ? '在长按中' : '+长按'}
                    </button>
                  </div>
                </div>
              `;
            })
            .join('')
        : '<div class="stqm-empty-hint">未检测到条目</div>';

      return `
        <div class="stqm-card stqm-card-tight" data-native-group="${source}">
          <div class="stqm-group-title">
            <span class="stqm-group-heading">
              <i class="${icon}"></i> ${title}
              <span class="stqm-mini-tag stqm-group-stat">${items.length}项 · 隐藏${hiddenCount}</span>
            </span>
            <div class="stqm-group-mini-actions">
              <button type="button" class="stqm-link-btn" data-bulk="${source}:showAll">全显</button>
              <button type="button" class="stqm-link-btn" data-bulk="${source}:hideAll">全隐</button>
            </div>
          </div>
          <div class="stqm-native-list">${rows}</div>
        </div>
      `;
    };

    contentEl.innerHTML = `
      <div class="stqm-hint-bar">
        <span>原生菜单显隐与长按菜单<b>互不干扰</b>；隐藏后依然可在长按菜单中触发。</span>
        <button type="button" class="stqm-icon-btn stqm-nat-rescan" title="重新扫描汉堡与魔法棒菜单">
          <i class="fa-solid fa-arrows-rotate"></i>
        </button>
      </div>
      ${buildGroupHtml('汉堡菜单', 'fa-solid fa-bars', 'hamburger', hamburger)}
      ${buildGroupHtml('魔法棒菜单', 'fa-solid fa-wand-magic-sparkles', 'wand', wand)}
    `;

    function updateGroupStat(source) {
      const groupEl = contentEl.querySelector(`[data-native-group="${source}"]`);
      if (!groupEl) return;
      const cur = store.get();
      const hiddenMap = source === 'hamburger' ? cur.hiddenHamburger : cur.hiddenWand;
      const list = source === 'hamburger' ? hamburger : wand;
      const hiddenCount = list.filter((it) => hiddenMap[it.key]).length;
      const statEl = groupEl.querySelector('.stqm-group-stat');
      if (statEl) statEl.textContent = `${list.length}项 · 隐藏${hiddenCount}`;
    }

    contentEl.querySelector('.stqm-nat-rescan').addEventListener('click', () => {
      applyNativeMenuFilters();
      renderNativeTab();
      notify('info', '已重新扫描汉堡与魔法棒菜单');
    });

    contentEl.querySelectorAll('button[data-bulk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [source, action] = btn.dataset.bulk.split(':');
        const list = source === 'hamburger' ? hamburger : wand;
        const nextHidden = {};
        if (action === 'hideAll') {
          list.forEach((it) => { nextHidden[it.key] = true; });
        }
        store.update(source === 'hamburger' ? { hiddenHamburger: nextHidden } : { hiddenWand: nextHidden });
        applyNativeMenuFilters();
        // In-place update all vis buttons in this group
        const groupEl = contentEl.querySelector(`[data-native-group="${source}"]`);
        groupEl?.querySelectorAll('.stqm-nat-vis').forEach((vBtn) => {
          const show = action !== 'hideAll';
          vBtn.classList.toggle('is-active', show);
          vBtn.textContent = show ? '显示' : '已隐藏';
        });
        updateGroupStat(source);
      });
    });

    contentEl.querySelectorAll('.stqm-native-row').forEach((row) => {
      const source = row.dataset.source;
      const key = row.dataset.key;
      const label = row.dataset.label;
      const icon = row.dataset.icon;

      const visBtn = row.querySelector('.stqm-nat-vis');
      visBtn.addEventListener('click', () => {
        const cur = store.get();
        const mapKey = source === 'hamburger' ? 'hiddenHamburger' : 'hiddenWand';
        const nextMap = { ...cur[mapKey] };
        const willShow = !!nextMap[key];
        if (willShow) delete nextMap[key];
        else nextMap[key] = true;
        store.update({ [mapKey]: nextMap });
        applyNativeMenuFilters();
        visBtn.classList.toggle('is-active', willShow);
        visBtn.textContent = willShow ? '显示' : '已隐藏';
        updateGroupStat(source);
      });

      const mirrorBtn = row.querySelector('.stqm-nat-mirror');
      const mappedBuiltinId = row.dataset.builtin || '';
      mirrorBtn.addEventListener('click', () => {
        const cur = store.get();
        if (mappedBuiltinId) {
          // Two-way sync with activeBuiltinIds instead of adding a duplicate mirror entry
          const nextIds = (cur.activeBuiltinIds || []).slice();
          const bIdx = nextIds.indexOf(mappedBuiltinId);
          const nextVal = bIdx < 0;
          if (nextVal) nextIds.push(mappedBuiltinId);
          else nextIds.splice(bIdx, 1);
          const cleanedMirrors = (cur.mirroredNativeItems || []).filter(
            (m) => !(m.source === source && m.key === key)
          );
          store.update({
            activeBuiltinIds: nextIds,
            mirroredNativeItems: cleanedMirrors,
          });
          mirrorBtn.classList.toggle('is-active', nextVal);
          mirrorBtn.textContent = nextVal ? '在长按中' : '+长按';
          return;
        }
        const list = (cur.mirroredNativeItems || []).slice();
        const idx = list.findIndex((m) => m.source === source && m.key === key);
        const nowIn = idx < 0;
        const latestLabel = row.dataset.label || label;
        if (nowIn) list.push({ source, key, label: latestLabel, icon });
        else list.splice(idx, 1);
        store.update({ mirroredNativeItems: list });
        mirrorBtn.classList.toggle('is-active', nowIn);
        mirrorBtn.textContent = nowIn ? '在长按中' : '+长按';
      });

      const renameBtn = row.querySelector('.stqm-nat-rename');
      renameBtn.addEventListener('click', async () => {
        const cur = store.get();
        const aliasKey = `${source}::${key}`;
        const nextName = await openPromptDialog({
          title: '自定义中文名称',
          message: `原文：${row.dataset.raw || label}（留空则恢复默认）`,
          defaultValue: cur.nativeAliases?.[aliasKey] || '',
          placeholder: '输入便于识别的中文名',
        });
        if (nextName === null) return;
        const trimmed = nextName.trim();
        const nextAliases = { ...(cur.nativeAliases || {}) };
        if (trimmed) nextAliases[aliasKey] = trimmed;
        else delete nextAliases[aliasKey];
        store.update({ nativeAliases: nextAliases });
        const display = trimmed || translateNativeLabel(row.dataset.raw || label);
        row.dataset.label = display;
        const textEl = row.querySelector('.stqm-nat-text');
        if (textEl) textEl.textContent = display;
      });
    });
  }

  // === Tab 4: Custom Buttons & Multi-step Click Recorder ===
  function renderCustomTab() {
    const s = store.get();
    const btns = s.customButtons || [];

    const listHtml = btns.length
      ? btns
          .map(
            (b) => `
          <div class="stqm-custom-row" data-cid="${escapeHtml(b.id)}">
            <div class="stqm-custom-head">
              <div class="stqm-custom-info">
                <button type="button" class="stqm-icon-badge" data-cop="icon" title="点击切换图标">
                  <i class="${escapeHtml(b.icon || 'fa-solid fa-bolt')}"></i>
                </button>
                <div class="stqm-custom-titles">
                  <strong>${escapeHtml(b.label)}</strong>
                  <span class="stqm-mini-tag">${b.type === 'slash' ? '斜杠命令' : b.onlyLastStep ? '直达末步' : `${(b.steps || []).length}步录制`}</span>
                </div>
              </div>
              <div class="stqm-custom-ops">
                <button type="button" class="stqm-icon-btn" data-cop="test" title="测试执行"><i class="fa-solid fa-play"></i></button>
                <button type="button" class="stqm-icon-btn" data-cop="rename" title="改名"><i class="fa-solid fa-pen"></i></button>
                ${
                  b.type === 'steps' && (b.steps || []).length > 1
                    ? `<button type="button" class="stqm-icon-btn" data-cop="toggleMode" title="切换直达末步 / 完整路径"><i class="fa-solid fa-route"></i></button>`
                    : ''
                }
                <button type="button" class="stqm-icon-btn is-danger" data-cop="delete" title="删除"><i class="fa-regular fa-trash-can"></i></button>
              </div>
            </div>
            <div class="stqm-custom-detail">
              <code>${escapeHtml(b.type === 'slash' ? (b.command || '') : (b.steps || []).join(' -> '))}</code>
            </div>
          </div>
        `
          )
          .join('')
      : '<div class="stqm-empty-hint">暂无自定义按钮。点上方「录制页面按钮」可轻松绑定藏在深层抽屉里的扩展。</div>';

    contentEl.innerHTML = `
      <div class="stqm-card stqm-card-tight">
        <div class="stqm-custom-add-bar">
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-primary stqm-act-record" style="flex:1;">
            <i class="fa-solid fa-record-vinyl"></i> 录制页面按钮
          </button>
          <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-act-add-slash" style="flex:1;">
            <i class="fa-solid fa-terminal"></i> 添加斜杠命令
          </button>
        </div>
        <div class="stqm-row-desc" style="margin-bottom:8px;">
          开启录制后正常依次点开抽屉并点击目标按钮，再点顶部“完成”即可保存。点击左侧图标可循环切换图标。
        </div>
        <div class="stqm-custom-list">${listHtml}</div>
      </div>
    `;

    contentEl.querySelector('.stqm-act-record').addEventListener('click', () => {
      startClickRecorder(() => {
        if (activeTab === 'custom') renderCustomTab();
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
      renderCustomTab();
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
        else await runRecordedSteps(target);
      } else if (op === 'icon') {
        const curIdx = ICON_PRESETS.indexOf(target.icon);
        const nextIcon = ICON_PRESETS[(curIdx + 1) % ICON_PRESETS.length];
        const next = cur.customButtons.map((x) => (x.id === cid ? { ...x, icon: nextIcon } : x));
        store.update({ customButtons: next });
        const iEl = btn.querySelector('i');
        if (iEl) iEl.className = nextIcon;
      } else if (op === 'rename') {
        const nextName = await openPromptDialog({
          title: '重命名快捷按钮',
          defaultValue: target.label,
          placeholder: '按钮名称',
        });
        if (nextName && nextName.trim()) {
          const next = cur.customButtons.map((x) => (x.id === cid ? { ...x, label: nextName.trim() } : x));
          store.update({ customButtons: next });
          renderCustomTab();
        }
      } else if (op === 'toggleMode') {
        const next = cur.customButtons.map((x) => (x.id === cid ? { ...x, onlyLastStep: !x.onlyLastStep } : x));
        store.update({ customButtons: next });
        renderCustomTab();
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
        renderCustomTab();
      }
    });
  }

  function renderActiveTab() {
    tabButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.tab === activeTab));
    if (activeTab === 'general') renderGeneralTab();
    else if (activeTab === 'items') renderItemsTab();
    else if (activeTab === 'native') renderNativeTab();
    else if (activeTab === 'custom') renderCustomTab();
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (activeTab === btn.dataset.tab) return;
      activeTab = btn.dataset.tab;
      renderActiveTab();
    });
  });

  renderActiveTab();
  container.appendChild(root);
  trackDom(root);
}


// ===== MODULE: index.js =====
// Entry point & idempotent lifecycle bootstrap

function bootstrap() {
  // Clean up any previous instance before mounting
  if (typeof host[RUNTIME_SYM] === 'function') {
    try {
      host[RUNTIME_SYM]();
    } catch (e) {
      console.warn('[ST-Menu] Previous runtime cleanup warning:', e);
    }
  }

  host[RUNTIME_SYM] = disposeRuntime;
  window.addEventListener('unload', disposeRuntime, { once: true });

  // Inject styles
  trackStyle('stqm-main-style', STQM_CSS);

  // Restore persisted fullscreen mode if enabled
  const initState = store.get();
  if (initState.fullscreenEnabled) {
    applyFullscreenMode(true, initState.fullscreenHideSendForm);
  }

  // Start subsystems
  setupNativeMenuObservers();
  setupContextMenuListeners();
  mountSettingsDrawer();

  // Hydrate newer preferences from IndexedDB if localStorage was full on previous session
  store.hydrateFromIDB().then((hydrated) => {
    if (!hydrated || lifecycle.disposed) return;
    const latest = store.get();
    applyFullscreenMode(latest.fullscreenEnabled, latest.fullscreenHideSendForm);
    applyNativeMenuFilters();
    mountSettingsDrawer();
  });

  // Expose minimal public API for future companion scripts (e.g., refactored read plugin)
  host.STQuickMenu = {
    version: BUILD_HASH,
    openEditor: openEnhancedEditor,
    openMessageManager: openMessageManagerModal,
    hideMenu: hideContextMenu,
    rescanNativeMenus: applyNativeMenuFilters,
    dispose: disposeRuntime,
  };
  addCleanup(() => {
    if (host.STQuickMenu && host.STQuickMenu.version === BUILD_HASH) {
      delete host.STQuickMenu;
    }
  });

  console.log(`[ST-Menu] Initialized (build ${BUILD_HASH})`);
}

bootstrap();


})();
