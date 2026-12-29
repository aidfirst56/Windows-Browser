const webview = document.getElementById('webview');
const omnibox = document.getElementById('omnibox');
const extModal = document.getElementById('ext-modal');
const extUrl = document.getElementById('ext-url');
const extStatus = document.getElementById('ext-status');
const extList = document.getElementById('ext-list');

const LABELS = {
  en: {
    placeholder: 'Search the web or enter URL...',
    go: 'Go',
    langBtn: 'ع',
    extTitle: 'Extensions Manager',
    extPlaceholder: 'Paste Chrome Web Store URL or Extension ID...',
    install: 'Install',
    folder: 'Load Unpacked Folder',
    empty: 'No extensions installed yet.',
    remove: 'Remove',
    downloading: 'Downloading & unpacking from Chrome Web Store...',
    installed: 'Installed: ',
    loaded: 'Loaded: ',
  },
  ar: {
    placeholder: 'ابحث في الويب أو اكتب رابط الموقع...',
    go: 'انتقال',
    langBtn: 'EN',
    extTitle: 'إدارة الإضافات',
    extPlaceholder: 'الصق رابط إضافة من متجر كروم أو معرّفها...',
    install: 'تثبيت',
    folder: 'تحميل مجلد إضافة',
    empty: 'لا توجد إضافات مثبتة بعد.',
    remove: 'إزالة',
    downloading: 'جاري التنزيل وفك الضغط من متجر كروم...',
    installed: 'تم التثبيت: ',
    loaded: 'تم التحميل: ',
  },
};

let currentConfig = null;

function applyConfigUI(cfg) {
  currentConfig = cfg;
  const lang = cfg.language === 'ar' ? 'ar' : 'en';
  const isRtl = lang === 'ar';
  const t = LABELS[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  document.body.dataset.theme = cfg.theme === 'dark' ? 'dark' : 'light';
  document.documentElement.style.setProperty('--accent', cfg.accentColor || '#2563eb');

  document.getElementById('btn-back').textContent = isRtl ? '→' : '←';
  document.getElementById('btn-forward').textContent = isRtl ? '←' : '→';
  document.getElementById('btn-lang').textContent = t.langBtn;
  omnibox.placeholder = t.placeholder;
  document.getElementById('btn-go').textContent = t.go;
  document.getElementById('ext-title').textContent = t.extTitle;
  extUrl.placeholder = t.extPlaceholder;
  document.getElementById('btn-ext-install').textContent = t.install;
  document.getElementById('btn-ext-folder').textContent = t.folder;
}

window.desktopBrowser.getConfig().then((cfg) => {
  applyConfigUI(cfg);
  if (cfg.homeUrl) webview.src = cfg.homeUrl;
});

document.getElementById('btn-min').onclick = () => window.desktopBrowser.minimize();
document.getElementById('btn-max').onclick = () => window.desktopBrowser.maximize();
document.getElementById('btn-close').onclick = () => window.desktopBrowser.close();

document.getElementById('btn-lang').onclick = async () => {
  if (!currentConfig) return;
  const next = { ...currentConfig, language: currentConfig.language === 'ar' ? 'en' : 'ar' };
  await window.desktopBrowser.saveConfig(next);
  applyConfigUI(next);
};

document.getElementById('btn-theme').onclick = async () => {
  if (!currentConfig) return;
  const next = { ...currentConfig, theme: currentConfig.theme === 'dark' ? 'light' : 'dark' };
  await window.desktopBrowser.saveConfig(next);
  applyConfigUI(next);
};

document.getElementById('btn-back').onclick = () => webview.goBack();
document.getElementById('btn-forward').onclick = () => webview.goForward();
document.getElementById('btn-reload').onclick = () => webview.reload();

async function refreshExtensions() {
  const t = LABELS[currentConfig?.language === 'ar' ? 'ar' : 'en'];
  const items = await window.desktopBrowser.listExtensions();
  extList.innerHTML = '';
  if (!items.length) {
    const empty = document.createElement('li');
    empty.textContent = t.empty;
    extList.appendChild(empty);
    return;
  }
  items.forEach((item) => {
    const li = document.createElement('li');
    const title = document.createElement('span');
    title.textContent = item.name + ' (v' + item.version + ')';
    const removeBtn = document.createElement('button');
    removeBtn.textContent = t.remove;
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
  const t = LABELS[currentConfig?.language === 'ar' ? 'ar' : 'en'];
  const res = await window.desktopBrowser.loadExtension();
  extStatus.textContent = res.ok ? t.loaded + res.name : (res.error || '');
  await refreshExtensions();
};
document.getElementById('btn-ext-install').onclick = async () => {
  const t = LABELS[currentConfig?.language === 'ar' ? 'ar' : 'en'];
  const val = extUrl.value.trim();
  if (!val) return;
  extStatus.textContent = t.downloading;
  const res = await window.desktopBrowser.installStoreExtension(val);
  extStatus.textContent = res.ok ? t.installed + res.name : res.error;
  if (res.ok) extUrl.value = '';
  await refreshExtensions();
};

async function navigate(raw) {
  const value = raw.trim();
  if (!value) return;
  const cfg = currentConfig || (await window.desktopBrowser.getConfig());
  const isUrl = /^(https?:\/\/|localhost|\w+\.\w+)/i.test(value) && !value.includes(' ');
  const target = isUrl
    ? (/^https?:\/\//i.test(value) ? value : 'https://' + value)
    : cfg.searchQueryUrl + encodeURIComponent(value);
  webview.loadURL(target);
}

omnibox.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') navigate(omnibox.value);
});
document.getElementById('btn-go').onclick = () => navigate(omnibox.value);

webview.addEventListener('did-navigate', (e) => {
  omnibox.value = e.url;
});
