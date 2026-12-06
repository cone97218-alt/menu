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
