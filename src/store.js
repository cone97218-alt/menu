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
];

function loadInitialState() {
  const defaults = buildDefaultState();
  try {
    const raw = host.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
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
  } catch (e) {
    console.warn('[ST-Menu] Failed to load prefs:', e);
    return defaults;
  }
}

const store = (() => {
  let state = loadInitialState();
  const listeners = new Set();

  function persistPrefs() {
    const payload = {};
    for (const key of PERSIST_KEYS) {
      payload[key] = state[key];
    }
    try {
      host.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn('[ST-Menu] Failed to persist prefs:', e);
    }
  }

  return {
    get() {
      return state;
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
      for (const fn of listeners) {
        try { fn(state, changedKeys); } catch (e) { console.error('[ST-Menu] Store listener error:', e); }
      }
    },
    reset() {
      state = buildDefaultState();
      persistPrefs();
      for (const fn of listeners) {
        try { fn(state, PERSIST_KEYS); } catch {}
      }
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
})();
