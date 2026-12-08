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
    listActions: listMenuActions,
    runAction: runMenuAction,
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
