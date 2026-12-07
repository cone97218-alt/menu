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
