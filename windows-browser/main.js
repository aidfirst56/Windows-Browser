const { app, BrowserWindow, dialog, ipcMain, session, shell } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const JSZip = require('jszip');

const APP_VERSION = '1.4.0';
const APP_BUILD = 5;

const CHROME_VERSION = process.versions.chrome || '130.0.6723.137';
const CHROME_MAJOR = CHROME_VERSION.split('.')[0] || '130';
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
    privacy: { ...defaults.privacy, ...(saved.privacy || {}) },
    performance: { ...defaults.performance, ...(saved.performance || {}) },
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

const BLOCKED_DOMAINS = [
  'doubleclick.net',
  'googlesyndication.com',
  'google-analytics.com',
  'adservice.google.com',
  'connect.facebook.net',
];

let blockedCount = 0;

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

  const entries = Object.keys(zip.files);
  for (const relativeName of entries) {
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

async function installFromChromeWebStore(input) {
  const extId = extractExtensionId(input);
  if (!extId) {
    return {
      ok: false,
      error: 'Please paste a valid Chrome Web Store URL or 32-character extension ID.',
    };
  }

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
        'Chrome Web Store returned no package for this Chromium version (' +
        CHROME_VERSION +
        '). This extension may require a newer Chrome release or be restricted.',
    };
  }
  if (!response.ok) {
    return { ok: false, error: 'Failed to download extension (HTTP ' + response.status + ').' };
  }

  const arrayBuffer = await response.arrayBuffer();
  const crxBuffer = Buffer.from(arrayBuffer);
  if (crxBuffer.length < 16) {
    return {
      ok: false,
      error: 'Chrome Web Store returned an empty CRX package.',
    };
  }
  const zipBuffer = stripCrxHeader(crxBuffer);

  // Unload existing copy with same store directory before overwriting
  const targetDir = path.join(userExtensionsDir(), extId);
  const resolvedTarget = path.resolve(targetDir);
  for (const existing of session.defaultSession.getAllExtensions()) {
    if (existing.path && path.resolve(existing.path) === resolvedTarget) {
      try {
        session.defaultSession.removeExtension(existing.id);
      } catch {}
    }
  }

  await extractZipSafely(zipBuffer, targetDir);

  if (!fs.existsSync(path.join(targetDir, 'manifest.json'))) {
    fs.rmSync(targetDir, { recursive: true, force: true });
    return { ok: false, error: 'Downloaded archive does not contain manifest.json.' };
  }

  try {
    const ext = await session.defaultSession.loadExtension(targetDir, { allowFileAccess: true });
    return { ok: true, id: ext.id, name: ext.name, storeId: extId };
  } catch (err) {
    fs.rmSync(targetDir, { recursive: true, force: true });
    return {
      ok: false,
      error:
        'Downloaded successfully, but Electron Chromium rejected this extension: ' +
        (err?.message || 'unsupported manifest API.'),
    };
  }
}

async function loadExtensionsFromDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    return;
  }
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const extPath = path.join(dir, entry.name);
    if (fs.existsSync(path.join(extPath, 'manifest.json'))) {
      try {
        await session.defaultSession.loadExtension(extPath, { allowFileAccess: true });
      } catch (err) {
        console.warn('Extension failed to load:', entry.name, err.message);
      }
    }
  }
}

function applyChromeHeaders(targetSession) {
  targetSession.setUserAgent(CHROME_UA);
  targetSession.webRequest.onBeforeSendHeaders((details, callback) => {
    const current = loadConfig();
    details.requestHeaders['User-Agent'] = CHROME_UA;
    details.requestHeaders['sec-ch-ua'] =
      '"Chromium";v="' +
      CHROME_MAJOR +
      '", "Google Chrome";v="' +
      CHROME_MAJOR +
      '", "Not_A Brand";v="99"';
    details.requestHeaders['sec-ch-ua-mobile'] = '?0';
    details.requestHeaders['sec-ch-ua-platform'] = '"Windows"';
    if (current.privacy.doNotTrack) {
      details.requestHeaders['DNT'] = '1';
    }
    callback({ requestHeaders: details.requestHeaders });
  });
}

let networkHooksReady = false;
function setupSessionHooks() {
  if (networkHooksReady) return;
  networkHooksReady = true;

  session.defaultSession.webRequest.onBeforeRequest(
    { urls: ['*://*/*'] },
    (details, callback) => {
      const current = loadConfig();
      if (!current.privacy.adBlockerEnabled) {
        callback({ cancel: false });
        return;
      }
      const blocked = BLOCKED_DOMAINS.some((domain) => details.url.includes(domain));
      if (blocked) blockedCount += 1;
      callback({ cancel: blocked });
    }
  );

  applyChromeHeaders(session.defaultSession);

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
      BrowserWindow.getAllWindows().forEach((w) => {
        if (!w.isDestroyed() && !w.webContents.isDestroyed()) {
          w.webContents.send('downloads:updated');
        }
      });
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
}

const windowMeta = new Map();

