/* ST Quick Menu Bundle | Build: 97a467ad63 | 2026-12-17T10:36:04.201Z */
(function () {
  'use strict';
  const BUILD_HASH = "97a467ad63";
  const BUILD_TIME = "2026-12-17T10:36:04.201Z";
// ===== MODULE: constants.js =====
const SCRIPT_ID = 'st-quick-menu';
const RUNTIME_SYM = Symbol.for('st-quick-menu-runtime');
const LOADER_SYM = Symbol.for('st-quick-menu-loader');
const STORAGE_KEY = 'st_quick_menu_prefs_v1';

// Built-in catalog: ONLY script-native features that do NOT exist in Hamburger, Wand, or Message More bar.
// Third-party extension integrations belong in user "自定义 -> 添加 JS 代码".
const BUILTIN_ITEMS = [
  // Quick view & swipe/generation controls
  {
    id: 'fullscreen',
    label: '全屏模式',
    shortLabel: '全屏',
    icon: 'fa-solid fa-expand',
    scope: 'global',
    category: 'quick',
  },
  {
    id: 'swipeLeft',
    label: '上一条回复',
    shortLabel: '上条',
    icon: 'fa-solid fa-chevron-left',
    scope: 'latestAi',
    category: 'quick',
  },
  {
    id: 'swipeRight',
    label: '下一条回复',
    shortLabel: '滑动',
    icon: 'fa-solid fa-chevron-right',
    scope: 'latestAi',
    category: 'quick',
  },
  {
    id: 'startGen',
    label: '开始生成',
    shortLabel: '开始',
    icon: 'fa-solid fa-play',
    scope: 'global',
    category: 'quick',
  },
  {
    id: 'stopGen',
    label: '暂停生成',
    shortLabel: '暂停',
    icon: 'fa-solid fa-stop',
    scope: 'global',
    category: 'quick',
  },

  // Script-exclusive enhanced tools
  {
    id: 'editSegmented',
    label: '分段编辑',
    shortLabel: '分段',
    icon: 'fa-solid fa-bars-staggered',
    scope: 'message',
    category: 'tools',
  },
  {
    id: 'editFull',
    label: '全文编辑',
    shortLabel: '全文',
    icon: 'fa-solid fa-file-pen',
    scope: 'message',
    category: 'tools',
  },
  {
    id: 'deleteMessage',
    label: '删除当前消息',
    shortLabel: '删除',
    icon: 'fa-regular fa-trash-can',
    scope: 'message',
    category: 'tools',
    isDanger: true,
  },
];

const BUILTIN_MAP = Object.fromEntries(BUILTIN_ITEMS.map((item) => [item.id, item]));

const CATEGORY_LABELS = {
  quick: '快捷视图与回复切换',
  tools: '增强编辑与删除',
};

const MENU_THEME_PRESETS = [
  {
    id: 'auto',
    name: '跟随酒馆',
    swatchBg: 'linear-gradient(135deg, #2b2e3a 50%, #f5f6fa 50%)',
    swatchBorder: 'rgba(140, 145, 160, 0.55)',
    vars: null,
  },
  {
    id: 'graphite',
    name: '曜石深灰',
    swatchBg: '#22242c',
    swatchBorder: 'rgba(255, 255, 255, 0.24)',
    vars: {
      bg: 'rgba(34, 36, 44, 0.96)',
      panelBg: 'rgba(30, 32, 40, 0.98)',
      fg: '#eceef4',
      border: 'rgba(255, 255, 255, 0.14)',
      accent: '#5b9eff',
      inputBg: 'rgba(18, 20, 26, 0.9)',
      shadow: '0 14px 38px rgba(0, 0, 0, 0.42), 0 3px 10px rgba(0, 0, 0, 0.24)',
    },
  },
  {
    id: 'paper',
    name: '柔白亮色',
    swatchBg: '#f8f9fc',
    swatchBorder: 'rgba(24, 28, 38, 0.22)',
    vars: {
      bg: 'rgba(250, 251, 254, 0.96)',
      panelBg: 'rgba(252, 252, 255, 0.98)',
      fg: '#1f2430',
      border: 'rgba(24, 30, 46, 0.14)',
      accent: '#3b82f6',
      inputBg: 'rgba(238, 241, 247, 0.92)',
      shadow: '0 12px 34px rgba(15, 23, 42, 0.16), 0 2px 8px rgba(15, 23, 42, 0.08)',
    },
  },
  {
    id: 'warm-cream',
    name: '羊皮暖纸',
    swatchBg: '#f4ede1',
    swatchBorder: 'rgba(110, 86, 56, 0.26)',
    vars: {
      bg: 'rgba(246, 240, 229, 0.97)',
      panelBg: 'rgba(248, 243, 234, 0.98)',
      fg: '#33291f',
      border: 'rgba(105, 82, 54, 0.18)',
      accent: '#b87433',
      inputBg: 'rgba(236, 228, 214, 0.92)',
      shadow: '0 12px 32px rgba(68, 48, 24, 0.16), 0 2px 8px rgba(68, 48, 24, 0.08)',
    },
  },
  {
    id: 'midnight',
    name: '午夜深蓝',
    swatchBg: '#171f2e',
    swatchBorder: 'rgba(130, 175, 255, 0.3)',
    vars: {
      bg: 'rgba(23, 31, 46, 0.96)',
      panelBg: 'rgba(20, 27, 41, 0.98)',
      fg: '#e4ecf8',
      border: 'rgba(148, 184, 245, 0.18)',
      accent: '#60a5fa',
      inputBg: 'rgba(14, 20, 32, 0.9)',
      shadow: '0 14px 38px rgba(4, 10, 24, 0.48), 0 3px 10px rgba(4, 10, 24, 0.28)',
    },
  },
  {
    id: 'rose-mist',
    name: '暮粉微光',
    swatchBg: '#fbf1f4',
    swatchBorder: 'rgba(176, 98, 122, 0.26)',
    vars: {
      bg: 'rgba(252, 243, 246, 0.96)',
      panelBg: 'rgba(253, 246, 248, 0.98)',
      fg: '#3b242c',
      border: 'rgba(168, 92, 118, 0.18)',
      accent: '#d46385',
      inputBg: 'rgba(245, 232, 237, 0.92)',
      shadow: '0 12px 32px rgba(102, 42, 64, 0.14), 0 2px 8px rgba(102, 42, 64, 0.07)',
    },
  },
  {
    id: 'forest-dark',
    name: '幽林墨绿',
    swatchBg: '#192420',
    swatchBorder: 'rgba(116, 198, 162, 0.28)',
    vars: {
      bg: 'rgba(25, 36, 32, 0.96)',
      panelBg: 'rgba(22, 32, 28, 0.98)',
      fg: '#e4efe9',
      border: 'rgba(130, 204, 168, 0.18)',
      accent: '#49b885',
      inputBg: 'rgba(15, 24, 21, 0.9)',
      shadow: '0 14px 38px rgba(4, 16, 12, 0.46), 0 3px 10px rgba(4, 16, 12, 0.26)',
    },
  },
];

const MENU_THEME_MAP = Object.fromEntries(MENU_THEME_PRESETS.map((t) => [t.id, t]));

const ICON_PRESETS = [
  'fa-solid fa-bolt',
  'fa-solid fa-star',
  'fa-solid fa-heart',
  'fa-solid fa-bookmark',
  'fa-solid fa-pen',
  'fa-solid fa-file-pen',
  'fa-solid fa-bars-staggered',
  'fa-solid fa-copy',
  'fa-regular fa-eye',
  'fa-regular fa-eye-slash',
  'fa-regular fa-trash-can',
  'fa-solid fa-rotate-right',
  'fa-solid fa-play',
  'fa-solid fa-stop',
  'fa-solid fa-chevron-left',
  'fa-solid fa-chevron-right',
  'fa-solid fa-expand',
  'fa-solid fa-compress',
  'fa-solid fa-code-branch',
  'fa-solid fa-flag',
  'fa-solid fa-comments',
  'fa-solid fa-clock-rotate-left',
  'fa-solid fa-list-check',
  'fa-solid fa-wand-magic-sparkles',
  'fa-solid fa-plug',
  'fa-solid fa-palette',
  'fa-solid fa-image',
  'fa-solid fa-language',
  'fa-solid fa-magnifying-glass',
  'fa-solid fa-code',
  'fa-solid fa-terminal',
  'fa-solid fa-sliders',
  'fa-solid fa-gear',
  'fa-solid fa-book-open',
  'fa-solid fa-puzzle-piece',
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
    hapticFeedback: true,
    menuStyle: 'ios-sheet', // 'ios-sheet' | 'capsule-bar' | 'hybrid' | 'hybrid-2col' | 'list'
    menuTheme: 'auto', // 'auto' | 'graphite' | 'paper' | 'warm-cream' | 'midnight' | 'rose-mist' | 'forest-dark'
    menuDirection: 'auto', // 'auto' | 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
    iconOnly: false, // true = pure icon mode (hide all text labels)
    menuFontSize: 14,
    smartFlipDock: true,
    fullscreenEnabled: false,
    fullscreenHideSendForm: false,
    interceptNativeEdit: false,
    lastEditorMode: 'segmented', // 'segmented' | 'full'
    // Raw rule list for the batch tag cleaner, one rule per line (see strip-tags.js)
    stripTagGroups: '',
    // Empty by default: only built-in items explicitly added by the user live here
    activeBuiltinIds: [],
    // Unified display order across built-in ("builtin:<id>"), native ("native:<source>::<key>"), and custom ("custom:<id>")
    menuOrder: [],
    gridItems: {},
    customLabels: {},
    customIcons: {},
    // Native menu filtering: map of native item key -> true (hidden)
    hiddenHamburger: {},
    hiddenWand: {},
    hiddenMesbar: {},
    hiddenQr: {},
    // 原生精简页各分组的折叠状态：true = 折叠（默认），false = 展开
    nativeGroupCollapsed: {},
    // Custom Chinese aliases & icons for native menu items: map of "source::key" -> value
    nativeAliases: {},
    nativeCustomIcons: {},
    // Native menu items mirrored into context menu: array of { key, source, label, icon, selector? }
    mirroredNativeItems: [],
    // Custom buttons: array of { id, label, icon, type: 'slash'|'steps'|'js', scope?, command?, code?, steps?, onlyLastStep?, delayMs? }
    customButtons: [],
    _updatedAt: 0,
  };
}

// Persist whitelist: every user-facing setting MUST be listed here
const PERSIST_KEYS = [
  'enabled',
  'longpressDelay',
  'allowBlankArea',
  'hapticFeedback',
  'menuStyle',
  'menuTheme',
  'menuDirection',
  'iconOnly',
  'menuFontSize',
  'smartFlipDock',
  'fullscreenEnabled',
  'fullscreenHideSendForm',
  'interceptNativeEdit',
  'lastEditorMode',
  'stripTagGroups',
  'activeBuiltinIds',
  'menuOrder',
  'gridItems',
  'customLabels',
  'customIcons',
  'hiddenHamburger',
  'hiddenWand',
  'hiddenMesbar',
  'hiddenQr',
  'nativeGroupCollapsed',
  'nativeAliases',
  'nativeCustomIcons',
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
      if (
        key === 'gridItems' ||
        key === 'hiddenHamburger' ||
        key === 'hiddenWand' ||
        key === 'hiddenMesbar' ||
        key === 'hiddenQr' ||
        key === 'nativeGroupCollapsed' ||
        key === 'nativeAliases' ||
        key === 'nativeCustomIcons' ||
        key === 'customLabels' ||
        key === 'customIcons'
      ) {
        merged[key] = parsed[key] && typeof parsed[key] === 'object' ? { ...parsed[key] } : {};
      } else if (key === 'activeBuiltinIds') {
        merged[key] = Array.isArray(parsed[key]) ? parsed[key].filter((id) => Boolean(BUILTIN_MAP[id])) : [];
      } else if (key === 'menuOrder') {
        merged[key] = Array.isArray(parsed[key]) ? parsed[key].filter((k) => typeof k === 'string') : [];
      } else if (key === 'mirroredNativeItems') {
        const rawList = Array.isArray(parsed[key]) ? parsed[key] : [];
        const migrated = [];
        const seen = new Set();
        for (const item of rawList) {
          if (!item || typeof item !== 'object') continue;
          let nextItem = item;
          // Auto-migrate legacy .mes_hide / .mes_unhide mirrors to smart:toggle_hide
          if (item.source === 'mesbar' && (item.key === 'sel:.mes_hide' || item.key === 'sel:.mes_unhide')) {
            nextItem = {
              ...item,
              key: 'smart:toggle_hide',
              selector: '.mes_hide, .mes_unhide',
              label: '隐藏/显示消息',
              icon: 'fa-regular fa-eye-slash',
            };
          }
          const uniq = `${nextItem.source}::${nextItem.key}`;
          if (!seen.has(uniq)) {
            seen.add(uniq);
            migrated.push(nextItem);
          }
        }
        merged[key] = migrated;
      } else if (key === 'customButtons') {
        merged[key] = Array.isArray(parsed[key]) ? parsed[key] : [];
      } else {
        merged[key] = parsed[key];
      }
    }
  }
  return merged;
}

