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

  // Expose minimal public API for future companion scripts (e.g., refactored read plugin)
  host.STQuickMenu = {
    version: BUILD_HASH,
    openEditor: openEnhancedEditor,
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
