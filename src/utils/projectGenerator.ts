import JSZip from 'jszip';
import { ACCENT_PRESETS, SEARCH_ENGINES } from '../data/defaults';
import type { BrowserSettings, ProjectFileEntry } from '../types/browser';

export function buildWindowsProjectFiles(settings: BrowserSettings): ProjectFileEntry[] {
  const accentHex =
    settings.theme === 'dark'
      ? ACCENT_PRESETS[settings.accent].dark
      : ACCENT_PRESETS[settings.accent].light;
  const searchEngine = SEARCH_ENGINES[settings.searchEngine];

  const packageJson = JSON.stringify(
    {
      name: 'desktop-chromium-browser',
      productName: 'DesktopBrowser',
      version: '1.1.0',
      buildNumber: 2,
      description: 'Windows Chromium desktop browser built with Electron.',
      author: 'DesktopBrowser',
      main: 'main.js',
      scripts: {
        start: 'electron .',
        'dist:win': 'electron-builder --win nsis',
        'dist:portable': 'electron-builder --win portable',
      },
      dependencies: {
        jszip: '^3.10.1',
      },
      devDependencies: {
        electron: '^33.2.0',
        'electron-builder': '^25.1.8',
      },
    },
    null,
    2
  );

  const builderYaml = `appId: com.desktopbrowser.chromium
productName: DesktopBrowser
directories:
  output: dist
files:
  - main.js
  - preload.js
  - renderer/**/*
  - config/**/*
win:
  executableName: DesktopBrowser
  signAndEditExecutable: false
  target:
    - nsis
nsis:
  oneClick: false
  allowToChangeInstallationDirectory: true
  createDesktopShortcut: true
  createStartMenuShortcut: true
  shortcutName: DesktopBrowser
  artifactName: "DesktopBrowser-Setup-\${version}.\${ext}"
`;

  const configJson = JSON.stringify(
    {
      browserName: settings.browserName || 'DesktopBrowser',
      language: settings.language,
      theme: settings.theme,
      accentColor: accentHex,
      tabLayout: settings.tabLayout,
      showBookmarksBar: settings.showBookmarksBar,
      micaBlur: settings.micaBlur,
      zoomPercent: settings.zoomPercent,
      searchEngine: searchEngine.key,
      searchQueryUrl: searchEngine.queryUrl,
      homeUrl: settings.homeUrl,
      privacy: {
        adBlockerEnabled: settings.adBlockerEnabled,
        privacyLevel: settings.privacyLevel,
        blockThirdPartyCookies: settings.blockThirdPartyCookies,
        httpsOnly: settings.httpsOnly,
        doNotTrack: settings.doNotTrack,
      },
      performance: {
        memorySaver: settings.memorySaver,
        hardwareAcceleration: settings.hardwareAcceleration,
        smoothScrolling: settings.smoothScrolling,
      },
    },
    null,
    2
  );

  const mainJs = `const { app, BrowserWindow, dialog, ipcMain, session } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const JSZip = require('jszip');

const configPath = path.join(__dirname, 'config', 'browser-config.json');
const bundledExtensionsDir = path.join(__dirname, 'extensions');
const userExtensionsDir = () => path.join(app.getPath('userData'), 'extensions');
const loadConfig = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));

// Chromium performance flags
const initialConfig = loadConfig();
if (!initialConfig.performance.hardwareAcceleration) {
  app.disableHardwareAcceleration();
}
if (initialConfig.performance.smoothScrolling) {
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
  if (magic !== 'Cr24') return buffer; // Already a raw ZIP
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
    return { ok: false, error: 'Please paste a valid Chrome Web Store URL or 32-character extension ID.' };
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
  await loadExtensionsFromDir(bundledExtensionsDir);
  await loadExtensionsFromDir(userExtensionsDir());

  const config = loadConfig();
  const win = new BrowserWindow({
    width: 1400,
    height: 880,
    minWidth: 960,
    minHeight: 620,
    title: config.browserName,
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
    fs.writeFileSync(configPath, JSON.stringify(nextConfig, null, 2), 'utf8');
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
`;

  const preloadJs = `const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopBrowser', {
  minimize: () => ipcRenderer.invoke('window:minimize'),
  maximize: () => ipcRenderer.invoke('window:maximize'),
  close: () => ipcRenderer.invoke('window:close'),
  getConfig: () => ipcRenderer.invoke('config:get'),
  saveConfig: (next) => ipcRenderer.invoke('config:save', next),
  listExtensions: () => ipcRenderer.invoke('extensions:list'),
  installStoreExtension: (urlOrId) => ipcRenderer.invoke('extensions:installStore', urlOrId),
  loadExtension: () => ipcRenderer.invoke('extensions:load'),
  removeExtension: (id) => ipcRenderer.invoke('extensions:remove', id),
});
`;

  const isRtl = settings.language === 'ar';
  const rendererHtml = `<!doctype html>
<html lang="${settings.language}" dir="${isRtl ? 'rtl' : 'ltr'}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${settings.browserName || 'Desktop Browser'}</title>
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body data-theme="${settings.theme === 'dark' ? 'dark' : 'light'}">
    <header class="titlebar">
      <div class="tab-strip" id="tab-strip"></div>
      <div class="window-controls">
        <button id="btn-min" title="Minimize">—</button>
        <button id="btn-max" title="Maximize">□</button>
        <button id="btn-close" class="danger" title="Close">×</button>
      </div>
    </header>

    <div class="toolbar">
      <button id="btn-back" title="Back">${isRtl ? '→' : '←'}</button>
      <button id="btn-forward" title="Forward">${isRtl ? '←' : '→'}</button>
      <button id="btn-reload" title="Reload">↻</button>
      <button id="btn-ext" title="Load Extension">🧩</button>
      <input id="omnibox" type="text" placeholder="Search with ${searchEngine.label} or enter URL..." />
      <button id="btn-go">Go</button>
    </div>

    <main class="viewport">
      <webview id="webview" src="https://${searchEngine.domain}" allowpopups></webview>
    </main>

    <div class="ext-modal hidden" id="ext-modal">
      <div class="ext-card">
        <div class="ext-header">
          <strong>Extensions Manager</strong>
          <button id="btn-ext-close" title="Close">×</button>
        </div>
        <div class="ext-install-row">
          <input id="ext-url" type="text" placeholder="Paste Chrome Web Store URL or Extension ID..." />
          <button id="btn-ext-install" class="primary">Install</button>
        </div>
        <div class="ext-status" id="ext-status"></div>
        <div class="ext-actions">
          <button id="btn-ext-folder">Load Unpacked Folder</button>
        </div>
        <ul class="ext-list" id="ext-list"></ul>
      </div>
    </div>

    <script src="./app.js"></script>
  </body>
</html>
`;

  const rendererCss = `:root {
  --accent: ${accentHex};
  --bg: #f3f5f8;
  --surface: #ffffff;
  --text: #0f172a;
  --border: rgba(15, 23, 42, 0.1);
}

[data-theme="dark"] {
  --bg: #111318;
  --surface: #191c24;
  --text: #f1f5f9;
  --border: rgba(255, 255, 255, 0.08);
}

* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  color: var(--text);
  font-family: "Segoe UI", system-ui, sans-serif;
}
.titlebar {
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  -webkit-app-region: drag;
  padding-inline-start: 10px;
}
.tab-strip { display: flex; gap: 6px; -webkit-app-region: no-drag; }
.window-controls { display: flex; -webkit-app-region: no-drag; }
.window-controls button {
  width: 44px; height: 40px; border: 0; background: transparent;
  color: var(--text); cursor: pointer;
}
.window-controls button:hover { background: var(--border); }
.window-controls button.danger:hover { background: #dc2626; color: #fff; }
.toolbar {
  display: flex; gap: 8px; padding: 8px 12px;
  background: var(--surface); border-bottom: 1px solid var(--border);
}
.toolbar input {
  flex: 1; height: 34px; padding: 0 12px; border-radius: 8px;
  border: 1px solid var(--border); background: var(--bg); color: var(--text);
}
.toolbar button {
  height: 34px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--border);
  background: transparent; color: var(--text); cursor: pointer;
}
.toolbar #btn-go { background: var(--accent); color: #fff; border-color: var(--accent); }
.viewport { flex: 1; }
webview { width: 100%; height: 100%; }
.hidden { display: none !important; }
.ext-modal {
  position: fixed; inset: 0; background: rgba(0, 0, 0, 0.45);
  display: flex; align-items: center; justify-content: center; z-index: 50;
}
.ext-card {
  width: min(520px, 92vw); background: var(--surface); border: 1px solid var(--border);
  border-radius: 12px; padding: 18px; display: flex; flex-direction: column; gap: 12px;
}
.ext-header { display: flex; justify-content: space-between; align-items: center; }
.ext-header button {
  width: 30px; height: 30px; border: 0; border-radius: 6px;
  background: transparent; color: var(--text); cursor: pointer; font-size: 18px;
}
.ext-install-row { display: flex; gap: 8px; }
.ext-install-row input {
  flex: 1; height: 36px; padding: 0 12px; border-radius: 8px;
  border: 1px solid var(--border); background: var(--bg); color: var(--text);
}
.ext-card button.primary {
  height: 36px; padding: 0 16px; border-radius: 8px; border: 0;
  background: var(--accent); color: #fff; cursor: pointer;
}
.ext-actions button {
  height: 32px; padding: 0 12px; border-radius: 8px;
  border: 1px solid var(--border); background: transparent; color: var(--text); cursor: pointer;
}
.ext-status { font-size: 12px; opacity: 0.85; min-height: 16px; }
.ext-list { list-style: none; display: flex; flex-direction: column; gap: 6px; max-height: 220px; overflow: auto; }
.ext-list li {
  display: flex; justify-content: space-between; align-items: center;
  padding: 8px 10px; border: 1px solid var(--border); border-radius: 8px; font-size: 13px;
}
.ext-list li button {
  border: 0; background: transparent; color: #dc2626; cursor: pointer; font-size: 12px;
}
`;

  const rendererJs = `const webview = document.getElementById('webview');
const omnibox = document.getElementById('omnibox');
const extModal = document.getElementById('ext-modal');
const extUrl = document.getElementById('ext-url');
const extStatus = document.getElementById('ext-status');
const extList = document.getElementById('ext-list');

document.getElementById('btn-min').onclick = () => window.desktopBrowser.minimize();
document.getElementById('btn-max').onclick = () => window.desktopBrowser.maximize();
document.getElementById('btn-close').onclick = () => window.desktopBrowser.close();

document.getElementById('btn-back').onclick = () => webview.goBack();
document.getElementById('btn-forward').onclick = () => webview.goForward();
document.getElementById('btn-reload').onclick = () => webview.reload();

async function refreshExtensions() {
  const items = await window.desktopBrowser.listExtensions();
  extList.innerHTML = '';
  if (!items.length) {
    const empty = document.createElement('li');
    empty.textContent = 'No extensions installed yet.';
    extList.appendChild(empty);
    return;
  }
  items.forEach((item) => {
    const li = document.createElement('li');
    const title = document.createElement('span');
    title.textContent = item.name + ' (v' + item.version + ')';
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.onclick = async () => {
      await window.desktopBrowser.removeExtension(item.id);
      await refreshExtensions();
    };
    li.appendChild(title);
    li.appendChild(removeBtn);
    extList.appendChild(li);
  });
}

document.getElementById('btn-ext').onclick = async () => {
  extModal.classList.remove('hidden');
  extStatus.textContent = '';
  await refreshExtensions();
};
document.getElementById('btn-ext-close').onclick = () => extModal.classList.add('hidden');
document.getElementById('btn-ext-folder').onclick = async () => {
  const res = await window.desktopBrowser.loadExtension();
  extStatus.textContent = res.ok ? 'Loaded: ' + res.name : (res.error || '');
  await refreshExtensions();
};
document.getElementById('btn-ext-install').onclick = async () => {
  const val = extUrl.value.trim();
  if (!val) return;
  extStatus.textContent = 'Downloading & unpacking from Chrome Web Store...';
  const res = await window.desktopBrowser.installStoreExtension(val);
  extStatus.textContent = res.ok ? 'Installed: ' + res.name : res.error;
  if (res.ok) extUrl.value = '';
  await refreshExtensions();
};

async function navigate(raw) {
  const value = raw.trim();
  if (!value) return;
  const config = await window.desktopBrowser.getConfig();
  const isUrl = /^(https?:\\/\\/|localhost|\\w+\\.\\w+)/i.test(value) && !value.includes(' ');
  const target = isUrl
    ? (/^https?:\\/\\//i.test(value) ? value : 'https://' + value)
    : config.searchQueryUrl + encodeURIComponent(value);
  webview.loadURL(target);
}

omnibox.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') navigate(omnibox.value);
});
document.getElementById('btn-go').onclick = () => navigate(omnibox.value);

webview.addEventListener('did-navigate', (e) => {
  omnibox.value = e.url;
});
`;

  const readmeMd = `# Desktop Browser (Windows / Chromium)

A modern Windows 10 / 11 desktop browser built on **Chromium** via **Electron**, featuring native **Mica** transparency, built-in ad/tracker blocking, **English default UI with full Arabic RTL support**, and unpacked Chromium extension loading.

## Included Configuration
- **Default Language**: ${settings.language === 'ar' ? 'Arabic (RTL)' : 'English (LTR) — Arabic RTL supported'}
- **Theme**: ${settings.theme}
- **Accent Color**: ${accentHex}
- **Search Engine**: ${searchEngine.label}
- **Tab Layout**: ${settings.tabLayout}
- **Ad & Tracker Blocker**: ${settings.adBlockerEnabled ? 'Enabled' : 'Disabled'}
- **Hardware Acceleration (GPU)**: ${settings.hardwareAcceleration ? 'Enabled' : 'Disabled'}

## Chrome Extensions Support
This browser includes a built-in **Extensions Manager** (click the puzzle button in the toolbar):
1. **Install from Chrome Web Store URL or ID**: Paste any \`chromewebstore.google.com\` link (or 32-character extension ID) and click **Install**. The browser downloads the official \`.crx\`, strips the CRX2/CRX3 header, unpacks it safely into \`userData/extensions/\`, and loads it automatically on every startup.
2. **Load Unpacked Folder**: Select a folder containing \`manifest.json\`, or place folders inside \`extensions/\` next to \`main.js\`.

> Note: The "Add to Chrome" button inside Google's store webpage itself relies on Chrome-only private APIs, so installing via the toolbar Extensions Manager URL box is used instead. Some extensions relying on unsupported Chrome APIs (such as Chrome Sync) may not work identically to Google Chrome.

## Build on Windows Locally

\`\`\`bash
npm install
npm start
npm run dist:win
\`\`\`

The Windows installer (\`.exe\`) will be created inside \`dist/\`.

## Build Automatically on GitHub Actions (No Local Tools Needed)
1. Upload all files (including \`.github/workflows/build-windows.yml\`) to a GitHub repository.
2. Open the **Actions** tab and run **Build Windows Browser**.
3. Download the built \`.exe\` installer from **Artifacts**.
`;

  return [
    {
      path: 'package.json',
      language: 'json',
      description: 'تعريف الحزمة وأوامر تشغيل وبناء ملف التثبيت لويندوز',
      content: packageJson,
    },
    {
      path: 'electron-builder.yml',
      language: 'yaml',
      description: 'إعدادات مُنشئ مثبت NSIS لنظام Windows',
      content: builderYaml,
    },
    {
      path: 'config/browser-config.json',
      language: 'json',
      description: 'ملف الإعدادات المولّد تلقائياً من اختياراتك الحالية (متضمناً اللغة)',
      content: configJson,
    },
    {
      path: 'main.js',
      language: 'js',
      description: 'العملية الرئيسية لنواة كروميوم وإدارة النافذة وحاجب الإعلانات وتحميل إضافات كروميوم',
      content: mainJs,
    },
    {
      path: 'preload.js',
      language: 'js',
      description: 'جسر أمان معزول يربط واجهة المستخدم بأوامر ويندوز وتحميل الإضافات',
      content: preloadJs,
    },
    {
      path: 'renderer/index.html',
      language: 'html',
      description: 'هيكل واجهة المتصفح الافتراضية بالإنجليزية مع دعم اتجاه العربية RTL',
      content: rendererHtml,
    },
    {
      path: 'renderer/styles.css',
      language: 'css',
      description: 'تنسيقات Fluent الحديثة المتوافقة مع السمة المختارة ولون التمييز',
      content: rendererCss,
    },
    {
      path: 'renderer/app.js',
      language: 'js',
      description: 'منطق التنقل والبحث وأزرار التحكم بنافذة ويندوز',
      content: rendererJs,
    },
    {
      path: '.github/workflows/build-windows.yml',
      language: 'yaml',
      description: 'سير عمل GitHub Actions لبناء ملف التثبيت (.exe) والنسخة المحمولة تلقائياً على ويندوز',
      content: `name: Build Windows Browser

on:
  workflow_dispatch:
  push:
    branches: [ main, master ]

jobs:
  build-win:
    runs-on: windows-latest
    env:
      CSC_IDENTITY_AUTO_DISCOVERY: false
    steps:
      - name: Checkout source
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install dependencies
        run: npm install

      - name: Build Windows Installer & Portable
        run: npm run dist:win

      - name: Upload Windows EXE
        uses: actions/upload-artifact@v4
        with:
          name: windows-desktop-browser
          path: dist/*.exe
`,
    },
    {
      path: 'README.md',
      language: 'md',
      description: 'دليل البدء السريع وأوامر استخراج ملف التثبيت والبناء عبر GitHub',
      content: readmeMd,
    },
  ];
}

export async function downloadProjectZip(settings: BrowserSettings): Promise<{ fileName: string; sizeLabel: string }> {
  const files = buildWindowsProjectFiles(settings);
  const zip = new JSZip();
  files.forEach((f) => {
    zip.file(f.path, f.content);
  });
  const blob = await zip.generateAsync({ type: 'blob' });
  const fileName = 'desktop-browser-windows-chromium.zip';
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  const kb = Math.max(1, Math.round(blob.size / 1024));
  return { fileName, sizeLabel: `${kb} كيلوبايت` };
}

export function downloadSingleFile(entry: ProjectFileEntry) {
  const blob = new Blob([entry.content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = entry.path.split('/').pop() || entry.path;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