// Compute the canonical ordered list of unified menu tokens across all 3 sources
function getUnifiedMenuOrder(s) {
  const validKeys = [];
  const validSet = new Set();

  for (const id of s.activeBuiltinIds || []) {
    if (!BUILTIN_MAP[id]) continue;
    const tok = `builtin:${id}`;
    if (!validSet.has(tok)) {
      validSet.add(tok);
      validKeys.push(tok);
    }
  }
  for (const m of s.mirroredNativeItems || []) {
    const tok = `native:${m.source}::${m.key}`;
    if (!validSet.has(tok)) {
      validSet.add(tok);
      validKeys.push(tok);
    }
  }
  for (const c of s.customButtons || []) {
    const tok = `custom:${c.id}`;
    if (!validSet.has(tok)) {
      validSet.add(tok);
      validKeys.push(tok);
    }
  }

  const ordered = [];
  const seen = new Set();
  for (const tok of s.menuOrder || []) {
    if (validSet.has(tok) && !seen.has(tok)) {
      seen.add(tok);
      ordered.push(tok);
    }
  }
  for (const tok of validKeys) {
    if (!seen.has(tok)) {
      seen.add(tok);
      ordered.push(tok);
    }
  }
  return ordered;
}

function isTokenInGrid(s, tok) {
  const map = s.gridItems || {};
  if (map[tok] !== undefined) return !!map[tok];
  // Backwards compatibility for old bare builtin IDs
  if (tok.startsWith('builtin:')) {
    return !!map[tok.slice(8)];
  }
  return false;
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
  background: var(--stqm-bg, rgba(34, 36, 44, 0.96));
  backdrop-filter: blur(18px) saturate(1.15);
  -webkit-backdrop-filter: blur(18px) saturate(1.15);
  border: 1px solid var(--stqm-border, rgba(255, 255, 255, 0.16));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    var(--stqm-shadow, 0 14px 38px rgba(0, 0, 0, 0.36), 0 3px 10px rgba(0, 0, 0, 0.2));
  color: var(--stqm-fg, var(--SmartThemeBodyColor, #eaeaea));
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
  border: 1px solid color-mix(in srgb, var(--stqm-fg, #fff) 8%, transparent);
  background: color-mix(in srgb, var(--stqm-fg, #fff) 6%, transparent);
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
  background: color-mix(in srgb, var(--stqm-accent, var(--SmartThemeQuoteColor, #4a9eff)) 18%, transparent);
  border-color: color-mix(in srgb, var(--stqm-accent, var(--SmartThemeQuoteColor, #4a9eff)) 38%, transparent);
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
  background: color-mix(in srgb, var(--stqm-border, rgba(255,255,255,0.14)) 75%, transparent);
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
  background: color-mix(in srgb, var(--stqm-fg, #fff) 11%, transparent);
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
  background: color-mix(in srgb, var(--stqm-fg, #fff) 10%, transparent);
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
  background: color-mix(in srgb, var(--stqm-border, rgba(255,255,255,0.12)) 55%, transparent);
}

#stqm-context-menu.stqm-layout-ios-sheet .stqm-sep-strong {
  height: 4px;
  margin: 4px -6px;
  background: color-mix(in srgb, var(--stqm-fg, #fff) 6%, transparent);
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
  background: color-mix(in srgb, var(--stqm-fg, #fff) 13%, transparent);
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
  background: var(--stqm-panel-bg, rgba(30, 32, 40, 0.98));
  border: 1px solid var(--stqm-border, rgba(255, 255, 255, 0.18));
  border-radius: 14px;
  color: var(--stqm-fg, var(--SmartThemeBodyColor, #eaeaea));
  box-shadow: var(--stqm-shadow, 0 18px 48px rgba(0, 0, 0, 0.45));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-sizing: border-box;
  transform: translate3d(0, 8px, 0) scale(0.97);
  transition: transform 140ms cubic-bezier(0.2, 0.9, 0.3, 1);
}

.stqm-modal-overlay .stqm-btn {
  color: var(--stqm-fg, var(--SmartThemeBodyColor, #eaeaea));
  background: color-mix(in srgb, var(--stqm-fg, #fff) 10%, transparent);
}

.stqm-modal-overlay .stqm-btn-ghost {
  border-color: color-mix(in srgb, var(--stqm-border, rgba(255,255,255,0.2)) 85%, transparent);
  background: color-mix(in srgb, var(--stqm-fg, #fff) 6%, transparent);
}

.stqm-modal-overlay .stqm-btn-ghost:hover {
  background: color-mix(in srgb, var(--stqm-fg, #fff) 14%, transparent);
}

.stqm-modal-overlay .stqm-btn-primary,
.stqm-modal-overlay .stqm-btn-ghost.is-active,
.stqm-modal-overlay .stqm-tab-btn.is-active,
.stqm-modal-overlay .stqm-icon-pick-btn.is-selected {
  background: var(--stqm-accent, var(--SmartThemeQuoteColor, #4a9eff));
  color: #fff;
}

.stqm-modal-overlay .stqm-btn-danger {
  background: #d94848;
  color: #fff;
}

.stqm-modal-overlay .stqm-icon-btn {
  color: var(--stqm-fg, var(--SmartThemeBodyColor, #eaeaea));
}

.stqm-modal-overlay .stqm-icon-btn:hover {
  background: color-mix(in srgb, var(--stqm-fg, #fff) 12%, transparent);
}

.stqm-modal-overlay .stqm-input,
.stqm-modal-overlay .stqm-textarea,
.stqm-modal-overlay .stqm-select {
  border-color: color-mix(in srgb, var(--stqm-border, rgba(255,255,255,0.2)) 90%, transparent);
  background: var(--stqm-input-bg, color-mix(in srgb, var(--stqm-fg, #fff) 8%, transparent));
  color: var(--stqm-fg, var(--SmartThemeBodyColor, #eaeaea));
}

.stqm-modal-overlay .stqm-input:focus,
.stqm-modal-overlay .stqm-textarea:focus,
.stqm-modal-overlay .stqm-select:focus {
  border-color: var(--stqm-accent, var(--SmartThemeQuoteColor, #4a9eff));
}

.stqm-modal-overlay .stqm-dialog-header,
.stqm-modal-overlay .stqm-panel-header,
.stqm-modal-overlay .stqm-dialog-footer,
.stqm-modal-overlay .stqm-panel-footer,
.stqm-modal-overlay .stqm-ed-findbar {
  border-color: color-mix(in srgb, var(--stqm-border, rgba(255,255,255,0.16)) 85%, transparent);
}

.stqm-modal-overlay .stqm-seg-card,
.stqm-modal-overlay .stqm-icon-pick-btn {
  border-color: color-mix(in srgb, var(--stqm-border, rgba(255,255,255,0.16)) 85%, transparent);
  background: color-mix(in srgb, var(--stqm-fg, #fff) 5%, transparent);
}

.stqm-modal-overlay .stqm-seg-card.is-editing {
  border-color: var(--stqm-accent, var(--SmartThemeQuoteColor, #4a9eff));
  background: color-mix(in srgb, var(--stqm-accent, var(--SmartThemeQuoteColor, #4a9eff)) 9%, transparent);
}

.stqm-modal-overlay .stqm-badge,
.stqm-modal-overlay .stqm-segmented-tabs {
  background: color-mix(in srgb, var(--stqm-fg, #fff) 10%, transparent);
}

.stqm-modal-overlay.is-open .stqm-dialog,
.stqm-modal-overlay.is-open .stqm-panel {
  transform: translate3d(0, 0, 0) scale(1);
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
  flex: 0 0 auto;
  flex-wrap: nowrap;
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
  flex: 0 0 auto;
  white-space: nowrap;
  writing-mode: horizontal-tb;
}

.stqm-tab-btn.is-active {
  background: var(--SmartThemeQuoteColor, #4a9eff);
  color: #fff;
  opacity: 1;
}

.stqm-ed-findbar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  row-gap: 6px;
  padding: 8px 16px;
  border-bottom: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.12)) 60%, transparent);
}

.stqm-ed-findbar .stqm-ed-find-input,
.stqm-ed-findbar .stqm-ed-replace-input {
  flex: 1 1 110px;
  min-width: 0;
  width: auto;
}

.stqm-ed-findbar .stqm-ed-replace-all {
  flex: 0 0 auto;
  white-space: nowrap;
  margin-left: auto;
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

/* Editor header hardening: icon-only title, ellipsized message name, tabs never stack vertically */
.stqm-editor-panel .stqm-panel-header {
  gap: 6px;
  overflow: hidden;
}

.stqm-editor-panel .stqm-ed-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  gap: 6px;
}

.stqm-editor-panel .stqm-ed-title > i {
  flex: 0 0 auto;
}

.stqm-editor-panel .stqm-ed-title .stqm-badge {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 100%;
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.stqm-editor-panel .stqm-editor-header-right {
  flex: 0 0 auto;
  flex-wrap: nowrap;
  min-width: 0;
}

.stqm-editor-panel .stqm-editor-header-right .stqm-icon-btn {
  flex: 0 0 auto;
}

/* Batch tag cleaner dialog */
.stqm-strip-dialog {
  max-width: 460px;
}

.stqm-strip-summary {
  margin-bottom: 6px;
  font-size: 13px;
  opacity: 0.85;
}

.stqm-strip-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 4px 0 12px;
  max-height: 38dvh;
  overflow-y: auto;
}

.stqm-strip-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 10px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--stqm-fg, var(--SmartThemeBodyColor, #fff)) 6%, transparent);
  font-size: 13px;
  cursor: pointer;
}

.stqm-strip-row-cb {
  flex: 0 0 auto;
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--stqm-accent, var(--SmartThemeQuoteColor, #4a9eff));
}

.stqm-strip-row:not(.is-on) .stqm-strip-row-label {
  opacity: 0.5;
}

.stqm-strip-pickbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin: 2px 0 6px;
}

.stqm-strip-pickinfo {
  font-size: 11px;
  opacity: 0.62;
}

.stqm-strip-pickbtns {
  display: flex;
  align-items: center;
  gap: 6px;
}

.stqm-strip-row-label {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
}

.stqm-strip-row-count {
  flex: 0 0 auto;
  font-size: 12px;
  opacity: 0.75;
}

.stqm-strip-warn {
  font-size: 12px;
  line-height: 1.5;
  padding: 4px 2px;
  color: #e0a33a;
}

.stqm-strip-hint {
  display: block;
  margin-top: 8px;
  font-size: 11px;
  line-height: 1.5;
  opacity: 0.6;
}

.stqm-strip-opt {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 7px 2px;
  cursor: pointer;
}

.stqm-strip-opt input[type="checkbox"] {
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  margin: 2px 0 0;
  accent-color: var(--stqm-accent, var(--SmartThemeQuoteColor, #4a9eff));
}

.stqm-strip-opt-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.stqm-strip-opt-title {
  font-size: 13px;
  line-height: 1.3;
}

.stqm-strip-opt-desc {
  font-size: 11px;
  line-height: 1.35;
  opacity: 0.6;
}

/* Editor footer must never stack 还原/取消/保存 vertically on narrow screens */
.stqm-editor-panel .stqm-panel-footer {
  gap: 6px;
}

.stqm-editor-panel .stqm-ed-footer-info {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
}

.stqm-editor-panel .stqm-ed-footer-info .stqm-ed-status {
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.stqm-editor-panel .stqm-ed-footer-btns {
  flex: 0 0 auto;
  flex-wrap: nowrap;
}

.stqm-editor-panel .stqm-ed-footer-btns .stqm-btn {
  flex: 0 0 auto;
  white-space: nowrap;
}

.stqm-strip-btns {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

/* === Click Recorder Bar (bottom-docked by default so top-bar is never blocked) === */
#stqm-recorder-bar.stqm-recorder-bar {
  position: fixed;
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  top: auto;
  left: 50%;
  transform: translateX(-50%);
  z-index: 100080;
  width: min(360px, calc(100vw - 20px));
  padding: 9px 12px;
  border-radius: 14px;
  background: var(--stqm-panel-bg, rgba(30, 32, 40, 0.98));
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--stqm-accent, var(--SmartThemeQuoteColor, #4a9eff));
  box-shadow: var(--stqm-shadow, 0 10px 30px rgba(0, 0, 0, 0.45));
  color: var(--stqm-fg, var(--SmartThemeBodyColor, #eaeaea));
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  box-sizing: border-box;
}

#stqm-recorder-bar .stqm-btn {
  color: var(--stqm-fg, var(--SmartThemeBodyColor, #eaeaea));
  background: color-mix(in srgb, var(--stqm-fg, #fff) 10%, transparent);
  border-color: color-mix(in srgb, var(--stqm-border, rgba(255,255,255,0.2)) 80%, transparent);
}

#stqm-recorder-bar .stqm-btn-primary {
  background: var(--stqm-accent, var(--SmartThemeQuoteColor, #4a9eff));
  color: #fff;
  border-color: transparent;
}

#stqm-recorder-bar .stqm-icon-btn {
  color: var(--stqm-fg, var(--SmartThemeBodyColor, #eaeaea));
}

#stqm-recorder-bar.stqm-recorder-bar.is-docked-top {
  bottom: auto;
  top: calc(56px + env(safe-area-inset-top, 0px));
}

.stqm-rec-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.stqm-rec-info {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
}

.stqm-rec-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12.5px;
}

.stqm-rec-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #f05a5a;
  box-shadow: 0 0 8px #f05a5a;
  flex-shrink: 0;
}

.stqm-rec-actions {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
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

#stqm-settings-root .stqm-select-compact {
  width: auto;
  min-width: 132px;
  padding: 5px 8px;
  font-size: 12.5px;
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
  cursor: pointer;
  user-select: none;
}

#stqm-settings-root .stqm-card.is-collapsed .stqm-native-list {
  display: none;
}

#stqm-settings-root .stqm-group-chevron {
  font-size: 10px;
  opacity: 0.6;
  transition: transform 0.16s ease;
}

#stqm-settings-root .stqm-card.is-collapsed .stqm-group-chevron {
  transform: rotate(-90deg);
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

/* === Unified Icon + Label Picker Dialog === */
.stqm-icon-dialog {
  max-width: 420px;
}

.stqm-il-preview {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: color-mix(in srgb, var(--SmartThemeQuoteColor, #4a9eff) 20%, transparent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

.stqm-icon-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 5px;
  max-height: 180px;
  overflow-y: auto;
  padding: 2px;
}

.stqm-icon-pick-btn {
  appearance: none;
  border: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.16)) 70%, transparent);
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 5%, transparent);
  color: inherit;
  height: 34px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  cursor: pointer;
  transition: background 120ms ease, border-color 120ms ease, color 120ms ease;
}

.stqm-icon-pick-btn:hover {
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 12%, transparent);
}

.stqm-icon-pick-btn.is-selected {
  background: var(--SmartThemeQuoteColor, #4a9eff);
  color: #fff;
  border-color: transparent;
}

/* === Theme Swatch Picker in Settings === */
#stqm-settings-root .stqm-theme-block {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

#stqm-settings-root .stqm-theme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
  gap: 6px;
}

#stqm-settings-root .stqm-theme-chip {
  appearance: none;
  border: 1px solid color-mix(in srgb, var(--SmartThemeBorderColor, rgba(255,255,255,0.16)) 75%, transparent);
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 5%, transparent);
  color: inherit;
  border-radius: 9px;
  padding: 6px 8px;
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  transition: background 120ms ease, border-color 120ms ease, box-shadow 120ms ease;
}

#stqm-settings-root .stqm-theme-chip:hover {
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #fff) 10%, transparent);
}

#stqm-settings-root .stqm-theme-chip.is-active {
  border-color: var(--SmartThemeQuoteColor, #4a9eff);
  background: color-mix(in srgb, var(--SmartThemeQuoteColor, #4a9eff) 16%, transparent);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--SmartThemeQuoteColor, #4a9eff) 45%, transparent);
  font-weight: 600;
}

#stqm-settings-root .stqm-theme-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  flex-shrink: 0;
  border: 1px solid rgba(128, 128, 128, 0.45);
  box-sizing: border-box;
}

@media (max-width: 640px) {
  .stqm-modal-overlay {
    padding: calc(8px + env(safe-area-inset-top, 0px)) 8px calc(8px + env(safe-area-inset-bottom, 0px));
  }
  .stqm-editor-panel {
    height: 92dvh;
    max-width: 100%;
  }
}
`;

// === Runtime Theme Engine (Smart Anti-Black Auto Resolution + Built-in Presets) ===

const STQM_THEME_VAR_NAMES = [
  '--stqm-bg',
  '--stqm-panel-bg',
  '--stqm-fg',
  '--stqm-border',
  '--stqm-accent',
  '--stqm-input-bg',
  '--stqm-shadow',
];

function parseColorToRgba(cssColor) {
  if (!cssColor || typeof cssColor !== 'string') return null;
  const trimmed = cssColor.trim();
  if (!trimmed || trimmed === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };

  // Fast path for standard rgb() / rgba()
  const fast = trimmed.match(/^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i);
  if (fast) {
    let a = 1;
    if (fast[4] !== undefined) {
      a = fast[4].endsWith('%') ? parseFloat(fast[4]) / 100 : parseFloat(fast[4]);
    }
    return { r: parseFloat(fast[1]), g: parseFloat(fast[2]), b: parseFloat(fast[3]), a: Number.isNaN(a) ? 1 : a };
  }

  // Fallback: resolve arbitrary CSS color (hex, hsl, var(), color-mix) via detached hidden probe
  let probe = null;
  try {
    probe = doc.createElement('span');
    probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;width:0;height:0;';
    probe.style.color = trimmed;
    doc.body.appendChild(probe);
    const computed = host.getComputedStyle(probe).color;
    probe.remove();
    probe = null;
    if (!computed) return null;
    const m = computed.match(/^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/i);
    if (!m) return null;
    return {
      r: parseFloat(m[1]),
      g: parseFloat(m[2]),
      b: parseFloat(m[3]),
      a: m[4] !== undefined ? parseFloat(m[4]) : 1,
    };
  } catch {
    if (probe) probe.remove();
    return null;
  }
}

function colorLuminance(rgba) {
  if (!rgba) return 0.5;
  return (0.299 * rgba.r + 0.587 * rgba.g + 0.114 * rgba.b) / 255;
}

function resolveAutoThemeVars() {
  const rootStyle = host.getComputedStyle(doc.documentElement);
  const readVar = (name) => (rootStyle.getPropertyValue(name) || '').trim();

  // 1. Determine foreground text color & light/dark theme polarity
  const rawFg = readVar('--SmartThemeBodyColor');
  const fgRgba = parseColorToRgba(rawFg);
  const hasValidFg = Boolean(fgRgba && fgRgba.a >= 0.4);
  const isLightTheme = hasValidFg ? colorLuminance(fgRgba) < 0.48 : false;

  const fgStr = hasValidFg ? `rgb(${Math.round(fgRgba.r)}, ${Math.round(fgRgba.g)}, ${Math.round(fgRgba.b)})` : (isLightTheme ? '#1f2430' : '#eceef4');

  // 2. Pick the first non-transparent, contrast-safe background color from ST variables
  //    (Prevents transparent rgba(0,0,0,0) used by many ST themes from turning solid black!)
  const candidates = [
    readVar('--SmartThemeChatTintColor'),
    readVar('--SmartThemeBlurTintColor'),
    readVar('--SmartThemeBotMesBlurTintColor'),
    readVar('--SmartThemeUserMesBlurTintColor'),
    doc.body ? host.getComputedStyle(doc.body).backgroundColor : '',
  ];

  let chosenBg = null;
  for (const cand of candidates) {
    if (!cand) continue;
    const rgba = parseColorToRgba(cand);
    if (!rgba || rgba.a < 0.12) continue; // skip transparent / near-transparent
    const bgLuma = colorLuminance(rgba);
    // Reject severe polarity mismatch (e.g., black bg under dark text on a light theme)
    if (isLightTheme && bgLuma < 0.35) continue;
    if (!isLightTheme && bgLuma > 0.72) continue;
    chosenBg = rgba;
    break;
  }

  let bgStr;
  let panelBgStr;
  let inputBgStr;
  if (chosenBg) {
    const r = Math.round(chosenBg.r);
    const g = Math.round(chosenBg.g);
    const b = Math.round(chosenBg.b);
    bgStr = `rgba(${r}, ${g}, ${b}, 0.95)`;
    panelBgStr = `rgba(${r}, ${g}, ${b}, 0.98)`;
    inputBgStr = isLightTheme
      ? `rgba(${Math.max(0, r - 14)}, ${Math.max(0, g - 14)}, ${Math.max(0, b - 14)}, 0.92)`
      : `rgba(${Math.max(0, r - 12)}, ${Math.max(0, g - 12)}, ${Math.max(0, b - 12)}, 0.9)`;
  } else if (isLightTheme) {
    // Safe light fallback when ST theme sets all tint variables to transparent
    bgStr = 'rgba(250, 251, 254, 0.96)';
    panelBgStr = 'rgba(252, 252, 255, 0.98)';
    inputBgStr = 'rgba(238, 241, 247, 0.92)';
  } else {
    // Safe soft-charcoal fallback (never harsh #000)
    bgStr = 'rgba(34, 36, 44, 0.96)';
    panelBgStr = 'rgba(30, 32, 40, 0.98)';
    inputBgStr = 'rgba(18, 20, 26, 0.9)';
  }

  // 3. Border & accent
  const rawBorder = readVar('--SmartThemeBorderColor');
  const borderRgba = parseColorToRgba(rawBorder);
  const borderStr =
    borderRgba && borderRgba.a >= 0.1
      ? `rgba(${Math.round(borderRgba.r)}, ${Math.round(borderRgba.g)}, ${Math.round(borderRgba.b)}, ${Math.min(0.65, Math.max(0.18, borderRgba.a))})`
      : isLightTheme
        ? 'rgba(24, 30, 46, 0.15)'
        : 'rgba(255, 255, 255, 0.16)';

  const rawAccent = readVar('--SmartThemeQuoteColor');
  const accentRgba = parseColorToRgba(rawAccent);
  const accentStr =
    accentRgba && accentRgba.a >= 0.4
      ? `rgb(${Math.round(accentRgba.r)}, ${Math.round(accentRgba.g)}, ${Math.round(accentRgba.b)})`
      : isLightTheme
        ? '#3b82f6'
        : '#5b9eff';

  const shadowStr = isLightTheme
    ? '0 12px 34px rgba(15, 23, 42, 0.16), 0 2px 8px rgba(15, 23, 42, 0.08)'
    : '0 14px 38px rgba(0, 0, 0, 0.42), 0 3px 10px rgba(0, 0, 0, 0.24)';

  return {
    bg: bgStr,
    panelBg: panelBgStr,
    fg: fgStr,
    border: borderStr,
    accent: accentStr,
    inputBg: inputBgStr,
    shadow: shadowStr,
  };
}

function applyMenuTheme(themeId) {
  const id = themeId || store.get().menuTheme || 'auto';
  const preset = MENU_THEME_MAP[id] || MENU_THEME_MAP.auto;
  const vars = preset && preset.vars ? preset.vars : resolveAutoThemeVars();

  const root = doc.documentElement;
  if (!root) return;
  root.style.setProperty('--stqm-bg', vars.bg);
  root.style.setProperty('--stqm-panel-bg', vars.panelBg);
  root.style.setProperty('--stqm-fg', vars.fg);
  root.style.setProperty('--stqm-border', vars.border);
  root.style.setProperty('--stqm-accent', vars.accent);
  root.style.setProperty('--stqm-input-bg', vars.inputBg);
  root.style.setProperty('--stqm-shadow', vars.shadow);
}

function clearMenuThemeVars() {
  const root = doc.documentElement;
  if (!root) return;
  for (const name of STQM_THEME_VAR_NAMES) {
    root.style.removeProperty(name);
  }
}



// ===== MODULE: modals.js =====
// Built-in SmartTheme-adaptive modals (zero native confirm/prompt/alert)
// All overlays stop click/pointer propagation so closing a modal NEVER collapses ST's top-bar Extensions drawer.

function isolateOverlayFromSTDrawer(overlay) {
  if ((store.get().menuTheme || 'auto') === 'auto') {
    applyMenuTheme('auto');
  }
  const stop = (e) => e.stopPropagation();
  overlay.addEventListener('pointerdown', stop);
  overlay.addEventListener('mousedown', stop);
  overlay.addEventListener('touchstart', stop, { passive: true });
  overlay.addEventListener('click', stop);
}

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

    isolateOverlayFromSTDrawer(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) finish(false);
    });
    overlay.querySelector('.stqm-dialog-close').addEventListener('click', () => finish(false));
    overlay.querySelector('.stqm-dialog-cancel').addEventListener('click', () => finish(false));
    overlay.querySelector('.stqm-dialog-ok').addEventListener('click', () => finish(true));

    doc.addEventListener('keydown', onKeyDown, true);
    doc.body.appendChild(overlay);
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

    isolateOverlayFromSTDrawer(overlay);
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

// Unified Icon + Label Customization Dialog (supports optional dual-state icon pair via dualStateLabels)
function openIconLabelDialog({
  title = '自定义图标与文字',
  subtitle = '',
  defaultLabel = '',
  defaultIcon = 'fa-solid fa-bolt',
  defaultAltIcon = '',
  dualStateLabels = null, // e.g. ['隐藏时', '显示时']
  placeholder = '留空则恢复默认文字',
  hideLabelInput = false,
} = {}) {
  return new Promise((resolve) => {
    const overlay = doc.createElement('div');
    overlay.className = 'stqm-modal-overlay';

    const isDual = Array.isArray(dualStateLabels) && dualStateLabels.length === 2;
    let iconA = defaultIcon || 'fa-solid fa-bolt';
    let iconB = defaultAltIcon || iconA;
    if (isDual && iconA.includes('|')) {
      const [a, b] = iconA.split('|').map((s) => s.trim());
      iconA = a || 'fa-solid fa-bolt';
      iconB = b || defaultAltIcon || iconA;
    }
    let activeSlot = 0; // 0 = iconA, 1 = iconB
    const getCurIcon = () => (activeSlot === 1 ? iconB : iconA);

    const gridHtml = ICON_PRESETS.map(
      (ic) => `
        <button type="button" class="stqm-icon-pick-btn ${ic === iconA ? 'is-selected' : ''}" data-ic="${escapeHtml(ic)}" title="${escapeHtml(ic)}">
          <i class="${escapeHtml(ic)}"></i>
        </button>
      `
    ).join('');

    const dualTabsHtml = isDual
      ? `
        <div class="stqm-segmented-tabs stqm-dual-icon-tabs">
          <button type="button" class="stqm-tab-btn is-active" data-slot="0">${escapeHtml(dualStateLabels[0])}图标</button>
          <button type="button" class="stqm-tab-btn" data-slot="1">${escapeHtml(dualStateLabels[1])}图标</button>
        </div>
      `
      : '';

    overlay.innerHTML = `
      <div class="stqm-dialog stqm-icon-dialog" role="dialog" aria-modal="true">
        <div class="stqm-dialog-header">
          <span class="stqm-dialog-title">${escapeHtml(title)}</span>
          <button type="button" class="stqm-icon-btn stqm-dialog-close" aria-label="关闭">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="stqm-dialog-body" style="display:flex;flex-direction:column;gap:12px;">
          ${subtitle ? `<div class="stqm-row-desc">${escapeHtml(subtitle)}</div>` : ''}
          ${
            hideLabelInput
              ? ''
              : `<div style="display:flex;flex-direction:column;gap:5px;">
                   <span class="stqm-row-label">显示文字</span>
                   <input type="text" class="stqm-input stqm-il-label" placeholder="${escapeHtml(placeholder)}" />
                 </div>`
          }
          <div style="display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              ${isDual ? dualTabsHtml : '<span class="stqm-row-label">选择图标</span>'}
              <span class="stqm-il-preview"><i class="${escapeHtml(iconA)}"></i></span>
            </div>
            <div class="stqm-icon-grid">${gridHtml}</div>
            <input type="text" class="stqm-input stqm-il-custom-icon" placeholder="或手动输入 Font Awesome 类名，如 fa-solid fa-star" />
          </div>
        </div>
        <div class="stqm-dialog-footer">
          <button type="button" class="stqm-btn stqm-btn-ghost stqm-dialog-cancel">取消</button>
          <button type="button" class="stqm-btn stqm-btn-primary stqm-dialog-ok">保存</button>
        </div>
      </div>
    `;

    const labelInput = overlay.querySelector('.stqm-il-label');
    const customIconInput = overlay.querySelector('.stqm-il-custom-icon');
    const previewIco = overlay.querySelector('.stqm-il-preview i');
    if (labelInput) labelInput.value = defaultLabel || '';
    customIconInput.value = iconA;

    const refreshIconUI = () => {
      const cur = getCurIcon();
      if (previewIco) previewIco.className = cur;
      customIconInput.value = cur;
      overlay.querySelectorAll('.stqm-icon-pick-btn').forEach((b) => {
        b.classList.toggle('is-selected', b.dataset.ic === cur);
      });
    };

    const setCurIcon = (ic) => {
      const clean = ic.trim() || (activeSlot === 1 ? defaultAltIcon || defaultIcon : defaultIcon) || 'fa-solid fa-bolt';
      if (activeSlot === 1) iconB = clean;
      else iconA = clean;
      if (previewIco) previewIco.className = clean;
      overlay.querySelectorAll('.stqm-icon-pick-btn').forEach((b) => {
        b.classList.toggle('is-selected', b.dataset.ic === clean);
      });
    };

    if (isDual) {
      overlay.querySelectorAll('.stqm-dual-icon-tabs .stqm-tab-btn').forEach((tab) => {
        tab.addEventListener('click', () => {
          activeSlot = Number(tab.dataset.slot) || 0;
          overlay.querySelectorAll('.stqm-dual-icon-tabs .stqm-tab-btn').forEach((t) =>
            t.classList.toggle('is-active', t === tab)
          );
          refreshIconUI();
        });
      });
    }

    overlay.querySelector('.stqm-icon-grid').addEventListener('click', (e) => {
      const btn = e.target.closest('.stqm-icon-pick-btn');
      if (!btn) return;
      customIconInput.value = btn.dataset.ic;
      setCurIcon(btn.dataset.ic);
    });

    customIconInput.addEventListener('input', () => {
      setCurIcon(customIconInput.value);
    });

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

    isolateOverlayFromSTDrawer(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) finish(null);
    });
    overlay.querySelector('.stqm-dialog-close').addEventListener('click', () => finish(null));
    overlay.querySelector('.stqm-dialog-cancel').addEventListener('click', () => finish(null));
    overlay.querySelector('.stqm-dialog-ok').addEventListener('click', () => {
      finish({
        label: labelInput ? labelInput.value.trim() : defaultLabel,
        icon: isDual ? `${iconA}|${iconB}` : iconA,
        primaryIcon: iconA,
      });
    });

    doc.addEventListener('keydown', onKeyDown, true);
    doc.body.appendChild(overlay);
    void overlay.offsetWidth;
    overlay.classList.add('is-open');
    if (labelInput) setTimeout(() => labelInput.focus(), 30);
  });
}


// ===== MODULE: native-menus.js =====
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


// ===== MODULE: strip-tags.js =====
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


// ===== MODULE: actions.js =====
// Action handlers for script-exclusive built-ins, slash commands, recorded click steps, and custom JS snippets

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
    } catch {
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

async function runCustomJs(btn, ctxInfo) {
  const code = String(btn.code || '').trim();
  if (!code) {
    notify('warning', `自定义 JS 按钮「${btn.label}」代码为空`);
    return;
  }
  const { mesId = null, mesEl = null, isUser = false } = ctxInfo || {};
  try {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    const fn = new AsyncFunction('host', 'doc', 'mesId', 'mesEl', 'isUser', 'notify', 'getContext', code);
    await fn(host, doc, mesId, mesEl, isUser, notify, getSTContext);
  } catch (err) {
    console.error('[ST-Menu] Custom JS error:', btn.label, err);
    notify('error', `「${btn.label}」执行出错: ${err?.message || String(err)}`);
  }
}

async function executeBuiltinAction(actionId, ctxInfo) {
  const { mesId, clickedTextSnippet } = ctxInfo || {};
  const stCtx = getSTContext();

  try {
    switch (actionId) {
      case 'fullscreen': {
        const cur = store.get();
        const next = !cur.fullscreenEnabled;
        store.update({ fullscreenEnabled: next });
        applyFullscreenMode(next, cur.fullscreenHideSendForm);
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

      case 'startGen': {
        const sendBtn = doc.getElementById('send_but');
        if (sendBtn) triggerClick(sendBtn);
        else if (stCtx && typeof stCtx.generate === 'function') await stCtx.generate();
        break;
      }

      case 'stopGen': {
        const stopBtn = doc.getElementById('mes_stop');
        if (stopBtn) triggerClick(stopBtn);
        else if (stCtx && typeof stCtx.stopGeneration === 'function') stCtx.stopGeneration();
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

      case 'deleteMessage': {
        if (mesId == null || !stCtx?.chat?.[mesId]) return;
        const confirmed = await openConfirmDialog({
          title: '删除消息',
          message: `确定要永久删除当前第 #${mesId} 楼消息吗？此操作无法撤销。`,
          confirmText: '确认删除',
          cancelText: '取消',
          danger: true,
        });
        if (!confirmed) return;
        if (typeof stCtx.deleteMessage === 'function') {
          await stCtx.deleteMessage(mesId, undefined, false);
        } else {
          await runSlashCommand(`/del ${mesId}`);
        }
        notify('success', `已删除第 #${mesId} 楼消息`);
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
  const { hasMessage, isLatestAi, mesId, mesEl } = ctxInfo;
  const stCtx = getSTContext();
  const curMsg = hasMessage && stCtx?.chat ? stCtx.chat[mesId] : null;
  const isCurrentHidden = Boolean(
    (mesEl && mesEl.getAttribute('is_system') === 'true') ||
      (curMsg && (curMsg.is_system || curMsg.extra?.is_system))
  );
  const isHybrid = state.menuStyle === 'hybrid' || state.menuStyle === 'hybrid-2col' || state.menuStyle === 'ios-sheet';

  const dockEntries = [];
  const listEntries = [];
  const unifiedOrder = getUnifiedMenuOrder(state);
  const mirrorMap = new Map(
    (state.mirroredNativeItems || []).map((m) => [`${m.source}::${m.key}`, m])
  );
  const customMap = new Map(
    (state.customButtons || []).map((c) => [c.id, c])
  );
  const aliases = state.nativeAliases || {};
  const nativeIcons = state.nativeCustomIcons || {};

  // Helper: resolve "StateA|StateB" (supports half-width |, full-width ｜, and /)
  const pickDualLabel = (customStr, isAltState, defaultNormal, defaultAlt) => {
    if (customStr && customStr.trim()) {
      if (/[|｜/]/.test(customStr)) {
        const [a, b] = customStr.split(/[|｜/]/).map((s) => s.trim());
        return isAltState ? (b || a || defaultAlt) : (a || defaultNormal);
      }
      return customStr.trim();
    }
    return isAltState ? defaultAlt : defaultNormal;
  };

  // Helper: resolve "IconA|IconB" dual-state custom icon
  const pickDualIcon = (customStr, isAltState, defaultNormal, defaultAlt) => {
    if (customStr && customStr.trim()) {
      if (customStr.includes('|')) {
        const [a, b] = customStr.split('|').map((s) => s.trim());
        return isAltState ? (b || defaultAlt) : (a || defaultNormal);
      }
      return customStr.trim();
    }
    return isAltState ? defaultAlt : defaultNormal;
  };

  const pushEntry = (tok, entry) => {
    if (isHybrid && isTokenInGrid(state, tok)) {
      dockEntries.push(entry);
    } else {
      listEntries.push(entry);
    }
  };

  for (const tok of unifiedOrder) {
    if (tok.startsWith('builtin:')) {
      const id = tok.slice(8);
      const meta = BUILTIN_MAP[id];
      if (!meta) continue;
      if (meta.scope === 'message' && !hasMessage) continue;
      if (meta.scope === 'latestAi' && !isLatestAi) continue;

      const customLbl = state.customLabels && state.customLabels[id];
      const customIco = state.customIcons && state.customIcons[id];

      let displayLabel = customLbl || meta.shortLabel || meta.label;
      let displayIcon = customIco || meta.icon;
      let tooltip = meta.label;

      if (id === 'fullscreen') {
        const fs = state.fullscreenEnabled;
        displayLabel = pickDualLabel(customLbl, fs, '全屏', '退出');
        tooltip = fs ? '退出全屏' : '全屏模式';
        displayIcon = pickDualIcon(customIco, fs, 'fa-solid fa-expand', 'fa-solid fa-compress');
      }

      pushEntry(tok, {
        id: tok,
        label: displayLabel,
        shortLabel: displayLabel,
        tooltip,
        icon: displayIcon,
        isDanger: !!meta.isDanger,
        onClick: () => executeBuiltinAction(id, ctxInfo),
      });
    } else if (tok.startsWith('native:')) {
      const aliasKey = tok.slice(7);
      const mItem = mirrorMap.get(aliasKey);
      if (!mItem) continue;
      if (mItem.source === 'mesbar' && !hasMessage) continue;

      let displayLabel = aliases[aliasKey] || mItem.label;
      let displayIcon = nativeIcons[aliasKey] || mItem.icon || 'fa-solid fa-puzzle-piece';
      let tooltip = displayLabel;

      if (mItem.key === 'smart:toggle_hide' || mItem.key === 'sel:.mes_hide' || mItem.key === 'sel:.mes_unhide') {
        displayLabel = pickDualLabel(aliases[aliasKey], isCurrentHidden, '隐藏', '显示');
        tooltip = isCurrentHidden ? '显示消息' : '隐藏消息';
        displayIcon = pickDualIcon(nativeIcons[aliasKey], isCurrentHidden, 'fa-regular fa-eye-slash', 'fa-regular fa-eye');
      }

      pushEntry(tok, {
        id: tok,
        label: displayLabel,
        shortLabel: displayLabel,
        tooltip,
        icon: displayIcon,
        isDanger: Boolean(mItem.isDanger || mItem.selector === '.mes_del'),
        onClick: () => triggerMirroredNativeItem(mItem, ctxInfo),
      });
    } else if (tok.startsWith('custom:')) {
      const cid = tok.slice(7);
      const cBtn = customMap.get(cid);
      if (!cBtn) continue;
      if (cBtn.scope === 'message' && !hasMessage) continue;

      pushEntry(tok, {
        id: tok,
        label: cBtn.label,
        shortLabel: cBtn.label,
        tooltip: cBtn.label,
        icon: cBtn.icon || (cBtn.type === 'js' ? 'fa-solid fa-code' : 'fa-solid fa-bolt'),
        isDanger: false,
        onClick: () => {
          if (cBtn.type === 'slash') runSlashCommand(cBtn.command);
          else if (cBtn.type === 'js') runCustomJs(cBtn, ctxInfo);
          else runRecordedSteps(cBtn);
        },
      });
    }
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

  if ((state.menuTheme || 'auto') === 'auto') {
    applyMenuTheme('auto');
  }
  const { menu, backdrop } = ensureMenuElements();
  const isIconOnly = Boolean(state.iconOnly);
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
        if (store.get().hapticFeedback && host.navigator && typeof host.navigator.vibrate === 'function') {
          try { host.navigator.vibrate(15); } catch {}
        }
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


// ===== MODULE: settings-general.js =====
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


// ===== MODULE: settings-items.js =====
// Settings Tab 2: Unified Menu Items Manager + Built-in Catalog Picker + Shared Appearance Editor

// Shared helper to edit icon & label for a native mirrored item (used by both Items and Native tabs)
async function editNativeItemAppearance({ source, key, rawLabel, defaultIcon }) {
  const cur = store.get();
  const aliasKey = `${source}::${key}`;
  const isDualHide = key === 'smart:toggle_hide';
  const res = await openIconLabelDialog({
    title: '自定义图标与文字',
    subtitle: isDualHide
      ? '动态双态项：文字可用 | 或 / 分隔（如：隐藏/显示），下方可分别选择隐藏和显示时的图标'
      : `原项：${rawLabel}（文字留空恢复默认）`,
    defaultLabel: (cur.nativeAliases && cur.nativeAliases[aliasKey]) || '',
    defaultIcon: (cur.nativeCustomIcons && cur.nativeCustomIcons[aliasKey]) || defaultIcon || 'fa-solid fa-puzzle-piece',
    defaultAltIcon: isDualHide ? 'fa-regular fa-eye' : '',
    dualStateLabels: isDualHide ? ['隐藏', '显示'] : null,
    placeholder: isDualHide ? '例如：隐藏/显示（留空默认）' : '输入简短名称',
  });
  if (!res) return null;

  const latest = store.get();
  const nextAliases = { ...(latest.nativeAliases || {}) };
  const nextIcons = { ...(latest.nativeCustomIcons || {}) };
  if (res.label) nextAliases[aliasKey] = res.label;
  else delete nextAliases[aliasKey];

  const isDefaultDualHide = isDualHide && res.icon === 'fa-regular fa-eye-slash|fa-regular fa-eye';
  if (res.icon && res.icon !== defaultIcon && !isDefaultDualHide) nextIcons[aliasKey] = res.icon;
  else delete nextIcons[aliasKey];

  store.update({ nativeAliases: nextAliases, nativeCustomIcons: nextIcons });
  return {
    displayLabel: res.label || translateNativeLabel(rawLabel),
    primaryIcon: res.primaryIcon || res.icon || defaultIcon || 'fa-solid fa-puzzle-piece',
  };
}

function openBuiltinCatalogModal(onChanged) {
  const existingModal = doc.getElementById('stqm-catalog-overlay');
  if (existingModal) existingModal.remove();

  const overlay = doc.createElement('div');
  overlay.id = 'stqm-catalog-overlay';
  overlay.className = 'stqm-modal-overlay';

  const cats = ['quick', 'tools'];
  const activeSet = new Set(store.get().activeBuiltinIds || []);
  const groupsHtml = cats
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
      <div class="stqm-cat-body">${groupsHtml}</div>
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

  isolateOverlayFromSTDrawer(overlay);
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

function renderSettingsItemsTab(contentEl, onRerender) {
  const s = store.get();
  const unified = getUnifiedMenuOrder(s);

  contentEl.innerHTML = `
    <div class="stqm-card stqm-card-tight">
      <div class="stqm-custom-add-bar">
        <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-primary stqm-act-open-catalog" style="flex:1;">
          <i class="fa-solid fa-plus"></i> 添加内置功能
        </button>
        ${
          unified.length
            ? `<button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-items-clear">清空菜单</button>`
            : ''
        }
      </div>
      <div class="stqm-row-desc">
        所有已加入长按菜单的项目（内置 / 原生精简 / 自定义）都在这里统一排布、设为宫格和自定义图标文字。
      </div>
      <div class="stqm-item-list"></div>
    </div>
  `;

  const listEl = contentEl.querySelector('.stqm-item-list');

  function resolveTokenDisplay(cur, tok) {
    if (tok.startsWith('builtin:')) {
      const id = tok.slice(8);
      const meta = BUILTIN_MAP[id];
      if (!meta) return null;
      const customLbl = cur.customLabels && cur.customLabels[id];
      const rawIco = (cur.customIcons && cur.customIcons[id]) || meta.icon;
      return {
        name: customLbl ? `${customLbl} (${meta.shortLabel || meta.label})` : meta.label,
        rawLabel: meta.label,
        icon: rawIco.includes('|') ? rawIco.split('|')[0].trim() : rawIco,
        badge: '内置',
      };
    }
    if (tok.startsWith('native:')) {
      const aliasKey = tok.slice(7);
      const m = (cur.mirroredNativeItems || []).find((x) => `${x.source}::${x.key}` === aliasKey);
      if (!m) return null;
      const badge = m.source === 'mesbar' ? '消息栏' : m.source === 'hamburger' ? '汉堡' : '魔法棒';
      const displayName = (cur.nativeAliases && cur.nativeAliases[aliasKey]) || m.label;
      const rawIco = (cur.nativeCustomIcons && cur.nativeCustomIcons[aliasKey]) || m.icon || 'fa-solid fa-puzzle-piece';
      return {
        name: displayName,
        rawLabel: m.label,
        icon: rawIco.includes('|') ? rawIco.split('|')[0].trim() : rawIco,
        badge,
      };
    }
    if (tok.startsWith('custom:')) {
      const cid = tok.slice(7);
      const c = (cur.customButtons || []).find((x) => x.id === cid);
      if (!c) return null;
      return {
        name: c.label,
        rawLabel: c.label,
        icon: c.icon || (c.type === 'js' ? 'fa-solid fa-code' : 'fa-solid fa-bolt'),
        badge: '自定义',
      };
    }
    return null;
  }

  function populateItemRows() {
    const cur = store.get();
    const tokens = getUnifiedMenuOrder(cur);

    if (!tokens.length) {
      listEl.innerHTML =
        '<div class="stqm-empty-hint">菜单当前为空。<br/>点击上方「添加内置功能」，或在「原生精简 / 自定义」中按需添加。</div>';
      return;
    }

    listEl.innerHTML = tokens
      .map((tok, idx) => {
        const info = resolveTokenDisplay(cur, tok);
        if (!info) return '';
        const inDock = isTokenInGrid(cur, tok);
        return `
          <div class="stqm-item-row" data-tok="${escapeHtml(tok)}">
            <div class="stqm-item-main">
              <i class="${escapeHtml(info.icon)} stqm-item-ico"></i>
              <span class="stqm-item-name" title="${escapeHtml(info.rawLabel)}">${escapeHtml(info.name)}</span>
              <span class="stqm-mini-tag">${info.badge}</span>
            </div>
            <div class="stqm-item-ctrls">
              <button type="button" class="stqm-icon-btn stqm-item-rename" title="自定义图标与文字">
                <i class="fa-solid fa-pen"></i>
              </button>
              <button type="button" class="stqm-chip-btn stqm-item-dock ${inDock ? 'is-active' : ''}" title="置顶到高频宫格区">宫格</button>
              <button type="button" class="stqm-icon-btn stqm-item-up" title="上移" ${idx === 0 ? 'disabled' : ''}><i class="fa-solid fa-chevron-up"></i></button>
              <button type="button" class="stqm-icon-btn stqm-item-down" title="下移" ${idx === tokens.length - 1 ? 'disabled' : ''}><i class="fa-solid fa-chevron-down"></i></button>
              <button type="button" class="stqm-icon-btn is-danger stqm-item-remove" title="从长按菜单移出"><i class="fa-solid fa-xmark"></i></button>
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
      if (typeof onRerender === 'function') onRerender();
    });
  });

  const clearBtn = contentEl.querySelector('.stqm-items-clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', async () => {
      const ok = await openConfirmDialog({
        title: '清空长按菜单',
        message: '将移除所有已加入长按菜单的内置项和原生镜像项（自定义按钮会保留在「自定义」页，不会删除原生隐藏规则）。确定继续？',
        confirmText: '清空',
        cancelText: '取消',
        danger: true,
      });
      if (!ok) return;
      store.update({ activeBuiltinIds: [], mirroredNativeItems: [], menuOrder: [] });
      if (typeof onRerender === 'function') onRerender();
      notify('info', '已清空长按菜单');
    });
  }

  listEl.addEventListener('click', async (e) => {
    const row = e.target.closest('.stqm-item-row');
    if (!row) return;
    const tok = row.dataset.tok;
    const cur = store.get();

    if (e.target.closest('.stqm-item-remove')) {
      if (tok.startsWith('builtin:')) {
        const id = tok.slice(8);
        store.update({
          activeBuiltinIds: (cur.activeBuiltinIds || []).filter((x) => x !== id),
          menuOrder: getUnifiedMenuOrder(cur).filter((x) => x !== tok),
        });
      } else if (tok.startsWith('native:')) {
        const aliasKey = tok.slice(7);
        store.update({
          mirroredNativeItems: (cur.mirroredNativeItems || []).filter((m) => `${m.source}::${m.key}` !== aliasKey),
          menuOrder: getUnifiedMenuOrder(cur).filter((x) => x !== tok),
        });
      } else if (tok.startsWith('custom:')) {
        const cid = tok.slice(7);
        const target = (cur.customButtons || []).find((c) => c.id === cid);
        const ok = await openConfirmDialog({
          title: '删除自定义按钮',
          message: `确定要删除自定义按钮「${target ? target.label : cid}」吗？`,
          confirmText: '删除',
          cancelText: '取消',
          danger: true,
        });
        if (!ok) return;
        store.update({
          customButtons: (cur.customButtons || []).filter((c) => c.id !== cid),
          menuOrder: getUnifiedMenuOrder(cur).filter((x) => x !== tok),
        });
      }
      row.remove();
      if (!getUnifiedMenuOrder(store.get()).length) {
        if (typeof onRerender === 'function') onRerender();
      } else {
        syncReorderDisabledState();
      }
      return;
    }

    if (e.target.closest('.stqm-item-rename')) {
      if (tok.startsWith('builtin:')) {
        const id = tok.slice(8);
        const meta = BUILTIN_MAP[id];
        const isDual = id === 'fullscreen';
        const res = await openIconLabelDialog({
          title: '自定义图标与文字',
          subtitle: isDual
            ? '动态双态项：文字可用 | 或 / 分隔（如：全屏/退出），下方可分别选择两个状态的图标'
            : `原功能：${meta.label}（默认：${meta.shortLabel || meta.label}，文字留空恢复默认）`,
          defaultLabel: (cur.customLabels && cur.customLabels[id]) || '',
          defaultIcon: (cur.customIcons && cur.customIcons[id]) || meta.icon,
          defaultAltIcon: isDual ? 'fa-solid fa-compress' : '',
          dualStateLabels: isDual ? ['全屏', '退出'] : null,
          placeholder: isDual ? '例如：全屏/退出（留空默认）' : '输入自定义文字',
        });
        if (!res) return;
        const latest = store.get();
        const nextLabels = { ...(latest.customLabels || {}) };
        const nextIcons = { ...(latest.customIcons || {}) };
        if (res.label) nextLabels[id] = res.label;
        else delete nextLabels[id];
        const isDefaultDual = isDual && res.icon === 'fa-solid fa-expand|fa-solid fa-compress';
        if (res.icon && res.icon !== meta.icon && !isDefaultDual) nextIcons[id] = res.icon;
        else delete nextIcons[id];
        store.update({ customLabels: nextLabels, customIcons: nextIcons });
      } else if (tok.startsWith('native:')) {
        const aliasKey = tok.slice(7);
        const m = (cur.mirroredNativeItems || []).find((x) => `${x.source}::${x.key}` === aliasKey);
        if (!m) return;
        const res = await editNativeItemAppearance({
          source: m.source,
          key: m.key,
          rawLabel: m.label,
          defaultIcon: m.icon,
        });
        if (!res) return;
      } else if (tok.startsWith('custom:')) {
        const cid = tok.slice(7);
        const c = (cur.customButtons || []).find((x) => x.id === cid);
        if (!c) return;
        const res = await openIconLabelDialog({
          title: '自定义图标与名称',
          defaultLabel: c.label,
          defaultIcon: c.icon || 'fa-solid fa-bolt',
          placeholder: '按钮名称',
        });
        if (!res) return;
        const latest = store.get();
        store.update({
          customButtons: (latest.customButtons || []).map((x) =>
            x.id === cid ? { ...x, label: res.label || c.label, icon: res.icon || c.icon } : x
          ),
        });
      }

      const updatedInfo = resolveTokenDisplay(store.get(), tok);
      if (updatedInfo) {
        const nameEl = row.querySelector('.stqm-item-name');
        const icoEl = row.querySelector('.stqm-item-ico');
        if (nameEl) nameEl.textContent = updatedInfo.name;
        if (icoEl) icoEl.className = `${updatedInfo.icon} stqm-item-ico`;
      }
      return;
    }

    const dockBtn = e.target.closest('.stqm-item-dock');
    if (dockBtn) {
      const nextVal = !isTokenInGrid(cur, tok);
      const nextGrid = { ...(cur.gridItems || {}), [tok]: nextVal };
      if (tok.startsWith('builtin:')) delete nextGrid[tok.slice(8)];
      store.update({ gridItems: nextGrid });
      dockBtn.classList.toggle('is-active', nextVal);
      return;
    }

    if (e.target.closest('.stqm-item-up')) {
      const order = getUnifiedMenuOrder(cur);
      const idx = order.indexOf(tok);
      if (idx > 0) {
        [order[idx - 1], order[idx]] = [order[idx], order[idx - 1]];
        store.update({ menuOrder: order });
        const prevRow = row.previousElementSibling;
        if (prevRow) listEl.insertBefore(row, prevRow);
        syncReorderDisabledState();
      }
      return;
    }

    if (e.target.closest('.stqm-item-down')) {
      const order = getUnifiedMenuOrder(cur);
      const idx = order.indexOf(tok);
      if (idx >= 0 && idx < order.length - 1) {
        [order[idx + 1], order[idx]] = [order[idx], order[idx + 1]];
        store.update({ menuOrder: order });
        const nextRow = row.nextElementSibling;
        if (nextRow) listEl.insertBefore(nextRow, row);
        syncReorderDisabledState();
      }
    }
  });

  populateItemRows();
}


// ===== MODULE: settings-native.js =====
// Settings Tab 3: Native Message Bar, Hamburger & Wand Customizer (in-place toggles, zero scroll jump)

function renderSettingsNativeTab(contentEl, onRerender) {
  const s = store.get();
  const { hamburger, wand, mesbar, qr } = scanNativeMenus();
  const mirroredSet = new Set((s.mirroredNativeItems || []).map((m) => `${m.source}::${m.key}`));

  const getHiddenMap = (curState, source) => {
    if (source === 'hamburger') return curState.hiddenHamburger || {};
    if (source === 'wand') return curState.hiddenWand || {};
    if (source === 'qr') return curState.hiddenQr || {};
    return curState.hiddenMesbar || {};
  };

  const getStoreMapKey = (source) => {
    if (source === 'hamburger') return 'hiddenHamburger';
    if (source === 'wand') return 'hiddenWand';
    if (source === 'qr') return 'hiddenQr';
    return 'hiddenMesbar';
  };

  const getListBySource = (source) => {
    if (source === 'hamburger') return hamburger;
    if (source === 'wand') return wand;
    if (source === 'qr') return qr;
    return mesbar;
  };

  const buildGroupHtml = (title, icon, source, items) => {
    const hiddenMap = getHiddenMap(s, source);
    const hiddenCount = items.filter((it) => hiddenMap[it.key]).length;
    // 默认折叠，只有显式记成 false 才展开
    const collapsed = (s.nativeGroupCollapsed || {})[source] !== false;
    const rows = items.length
      ? items
          .map((it) => {
            const showInNative = !hiddenMap[it.key];
            const inContext = mirroredSet.has(`${source}::${it.key}`);
            const primaryIco = it.icon && it.icon.includes('|') ? it.icon.split('|')[0].trim() : it.icon;
            return `
              <div class="stqm-native-row" data-source="${source}" data-key="${escapeHtml(it.key)}" data-label="${escapeHtml(it.label)}" data-raw="${escapeHtml(it.rawLabel)}" data-icon="${escapeHtml(primaryIco)}" data-selector="${escapeHtml(it.selector || '')}" data-danger="${it.isDanger ? '1' : ''}">
                <div class="stqm-native-label" title="${escapeHtml(it.rawLabel)}">
                  <i class="${escapeHtml(primaryIco)}"></i>
                  <span class="stqm-nat-text">${escapeHtml(it.label)}</span>
                </div>
                <div class="stqm-native-toggles">
                  <button type="button" class="stqm-icon-btn stqm-nat-rename" title="自定义图标与文字">
                    <i class="fa-solid fa-pen"></i>
                  </button>
                  <button type="button" class="stqm-chip-btn stqm-nat-vis ${showInNative ? 'is-active' : ''}" title="是否在原生界面中显示">
                    ${showInNative ? '显示' : '已隐藏'}
                  </button>
                  <button type="button" class="stqm-chip-btn stqm-nat-mirror ${inContext ? 'is-active' : ''}" title="同步到长按菜单（与原生显隐互不影响）">
                    ${inContext ? '在长按中' : '+长按'}
                  </button>
                </div>
              </div>
            `;
          })
          .join('')
      : `<div class="stqm-empty-hint">${source === 'mesbar' ? '当前聊天暂无消息，发送或打开对话后点右上角重扫' : (source === 'qr' ? '未检测到 QR 按钮，请确认 QR 栏已开启后点右上角重扫' : '未检测到条目')}</div>`;

    return `
      <div class="stqm-card stqm-card-tight${collapsed ? ' is-collapsed' : ''}" data-native-group="${source}">
        <div class="stqm-group-title">
          <span class="stqm-group-heading">
            <i class="fa-solid fa-chevron-down stqm-group-chevron"></i>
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
      <button type="button" class="stqm-icon-btn stqm-nat-rescan" title="重新扫描所有原生菜单">
        <i class="fa-solid fa-arrows-rotate"></i>
      </button>
    </div>
    ${buildGroupHtml('消息更多操作栏', 'fa-solid fa-ellipsis', 'mesbar', mesbar)}
    ${buildGroupHtml('汉堡菜单', 'fa-solid fa-bars', 'hamburger', hamburger)}
    ${buildGroupHtml('魔法棒菜单', 'fa-solid fa-wand-magic-sparkles', 'wand', wand)}
    ${buildGroupHtml('QR 快捷按钮', 'fa-solid fa-bolt', 'qr', qr)}
  `;

  function updateGroupStat(source) {
    const groupEl = contentEl.querySelector(`[data-native-group="${source}"]`);
    if (!groupEl) return;
    const cur = store.get();
    const hiddenMap = getHiddenMap(cur, source);
    const list = getListBySource(source);
    const hiddenCount = list.filter((it) => hiddenMap[it.key]).length;
    const statEl = groupEl.querySelector('.stqm-group-stat');
    if (statEl) statEl.textContent = `${list.length}项 · 隐藏${hiddenCount}`;
  }

  contentEl.querySelector('.stqm-nat-rescan').addEventListener('click', () => {
    applyNativeMenuFilters();
    if (typeof onRerender === 'function') onRerender();
    notify('info', '已重新扫描消息栏、汉堡、魔法棒与 QR 栏');
  });

  // 分组折叠：点标题栏切换，状态写入 store（下次打开保持）
  contentEl.querySelectorAll('[data-native-group]').forEach((card) => {
    const source = card.dataset.nativeGroup;
    const head = card.querySelector('.stqm-group-title');
    if (!head) return;
    head.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const collapsed = card.classList.toggle('is-collapsed');
      const map = { ...(store.get().nativeGroupCollapsed || {}), [source]: collapsed };
      store.update({ nativeGroupCollapsed: map });
    });
  });

  contentEl.querySelectorAll('button[data-bulk]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [source, action] = btn.dataset.bulk.split(':');
      const list = getListBySource(source);
      const nextHidden = {};
      if (action === 'hideAll') {
        list.forEach((it) => { nextHidden[it.key] = true; });
      }
      store.update({ [getStoreMapKey(source)]: nextHidden });
      applyNativeMenuFilters();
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
    const selector = row.dataset.selector || '';
    const isDanger = row.dataset.danger === '1';

    const visBtn = row.querySelector('.stqm-nat-vis');
    visBtn.addEventListener('click', () => {
      const cur = store.get();
      const mapKey = getStoreMapKey(source);
      const nextMap = { ...(cur[mapKey] || {}) };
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
    mirrorBtn.addEventListener('click', () => {
      const cur = store.get();
      const list = (cur.mirroredNativeItems || []).slice();
      const idx = list.findIndex((m) => m.source === source && m.key === key);
      const nowIn = idx < 0;
      const latestLabel = row.dataset.label || label;
      if (nowIn) {
        list.push({ source, key, label: latestLabel, icon, selector, isDanger });
      } else {
        list.splice(idx, 1);
      }
      store.update({ mirroredNativeItems: list });
      mirrorBtn.classList.toggle('is-active', nowIn);
      mirrorBtn.textContent = nowIn ? '在长按中' : '+长按';
    });

    row.querySelector('.stqm-nat-rename').addEventListener('click', async () => {
      const res = await editNativeItemAppearance({
        source,
        key,
        rawLabel: row.dataset.raw || label,
        defaultIcon: icon,
      });
      if (!res) return;
      row.dataset.label = res.displayLabel;
      row.dataset.icon = res.primaryIcon;
      const textEl = row.querySelector('.stqm-nat-text');
      const icoEl = row.querySelector('.stqm-native-label i');
      if (textEl) textEl.textContent = res.displayLabel;
      if (icoEl) icoEl.className = res.primaryIcon;
    });
  });
}


// ===== MODULE: settings-custom.js =====
// Settings Tab 4: Custom Buttons (JS code snippets, Click Recorder, Slash Commands)

function openCustomJsModal(existingBtn, onSaved) {
  const old = doc.getElementById('stqm-js-modal-overlay');
  if (old) old.remove();

  const isEdit = Boolean(existingBtn);
  const overlay = doc.createElement('div');
  overlay.id = 'stqm-js-modal-overlay';
  overlay.className = 'stqm-modal-overlay';
  overlay.innerHTML = `
    <div class="stqm-panel stqm-catalog-panel" role="dialog" aria-modal="true">
      <div class="stqm-panel-header">
        <div class="stqm-panel-title">
          <i class="fa-solid fa-code"></i>
          <span>${isEdit ? '编辑 JS 快捷按钮' : '添加自定义 JS 按钮'}</span>
        </div>
        <button type="button" class="stqm-icon-btn stqm-js-close" aria-label="关闭">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <div class="stqm-cat-body" style="gap:10px;">
        <div class="stqm-field-row">
          <span class="stqm-row-label">按钮名称</span>
          <input type="text" class="stqm-input stqm-js-name" style="max-width:220px;" placeholder="例如：API / 生图" />
        </div>
        <div class="stqm-field-row">
          <span class="stqm-row-label">显示范围</span>
          <select class="stqm-select stqm-select-compact stqm-js-scope">
            <option value="global">全局可用（空白处也显示）</option>
            <option value="message">仅长按某条消息时显示</option>
          </select>
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;">
          <span class="stqm-row-desc">可用变量：<code>host</code>、<code>doc</code>、<code>mesId</code>、<code>mesEl</code>、<code>isUser</code>、<code>notify</code>、<code>getContext()</code></span>
          <textarea class="stqm-textarea stqm-js-code" rows="8" placeholder="在此粘贴 JS 代码..."></textarea>
        </div>
      </div>
      <div class="stqm-panel-footer" style="justify-content:flex-end;">
        <button type="button" class="stqm-btn stqm-btn-ghost stqm-js-cancel">取消</button>
        <button type="button" class="stqm-btn stqm-btn-primary stqm-js-save">保存</button>
      </div>
    </div>
  `;

  const nameInp = overlay.querySelector('.stqm-js-name');
  const scopeSel = overlay.querySelector('.stqm-js-scope');
  const codeTa = overlay.querySelector('.stqm-js-code');
  if (existingBtn) {
    nameInp.value = existingBtn.label || '';
    scopeSel.value = existingBtn.scope || 'global';
    codeTa.value = existingBtn.code || '';
  }

  const close = () => {
    doc.removeEventListener('keydown', onKey, true);
    overlay.classList.remove('is-open');
    setTimeout(() => overlay.remove(), 140);
  };
  const onKey = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      close();
    }
  };

  overlay.querySelector('.stqm-js-save').addEventListener('click', () => {
    const label = nameInp.value.trim();
    const code = codeTa.value.trim();
    if (!label) { notify('warning', '请填写按钮名称'); return; }
    if (!code) { notify('warning', '请粘贴 JS 代码'); return; }

    const cur = store.get();
    if (isEdit) {
      const next = cur.customButtons.map((b) =>
        b.id === existingBtn.id ? { ...b, label, scope: scopeSel.value, code } : b
      );
      store.update({ customButtons: next });
    } else {
      store.update({
        customButtons: [
          ...cur.customButtons,
          {
            id: 'custom_' + Date.now().toString(36),
            label,
            icon: 'fa-solid fa-code',
            type: 'js',
            scope: scopeSel.value,
            code,
          },
        ],
      });
    }
    close();
    notify('success', isEdit ? `已更新「${label}」` : `已添加 JS 按钮「${label}」`);
    if (typeof onSaved === 'function') onSaved();
  });

  isolateOverlayFromSTDrawer(overlay);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  overlay.querySelector('.stqm-js-close').addEventListener('click', close);
  overlay.querySelector('.stqm-js-cancel').addEventListener('click', close);
  doc.addEventListener('keydown', onKey, true);

  doc.body.appendChild(overlay);
  void overlay.offsetWidth;
  overlay.classList.add('is-open');
  setTimeout(() => nameInp.focus(), 30);
}

function renderSettingsCustomTab(contentEl, onRerender) {
  const s = store.get();
  const btns = s.customButtons || [];

  const listHtml = btns.length
    ? btns
        .map((b) => {
          const typeTag =
            b.type === 'js'
              ? b.scope === 'message'
                ? 'JS·消息'
                : 'JS·全局'
              : b.type === 'slash'
                ? '斜杠命令'
                : b.onlyLastStep
                  ? '直达末步'
                  : `${(b.steps || []).length}步录制`;
          const detail =
            b.type === 'js'
              ? (b.code || '').replace(/\s+/g, ' ').slice(0, 80)
              : b.type === 'slash'
                ? b.command || ''
                : (b.steps || []).join(' -> ');
          return `
            <div class="stqm-custom-row" data-cid="${escapeHtml(b.id)}">
              <div class="stqm-custom-head">
                <div class="stqm-custom-info">
                  <button type="button" class="stqm-icon-badge" data-cop="icon" title="自定义图标与名称">
                    <i class="${escapeHtml(b.icon || 'fa-solid fa-bolt')}"></i>
                  </button>
                  <div class="stqm-custom-titles">
                    <strong>${escapeHtml(b.label)}</strong>
                    <span class="stqm-mini-tag">${typeTag}</span>
                  </div>
                </div>
                <div class="stqm-custom-ops">
                  <button type="button" class="stqm-icon-btn" data-cop="test" title="测试执行"><i class="fa-solid fa-play"></i></button>
                  <button type="button" class="stqm-icon-btn" data-cop="edit" title="${b.type === 'js' ? '编辑代码' : '改名'}"><i class="fa-solid fa-pen"></i></button>
                  ${
                    b.type === 'steps' && (b.steps || []).length > 1
                      ? `<button type="button" class="stqm-icon-btn" data-cop="toggleMode" title="切换直达末步 / 完整路径"><i class="fa-solid fa-route"></i></button>`
                      : ''
                  }
                  <button type="button" class="stqm-icon-btn is-danger" data-cop="delete" title="删除"><i class="fa-regular fa-trash-can"></i></button>
                </div>
              </div>
              <div class="stqm-custom-detail">
                <code>${escapeHtml(detail)}</code>
              </div>
            </div>
          `;
        })
        .join('')
    : '<div class="stqm-empty-hint">暂无自定义按钮。可粘贴外部扩展联动 JS 代码、录制深层页面按钮，或绑定斜杠命令。</div>';

  contentEl.innerHTML = `
    <div class="stqm-card stqm-card-tight">
      <div class="stqm-custom-add-bar" style="flex-wrap:wrap;">
        <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-primary stqm-act-add-js" style="flex:1;">
          <i class="fa-solid fa-code"></i> 添加 JS 代码
        </button>
        <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-act-record" style="flex:1;">
          <i class="fa-solid fa-record-vinyl"></i> 录制按钮
        </button>
        <button type="button" class="stqm-btn stqm-btn-sm stqm-btn-ghost stqm-act-add-slash" style="flex:1;">
          <i class="fa-solid fa-terminal"></i> 斜杠命令
        </button>
      </div>
      <div class="stqm-row-desc" style="margin-bottom:6px;">
        外部扩展联动推荐使用「添加 JS 代码」；点击按钮左侧图标可自定义图标与名称。
      </div>
      <div class="stqm-custom-list">${listHtml}</div>
    </div>
  `;

  contentEl.querySelector('.stqm-act-add-js').addEventListener('click', () => {
    openCustomJsModal(null, () => {
      if (typeof onRerender === 'function') onRerender();
    });
  });

  contentEl.querySelector('.stqm-act-record').addEventListener('click', () => {
    startClickRecorder(() => {
      if (typeof onRerender === 'function') onRerender();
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
    if (typeof onRerender === 'function') onRerender();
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
      else if (target.type === 'js') await runCustomJs(target, {});
      else await runRecordedSteps(target);
    } else if (op === 'icon') {
      const res = await openIconLabelDialog({
        title: '自定义图标与名称',
        defaultLabel: target.label,
        defaultIcon: target.icon || 'fa-solid fa-bolt',
        placeholder: '按钮名称',
      });
      if (res) {
        const next = cur.customButtons.map((x) =>
          x.id === cid ? { ...x, label: res.label || target.label, icon: res.icon || target.icon } : x
        );
        store.update({ customButtons: next });
        if (typeof onRerender === 'function') onRerender();
      }
    } else if (op === 'edit') {
      if (target.type === 'js') {
        openCustomJsModal(target, () => {
          if (typeof onRerender === 'function') onRerender();
        });
      } else {
        const nextName = await openPromptDialog({
          title: '重命名快捷按钮',
          defaultValue: target.label,
          placeholder: '按钮名称',
        });
        if (nextName && nextName.trim()) {
          const next = cur.customButtons.map((x) => (x.id === cid ? { ...x, label: nextName.trim() } : x));
          store.update({ customButtons: next });
          if (typeof onRerender === 'function') onRerender();
        }
      }
    } else if (op === 'toggleMode') {
      const next = cur.customButtons.map((x) => (x.id === cid ? { ...x, onlyLastStep: !x.onlyLastStep } : x));
      store.update({ customButtons: next });
      if (typeof onRerender === 'function') onRerender();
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
      if (typeof onRerender === 'function') onRerender();
    }
  });
}


// ===== MODULE: settings-panel.js =====
// Settings Panel Shell: mounted ONLY inside SillyTavern's top-bar Extensions drawer (#extensions_settings2 / #extensions_settings)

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

  const tabRenderers = {
    general: renderSettingsGeneralTab,
    items: renderSettingsItemsTab,
    native: renderSettingsNativeTab,
    custom: renderSettingsCustomTab,
  };

  function renderActiveTab() {
    tabButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.tab === activeTab));
    const render = tabRenderers[activeTab];
    if (typeof render === 'function') {
      render(contentEl, renderActiveTab);
    }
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

/**
 * Normalise a context descriptor coming from a companion script (e.g. ST-PageRed's
 * reader header). Everything is optional: a bare message element is enough.
 */
function buildCompanionContext(ctxInfo) {
  const info = ctxInfo || {};
  const mesEl = info.mesEl || null;
  let mesId = Number.isFinite(Number(info.mesId)) && info.mesId !== null ? Number(info.mesId) : null;
  if (mesId == null && mesEl) {
    const parsed = Number(mesEl.getAttribute('mesid'));
    mesId = Number.isFinite(parsed) ? parsed : null;
  }
  const hasMessage = typeof info.hasMessage === 'boolean'
    ? info.hasMessage
    : Boolean(mesEl && mesId != null);
  const isUser = typeof info.isUser === 'boolean'
    ? info.isUser
    : Boolean(mesEl && mesEl.getAttribute('is_user') === 'true');
  const isLatest = typeof info.isLatest === 'boolean'
    ? info.isLatest
    : Boolean(mesEl && mesEl.classList.contains('last_mes'));
  return {
    hasMessage,
    mesId,
    mesEl,
    isLatest,
    isUser,
    isLatestAi: isLatest && !isUser,
    clickedTextSnippet: typeof info.clickedTextSnippet === 'string' ? info.clickedTextSnippet : '',
  };
}

/**
 * Companion API: list every entry the context menu would show for this context.
 * Returns plain descriptors (token + display meta) so other scripts never have to
 * duplicate the scan / alias / icon logic, and never store a stale copy of it.
 */
function listMenuActions(ctxInfo) {
  try {
    const ctx = buildCompanionContext(ctxInfo);
    const { dockEntries, listEntries } = buildContextMenuEntries(ctx);
    return [...dockEntries, ...listEntries].map((entry) => ({
      token: entry.id,
      label: entry.label,
      shortLabel: entry.shortLabel || entry.label,
      tooltip: entry.tooltip || entry.label,
      icon: entry.icon || 'fa-solid fa-circle',
      danger: Boolean(entry.isDanger),
    }));
  } catch (err) {
    console.warn('[ST-Menu] listActions failed:', err);
    return [];
  }
}

/** Companion API: execute one token previously returned by listMenuActions(). */
async function runMenuAction(token, ctxInfo) {
  if (!token) return false;
  try {
    const ctx = buildCompanionContext(ctxInfo);
    const { dockEntries, listEntries } = buildContextMenuEntries(ctx);
    const entry = [...dockEntries, ...listEntries].find((item) => item.id === token);
    if (!entry) {
      notify('warning', '该操作当前不可用');
      return false;
    }
    await entry.onClick();
    return true;
  } catch (err) {
    console.error('[ST-Menu] runAction failed:', token, err);
    notify('error', '操作执行失败: ' + (err?.message || String(err)));
    return false;
  }
}

// === Full button catalog for companion scripts (ST-PageRed reader header) ===
// No merging and no guessing: every detected button from every surface is reported as-is.
function catalogHiddenMap(source, state) {
  if (source === 'hamburger') return state.hiddenHamburger || {};
  if (source === 'wand') return state.hiddenWand || {};
  if (source === 'mesbar') return state.hiddenMesbar || {};
  if (source === 'qr') return state.hiddenQr || {};
  return {};
}

function catalogEntryForNative(source, item, state, mirrored) {
  return {
    id: `native:${source}::${item.key}`,
    source,
    key: item.key,
    label: item.label,
    icon: item.icon || '',
    scope: source === 'mesbar' ? 'message' : 'global',
    hidden: Boolean(catalogHiddenMap(source, state)[item.key]),
    inMenu: mirrored.has(`${source}::${item.key}`),
    stable: item.stable !== false,
    external: Boolean(item.external),
    available: true,
  };
}

/** Companion API: every detected button on every surface, as-is (no merging). */
function listCatalogButtons(ctxInfo) {
  try {
    const state = store.get();
    const mirrored = new Set((state.mirroredNativeItems || []).map((m) => `${m.source}::${m.key}`));
    const { hamburger, wand, mesbar, qr } = scanNativeMenus();
    const out = [];
    for (const it of mesbar) out.push(catalogEntryForNative('mesbar', it, state, mirrored));
    for (const it of hamburger) out.push(catalogEntryForNative('hamburger', it, state, mirrored));
    for (const it of wand) out.push(catalogEntryForNative('wand', it, state, mirrored));
    for (const it of qr) out.push(catalogEntryForNative('qr', it, state, mirrored));

    for (const id of Object.keys(BUILTIN_MAP)) {
      const meta = BUILTIN_MAP[id];
      if (!meta) continue;
      out.push({
        id: `builtin:${id}`,
        source: 'builtin',
        key: id,
        label: meta.shortLabel || meta.label || id,
        icon: meta.icon || 'fa-solid fa-circle',
        scope: meta.scope === 'message' ? 'message' : 'global',
        hidden: false,
        inMenu: (state.activeBuiltinIds || []).includes(id),
        stable: true,
        available: true,
      });
    }
    for (const c of state.customButtons || []) {
      if (!c || !c.id) continue;
      out.push({
        id: `custom:${c.id}`,
        source: 'custom',
        key: c.id,
        label: c.label || '自定义动作',
        icon: c.icon || (c.type === 'js' ? 'fa-solid fa-code' : 'fa-solid fa-bolt'),
        scope: c.scope === 'message' ? 'message' : 'global',
        hidden: false,
        inMenu: true,
        stable: true,
        available: true,
      });
    }
    return out;
  } catch (err) {
    console.warn('[ST-Menu] listButtons failed:', err);
    return [];
  }
}

function parseCatalogId(id) {
  const token = String(id || '');
  if (token.startsWith('builtin:')) return { kind: 'builtin', key: token.slice(8), id: token };
  if (token.startsWith('custom:')) return { kind: 'custom', key: token.slice(7), id: token };
  if (token.startsWith('native:')) {
    const rest = token.slice(7);
    const sep = rest.indexOf('::');
    return {
      kind: 'native',
      source: sep >= 0 ? rest.slice(0, sep) : rest,
      key: sep >= 0 ? rest.slice(sep + 2) : '',
      id: token,
    };
  }
  return { kind: 'unknown', key: '', id: token };
}

function unavailableCatalogEntry(id) {
  return {
    id,
    source: 'unknown',
    key: '',
    label: '',
    icon: '',
    scope: 'global',
    hidden: false,
    inMenu: false,
    stable: true,
    external: false,
    available: false,
  };
}

/** Companion API: resolve only the given ids (cheap, used for header re-render). */
function resolveCatalogButtons(ids, ctxInfo) {
  if (!Array.isArray(ids) || !ids.length) return [];
  const ctx = buildCompanionContext(ctxInfo);
  const state = store.get();
  const mirrored = new Set((state.mirroredNativeItems || []).map((m) => `${m.source}::${m.key}`));
  const parsed = ids.map((raw) => parseCatalogId(raw));

  // 每个来源最多扫描一次（而不是每个 id 扫一遍）
  const scans = {};
  for (const entry of parsed) {
    if (entry.kind !== 'native') continue;
    if (entry.source === 'wand' && !scans.wand) scans.wand = scanWandItems();
    else if (entry.source === 'hamburger' && !scans.hamburger) scans.hamburger = scanHamburgerItems();
    else if (entry.source === 'qr' && !scans.qr) scans.qr = scanQrButtons();
  }

  return parsed.map((entry) => {
    if (entry.kind === 'builtin') {
      const meta = BUILTIN_MAP[entry.key];
      if (!meta) return unavailableCatalogEntry(entry.id);
      return {
        id: entry.id,
        source: 'builtin',
        key: entry.key,
        label: meta.shortLabel || meta.label || entry.key,
        icon: meta.icon || 'fa-solid fa-circle',
        scope: meta.scope === 'message' ? 'message' : 'global',
        hidden: false,
        inMenu: (state.activeBuiltinIds || []).includes(entry.key),
        stable: true,
        external: false,
        available: true,
      };
    }
    if (entry.kind === 'custom') {
      const btn = (state.customButtons || []).find((x) => x.id === entry.key);
      if (!btn) return unavailableCatalogEntry(entry.id);
      return {
        id: entry.id,
        source: 'custom',
        key: entry.key,
        label: btn.label || '自定义动作',
        icon: btn.icon || (btn.type === 'js' ? 'fa-solid fa-code' : 'fa-solid fa-bolt'),
        scope: btn.scope === 'message' ? 'message' : 'global',
        hidden: false,
        inMenu: true,
        stable: true,
        external: false,
        available: true,
      };
    }
    if (entry.kind === 'native') {
      let item = null;
      if (entry.source === 'mesbar') {
        item = findNativeItemByKey('mesbar', entry.key, ctx);
      } else {
        const list = scans[entry.source];
        item = (list && list.find((it) => it.key === entry.key)) || null;
        // 真 QR 即使当前不在栏里（整条 QR 栏被隐藏），也能靠「集名+数字 id」直接解析；
        // 裸按钮只在本次扫描里找，避免找不到时再扫一遍。
        if (!item && entry.source === 'qr' && /^set:/.test(entry.key)) {
          item = findNativeItemByKey('qr', entry.key, ctx);
        }
        if (!item && !list) item = findNativeItemByKey(entry.source, entry.key, ctx);
      }
      if (!item) return unavailableCatalogEntry(entry.id);
      return catalogEntryForNative(entry.source, item, state, mirrored);
    }
    return unavailableCatalogEntry(entry.id);
  });
}

/** Companion API: execute one catalog id. */
async function runCatalogButton(id, ctxInfo) {
  const token = String(id || '');
  if (!token) return false;
  try {
    const ctx = buildCompanionContext(ctxInfo);
    const state = store.get();
    if (token.startsWith('builtin:')) {
      await executeBuiltinAction(token.slice(8), ctx);
      return true;
    }
    if (token.startsWith('custom:')) {
      const key = token.slice(7);
      const btn = (state.customButtons || []).find((x) => x.id === key);
      if (!btn) {
        notify('warning', '该自定义按钮已被删除');
        return false;
      }
      if (btn.type === 'slash') await runSlashCommand(btn.command);
      else if (btn.type === 'js') await runCustomJs(btn, ctx);
      else await runRecordedSteps(btn);
      return true;
    }
    if (token.startsWith('native:')) {
      const rest = token.slice(7);
      const sep = rest.indexOf('::');
      const source = sep >= 0 ? rest.slice(0, sep) : rest;
      const key = sep >= 0 ? rest.slice(sep + 2) : '';
      const item = findNativeItemByKey(source, key, ctx);
      if (!item) {
        notify('warning', '该按钮当前不可用（QR 集或扩展可能已切换）');
        return false;
      }
      const ok = await triggerMirroredNativeItem({ source, key, label: item.label, selector: item.selector }, ctx);
      return ok !== false;
    }
    return false;
  } catch (err) {
    console.error('[ST-Menu] runButton failed:', token, err);
    notify('error', '操作执行失败: ' + (err?.message || String(err)));
    return false;
  }
}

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

  // Inject styles & apply theme
  trackStyle('stqm-main-style', STQM_CSS);
  addCleanup(clearMenuThemeVars);

  // Restore persisted theme & fullscreen mode
  const initState = store.get();
  applyMenuTheme(initState.menuTheme);
  if (initState.fullscreenEnabled) {
    applyFullscreenMode(true, initState.fullscreenHideSendForm);
  }

  // Start subsystems
  setupNativeMenuObservers();
  setupContextMenuListeners();
  mountSettingsDrawer();

  // 任何偏好变化（别名/图标/镜像/自定义按钮）都让 companion 端缓存失效
  store.subscribe(() => bumpCatalogRevision());

  // Hydrate newer preferences from IndexedDB if localStorage was full on previous session
  store.hydrateFromIDB().then((hydrated) => {
    if (!hydrated || lifecycle.disposed) return;
    const latest = store.get();
    applyMenuTheme(latest.menuTheme);
    applyFullscreenMode(latest.fullscreenEnabled, latest.fullscreenHideSendForm);
    applyNativeMenuFilters();
    mountSettingsDrawer();
  });

  // Expose minimal public API for companion scripts (e.g. refactored read plugin)
  host.STQuickMenu = {
    version: BUILD_HASH,
    openEditor: openEnhancedEditor,
    hideMenu: hideContextMenu,
    rescanNativeMenus: applyNativeMenuFilters,
    // Companion integration: one registry, one executor — no duplicated business logic.
    apiVersion: 2,
    getRevision: getCatalogRevision,
    listActions: listMenuActions,
    runAction: runMenuAction,
    // Full catalog of every detected button (floor bar / hamburger / wand / QR + builtin/custom)
    listButtons: listCatalogButtons,
    resolveButtons: resolveCatalogButtons,
    runButton: runCatalogButton,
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
