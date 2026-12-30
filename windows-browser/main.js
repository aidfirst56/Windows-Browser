const { app, BrowserWindow, clipboard, dialog, ipcMain, Menu, session, shell, webContents } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const net = require('node:net');
const JSZip = require('jszip');
const { ElectronChromeExtensions } = require('electron-chrome-extensions');
const {
  installChromeWebStore,
  installExtension: installCwsExtension,
  uninstallExtension: uninstallCwsExtension,
} = require('electron-chrome-web-store');

const APP_VERSION = '2.3.0';
const APP_BUILD = 9;

const CHROME_VERSION = process.versions.chrome || '148.0.0.0';
const CHROME_MAJOR = CHROME_VERSION.split('.')[0] || '148';
const CHROME_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/' +
  CHROME_VERSION +
  ' Safari/537.36';
app.userAgentFallback = CHROME_UA;

const bundledConfigPath = path.join(__dirname, 'config', 'browser-config.json');
const bundledExtensionsDir = path.join(__dirname, 'extensions');
const userConfigPath = () => path.join(app.getPath('userData'), 'browser-config.json');
const userHistoryPath = () => path.join(app.getPath('userData'), 'history.json');
const userBookmarksPath = () => path.join(app.getPath('userData'), 'bookmarks.json');
const userDownloadsPath = () => path.join(app.getPath('userData'), 'downloads.json');
const userExtensionsDir = () => path.join(app.getPath('userData'), 'extensions');

// Works on both Electron 44+ (session.extensions) and older Electron (session.*)
const getExtApi = (targetSession) => targetSession.extensions || targetSession;

function readJsonFile(filePath, fallback) {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
  } catch (err) {
    console.warn('Could not read JSON:', filePath, err.message);
  }
  return fallback;
}

