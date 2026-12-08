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
