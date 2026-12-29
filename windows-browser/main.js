const { app, BrowserWindow, dialog, ipcMain, session } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const JSZip = require('jszip');

const bundledConfigPath = path.join(__dirname, 'config', 'browser-config.json');
const bundledExtensionsDir = path.join(__dirname, 'extensions');
const userConfigPath = () => path.join(app.getPath('userData'), 'browser-config.json');
const userExtensionsDir = () => path.join(app.getPath('userData'), 'extensions');

function loadConfig() {
  const defaults = JSON.parse(fs.readFileSync(bundledConfigPath, 'utf8'));
  try {
    const savedPath = userConfigPath();
    if (fs.existsSync(savedPath)) {
      const saved = JSON.parse(fs.readFileSync(savedPath, 'utf8'));
      return {
        ...defaults,
        ...saved,
        privacy: { ...defaults.privacy, ...(saved.privacy || {}) },
        performance: { ...defaults.performance, ...(saved.performance || {}) },
      };
    }
  } catch (err) {
    console.warn('Could not read saved config, using defaults:', err.message);
  }
  return defaults;
}

function saveConfig(nextConfig) {
  const target = userConfigPath();
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, JSON.stringify(nextConfig, null, 2), 'utf8');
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
    'https://clients2.google.com/service/update2/crx?response=redirect&prodversion=130.0.0.0&acceptformat=crx2,crx3&x=id%3D' +
    extId +
    '%26uc';

  const response = await fetch(crxUrl, { redirect: 'follow' });
  if (!response.ok) {
    return { ok: false, error: 'Failed to download extension (HTTP ' + response.status + ').' };
  }

  const arrayBuffer = await response.arrayBuffer();
  const crxBuffer = Buffer.from(arrayBuffer);
  const zipBuffer = stripCrxHeader(crxBuffer);

  const targetDir = path.join(userExtensionsDir(), extId);
  await extractZipSafely(zipBuffer, targetDir);

  if (!fs.existsSync(path.join(targetDir, 'manifest.json'))) {
    fs.rmSync(targetDir, { recursive: true, force: true });
    return { ok: false, error: 'Downloaded archive does not contain manifest.json.' };
  }

  const ext = await session.defaultSession.loadExtension(targetDir, { allowFileAccess: true });
  return { ok: true, id: ext.id, name: ext.name, storeId: extId };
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

async function createMainWindow() {
  if (fs.existsSync(bundledExtensionsDir)) {
    await loadExtensionsFromDir(bundledExtensionsDir);
  }
  await loadExtensionsFromDir(userExtensionsDir());

  const config = loadConfig();
  const win = new BrowserWindow({
    width: 1400,
    height: 880,
    minWidth: 960,
    minHeight: 620,
    title: config.browserName || 'Desktop Browser',
    frame: false,
    titleBarStyle: 'hidden',
    backgroundMaterial: process.platform === 'win32' ? 'mica' : undefined,
    backgroundColor: config.theme === 'dark' ? '#111318' : '#F3F5F8',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: true,
      sandbox: true,
    },
  });

  // Built-in ad & tracker blocking
  session.defaultSession.webRequest.onBeforeRequest(
    { urls: ['*://*/*'] },
    (details, callback) => {
      const current = loadConfig();
      if (!current.privacy.adBlockerEnabled) {
        callback({ cancel: false });
        return;
      }
      const blocked = BLOCKED_DOMAINS.some((domain) => details.url.includes(domain));
      callback({ cancel: blocked });
    }
  );

  // Privacy Do Not Track header
  session.defaultSession.webRequest.onBeforeSendHeaders((details, callback) => {
    const current = loadConfig();
    if (current.privacy.doNotTrack) {
      details.requestHeaders['DNT'] = '1';
    }
    callback({ requestHeaders: details.requestHeaders });
  });

  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));

  ipcMain.handle('window:minimize', () => win.minimize());
  ipcMain.handle('window:maximize', () => {
    if (win.isMaximized()) win.unmaximize();
    else win.maximize();
  });
  ipcMain.handle('window:close', () => win.close());
  ipcMain.handle('config:get', () => loadConfig());
  ipcMain.handle('config:save', (_, nextConfig) => {
    saveConfig(nextConfig);
    return true;
  });
  ipcMain.handle('extensions:list', () => {
    return session.defaultSession.getAllExtensions().map((ext) => ({
      id: ext.id,
      name: ext.name,
      version: ext.manifest?.version || '1.0',
    }));
  });
  ipcMain.handle('extensions:installStore', async (_, urlOrId) => {
    try {
      return await installFromChromeWebStore(urlOrId);
    } catch (err) {
      return { ok: false, error: err.message || 'Extension install failed.' };
    }
  });
  ipcMain.handle('extensions:load', async () => {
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
      const target = session.defaultSession.getAllExtensions().find((e) => e.id === id);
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

app.whenReady().then(createMainWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