function writeJsonFile(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function loadConfig() {
  const defaults = JSON.parse(fs.readFileSync(bundledConfigPath, 'utf8'));
  const saved = readJsonFile(userConfigPath(), null);
  if (!saved) return defaults;
  return {
    ...defaults,
    ...saved,
    vpn: { ...(defaults.vpn || {}), ...(saved.vpn || {}) },
    privacy: { ...defaults.privacy, ...(saved.privacy || {}) },
    performance: { ...defaults.performance, ...(saved.performance || {}) },
    shortcuts: Array.isArray(saved.shortcuts) ? saved.shortcuts : defaults.shortcuts,
  };
}

function saveConfig(nextConfig) {
  writeJsonFile(userConfigPath(), nextConfig);
}

// Chromium performance flags
const initialDefaults = JSON.parse(fs.readFileSync(bundledConfigPath, 'utf8'));
if (!initialDefaults.performance.hardwareAcceleration) {
  app.disableHardwareAcceleration();
}
if (initialDefaults.performance.smoothScrolling) {
  app.commandLine.appendSwitch('enable-smooth-scrolling');
}

const DOH_SERVERS = {
  cloudflare: ['https://cloudflare-dns.com/dns-query'],
  quad9: ['https://dns.quad9.net/dns-query'],
  google: ['https://dns.google/dns-query'],
};

let blockedCount = 0;
let chromeExtensions = null;
const windowMeta = new Map();
const trackedTabs = new Map();
const pendingExtTabs = new Map();
const openExtWindows = new Map();

function parseProxyEndpoint(proxyRules) {
  const raw = String(proxyRules || '').trim();
  if (!raw) return null;
  const first = raw.split(';')[0].trim().replace(/^(?:http|https)=/i, '');
  const withScheme = /^[a-z0-9]+:\/\//i.test(first) ? first : 'http://' + first;
  try {
    const u = new URL(withScheme);
    const defaultPort =
      u.protocol === 'https:' ? 443 : u.protocol.startsWith('socks') ? 1080 : 80;
    return {
      host: u.hostname,
      port: Number(u.port || defaultPort),
      raw,
    };
  } catch {
    return null;
  }
}

function checkTcpReachable(host, port, timeoutMs = 1500) {
  return new Promise((resolve) => {
    if (!host || !port || Number.isNaN(port)) return resolve(false);
    let done = false;
    const socket = net.createConnection({ host, port });
    const finish = (ok) => {
      if (done) return;
      done = true;
      try { socket.destroy(); } catch {}
      resolve(ok);
    };
    socket.setTimeout(timeoutMs);
    socket.once('connect', () => finish(true));
    socket.once('timeout', () => finish(false));
    socket.once('error', () => finish(false));
  });
}

async function applyNetworkPrivacy(cfg) {
  const vpn = cfg?.vpn || {};
  let proxyApplied = false;
  let proxyError = null;

  // Real Encrypted DNS-over-HTTPS (DoH) built directly into Chromium.
  // Use 'automatic' so DNS is encrypted whenever reachable and never stalls
  // page loads/clicks if an ISP or firewall blocks strict DoH endpoints.
  try {
    const provider = vpn.dnsProvider || 'cloudflare';
    if (provider !== 'off' && DOH_SERVERS[provider]) {
      app.configureHostResolver({
        secureDnsMode: 'automatic',
        secureDnsServers: DOH_SERVERS[provider],
      });
    } else {
      app.configureHostResolver({ secureDnsMode: 'off' });
    }
  } catch (err) {
    console.warn('DoH config warning:', err.message);
  }

  // Real Proxy / VPN Tunnel routing via Electron session.setProxy.
  // Probe TCP reachability FIRST so enabling an offline local proxy (like Tor 9050
  // or WARP 40000 when not running) NEVER breaks internet connectivity.
  try {
    if (vpn.mode === 'proxy' && vpn.proxyRules && vpn.proxyRules.trim()) {
      const endpoint = parseProxyEndpoint(vpn.proxyRules);
      if (!endpoint) {
        await session.defaultSession.setProxy({ mode: 'direct' });
        proxyError = 'Invalid proxy URL format. Use socks5://host:port or http://host:port.';
      } else {
        const reachable = await checkTcpReachable(endpoint.host, endpoint.port, 1600);
        if (!reachable) {
          await session.defaultSession.setProxy({ mode: 'direct' });
          proxyError =
            'Cannot reach proxy ' +
            endpoint.host +
            ':' +
            endpoint.port +
            '. Make sure Tor, Cloudflare WARP, or your VPN proxy server is running first. Direct connection kept active.';
        } else {
          await session.defaultSession.setProxy({
            mode: 'fixed_servers',
            proxyRules: endpoint.raw,
            proxyBypassRules: '<local>',
          });
          proxyApplied = true;
        }
      }
    } else {
      await session.defaultSession.setProxy({ mode: 'direct' });
    }
  } catch (err) {
    console.warn('Proxy config warning:', err.message);
    proxyError = err?.message || 'Proxy configuration failed.';
  }

  return { ok: !proxyError, proxyApplied, proxyError };
}

function attachContextMenu(wc, { isWebview = false } = {}) {
  if (!wc || wc.isDestroyed()) return;
  wc.on('context-menu', (event, params) => {
    if (wc.isDestroyed()) return;
    const isAr = (loadConfig().language || 'en') === 'ar';
    const template = [];

    if (params.linkURL && /^https?:\/\//i.test(params.linkURL)) {
      template.push({
        label: isAr ? 'فتح الرابط في لسان جديد' : 'Open Link in New Tab',
        click: () => {
          const primary = findPrimaryWindow();
          if (primary && !primary.isDestroyed() && !primary.webContents.isDestroyed()) {
            primary.webContents.send('tabs:createFromExtension', {
              requestId: null,
              url: params.linkURL,
              active: true,
            });
          }
        },
      });
      template.push({
        label: isAr ? 'نسخ عنوان الرابط' : 'Copy Link Address',
        click: () => clipboard.writeText(params.linkURL),
      });
      template.push({ type: 'separator' });
    }

    if (isWebview) {
      template.push(
        {
          label: isAr ? 'رجوع' : 'Back',
          enabled: wc.navigationHistory ? wc.navigationHistory.canGoBack() : wc.canGoBack(),
          click: () => { if (!wc.isDestroyed()) wc.goBack(); },
        },
        {
          label: isAr ? 'تقدم' : 'Forward',
          enabled: wc.navigationHistory ? wc.navigationHistory.canGoForward() : wc.canGoForward(),
          click: () => { if (!wc.isDestroyed()) wc.goForward(); },
        },
        {
          label: isAr ? 'إعادة التحميل' : 'Reload',
          click: () => { if (!wc.isDestroyed()) wc.reload(); },
        },
        { type: 'separator' }
      );
    }

    if (params.isEditable) {
      template.push(
        { label: isAr ? 'تراجع' : 'Undo', role: 'undo', enabled: params.editFlags.canUndo },
        { label: isAr ? 'إعادة' : 'Redo', role: 'redo', enabled: params.editFlags.canRedo },
        { type: 'separator' },
        { label: isAr ? 'قص' : 'Cut', role: 'cut', enabled: params.editFlags.canCut },
        { label: isAr ? 'نسخ' : 'Copy', role: 'copy', enabled: params.editFlags.canCopy },
        { label: isAr ? 'لصق' : 'Paste', role: 'paste', enabled: params.editFlags.canPaste },
        { label: isAr ? 'تحديد الكل' : 'Select All', role: 'selectAll', enabled: params.editFlags.canSelectAll },
        { type: 'separator' }
      );
    } else if (params.selectionText) {
      template.push(
        { label: isAr ? 'نسخ' : 'Copy', role: 'copy' },
        { type: 'separator' }
      );
    }

    if (params.mediaType === 'image' && params.srcURL) {
      template.push({
        label: isAr ? 'نسخ رابط الصورة' : 'Copy Image Address',
        click: () => clipboard.writeText(params.srcURL),
      });
      template.push({ type: 'separator' });
    }

    template.push({
      label: isAr ? 'فحص العنصر (DevTools)' : 'Inspect Element',
      click: () => {
        if (!wc.isDestroyed()) {
          wc.inspectElement(params.x, params.y);
          if (!wc.isDevToolsOpened()) wc.openDevTools({ mode: 'bottom' });
        }
      },
    });

    const hostWin = BrowserWindow.fromWebContents(wc.hostWebContents || wc);
    const menu = Menu.buildFromTemplate(template);
    if (hostWin && !hostWin.isDestroyed()) {
      menu.popup({ window: hostWin });
    } else {
      menu.popup();
    }
  });
}

function broadcast(channel, payload) {
  BrowserWindow.getAllWindows().forEach((w) => {
    if (!w.isDestroyed() && !w.webContents.isDestroyed()) {
      w.webContents.send(channel, payload);
    }
  });
}

function extractExtensionId(input) {
  const value = String(input || '').trim();
  if (/^[a-p]{32}$/.test(value)) return value;
  const match = value.match(/([a-p]{32})/);
  return match ? match[1] : null;
}

function stripCrxHeader(buffer) {
  if (buffer.length < 16) throw new Error('Invalid CRX file');
  const magic = buffer.toString('ascii', 0, 4);
  if (magic !== 'Cr24') return buffer;
  const version = buffer.readUInt32LE(4);
  if (version === 3) {
    const headerLen = buffer.readUInt32LE(8);
    return buffer.subarray(12 + headerLen);
  }
  if (version === 2) {
    const pubKeyLen = buffer.readUInt32LE(8);
    const sigLen = buffer.readUInt32LE(12);
    return buffer.subarray(16 + pubKeyLen + sigLen);
  }
  throw new Error('Unsupported CRX version: ' + version);
}

async function extractZipSafely(zipBuffer, targetDir) {
  const zip = await JSZip.loadAsync(zipBuffer);
  fs.rmSync(targetDir, { recursive: true, force: true });
  fs.mkdirSync(targetDir, { recursive: true });
  const resolvedRoot = path.resolve(targetDir);

  for (const relativeName of Object.keys(zip.files)) {
    const entry = zip.files[relativeName];
    const destPath = path.resolve(resolvedRoot, relativeName);
    if (!destPath.startsWith(resolvedRoot + path.sep) && destPath !== resolvedRoot) {
      throw new Error('Unsafe path inside extension archive');
    }
    if (entry.dir) {
      fs.mkdirSync(destPath, { recursive: true });
    } else {
      fs.mkdirSync(path.dirname(destPath), { recursive: true });
      const content = await entry.async('nodebuffer');
      fs.writeFileSync(destPath, content);
    }
  }
}

function resolveLocalizedMsg(raw, extPath, defaultLocale) {
  if (!raw || typeof raw !== 'string') return '';
  const m = raw.match(/^__MSG_([A-Za-z0-9_@]+)__$/);
  if (!m || !extPath || !defaultLocale) return raw;
  try {
    const msgPath = path.join(extPath, '_locales', defaultLocale, 'messages.json');
    if (!fs.existsSync(msgPath)) return '';
    const messages = JSON.parse(fs.readFileSync(msgPath, 'utf8'));
    const entry = messages[m[1]] || messages[m[1].toLowerCase()];
    return entry?.message || '';
  } catch {
    return '';
  }
}

function pickIconPath(manifest) {
  const candidates = [
    manifest?.action?.default_icon,
    manifest?.browser_action?.default_icon,
    manifest?.page_action?.default_icon,
    manifest?.icons,
  ];
  for (const source of candidates) {
    if (!source) continue;
    if (typeof source === 'string') return source;
    if (typeof source === 'object') {
      for (const size of ['48', '32', '64', '128', '16']) {
        if (source[size]) return source[size];
      }
      const first = Object.values(source).find((v) => typeof v === 'string');
      if (first) return first;
    }
  }
  return null;
}

function readExtensionIconDataUrl(extPath, manifest) {
  try {
    const rel = pickIconPath(manifest);
    if (!rel || !extPath) return null;
    const root = path.resolve(extPath);
    const full = path.resolve(extPath, rel);
    if (!full.startsWith(root + path.sep) || !fs.existsSync(full)) return null;
    const extName = path.extname(full).toLowerCase();
    const mime =
      extName === '.svg'
        ? 'image/svg+xml'
        : extName === '.jpg' || extName === '.jpeg'
          ? 'image/jpeg'
          : extName === '.webp'
            ? 'image/webp'
            : 'image/png';
    return 'data:' + mime + ';base64,' + fs.readFileSync(full).toString('base64');
  } catch {
    return null;
  }
}

function getExtensionUiPaths(manifest) {
  const popupPath =
    manifest?.action?.default_popup ||
    manifest?.browser_action?.default_popup ||
    manifest?.page_action?.default_popup ||
    null;
  const optionsPath = manifest?.options_ui?.page || manifest?.options_page || null;
  return {
    popupPath: popupPath ? String(popupPath).replace(/^\/+/, '') : null,
    optionsPath: optionsPath ? String(optionsPath).replace(/^\/+/, '') : null,
  };
}

function findPrimaryWindow() {
  const all = BrowserWindow.getAllWindows().filter((w) => {
    if (w.isDestroyed() || w.webContents.isDestroyed()) return false;
    return windowMeta.has(w.webContents.id);
  });
  return all.find((w) => !windowMeta.get(w.webContents.id)?.incognito) || all[0] || null;
}

function openExtensionPageWindow(targetUrl, { title = 'Extension', parentWin = null, isPopup = false, key = null } = {}) {
  if (key) {
    const existing = openExtWindows.get(key);
    if (existing && !existing.isDestroyed()) {
      if (existing.isMinimized()) existing.restore();
      existing.show();
      existing.focus();
      try { existing.moveTop(); } catch {}
      return existing;
    }
  }

  const width = isPopup ? 420 : 980;
  const height = isPopup ? 600 : 700;
  let x;
  let y;
  if (isPopup && parentWin && !parentWin.isDestroyed()) {
    const b = parentWin.getBounds();
    x = Math.max(b.x + 12, b.x + b.width - width - 24);
    y = b.y + 82;
  }

  const extWin = new BrowserWindow({
    width,
    height,
    x,
    y,
    minWidth: isPopup ? 320 : 640,
    minHeight: isPopup ? 400 : 480,
    title,
    autoHideMenuBar: true,
    parent: isPopup && parentWin && !parentWin.isDestroyed() ? parentWin : undefined,
    webPreferences: {
      session: session.defaultSession,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  extWin.setMenuBarVisibility(false);

  const winWc = extWin.webContents;
  winWc.setUserAgent(CHROME_UA);
  attachContextMenu(winWc, { isWebview: true });

  if (chromeExtensions && !isPopup) {
    try {
      chromeExtensions.addTab(winWc, extWin);
      chromeExtensions.selectTab(winWc);
    } catch {}
  }

  winWc.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('chrome-extension://')) {
      openExtensionPageWindow(url, { title, isPopup: false });
      return { action: 'deny' };
    }
    if (url.startsWith('http://') || url.startsWith('https://')) {
      const primary = findPrimaryWindow();
      if (primary && !primary.isDestroyed() && primary.webContents && !primary.webContents.isDestroyed()) {
        try {
          primary.webContents.send('tabs:createFromExtension', { requestId: null, url, active: true });
        } catch {}
      } else {
        shell.openExternal(url);
      }
    }
    return { action: 'deny' };
  });

  if (key) {
    openExtWindows.set(key, extWin);
  }
  extWin.on('closed', () => {
    if (key) openExtWindows.delete(key);
    if (chromeExtensions && !isPopup) {
      try {
        chromeExtensions.removeTab(winWc);
      } catch {}
    }
  });

  extWin.loadURL(targetUrl).catch((err) => {
    console.warn('Extension window load failed:', targetUrl, err.message);
  });
  return extWin;
}

function openExtensionWindow(parentWin, ext, targetPage, mode) {
  if (!ext || !targetPage) return { ok: false, error: 'Extension has no UI page.' };
  const isPopup = mode === 'popup';
  const targetUrl = 'chrome-extension://' + ext.id + '/' + targetPage;
  openExtensionPageWindow(targetUrl, {
    title: isPopup ? ext.name : ext.name + ' — Settings',
    parentWin,
    isPopup,
    key: mode + ':' + ext.id,
  });
  return { ok: true };
}

async function installFromChromeWebStore(input) {
  const extId = extractExtensionId(input);
  if (!extId) {
    return {
      ok: false,
      error: 'Please paste a valid Chrome Web Store URL or 32-character extension ID.',
    };
  }

  // Prefer electron-chrome-web-store's official CRX3 installer first
  try {
    const ext = await installCwsExtension(extId, {
      session: session.defaultSession,
      extensionsPath: userExtensionsDir(),
      loadExtensionOptions: { allowFileAccess: true },
    });
    broadcast('extensions:updated');
    return { ok: true, id: ext.id, name: ext.name, storeId: extId };
  } catch (cwsErr) {
    console.warn('electron-chrome-web-store install fallback:', cwsErr.message);
  }

  // Fallback direct CRX2/CRX3 fetch
  const crxUrl =
    'https://clients2.google.com/service/update2/crx?response=redirect' +
    '&os=win&arch=x64&os_arch=x86_64&nacl_arch=x86-64' +
    '&prod=chromecrx&prodchannel=unknown&lang=en-US' +
    '&prodversion=' +
    encodeURIComponent(CHROME_VERSION) +
    '&acceptformat=crx2,crx3&x=id%3D' +
    extId +
    '%26installsource%3Dondemand%26uc';

  const response = await fetch(crxUrl, {
    redirect: 'follow',
    headers: {
      'User-Agent': CHROME_UA,
      Accept: 'application/x-chrome-extension,application/octet-stream,*/*',
    },
  });

  if (response.status === 204) {
    return {
      ok: false,
      error:
        'Chrome Web Store returned no package for Chromium ' +
        CHROME_VERSION +
        '. This extension may require a newer Chrome build or be restricted.',
    };
  }
  if (!response.ok) {
    return { ok: false, error: 'Failed to download extension (HTTP ' + response.status + ').' };
  }

  const crxBuffer = Buffer.from(await response.arrayBuffer());
  if (crxBuffer.length < 16) {
    return { ok: false, error: 'Chrome Web Store returned an empty CRX package.' };
  }
  const zipBuffer = stripCrxHeader(crxBuffer);

  const extApi = getExtApi(session.defaultSession);
  const targetDir = path.join(userExtensionsDir(), extId);
  const resolvedTarget = path.resolve(targetDir);
  for (const existing of extApi.getAllExtensions()) {
    if (existing.path && path.resolve(existing.path) === resolvedTarget) {
      try {
        extApi.removeExtension(existing.id);
      } catch {}
    }
  }

  await extractZipSafely(zipBuffer, targetDir);

  if (!fs.existsSync(path.join(targetDir, 'manifest.json'))) {
    fs.rmSync(targetDir, { recursive: true, force: true });
    return { ok: false, error: 'Downloaded archive does not contain manifest.json.' };
  }

  try {
    const ext = await extApi.loadExtension(targetDir, { allowFileAccess: true });
    broadcast('extensions:updated');
    return { ok: true, id: ext.id, name: ext.name, storeId: extId };
  } catch (err) {
    fs.rmSync(targetDir, { recursive: true, force: true });
    return {
      ok: false,
      error:
        'Downloaded successfully, but Chromium rejected this extension: ' +
        (err?.message || 'unsupported manifest API.'),
    };
  }
}

async function loadExtensionsFromDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    return;
  }
  const extApi = getExtApi(session.defaultSession);
  const loadedPaths = new Set(
    extApi
      .getAllExtensions()
      .filter((e) => e.path)
      .map((e) => path.resolve(e.path))
  );
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const extPath = path.resolve(dir, entry.name);
    if (loadedPaths.has(extPath)) continue;
    if (fs.existsSync(path.join(extPath, 'manifest.json'))) {
      try {
        await extApi.loadExtension(extPath, { allowFileAccess: true });
      } catch (err) {
        console.warn('Extension failed to load:', entry.name, err.message);
      }
    }
  }
}

