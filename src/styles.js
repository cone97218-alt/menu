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
  background: rgb(from var(--SmartThemeChatTintColor, #1e1f24) r g b / 0.98);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--SmartThemeQuoteColor, #4a9eff);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
  color: var(--SmartThemeBodyColor, #eaeaea);
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  box-sizing: border-box;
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
