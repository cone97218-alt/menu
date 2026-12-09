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