function applyChromeHeaders(targetSession) {
  // Clean Chrome User-Agent without hijacking webRequest (preserves chrome.webRequest for extensions)
  targetSession.setUserAgent(CHROME_UA);
}

let networkHooksReady = false;
function setupSessionHooks() {
  if (networkHooksReady) return;
  networkHooksReady = true;

  // NOTE: Intentionally NOT attaching session.webRequest.onBeforeRequest /
  // onBeforeSendHeaders so Chrome Web Store extensions (uBlock Origin Lite,
  // AdBlock, Privacy Badger, etc.) receive full native chrome.webRequest access.
  applyChromeHeaders(session.defaultSession);

  // Support optional SOCKS5/HTTP proxy authentication when VPN proxy is configured
  app.on('login', (event, _, __, authInfo, callback) => {
    if (authInfo && authInfo.isProxy) {
      const cfg = loadConfig();
      const user = cfg?.vpn?.proxyUser || '';
      const pass = cfg?.vpn?.proxyPass || '';
      if (user) {
        event.preventDefault();
        callback(user, pass);
      }
    }
  });

  session.defaultSession.on('will-download', (_, item) => {
    const record = {
      id: 'dl-' + Date.now(),
      fileName: item.getFilename(),
      url: item.getURL(),
      totalBytes: item.getTotalBytes(),
      savePath: '',
      status: 'downloading',
      createdAt: Date.now(),
    };
    const saveItem = () => {
      const list = readJsonFile(userDownloadsPath(), []);
      const filtered = list.filter((d) => d.id !== record.id);
      writeJsonFile(userDownloadsPath(), [record, ...filtered].slice(0, 100));
      broadcast('downloads:updated');
    };
    item.on('updated', () => {
      record.savePath = item.getSavePath();
      saveItem();
    });
    item.once('done', (_, state) => {
      record.savePath = item.getSavePath();
      record.status = state;
      saveItem();
    });
    saveItem();
  });

  // Notify UI whenever Chrome Web Store installs or removes an extension
  const extEventsTarget = getExtApi(session.defaultSession);
  if (typeof extEventsTarget.on === 'function') {
    extEventsTarget.on('extension-loaded', () => broadcast('extensions:updated'));
    extEventsTarget.on('extension-unloaded', () => broadcast('extensions:updated'));
  }
}

