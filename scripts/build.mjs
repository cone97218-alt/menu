import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');
const DIST_DIR = path.join(ROOT, 'dist');

const MODULE_ORDER = [
  'constants.js',
  'host.js',
  'store.js',
  'styles.js',
  'modals.js',
  'native-menus.js',
  'message-manager.js',
  'editor.js',
  'picker.js',
  'actions.js',
  'context-menu.js',
  'settings-panel.js',
  'index.js',
];

fs.mkdirSync(DIST_DIR, { recursive: true });

const parts = MODULE_ORDER.map((file) => {
  const fullPath = path.join(SRC_DIR, file);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing source module: ${file}`);
  }
  const content = fs.readFileSync(fullPath, 'utf8');
  return `// ===== MODULE: ${file} =====\n${content}\n`;
});

const rawCombined = parts.join('\n');
const buildHash = crypto.createHash('sha256').update(rawCombined).digest('hex').slice(0, 10);
const buildTime = new Date().toISOString();

const bundleContent = `/* ST Quick Menu Bundle | Build: ${buildHash} | ${buildTime} */
(function () {
  'use strict';
  const BUILD_HASH = ${JSON.stringify(buildHash)};
  const BUILD_TIME = ${JSON.stringify(buildTime)};
${rawCombined}
})();
`;

const bundlePath = path.join(DIST_DIR, 'st-menu.bundle.js');
fs.writeFileSync(bundlePath, bundleContent, 'utf8');

const versionJson = {
  version: '1.0.0',
  buildHash,
  buildTime,
  bundle: 'dist/st-menu.bundle.js',
};
fs.writeFileSync(path.join(DIST_DIR, 'version.json'), JSON.stringify(versionJson, null, 2) + '\n', 'utf8');

// Fail-fast syntax check
try {
  execFileSync(process.execPath, ['--check', bundlePath], { stdio: 'inherit' });
} catch (err) {
  console.error('[build] Syntax check failed!');
  process.exit(1);
}

