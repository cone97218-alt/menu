const PREFS_DB_NAME = 'st_quick_menu_prefs_db';
const PREFS_STORE_NAME = 'prefs';
const PREFS_RECORD_KEY = 'user_prefs_v1';

function buildDefaultState() {
  const enabledItems = {};
  const gridItems = {};
  for (const item of BUILTIN_ITEMS) {
    enabledItems[item.id] = !!item.defaultEnabled;
    gridItems[item.id] = !!item.defaultGrid;
  }
  return {
    enabled: true,
    longpressDelay: 450,
    allowBlankArea: true,
    menuStyle: 'hybrid', // 'hybrid' (dock + list) | 'hybrid-2col' (dock + 2col) | 'list' | 'double-column'
    menuDirection: 'auto', // 'auto' | 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
    menuTextMode: 'compact', // 'compact' (2~3字精简) | 'full' (完整文字) | 'icon-only' (纯图标不显示文字)
    menuFontSize: 14,
    smartFlipDock: true,
    fullscreenEnabled: false,
    fullscreenHideSendForm: false,
    interceptNativeEdit: false,
    lastEditorMode: 'segmented', // 'segmented' | 'full'
    enabledItems,
    gridItems,
    customLabels: {}, // map of builtin item id -> custom display label
    itemOrder: BUILTIN_ITEMS.map((i) => i.id),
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
  'enabledItems',
  'gridItems',
  'customLabels',
  'itemOrder',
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
      if (key === 'enabledItems' || key === 'gridItems') {
        merged[key] = { ...defaults[key], ...parsed[key] };
      } else if (key === 'hiddenHamburger' || key === 'hiddenWand' || key === 'nativeAliases' || key === 'customLabels') {
        merged[key] = parsed[key] && typeof parsed[key] === 'object' ? { ...parsed[key] } : {};
      } else if (key === 'mirroredNativeItems' || key === 'customButtons') {
        merged[key] = Array.isArray(parsed[key]) ? parsed[key] : [];
      } else if (key === 'itemOrder') {
        const saved = Array.isArray(parsed[key]) ? parsed[key].filter((id) => BUILTIN_MAP[id]) : [];
        for (const item of BUILTIN_ITEMS) {
          if (!saved.includes(item.id)) saved.push(item.id);
        }
        merged[key] = saved;
      } else {
        merged[key] = parsed[key];
      }
    }
  }
  return merged;
}

function loadSyncFromLocalStorage() {
  try {
    const raw = host.localStorage.getItem(STORAGE_KEY);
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
    // Always persist to IndexedDB (large quota, never fails when localStorage is full)
    writePrefsToIDB(payload);
    // Best-effort sync mirror to localStorage for 0ms boot when quota allows
    try {
      host.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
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