async function setupChromeExtensionSystem() {
  try {
    ElectronChromeExtensions.handleCRXProtocol(session.defaultSession);
  } catch (err) {
    console.warn('CRX protocol registration warning:', err.message);
  }

  chromeExtensions = new ElectronChromeExtensions({
    session: session.defaultSession,
    async createTab(details) {
      const targetUrl = details.url || 'https://www.google.com';
      if (targetUrl.startsWith('chrome-extension://')) {
        const extWin = openExtensionPageWindow(targetUrl, {
          title: 'Extension',
          isPopup: false,
        });
        return [extWin.webContents, extWin];
      }

      const hostWin = findPrimaryWindow();
      if (!hostWin) {
        const fallbackWin = createBrowserWindow({ incognito: false });
        return [fallbackWin.webContents, fallbackWin];
      }

      const requestId = 'exttab-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
      return await new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          pendingExtTabs.delete(requestId);
          reject(new Error('Timed out creating tab from extension'));
        }, 4000);
        pendingExtTabs.set(requestId, {
          resolve: (wcId) => {
            clearTimeout(timer);
            const wc = webContents.fromId(wcId);
            if (wc && !wc.isDestroyed()) {
              try {
                chromeExtensions.addTab(wc, hostWin);
              } catch {}
              resolve([wc, hostWin]);
            } else {
              reject(new Error('Created tab webContents not found'));
            }
          },
          timer,
        });
        if (hostWin.isDestroyed() || !hostWin.webContents || hostWin.webContents.isDestroyed()) {
          return reject(new Error('Host window destroyed'));
        }
        hostWin.webContents.send('tabs:createFromExtension', {
          requestId,
          url: targetUrl,
          active: details.active !== false,
        });
      });
    },
    selectTab(tab, browserWindow) {
      if (
        browserWindow &&
        !browserWindow.isDestroyed() &&
        browserWindow.webContents &&
        !browserWindow.webContents.isDestroyed()
      ) {
        try {
          browserWindow.show();
          browserWindow.webContents.send('tabs:selectFromExtension', tab.id);
        } catch {}
      }
    },
    removeTab(tab, browserWindow) {
      if (
        browserWindow &&
        !browserWindow.isDestroyed() &&
        browserWindow.webContents &&
        !browserWindow.webContents.isDestroyed()
      ) {
        try {
          browserWindow.webContents.send('tabs:removeFromExtension', tab.id);
        } catch {}
      }
    },
    async createWindow(details) {
      const url = Array.isArray(details.url) ? details.url[0] : details.url;
      if (url && url.startsWith('chrome-extension://')) {
        return openExtensionPageWindow(url, { title: 'Extension', isPopup: details.type === 'popup' });
      }
      return createBrowserWindow({ incognito: Boolean(details.incognito) });
    },
    removeWindow(browserWindow) {
      if (browserWindow && !browserWindow.isDestroyed()) {
        browserWindow.close();
      }
    },
  });

  // Track every normal <webview> tab automatically, attach native right-click menu,
  // and hide Chrome Web Store's misleading "Switch to Chrome" promo banner.
  const hideCwsPromoBanner = (wc) => {
    try {
      const url = wc.getURL() || '';
      if (!url.includes('chromewebstore.google.com') && !url.includes('chrome.google.com/webstore')) return;
      wc.executeJavaScript(`(() => {
        const hide = () => {
          const targets = document.querySelectorAll('div, section, aside');
          for (const el of targets) {
            if (el.dataset.dbHiddenPromo) continue;
            const txt = (el.innerText || '').trim();
            if (
              txt.length > 0 &&
              txt.length < 180 &&
              /Switch to Chrome to install extensions/i.test(txt) &&
              !/Add to DesktopBrowser|Add to Chrome|Remove from/i.test(txt)
            ) {
              // Ensure we only hide the compact notice bar, never the page wrapper
              const rect = el.getBoundingClientRect();
              if (rect.height > 20 && rect.height < 110 && rect.width > 200) {
                el.style.setProperty('display', 'none', 'important');
                el.dataset.dbHiddenPromo = '1';
              }
            }
          }
        };
        hide();
        if (!window.__dbCwsObserver) {
          window.__dbCwsObserver = new MutationObserver(hide);
          window.__dbCwsObserver.observe(document.documentElement, { childList: true, subtree: true });
        }
      })();`).catch(() => {});
    } catch {}
  };

  app.on('web-contents-created', (_, wc) => {
    if (wc.getType() !== 'webview') return;
    attachContextMenu(wc, { isWebview: true });
    wc.on('dom-ready', () => hideCwsPromoBanner(wc));
    wc.on('did-finish-load', () => hideCwsPromoBanner(wc));
    wc.on('did-navigate-in-page', () => hideCwsPromoBanner(wc));

    const hostWc = wc.hostWebContents;
    const hostWin = hostWc ? BrowserWindow.fromWebContents(hostWc) : null;
    if (!hostWin || hostWin.isDestroyed()) return;
    const meta = windowMeta.get(hostWin.webContents.id);
    if (meta && meta.incognito) return;

    const wcId = wc.id;
    trackedTabs.set(wcId, { wc, win: hostWin });
    try {
      chromeExtensions.addTab(wc, hostWin);
    } catch (err) {
      console.warn('addTab failed:', err.message);
    }

    wc.once('destroyed', () => {
      trackedTabs.delete(wcId);
      try {
        chromeExtensions.removeTab(wc);
      } catch {}
    });
  });

  // Enable native Chrome Web Store "Add to Chrome" button & auto-updates
  try {
    await installChromeWebStore({
      session: session.defaultSession,
      extensionsPath: userExtensionsDir(),
      autoUpdate: true,
      loadExtensions: true,
      allowUnpackedExtensions: true,
      minimumManifestVersion: 2,
    });
  } catch (err) {
    console.warn('installChromeWebStore warning:', err.message);
  }
}