// Quality check: ban native browser dialogs and color emojis
const nativeDialogRe = /\b(?:window|host|globalThis)?\.?(?:confirm|prompt|alert)\s*\(/g;
const dialogMatches = bundleContent.match(nativeDialogRe) || [];
if (dialogMatches.length > 0) {
  console.error('[build] Found forbidden native dialog calls:', dialogMatches);
  process.exit(1);
}

const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
if (emojiRe.test(bundleContent)) {
  console.error('[build] Found forbidden color emoji in bundle!');
  process.exit(1);
}

// Generate stale-proof remote hot-reload loader for Tavern Helper (JS-Slash-Runner)
const loaderContent = `/* ST Quick Menu - Remote Hot-Reload Loader (Tavern Helper / JS-Slash-Runner) */
(function () {
  'use strict';
  const REPO = 'cone97218-alt/menu';
  const BRANCH = 'main';
  const BUNDLE_PATH = 'dist/st-menu.bundle.js';
  const VERSION_PATH = 'dist/version.json';
  const CACHE_CODE_KEY = 'st_menu_loader_code_v1';
  const CACHE_HASH_KEY = 'st_menu_loader_hash_v1';
  const RUNTIME_SYM = Symbol.for('st-quick-menu-runtime');
  const LOADER_SYM = Symbol.for('st-quick-menu-loader');

  const host = (window.parent && window.parent !== window) ? window.parent : window;
  let reloadInFlight = false;

  function firstFulfilled(promises) {
    return new Promise((resolve, reject) => {
      let remaining = promises.length;
      if (!remaining) { reject(new Error('Empty promises')); return; }
      const errors = [];
      promises.forEach((p, idx) => {
        Promise.resolve(p).then(resolve, (err) => {
          errors[idx] = err;
          remaining--;
          if (remaining === 0) {
            const msg = errors.map((e) => (e && e.message) || String(e)).slice(0, 2).join(' | ');
            reject(new Error(msg || 'All sources failed'));
          }
        });
      });
    });
  }

  function fetchWithTimeout(url, timeoutMs = 8000) {
    const fetchFn = (typeof host.fetch === 'function' ? host.fetch.bind(host) : fetch.bind(window));
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        reject(new Error('Timeout(' + timeoutMs + 'ms)'));
      }, timeoutMs);

      fetchFn(url, { cache: 'no-store' })
        .then((res) => {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.text();
        })
        .then((text) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve(text);
        })
        .catch((err) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          reject(err);
        });
    });
  }

  async function resolveLatestSha() {
    try {
      const text = await fetchWithTimeout(
        'https://api.github.com/repos/' + REPO + '/commits/' + BRANCH,
        4000
      );
      const data = JSON.parse(text);
      return data && data.sha ? String(data.sha) : null;
    } catch {
      return null;
    }
  }

  async function fetchFileStaleProof(filePath, sha) {
    if (sha) {
      const urls = [
        'https://fastly.jsdelivr.net/gh/' + REPO + '@' + sha + '/' + filePath,
        'https://gcore.jsdelivr.net/gh/' + REPO + '@' + sha + '/' + filePath,
        'https://testingcf.jsdelivr.net/gh/' + REPO + '@' + sha + '/' + filePath,
        'https://cdn.jsdelivr.net/gh/' + REPO + '@' + sha + '/' + filePath,
        'https://raw.githubusercontent.com/' + REPO + '/' + sha + '/' + filePath,
      ];
      return firstFulfilled(urls.map((u) => fetchWithTimeout(u, 9000)));
    }
    // No SHA: try raw quickly first, then race all jsDelivr mirror nodes
    try {
      return await fetchWithTimeout(
        'https://raw.githubusercontent.com/' + REPO + '/' + BRANCH + '/' + filePath + '?t=' + Date.now(),
        4500
      );
    } catch {
      // Fire-and-forget cache purge without blocking
      fetchWithTimeout('https://purge.jsdelivr.net/gh/' + REPO + '@' + BRANCH + '/' + filePath, 3000).catch(() => {});
      const mirrors = [
        'https://fastly.jsdelivr.net/gh/' + REPO + '@' + BRANCH + '/' + filePath + '?t=' + Date.now(),
        'https://gcore.jsdelivr.net/gh/' + REPO + '@' + BRANCH + '/' + filePath + '?t=' + Date.now(),
        'https://testingcf.jsdelivr.net/gh/' + REPO + '@' + BRANCH + '/' + filePath + '?t=' + Date.now(),
        'https://cdn.jsdelivr.net/gh/' + REPO + '@' + BRANCH + '/' + filePath + '?t=' + Date.now(),
      ];
      return firstFulfilled(mirrors.map((u) => fetchWithTimeout(u, 9000)));
    }
  }

  function runBundle(code) {
    if (typeof host[RUNTIME_SYM] === 'function') {
      try { host[RUNTIME_SYM](); } catch (e) { console.warn('[ST-Menu] Old cleanup error:', e); }
    }
    const fn = new Function(code);
    fn();
  }

  async function checkAndReload(options = {}) {
    const { silent = true, force = false } = options;
    if (reloadInFlight) return { status: 'busy' };
    reloadInFlight = true;
    try {
      const cachedHash = host.localStorage.getItem(CACHE_HASH_KEY) || '';
      const sha = await resolveLatestSha();
      const versionRaw = await fetchFileStaleProof(VERSION_PATH, sha);
      const meta = JSON.parse(versionRaw);
      const remoteHash = meta && meta.buildHash ? String(meta.buildHash) : '';

      if (!force && remoteHash && remoteHash === cachedHash) {
        if (!silent && host.toastr) {
          host.toastr.info('已是最新版本 (' + remoteHash + ')', '消息操作菜单');
        }
        return { status: 'up-to-date', hash: remoteHash };
      }

      const code = await fetchFileStaleProof(BUNDLE_PATH, sha);
      if (!code || code.length < 500 || !code.includes('ST Quick Menu Bundle')) {
        throw new Error('远端脚本校验失败');
      }

      host.localStorage.setItem(CACHE_CODE_KEY, code);
      if (remoteHash) host.localStorage.setItem(CACHE_HASH_KEY, remoteHash);

      runBundle(code);
      if (host.toastr) {
        const msg = cachedHash && remoteHash && cachedHash !== remoteHash
          ? '已热更新至 ' + remoteHash
          : '已加载最新版本 (' + (remoteHash || 'latest') + ')';
        if (!silent || !cachedHash || cachedHash !== remoteHash) {
          host.toastr.success(msg, '消息操作菜单');
        }
      }
      return { status: 'updated', hash: remoteHash, prevHash: cachedHash };
    } catch (err) {
      console.error('[ST-Menu] Update check failed:', err);
      const hasRunning = typeof host[RUNTIME_SYM] === 'function';
      if ((!silent || !hasRunning) && host.toastr) {
        host.toastr.error('拉取脚本失败: ' + (err && err.message ? err.message : String(err)), '消息操作菜单');
      }
      return { status: 'error', error: err };
    } finally {
      reloadInFlight = false;
    }
  }

  host[LOADER_SYM] = {
    checkAndReload,
    getCachedHash: () => host.localStorage.getItem(CACHE_HASH_KEY) || '',
    repo: REPO,
  };

  // 0ms instant boot from localStorage cache, then background update check
  const cachedCode = host.localStorage.getItem(CACHE_CODE_KEY);
  if (cachedCode) {
    try {
      runBundle(cachedCode);
    } catch (e) {
      console.error('[ST-Menu] Cached boot failed, fetching fresh copy:', e);
      checkAndReload({ silent: false, force: true });
      return;
    }
    checkAndReload({ silent: true, force: false });
  } else {
    checkAndReload({ silent: true, force: true });
  }
})();
`;

fs.writeFileSync(path.join(ROOT, 'loader.js'), loaderContent, 'utf8');
console.log(`[build] Success! hash=${buildHash}, bundle=${bundleContent.length} bytes`);