function createBrowserWindow({ incognito = false } = {}) {
  const config = loadConfig();
  const win = new BrowserWindow({
    width: 1400,
    height: 880,
    minWidth: 920,
    minHeight: 600,
    title: incognito ? 'Desktop Browser (Incognito)' : (config.browserName || 'Desktop Browser'),
    frame: false,
    titleBarStyle: 'hidden',
    backgroundMaterial: process.platform === 'win32' ? 'mica' : undefined,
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

  ipcMain.handle('config:get', () => loadConfig());
  ipcMain.handle('config:save', (_, nextConfig) => {
    saveConfig(nextConfig);
    return true;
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
      const data = fs.readFileSync(full).toString('base64');
      return 'data:' + mime + ';base64,' + data;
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
    const optionsPath =
      manifest?.options_ui?.page ||
      manifest?.options_page ||
      null;
    return {
      popupPath: popupPath ? String(popupPath).replace(/^\/+/, '') : null,
      optionsPath: optionsPath ? String(optionsPath).replace(/^\/+/, '') : null,
    };
  }

  const openExtWindows = new Map();

  function openExtensionWindow(parentWin, ext, targetPage, mode) {
    if (!ext || !targetPage) return { ok: false, error: 'Extension has no UI page.' };
    const key = mode + ':' + ext.id;
    const existing = openExtWindows.get(key);
    if (existing && !existing.isDestroyed()) {
      existing.focus();
      return { ok: true };
    }

    const isPopup = mode === 'popup';
    const width = isPopup ? 420 : 960;
    const height = isPopup ? 600 : 680;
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
      title: isPopup ? ext.name : ext.name + ' — Settings',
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
    extWin.webContents.setWindowOpenHandler(({ url }) => {
      if (url.startsWith('chrome-extension://')) {
        return {
          action: 'allow',
          overrideBrowserWindowOptions: {
            width: 960,
            height: 680,
            autoHideMenuBar: true,
            webPreferences: {
              session: session.defaultSession,
              contextIsolation: true,
              nodeIntegration: false,
              sandbox: true,
            },
          },
        };
      }
      if (url.startsWith('http://') || url.startsWith('https://')) {
        shell.openExternal(url);
      }
      return { action: 'deny' };
    });
    openExtWindows.set(key, extWin);
    extWin.on('closed', () => {
      openExtWindows.delete(key);
    });

    const targetUrl = 'chrome-extension://' + ext.id + '/' + targetPage;
    extWin.loadURL(targetUrl).catch((err) => {
      console.warn('Extension window load failed:', targetUrl, err.message);
    });
    return { ok: true };
  }

  ipcMain.handle('extensions:list', () => {
    const extRoot = path.resolve(userExtensionsDir());
    return session.defaultSession.getAllExtensions().map((ext) => {
      const manifest = ext.manifest || {};
      let storeId = null;
      if (ext.path && path.resolve(ext.path).startsWith(extRoot + path.sep)) {
        const folder = path.basename(ext.path);
        if (/^[a-p]{32}$/.test(folder)) storeId = folder;
      }
      const { popupPath, optionsPath } = getExtensionUiPaths(manifest);
      const rawDesc = resolveLocalizedMsg(manifest.description, ext.path, manifest.default_locale);
      const description = rawDesc.startsWith('__MSG_') ? '' : rawDesc;
      return {
        id: ext.id,
        name: ext.name,
        version: manifest.version || '1.0',
        description,
        storeId,
        hasPopup: Boolean(popupPath),
        hasOptions: Boolean(optionsPath),
        iconDataUrl: readExtensionIconDataUrl(ext.path, manifest),
      };
    });
  });

  ipcMain.handle('extensions:openPopup', (e, id) => {
    const ext = session.defaultSession.getAllExtensions().find((item) => item.id === id);
    if (!ext) return { ok: false, error: 'Extension not found.' };
    const { popupPath, optionsPath } = getExtensionUiPaths(ext.manifest || {});
    if (popupPath) return openExtensionWindow(getSenderWin(e), ext, popupPath, 'popup');
    if (optionsPath) return openExtensionWindow(getSenderWin(e), ext, optionsPath, 'options');
    return { ok: false, error: 'This extension has no popup or settings page.' };
  });

  ipcMain.handle('extensions:openOptions', (e, id) => {
    const ext = session.defaultSession.getAllExtensions().find((item) => item.id === id);
    if (!ext) return { ok: false, error: 'Extension not found.' };
    const { popupPath, optionsPath } = getExtensionUiPaths(ext.manifest || {});
    if (optionsPath) return openExtensionWindow(getSenderWin(e), ext, optionsPath, 'options');
    if (popupPath) return openExtensionWindow(getSenderWin(e), ext, popupPath, 'popup');
    return { ok: false, error: 'This extension has no settings page.' };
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
      const ext = await session.defaultSession.loadExtension(res.filePaths[0], {
        allowFileAccess: true,
      });
      return { ok: true, name: ext.name, id: ext.id };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  });
  ipcMain.handle('extensions:remove', (_, id) => {
    try {
      const target = session.defaultSession.getAllExtensions().find((ext) => ext.id === id);
      session.defaultSession.removeExtension(id);
      if (target && target.path) {
        const root = path.resolve(userExtensionsDir());
        const resolved = path.resolve(target.path);
        if (resolved.startsWith(root + path.sep) && fs.existsSync(resolved)) {
          fs.rmSync(resolved, { recursive: true, force: true });
        }
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  });
}

app.whenReady().then(async () => {
  if (fs.existsSync(bundledExtensionsDir)) {
    await loadExtensionsFromDir(bundledExtensionsDir);
  }
  await loadExtensionsFromDir(userExtensionsDir());
  setupSessionHooks();
  registerIpc();
  createBrowserWindow({ incognito: false });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