function createBrowserWindow({ incognito = false } = {}) {
  const config = loadConfig();
  const win = new BrowserWindow({
    width: 1400,
    height: 880,
    minWidth: 920,
    minHeight: 600,
    title: incognito ? 'Desktop Browser (Incognito)' : config.browserName || 'Desktop Browser',
    frame: false,
    titleBarStyle: 'hidden',
    backgroundColor: config.theme === 'dark' || incognito ? '#111318' : '#F3F5F8',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: true,
      sandbox: true,
    },
  });

  const wcId = win.webContents.id;
  attachContextMenu(win.webContents, { isWebview: false });

  const partition = incognito
    ? 'incognito-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7)
    : '';
  if (incognito) {
    applyChromeHeaders(session.fromPartition(partition));
  }
  windowMeta.set(wcId, { incognito, partition });

  win.on('closed', () => {
    windowMeta.delete(wcId);
  });

  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  return win;
}

function registerIpc() {
  const getSenderWin = (event) => BrowserWindow.fromWebContents(event.sender);

  ipcMain.handle('app:info', (event) => {
    const meta = windowMeta.get(event.sender.id) || { incognito: false, partition: '' };
    return {
      version: APP_VERSION,
      build: APP_BUILD,
      platform: process.platform,
      chromium: process.versions.chrome,
      electron: process.versions.electron,
      userAgent: CHROME_UA,
      incognito: meta.incognito,
      partition: meta.partition,
      blockedCount,
    };
  });
  ipcMain.handle('app:quit', () => app.quit());

  ipcMain.handle('window:new', () => {
    createBrowserWindow({ incognito: false });
    return true;
  });
  ipcMain.handle('window:incognito', () => {
    createBrowserWindow({ incognito: true });
    return true;
  });
  ipcMain.handle('window:minimize', (e) => getSenderWin(e)?.minimize());
  ipcMain.handle('window:maximize', (e) => {
    const win = getSenderWin(e);
    if (!win) return;
    if (win.isMaximized()) win.unmaximize();
    else win.maximize();
  });
  ipcMain.handle('window:fullscreen', (e) => {
    const win = getSenderWin(e);
    if (!win) return false;
    const next = !win.isFullScreen();
    win.setFullScreen(next);
    return next;
  });
  ipcMain.handle('window:close', (e) => getSenderWin(e)?.close());

  ipcMain.handle('tabs:select', (_, wcId) => {
    const info = trackedTabs.get(wcId);
    if (info && !info.wc.isDestroyed() && chromeExtensions) {
      try {
        chromeExtensions.selectTab(info.wc);
      } catch {}
    }
    return true;
  });

  ipcMain.on('tabs:extCreated', (_, payload) => {
    if (!payload || !payload.requestId) return;
    const pending = pendingExtTabs.get(payload.requestId);
    if (!pending) return;
    pendingExtTabs.delete(payload.requestId);
    pending.resolve(payload.wcId);
  });

  ipcMain.handle('config:get', () => loadConfig());
  ipcMain.handle('config:save', async (_, nextConfig) => {
    saveConfig(nextConfig);
    const netResult = await applyNetworkPrivacy(nextConfig);
    return netResult;
  });
  ipcMain.handle('config:reset', async () => {
    const defaults = JSON.parse(fs.readFileSync(bundledConfigPath, 'utf8'));
    saveConfig(defaults);
    await applyNetworkPrivacy(defaults);
    return defaults;
  });

  ipcMain.handle('vpn:testDns', async () => {
    const cfg = loadConfig();
    const provider = cfg?.vpn?.dnsProvider || 'cloudflare';
    if (provider === 'off' || !DOH_SERVERS[provider]) {
      return { ok: false, provider: 'off', error: 'Encrypted DNS is turned off.' };
    }
    const endpoint = DOH_SERVERS[provider][0] + '?name=example.com&type=A';
    const start = Date.now();
    try {
      const res = await fetch(endpoint, {
        headers: { Accept: 'application/dns-json' },
      });
      if (!res.ok) return { ok: false, provider, error: 'HTTP ' + res.status };
      const data = await res.json();
      const answer = Array.isArray(data.Answer) ? data.Answer.find((a) => a.type === 1) : null;
      return {
        ok: true,
        provider,
        latencyMs: Date.now() - start,
        resolvedIp: answer?.data || 'OK',
      };
    } catch (err) {
      return { ok: false, provider, error: err?.message || 'DoH endpoint unreachable' };
    }
  });

  ipcMain.handle('vpn:checkIp', async () => {
    try {
      const res = await session.defaultSession.fetch('https://ipwho.is/', {
        headers: { 'User-Agent': CHROME_UA },
      });
      if (!res.ok) return { ok: false, error: 'HTTP ' + res.status };
      const data = await res.json();
      if (!data.success) return { ok: false, error: data.message || 'Lookup failed' };
      return {
        ok: true,
        ip: data.ip,
        country: data.country,
        city: data.city,
        isp: data.connection?.isp || data.connection?.org || '',
      };
    } catch (err) {
      const msg = err?.message || 'Connection failed';
      if (msg.includes('ERR_PROXY_CONNECTION_FAILED')) {
        return {
          ok: false,
          proxyFailed: true,
          error: 'Proxy connection failed. The configured VPN/proxy server is offline or unreachable.',
        };
      }
      return { ok: false, error: msg };
    }
  });

  ipcMain.handle('tabs:capture', async (_, wcId) => {
    try {
      const info = trackedTabs.get(wcId);
      const wc = info ? info.wc : webContents.fromId(wcId);
      if (!wc || wc.isDestroyed()) return null;
      const image = await wc.capturePage();
      if (image.isEmpty()) return null;
      return image.resize({ width: 280 }).toDataURL();
    } catch {
      return null;
    }
  });

  ipcMain.handle('stats:blocked', () => blockedCount);

  ipcMain.handle('history:get', () => readJsonFile(userHistoryPath(), []));
  ipcMain.handle('history:add', (e, entry) => {
    const meta = windowMeta.get(e.sender.id);
    if (meta && meta.incognito) return true;
    if (!entry || !entry.url) return false;
    const list = readJsonFile(userHistoryPath(), []);
    const existing = list.find((item) => item.url === entry.url);
    const cleanedTitle =
      entry.title && entry.title !== 'New tab' && entry.title !== 'لسان جديد'
        ? entry.title
        : existing?.title || entry.url;
    const filtered = list.filter((item) => item.url !== entry.url);
    const next = [
      { id: 'h-' + Date.now(), title: cleanedTitle, url: entry.url, visitedAt: Date.now() },
      ...filtered,
    ].slice(0, 200);
    writeJsonFile(userHistoryPath(), next);
    return true;
  });
  ipcMain.handle('history:updateTitle', (_, payload) => {
    if (!payload || !payload.url || !payload.title) return false;
    const list = readJsonFile(userHistoryPath(), []);
    const idx = list.findIndex((item) => item.url === payload.url);
    if (idx === -1) return false;
    list[idx].title = payload.title;
    writeJsonFile(userHistoryPath(), list);
    return true;
  });
  ipcMain.handle('history:remove', (_, id) => {
    const list = readJsonFile(userHistoryPath(), []).filter((i) => i.id !== id);
    writeJsonFile(userHistoryPath(), list);
    return list;
  });
  ipcMain.handle('history:clear', () => {
    writeJsonFile(userHistoryPath(), []);
    return true;
  });

  ipcMain.handle('bookmarks:get', () => readJsonFile(userBookmarksPath(), []));
  ipcMain.handle('bookmarks:save', (_, list) => {
    writeJsonFile(userBookmarksPath(), Array.isArray(list) ? list : []);
    return true;
  });

  ipcMain.handle('downloads:get', () => readJsonFile(userDownloadsPath(), []));
  ipcMain.handle('downloads:show', (_, savePath) => {
    if (savePath && fs.existsSync(savePath)) {
      shell.showItemInFolder(savePath);
      return true;
    }
    return false;
  });
  ipcMain.handle('downloads:clear', () => {
    writeJsonFile(userDownloadsPath(), []);
    return true;
  });

  ipcMain.handle('data:clear', async (_, opts) => {
    const options = opts || { history: true, downloads: true, cookies: true, cache: true };
    if (options.history) writeJsonFile(userHistoryPath(), []);
    if (options.downloads) writeJsonFile(userDownloadsPath(), []);
    if (options.cache) await session.defaultSession.clearCache();
    if (options.cookies) {
      await session.defaultSession.clearStorageData({ storages: ['cookies', 'localstorage'] });
    }
    return true;
  });

  ipcMain.handle('save:screenshot', async (e) => {
    const win = getSenderWin(e);
    if (!win) return { ok: false };
    const { canceled, filePath } = await dialog.showSaveDialog(win, {
      title: 'Save Screenshot',
      defaultPath: 'screenshot-' + Date.now() + '.png',
      filters: [{ name: 'PNG Image', extensions: ['png'] }],
    });
    if (canceled || !filePath) return { ok: false };
    const image = await win.webContents.capturePage();
    fs.writeFileSync(filePath, image.toPNG());
    return { ok: true, filePath };
  });

  ipcMain.handle('save:pdf', async (e) => {
    const win = getSenderWin(e);
    if (!win) return { ok: false };
    const { canceled, filePath } = await dialog.showSaveDialog(win, {
      title: 'Save Page as PDF',
      defaultPath: 'page-' + Date.now() + '.pdf',
      filters: [{ name: 'PDF Document', extensions: ['pdf'] }],
    });
    if (canceled || !filePath) return { ok: false };
    const pdfBuffer = await win.webContents.printToPDF({ printBackground: true });
    fs.writeFileSync(filePath, pdfBuffer);
    return { ok: true, filePath };
  });

  ipcMain.handle('save:html', async (e) => {
    const win = getSenderWin(e);
    if (!win) return { ok: false };
    const { canceled, filePath } = await dialog.showSaveDialog(win, {
      title: 'Save Page As HTML',
      defaultPath: 'page-' + Date.now() + '.html',
      filters: [{ name: 'Web Page', extensions: ['html'] }],
    });
    if (canceled || !filePath) return { ok: false };
    await win.webContents.savePage(filePath, 'HTMLOnly');
    return { ok: true, filePath };
  });

  ipcMain.handle('extensions:list', () => {
    const extRoot = path.resolve(userExtensionsDir());
    return getExtApi(session.defaultSession).getAllExtensions().map((ext) => {
      const manifest = ext.manifest || {};
      let storeId = null;
      if (ext.path && path.resolve(ext.path).startsWith(extRoot + path.sep)) {
        const folder = path.basename(ext.path);
        if (/^[a-p]{32}$/.test(folder)) storeId = folder;
      }
      const { popupPath, optionsPath } = getExtensionUiPaths(manifest);
      const rawDesc = resolveLocalizedMsg(manifest.description, ext.path, manifest.default_locale);
      const description = rawDesc.startsWith('__MSG_') ? '' : rawDesc;
      const perms = Array.isArray(manifest.permissions) ? manifest.permissions : [];
      const usesDnr = perms.some((p) => String(p).startsWith('declarativeNetRequest'));
      return {
        id: ext.id,
        name: ext.name,
        version: manifest.version || '1.0',
        description,
        storeId,
        hasPopup: Boolean(popupPath),
        hasOptions: Boolean(optionsPath),
        usesDnr,
        iconDataUrl: readExtensionIconDataUrl(ext.path, manifest),
      };
    });
  });

  ipcMain.handle('extensions:menu', (e, id) => {
    const ext = getExtApi(session.defaultSession).getAllExtensions().find((item) => item.id === id);
    if (!ext) return { ok: false };
    const senderWin = getSenderWin(e);
    const { popupPath, optionsPath } = getExtensionUiPaths(ext.manifest || {});
    const isAr = (loadConfig().language || 'en') === 'ar';
    const template = [];
    if (popupPath) {
      template.push({
        label: isAr ? 'فتح الإضافة' : 'Open Popup',
        click: () => openExtensionWindow(senderWin, ext, popupPath, 'popup'),
      });
    }
    if (optionsPath) {
      template.push({
        label: isAr ? 'الإعدادات' : 'Settings / Options',
        click: () => openExtensionWindow(senderWin, ext, optionsPath, 'options'),
      });
      template.push({
        label: isAr ? 'فتح الإعدادات في لسان' : 'Open Settings in Tab',
        click: () => {
          if (senderWin && !senderWin.isDestroyed() && !senderWin.webContents.isDestroyed()) {
            senderWin.webContents.send('tabs:createFromExtension', {
              requestId: null,
              url: 'chrome-extension://' + ext.id + '/' + optionsPath,
              active: true,
            });
          }
        },
      });
    }
    if (optionsPath || popupPath) {
      template.push({
        label: isAr ? 'فحص (DevTools)' : 'Inspect (DevTools)',
        click: () => {
          const page = optionsPath || popupPath;
          const targetUrl = 'chrome-extension://' + ext.id + '/' + page;
          const extWin = openExtensionPageWindow(targetUrl, {
            title: ext.name + ' — DevTools',
            parentWin: senderWin,
            isPopup: false,
            key: 'options:' + ext.id,
          });
          extWin.webContents.openDevTools({ mode: 'bottom' });
        },
      });
      template.push({ type: 'separator' });
    }
    template.push({
      label: isAr ? 'إدارة الإضافات' : 'Manage Extensions',
      click: () => {
        if (senderWin && !senderWin.isDestroyed() && !senderWin.webContents.isDestroyed()) {
          senderWin.webContents.send('tabs:createFromExtension', {
            requestId: null,
            url: 'browser://extensions',
            active: true,
          });
        }
      },
    });
    const menu = Menu.buildFromTemplate(template);
    if (senderWin && !senderWin.isDestroyed()) menu.popup({ window: senderWin });
    else menu.popup();
    return { ok: true };
  });

  ipcMain.handle('extensions:openPopup', (e, id) => {
    const ext = getExtApi(session.defaultSession).getAllExtensions().find((item) => item.id === id);
    if (!ext) return { ok: false, error: 'Extension not found.' };
    const { popupPath, optionsPath } = getExtensionUiPaths(ext.manifest || {});
    if (popupPath) return openExtensionWindow(getSenderWin(e), ext, popupPath, 'popup');
    if (optionsPath) return openExtensionWindow(getSenderWin(e), ext, optionsPath, 'options');
    return { ok: false, error: 'This extension has no popup or settings page.' };
  });

  ipcMain.handle('extensions:openOptions', (e, id) => {
    const ext = getExtApi(session.defaultSession).getAllExtensions().find((item) => item.id === id);
    if (!ext) return { ok: false, error: 'Extension not found.' };
    const { popupPath, optionsPath } = getExtensionUiPaths(ext.manifest || {});
    if (optionsPath) return openExtensionWindow(getSenderWin(e), ext, optionsPath, 'options');
    if (popupPath) return openExtensionWindow(getSenderWin(e), ext, popupPath, 'popup');
    return { ok: false, error: 'This extension has no settings page.' };
  });

  ipcMain.handle('extensions:openInTab', (e, id) => {
    const ext = getExtApi(session.defaultSession).getAllExtensions().find((item) => item.id === id);
    if (!ext) return { ok: false, error: 'Extension not found.' };
    const { popupPath, optionsPath } = getExtensionUiPaths(ext.manifest || {});
    const page = optionsPath || popupPath;
    if (!page) return { ok: false, error: 'This extension has no UI page.' };
    const senderWin = getSenderWin(e);
    if (senderWin && !senderWin.isDestroyed() && !senderWin.webContents.isDestroyed()) {
      senderWin.webContents.send('tabs:createFromExtension', {
        requestId: null,
        url: 'chrome-extension://' + ext.id + '/' + page,
        active: true,
      });
      return { ok: true };
    }
    return { ok: false, error: 'Main window unavailable.' };
  });

  ipcMain.handle('extensions:inspect', (e, id) => {
    const ext = getExtApi(session.defaultSession).getAllExtensions().find((item) => item.id === id);
    if (!ext) return { ok: false, error: 'Extension not found.' };
    const { popupPath, optionsPath } = getExtensionUiPaths(ext.manifest || {});
    const page = optionsPath || popupPath;
    if (!page) return { ok: false, error: 'This extension has no UI page.' };
    const targetUrl = 'chrome-extension://' + ext.id + '/' + page;
    const extWin = openExtensionPageWindow(targetUrl, {
      title: ext.name + ' — DevTools',
      parentWin: getSenderWin(e),
      isPopup: false,
      key: 'options:' + ext.id,
    });
    extWin.webContents.openDevTools({ mode: 'bottom' });
    return { ok: true };
  });

  ipcMain.handle('extensions:installStore', async (_, urlOrId) => {
    try {
      return await installFromChromeWebStore(urlOrId);
    } catch (err) {
      return { ok: false, error: err.message || 'Extension install failed.' };
    }
  });

  ipcMain.handle('extensions:load', async (e) => {
    const win = getSenderWin(e);
    const res = await dialog.showOpenDialog(win, {
      title: 'Select Unpacked Chromium Extension Folder',
      properties: ['openDirectory'],
    });
    if (res.canceled || !res.filePaths[0]) return { ok: false };
    try {
      const ext = await getExtApi(session.defaultSession).loadExtension(res.filePaths[0], {
        allowFileAccess: true,
      });
      broadcast('extensions:updated');
      return { ok: true, name: ext.name, id: ext.id };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  });

  ipcMain.handle('extensions:remove', async (_, id) => {
    try {
      const extApi = getExtApi(session.defaultSession);
      const target = extApi.getAllExtensions().find((ext) => ext.id === id);
      const extRoot = path.resolve(userExtensionsDir());
      let storeId = null;
      if (target && target.path && path.resolve(target.path).startsWith(extRoot + path.sep)) {
        const folder = path.basename(target.path);
        if (/^[a-p]{32}$/.test(folder)) storeId = folder;
      }

      if (storeId) {
        try {
          await uninstallCwsExtension(storeId, {
            session: session.defaultSession,
            extensionsPath: userExtensionsDir(),
          });
        } catch {
          extApi.removeExtension(id);
        }
      } else {
        extApi.removeExtension(id);
      }

      if (target && target.path) {
        const resolved = path.resolve(target.path);
        if (resolved.startsWith(extRoot + path.sep) && fs.existsSync(resolved)) {
          fs.rmSync(resolved, { recursive: true, force: true });
        }
      }
      broadcast('extensions:updated');
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  });
}

app.whenReady().then(async () => {
  setupSessionHooks();
  await applyNetworkPrivacy(loadConfig());
  await setupChromeExtensionSystem();
  if (fs.existsSync(bundledExtensionsDir)) {
    await loadExtensionsFromDir(bundledExtensionsDir);
  }
  await loadExtensionsFromDir(userExtensionsDir());
  registerIpc();
  createBrowserWindow({ incognito: false });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
