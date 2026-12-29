const tabStrip = document.getElementById('tab-strip');
const viewport = document.getElementById('viewport');
const omnibox = document.getElementById('omnibox');
const bookmarksBar = document.getElementById('bookmarks-bar');
const mainMenu = document.getElementById('main-menu');
const findBar = document.getElementById('find-bar');
const findInput = document.getElementById('find-input');
const findCount = document.getElementById('find-count');
const panelModal = document.getElementById('panel-modal');
const panelTitle = document.getElementById('panel-title');
const panelBody = document.getElementById('panel-body');
const toastEl = document.getElementById('toast');

const SEARCH_ENGINES = {
  google: { label: 'Google', url: 'https://www.google.com/search?q=' },
  bing: { label: 'Microsoft Bing', url: 'https://www.bing.com/search?q=' },
  duckduckgo: { label: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=' },
  brave: { label: 'Brave Search', url: 'https://search.brave.com/search?q=' },
};

const ACCENTS = ['#2563eb', '#0e7490', '#166534', '#9a3412', '#334155'];

const I18N = {
  en: {
    placeholder: 'Search the web or enter URL...',
    shieldOn: 'Privacy Shield is on',
    shieldOff: 'Privacy Shield is off',
    newTab: 'New tab',
    newWindow: 'New window',
    incognito: 'Incognito',
    history: 'History',
    downloads: 'Downloads',
    bookmarks: 'Bookmarks',
    extensions: 'Extensions',
    deleteData: 'Delete browsing data',
    zoom: 'Zoom',
    saveAs: 'Save as',
    image: 'Image',
    file: 'HTML',
    tools: 'Tools',
    find: 'Find...',
    print: 'Print...',
    translate: 'Translate page',
    customUi: 'Custom UI',
    exit: 'Exit',
    settings: 'Settings',
    help: 'Help',
    noBookmarks: 'Click the star icon in the address bar to add bookmarks',
    saved: 'Saved successfully',
    cleared: 'Browsing data cleared',
    bmAdded: 'Added to bookmarks',
    bmRemoved: 'Removed from bookmarks',
    emptyList: 'Nothing here yet.',
    searchPh: 'Search...',
    remove: 'Remove',
    clearAll: 'Clear all',
    showFolder: 'Show in folder',
    extInstall: 'Install',
    extFolder: 'Load Unpacked Folder',
    extUrlPh: 'Paste Chrome Web Store URL or Extension ID...',
    extDownloading: 'Downloading & unpacking from Chrome Web Store...',
    language: 'Language',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    accent: 'Accent Color',
    searchEngine: 'Search Engine',
    homeUrl: 'Home Page URL',
    showBookmarksBar: 'Show Bookmarks Bar',
    adBlocker: 'Ad & Tracker Blocker',
    doNotTrack: 'Send Do Not Track Header',
    save: 'Save',
    add: 'Add',
    version: 'Version',
    build: 'Build',
    engine: 'Engine',
    shortcutsTitle: 'Keyboard Shortcuts',
  },
  ar: {
    placeholder: 'ابحث في الويب أو اكتب رابط الموقع...',
    shieldOn: 'درع الخصوصية مفعّل',
    shieldOff: 'درع الخصوصية متوقف',
    newTab: 'لسان جديد',
    newWindow: 'نافذة جديدة',
    incognito: 'تصفح خفي',
    history: 'السجل',
    downloads: 'التنزيلات',
    bookmarks: 'المفضلة',
    extensions: 'الإضافات',
    deleteData: 'مسح بيانات التصفح',
    zoom: 'التكبير',
    saveAs: 'حفظ كـ',
    image: 'صورة',
    file: 'صفحة',
    tools: 'أدوات',
    find: 'بحث...',
    print: 'طباعة...',
    translate: 'ترجمة الصفحة',
    customUi: 'تخصيص الواجهة',
    exit: 'خروج',
    settings: 'الإعدادات',
    help: 'مساعدة',
    noBookmarks: 'اضغط على أيقونة النجمة في شريط العنوان لإضافة مواقع للمفضلة',
    saved: 'تم الحفظ بنجاح',
    cleared: 'تم مسح بيانات التصفح',
    bmAdded: 'تمت الإضافة إلى المفضلة',
    bmRemoved: 'تمت الإزالة من المفضلة',
    emptyList: 'لا توجد عناصر بعد.',
    searchPh: 'بحث...',
    remove: 'إزالة',
    clearAll: 'مسح الكل',
    showFolder: 'فتح المجلد',
    extInstall: 'تثبيت',
    extFolder: 'تحميل مجلد إضافة',
    extUrlPh: 'الصق رابط متجر كروم أو معرّف الإضافة...',
    extDownloading: 'جاري التنزيل وفك الضغط من متجر كروم...',
    language: 'اللغة',
    theme: 'المظهر',
    light: 'فاتح',
    dark: 'داكن',
    accent: 'لون التمييز',
    searchEngine: 'محرك البحث',
    homeUrl: 'رابط الصفحة الرئيسية',
    showBookmarksBar: 'إظهار شريط المفضلة',
    adBlocker: 'حاجب الإعلانات والمتتبعات',
    doNotTrack: 'إرسال طلب عدم التتبع',
    save: 'حفظ',
    add: 'إضافة',
    version: 'الإصدار',
    build: 'البناء',
    engine: 'النواة',
    shortcutsTitle: 'اختصارات لوحة المفاتيح',
  },
};

let appInfo = { version: '1.1.0', build: 2, incognito: false, partition: 'persist:default', chromium: '', electron: '' };
let config = null;
let bookmarks = [];
let tabs = [];
let activeTabId = null;
let zoomPercent = 100;
let toastTimer = null;

function t(key) {
  const lang = config?.language === 'ar' ? 'ar' : 'en';
  return I18N[lang][key] || I18N.en[key] || key;
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2400);
}

function applyConfig() {
  if (!config) return;
  const lang = config.language === 'ar' ? 'ar' : 'en';
  const isRtl = lang === 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  document.body.dataset.theme = config.theme === 'dark' || appInfo.incognito ? 'dark' : 'light';
  document.documentElement.style.setProperty('--accent', config.accentColor || '#2563eb');

  omnibox.placeholder = t('placeholder');
  document.getElementById('menu-lang-pill').textContent = isRtl ? 'AR' : 'EN';
  bookmarksBar.classList.toggle('hidden', config.showBookmarksBar === false);

  const shieldOn = Boolean(config.privacy?.adBlockerEnabled);
  document.getElementById('btn-shield').classList.toggle('shield-on', shieldOn);
  const banner = document.getElementById('menu-shield-toggle');
  banner.classList.toggle('on', shieldOn);
  banner.classList.toggle('off', !shieldOn);
  document.getElementById('menu-shield-text').textContent = shieldOn ? t('shieldOn') : t('shieldOff');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  document.getElementById('zoom-reset').textContent = zoomPercent + '%';
  document.getElementById('btn-back').style.transform = isRtl ? 'scaleX(-1)' : '';
  document.getElementById('btn-forward').style.transform = isRtl ? 'scaleX(-1)' : '';
}

function getActiveTab() {
  return tabs.find((item) => item.id === activeTabId) || tabs[0];
}

function getActiveWebview() {
  const tab = getActiveTab();
  return tab ? tab.webview : null;
}

function updateStarState() {
  const tab = getActiveTab();
  const url = tab ? tab.url : '';
  const starred = bookmarks.some((b) => b.url === url);
  document.getElementById('btn-star').classList.toggle('bookmarked', starred);
}

function renderTabs() {
  tabStrip.innerHTML = '';
  tabs.forEach((tab) => {
    const el = document.createElement('div');
    el.className = 'tab-item' + (tab.id === activeTabId ? ' active' : '');
    const title = document.createElement('span');
    title.className = 'tab-title';
    title.textContent = tab.title || t('newTab');
    const closeBtn = document.createElement('button');
    closeBtn.className = 'tab-close';
    closeBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    closeBtn.onclick = (e) => {
      e.stopPropagation();
      closeTab(tab.id);
    };
    el.onclick = () => switchTab(tab.id);
    el.appendChild(title);
    el.appendChild(closeBtn);
    tabStrip.appendChild(el);
  });
}

function renderBookmarksBar() {
  bookmarksBar.innerHTML = '';
  if (!bookmarks.length) {
    const span = document.createElement('span');
    span.className = 'bm-empty';
    span.textContent = t('noBookmarks');
    bookmarksBar.appendChild(span);
    return;
  }
  bookmarks.slice(0, 14).forEach((bm) => {
    const btn = document.createElement('button');
    btn.className = 'bm-chip';
    btn.textContent = bm.title || bm.url;
    btn.title = bm.url;
    btn.onclick = () => navigateTo(bm.url);
    bookmarksBar.appendChild(btn);
  });
}

function createTab(initialUrl) {
  const id = 'tab-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
  const url = initialUrl || (config?.homeUrl || 'https://www.google.com');
  const wv = document.createElement('webview');
  wv.setAttribute('allowpopups', '');
  wv.setAttribute('partition', appInfo.partition);
  wv.src = url;
  viewport.appendChild(wv);

  const tab = { id, url, title: t('newTab'), webview: wv };
  tabs.push(tab);

  wv.addEventListener('page-title-updated', (e) => {
    tab.title = e.title || tab.url;
    renderTabs();
  });
  wv.addEventListener('did-navigate', (e) => {
    tab.url = e.url;
    if (tab.id === activeTabId) {
      omnibox.value = e.url;
      updateStarState();
    }
    window.desktopBrowser.addHistory({ title: tab.title || e.url, url: e.url });
  });
  wv.addEventListener('did-navigate-in-page', (e) => {
    if (e.isMainFrame) {
      tab.url = e.url;
      if (tab.id === activeTabId) {
        omnibox.value = e.url;
        updateStarState();
      }
    }
  });
  wv.addEventListener('found-in-page', (e) => {
    const r = e.result;
    findCount.textContent = r.matches ? r.activeMatchOrdinal + '/' + r.matches : '0/0';
  });

  switchTab(id);
}

function switchTab(id) {
  activeTabId = id;
  tabs.forEach((tab) => {
    tab.webview.classList.toggle('inactive', tab.id !== id);
  });
  const active = getActiveTab();
  if (active) {
    omnibox.value = active.url;
    try {
      active.webview.setZoomFactor(zoomPercent / 100);
    } catch {}
  }
  renderTabs();
  updateStarState();
}

function closeTab(id) {
  if (tabs.length === 1) {
    window.desktopBrowser.close();
    return;
  }
  const idx = tabs.findIndex((item) => item.id === id);
  if (idx === -1) return;
  const [removed] = tabs.splice(idx, 1);
  removed.webview.remove();
  if (activeTabId === id) {
    const fallback = tabs[Math.min(idx, tabs.length - 1)];
    switchTab(fallback.id);
  } else {
    renderTabs();
  }
}

function navigateTo(raw) {
  const value = String(raw || '').trim();
  if (!value) return;
  const isUrl = /^(https?:\/\/|localhost|\w+\.\w+)/i.test(value) && !value.includes(' ');
  const engine = SEARCH_ENGINES[config?.searchEngine] || SEARCH_ENGINES.google;
  const target = isUrl
    ? (/^https?:\/\//i.test(value) ? value : 'https://' + value)
    : (config?.searchQueryUrl || engine.url) + encodeURIComponent(value);
  const wv = getActiveWebview();
  if (wv) wv.loadURL(target);
}

function setZoom(next) {
  zoomPercent = Math.min(250, Math.max(50, next));
  document.getElementById('zoom-reset').textContent = zoomPercent + '%';
  const wv = getActiveWebview();
  if (wv) {
    try { wv.setZoomFactor(zoomPercent / 100); } catch {}
  }
}

function closeMenu() {
  mainMenu.classList.add('hidden');
  document.getElementById('btn-menu').classList.remove('active');
}

function openPanel(title, builder) {
  closeMenu();
  panelTitle.textContent = title;
  panelBody.innerHTML = '';
  builder(panelBody);
  panelModal.classList.remove('hidden');
}

async function openHistoryPanel() {
  const list = await window.desktopBrowser.getHistory();
  openPanel(t('history'), (root) => {
    const top = document.createElement('div');
    top.className = 'inline-row';
    const search = document.createElement('input');
    search.className = 'field-input';
    search.placeholder = t('searchPh');
    const clearBtn = document.createElement('button');
    clearBtn.className = 'btn-secondary';
    clearBtn.textContent = t('clearAll');
    clearBtn.onclick = async () => {
      await window.desktopBrowser.clearHistory();
      showToast(t('cleared'));
      openHistoryPanel();
    };
    top.append(search, clearBtn);

    const container = document.createElement('div');
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '6px';

    const draw = (items) => {
      container.innerHTML = '';
      if (!items.length) {
        const empty = document.createElement('div');
        empty.className = 'status-line';
        empty.textContent = t('emptyList');
        container.appendChild(empty);
        return;
      }
      items.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'list-item';
        const meta = document.createElement('div');
        meta.className = 'meta';
        meta.style.cursor = 'pointer';
        meta.onclick = () => {
          navigateTo(item.url);
          panelModal.classList.add('hidden');
        };
        const title = document.createElement('div');
        title.className = 'title';
        title.textContent = item.title;
        const sub = document.createElement('div');
        sub.className = 'sub';
        sub.textContent = item.url;
        meta.append(title, sub);
        const del = document.createElement('button');
        del.className = 'btn-danger';
        del.textContent = t('remove');
        del.onclick = async () => {
          const next = await window.desktopBrowser.removeHistory(item.id);
          draw(next);
        };
        row.append(meta, del);
        container.appendChild(row);
      });
    };

    search.oninput = () => {
      const q = search.value.toLowerCase();
      draw(list.filter((i) => i.title.toLowerCase().includes(q) || i.url.toLowerCase().includes(q)));
    };
    draw(list);
    root.append(top, container);
  });
}

async function openDownloadsPanel() {
  const list = await window.desktopBrowser.getDownloads();
  openPanel(t('downloads'), (root) => {
    const clearBtn = document.createElement('button');
    clearBtn.className = 'btn-secondary';
    clearBtn.style.alignSelf = 'flex-end';
    clearBtn.textContent = t('clearAll');
    clearBtn.onclick = async () => {
      await window.desktopBrowser.clearDownloads();
      openDownloadsPanel();
    };
    root.appendChild(clearBtn);
    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'status-line';
      empty.textContent = t('emptyList');
      root.appendChild(empty);
      return;
    }
    list.forEach((dl) => {
      const row = document.createElement('div');
      row.className = 'list-item';
      const meta = document.createElement('div');
      meta.className = 'meta';
      const title = document.createElement('div');
      title.className = 'title';
      title.textContent = dl.fileName;
      const sub = document.createElement('div');
      sub.className = 'sub';
      sub.textContent = dl.status + (dl.totalBytes ? ' · ' + Math.round(dl.totalBytes / 1024) + ' KB' : '');
      meta.append(title, sub);
      if (dl.savePath) {
        const show = document.createElement('button');
        show.className = 'btn-secondary';
        show.textContent = t('showFolder');
        show.onclick = () => window.desktopBrowser.showDownload(dl.savePath);
        row.append(meta, show);
      } else {
        row.append(meta);
      }
      root.appendChild(row);
    });
  });
}

function openBookmarksPanel() {
  openPanel(t('bookmarks'), (root) => {
    const addRow = document.createElement('div');
    addRow.className = 'inline-row';
    const titleIn = document.createElement('input');
    titleIn.className = 'field-input';
    titleIn.placeholder = 'Title';
    const urlIn = document.createElement('input');
    urlIn.className = 'field-input';
    urlIn.placeholder = 'https://example.com';
    const addBtn = document.createElement('button');
    addBtn.className = 'btn-primary';
    addBtn.textContent = t('add');
    addBtn.onclick = async () => {
      if (!urlIn.value.trim()) return;
      const normalized = /^https?:\/\//i.test(urlIn.value.trim()) ? urlIn.value.trim() : 'https://' + urlIn.value.trim();
      bookmarks.unshift({ id: 'bm-' + Date.now(), title: titleIn.value.trim() || normalized, url: normalized });
      await window.desktopBrowser.saveBookmarks(bookmarks);
      renderBookmarksBar();
      updateStarState();
      openBookmarksPanel();
    };
    addRow.append(titleIn, urlIn, addBtn);
    root.appendChild(addRow);

    if (!bookmarks.length) {
      const empty = document.createElement('div');
      empty.className = 'status-line';
      empty.textContent = t('emptyList');
      root.appendChild(empty);
      return;
    }
    bookmarks.forEach((bm) => {
      const row = document.createElement('div');
      row.className = 'list-item';
      const meta = document.createElement('div');
      meta.className = 'meta';
      meta.style.cursor = 'pointer';
      meta.onclick = () => {
        navigateTo(bm.url);
        panelModal.classList.add('hidden');
      };
      const title = document.createElement('div');
      title.className = 'title';
      title.textContent = bm.title;
      const sub = document.createElement('div');
      sub.className = 'sub';
      sub.textContent = bm.url;
      meta.append(title, sub);
      const del = document.createElement('button');
      del.className = 'btn-danger';
      del.textContent = t('remove');
      del.onclick = async () => {
        bookmarks = bookmarks.filter((x) => x.id !== bm.id);
        await window.desktopBrowser.saveBookmarks(bookmarks);
        renderBookmarksBar();
        updateStarState();
        openBookmarksPanel();
      };
      row.append(meta, del);
      root.appendChild(row);
    });
  });
}

async function openExtensionsPanel() {
  const items = await window.desktopBrowser.listExtensions();
  openPanel(t('extensions'), (root) => {
    const installRow = document.createElement('div');
    installRow.className = 'inline-row';
    const urlInput = document.createElement('input');
    urlInput.className = 'field-input';
    urlInput.placeholder = t('extUrlPh');
    const installBtn = document.createElement('button');
    installBtn.className = 'btn-primary';
    installBtn.textContent = t('extInstall');
    installRow.append(urlInput, installBtn);

    const status = document.createElement('div');
    status.className = 'status-line';

    const folderBtn = document.createElement('button');
    folderBtn.className = 'btn-secondary';
    folderBtn.style.alignSelf = 'flex-start';
    folderBtn.textContent = t('extFolder');
    folderBtn.onclick = async () => {
      const res = await window.desktopBrowser.loadExtension();
      if (res.ok) {
        showToast(res.name);
        openExtensionsPanel();
      } else if (res.error) {
        status.textContent = res.error;
      }
    };

    installBtn.onclick = async () => {
      if (!urlInput.value.trim()) return;
      status.textContent = t('extDownloading');
      const res = await window.desktopBrowser.installStoreExtension(urlInput.value.trim());
      if (res.ok) {
        showToast(res.name);
        openExtensionsPanel();
      } else {
        status.textContent = res.error || 'Failed.';
      }
    };

    root.append(installRow, status, folderBtn);

    if (!items.length) {
      const empty = document.createElement('div');
      empty.className = 'status-line';
      empty.textContent = t('emptyList');
      root.appendChild(empty);
      return;
    }
    items.forEach((ext) => {
      const row = document.createElement('div');
      row.className = 'list-item';
      const meta = document.createElement('div');
      meta.className = 'meta';
      const title = document.createElement('div');
      title.className = 'title';
      title.textContent = ext.name;
      const sub = document.createElement('div');
      sub.className = 'sub';
      sub.textContent = 'v' + ext.version;
      meta.append(title, sub);
      const del = document.createElement('button');
      del.className = 'btn-danger';
      del.textContent = t('remove');
      del.onclick = async () => {
        await window.desktopBrowser.removeExtension(ext.id);
        openExtensionsPanel();
      };
      row.append(meta, del);
      root.appendChild(row);
    });
  });
}

function openSettingsPanel(focusCustomUi = false) {
  openPanel(focusCustomUi ? t('customUi') : t('settings'), (root) => {
    const saveNow = async (patch) => {
      config = {
        ...config,
        ...patch,
        privacy: { ...config.privacy, ...(patch.privacy || {}) },
      };
      await window.desktopBrowser.saveConfig(config);
      applyConfig();
      renderTabs();
      renderBookmarksBar();
    };

    const addToggleRow = (labelText, checked, onChange) => {
      const row = document.createElement('div');
      row.className = 'field-row';
      const label = document.createElement('span');
      label.textContent = labelText;
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = Boolean(checked);
      input.onchange = () => onChange(input.checked);
      row.append(label, input);
      root.appendChild(row);
    };

    // Language
    const langRow = document.createElement('div');
    langRow.className = 'field-row';
    const langLabel = document.createElement('span');
    langLabel.textContent = t('language');
    const langBtns = document.createElement('div');
    langBtns.className = 'inline-row';
    const enBtn = document.createElement('button');
    enBtn.className = config.language !== 'ar' ? 'btn-primary' : 'btn-secondary';
    enBtn.textContent = 'English';
    enBtn.onclick = async () => { await saveNow({ language: 'en' }); openSettingsPanel(focusCustomUi); };
    const arBtn = document.createElement('button');
    arBtn.className = config.language === 'ar' ? 'btn-primary' : 'btn-secondary';
    arBtn.textContent = 'العربية';
    arBtn.onclick = async () => { await saveNow({ language: 'ar' }); openSettingsPanel(focusCustomUi); };
    langBtns.append(enBtn, arBtn);
    langRow.append(langLabel, langBtns);
    root.appendChild(langRow);

    // Theme
    const themeRow = document.createElement('div');
    themeRow.className = 'field-row';
    const themeLabel = document.createElement('span');
    themeLabel.textContent = t('theme');
    const themeBtns = document.createElement('div');
    themeBtns.className = 'inline-row';
    const lBtn = document.createElement('button');
    lBtn.className = config.theme !== 'dark' ? 'btn-primary' : 'btn-secondary';
    lBtn.textContent = t('light');
    lBtn.onclick = async () => { await saveNow({ theme: 'light' }); openSettingsPanel(focusCustomUi); };
    const dBtn = document.createElement('button');
    dBtn.className = config.theme === 'dark' ? 'btn-primary' : 'btn-secondary';
    dBtn.textContent = t('dark');
    dBtn.onclick = async () => { await saveNow({ theme: 'dark' }); openSettingsPanel(focusCustomUi); };
    themeBtns.append(lBtn, dBtn);
    themeRow.append(themeLabel, themeBtns);
    root.appendChild(themeRow);

    // Accent swatches
    const accRow = document.createElement('div');
    accRow.className = 'field-row';
    const accLabel = document.createElement('span');
    accLabel.textContent = t('accent');
    const swatches = document.createElement('div');
    swatches.className = 'swatches';
    ACCENTS.forEach((hex) => {
      const s = document.createElement('button');
      s.className = 'swatch' + ((config.accentColor || '').toLowerCase() === hex ? ' active' : '');
      s.style.background = hex;
      s.onclick = async () => { await saveNow({ accentColor: hex }); openSettingsPanel(focusCustomUi); };
      swatches.appendChild(s);
    });
    accRow.append(accLabel, swatches);
    root.appendChild(accRow);

    addToggleRow(t('showBookmarksBar'), config.showBookmarksBar !== false, (v) => saveNow({ showBookmarksBar: v }));
    addToggleRow(t('adBlocker'), config.privacy?.adBlockerEnabled, (v) => saveNow({ privacy: { adBlockerEnabled: v } }));
    addToggleRow(t('doNotTrack'), config.privacy?.doNotTrack, (v) => saveNow({ privacy: { doNotTrack: v } }));

    if (!focusCustomUi) {
      // Search engine
      const engRow = document.createElement('div');
      engRow.className = 'field-row';
      const engLabel = document.createElement('span');
      engLabel.textContent = t('searchEngine');
      const select = document.createElement('select');
      select.className = 'field-input';
      select.style.width = '180px';
      Object.entries(SEARCH_ENGINES).forEach(([k, val]) => {
        const opt = document.createElement('option');
        opt.value = k;
        opt.textContent = val.label;
        opt.selected = config.searchEngine === k;
        select.appendChild(opt);
      });
      select.onchange = () => saveNow({ searchEngine: select.value, searchQueryUrl: SEARCH_ENGINES[select.value].url });
      engRow.append(engLabel, select);
      root.appendChild(engRow);

      // Home URL
      const homeRow = document.createElement('div');
      homeRow.className = 'inline-row';
      const homeIn = document.createElement('input');
      homeIn.className = 'field-input';
      homeIn.value = config.homeUrl || 'https://www.google.com';
      homeIn.placeholder = t('homeUrl');
      const homeSave = document.createElement('button');
      homeSave.className = 'btn-primary';
      homeSave.textContent = t('save');
      homeSave.onclick = async () => {
        await saveNow({ homeUrl: homeIn.value.trim() || 'https://www.google.com' });
        showToast(t('saved'));
      };
      homeRow.append(homeIn, homeSave);
      root.appendChild(homeRow);
    }

    // Version footer
    const about = document.createElement('div');
    about.className = 'about-grid';
    about.innerHTML =
      '<div class="about-box"><div class="k">' + t('version') + '</div><div class="v">v' + appInfo.version + '</div></div>' +
      '<div class="about-box"><div class="k">' + t('build') + '</div><div class="v">#' + appInfo.build + '</div></div>';
    root.appendChild(about);
  });
}

function openHelpPanel() {
  openPanel(t('help'), (root) => {
    const grid = document.createElement('div');
    grid.className = 'about-grid';
    grid.innerHTML =
      '<div class="about-box"><div class="k">' + t('version') + '</div><div class="v">v' + appInfo.version + '</div></div>' +
      '<div class="about-box"><div class="k">' + t('build') + '</div><div class="v">Build ' + appInfo.build + '</div></div>' +
      '<div class="about-box"><div class="k">Chromium</div><div class="v">' + (appInfo.chromium || '-') + '</div></div>' +
      '<div class="about-box"><div class="k">Electron</div><div class="v">' + (appInfo.electron || '-') + '</div></div>';
    root.appendChild(grid);

    const h = document.createElement('div');
    h.style.fontWeight = '600';
    h.style.fontSize = '13px';
    h.textContent = t('shortcutsTitle');
    root.appendChild(h);

    const shortcuts = [
      ['New Tab', 'Ctrl+T'],
      ['Close Tab', 'Ctrl+W'],
      ['New Window', 'Ctrl+N'],
      ['Incognito Window', 'Ctrl+Shift+N'],
      ['Focus Address Bar', 'Ctrl+L'],
      ['History / Downloads / Bookmarks', 'Ctrl+H / J / B'],
      ['Extensions Manager', 'Ctrl+Shift+E'],
      ['Find in Page', 'Ctrl+F'],
      ['Print / Fullscreen / DevTools', 'Ctrl+P / F11 / F12'],
      ['Settings', 'Ctrl+,'],
      ['Exit Browser', 'Ctrl+Shift+Q'],
    ];
    shortcuts.forEach(([label, keys]) => {
      const row = document.createElement('div');
      row.className = 'field-row';
      row.innerHTML = '<span>' + label + '</span><kbd style="font-family:monospace;font-size:11px;color:var(--muted)">' + keys + '</kbd>';
      root.appendChild(row);
    });
  });
}

async function handleAction(action) {
  closeMenu();
  const wv = getActiveWebview();
  if (action === 'new-tab') createTab();
  else if (action === 'new-window') window.desktopBrowser.newWindow();
  else if (action === 'incognito') window.desktopBrowser.newIncognito();
  else if (action === 'history') openHistoryPanel();
  else if (action === 'downloads') openDownloadsPanel();
  else if (action === 'bookmarks') openBookmarksPanel();
  else if (action === 'extensions') openExtensionsPanel();
  else if (action === 'clear-data') {
    await window.desktopBrowser.clearBrowsingData();
    showToast(t('cleared'));
  } else if (action === 'save-screenshot') {
    const res = await window.desktopBrowser.saveScreenshot();
    if (res.ok) showToast(t('saved'));
  } else if (action === 'save-pdf') {
    const res = await window.desktopBrowser.savePdf();
    if (res.ok) showToast(t('saved'));
  } else if (action === 'save-html') {
    const res = await window.desktopBrowser.saveHtml();
    if (res.ok) showToast(t('saved'));
  } else if (action === 'find') {
    findBar.classList.remove('hidden');
    findInput.focus();
    findInput.select();
  } else if (action === 'print') {
    if (wv) wv.print();
  } else if (action === 'devtools') {
    if (wv) wv.openDevTools();
  } else if (action === 'translate') {
    const tab = getActiveTab();
    if (tab && tab.url.startsWith('http')) {
      const lang = config?.language === 'ar' ? 'ar' : 'en';
      createTab('https://translate.google.com/translate?sl=auto&tl=' + lang + '&u=' + encodeURIComponent(tab.url));
    }
  } else if (action === 'custom-ui') openSettingsPanel(true);
  else if (action === 'settings') openSettingsPanel(false);
  else if (action === 'help') openHelpPanel();
  else if (action === 'exit') window.desktopBrowser.quitApp();
}

// Event Wiring
document.getElementById('btn-min').onclick = () => window.desktopBrowser.minimize();
document.getElementById('btn-max').onclick = () => window.desktopBrowser.maximize();
document.getElementById('btn-close').onclick = () => window.desktopBrowser.close();
document.getElementById('btn-new-tab').onclick = () => createTab();
document.getElementById('btn-back').onclick = () => getActiveWebview()?.goBack();
document.getElementById('btn-forward').onclick = () => getActiveWebview()?.goForward();
document.getElementById('btn-reload').onclick = () => getActiveWebview()?.reload();
document.getElementById('btn-home').onclick = () => navigateTo(config?.homeUrl || 'https://www.google.com');
document.getElementById('btn-tb-downloads').onclick = () => openDownloadsPanel();
document.getElementById('btn-tb-ext').onclick = () => openExtensionsPanel();

document.getElementById('btn-shield').onclick = async () => {
  config.privacy.adBlockerEnabled = !config.privacy.adBlockerEnabled;
  await window.desktopBrowser.saveConfig(config);
  applyConfig();
  showToast(config.privacy.adBlockerEnabled ? t('shieldOn') : t('shieldOff'));
};
document.getElementById('menu-shield-toggle').onclick = () => document.getElementById('btn-shield').click();

document.getElementById('btn-star').onclick = async () => {
  const tab = getActiveTab();
  if (!tab || !tab.url) return;
  const exists = bookmarks.some((b) => b.url === tab.url);
  if (exists) {
    bookmarks = bookmarks.filter((b) => b.url !== tab.url);
    showToast(t('bmRemoved'));
  } else {
    bookmarks.unshift({ id: 'bm-' + Date.now(), title: tab.title || tab.url, url: tab.url });
    showToast(t('bmAdded'));
  }
  await window.desktopBrowser.saveBookmarks(bookmarks);
  renderBookmarksBar();
  updateStarState();
};

document.getElementById('btn-menu').onclick = (e) => {
  e.stopPropagation();
  const isHidden = mainMenu.classList.contains('hidden');
  mainMenu.classList.toggle('hidden', !isHidden);
  document.getElementById('btn-menu').classList.toggle('active', isHidden);
};

mainMenu.querySelectorAll('[data-action]').forEach((btn) => {
  btn.addEventListener('click', () => handleAction(btn.getAttribute('data-action')));
});

document.getElementById('zoom-out').onclick = () => setZoom(zoomPercent - 10);
document.getElementById('zoom-in').onclick = () => setZoom(zoomPercent + 10);
document.getElementById('zoom-reset').onclick = () => setZoom(100);
document.getElementById('btn-fullscreen').onclick = () => {
  closeMenu();
  window.desktopBrowser.toggleFullscreen();
};

document.getElementById('panel-close').onclick = () => panelModal.classList.add('hidden');
panelModal.addEventListener('click', (e) => {
  if (e.target === panelModal) panelModal.classList.add('hidden');
});

document.addEventListener('click', (e) => {
  if (!mainMenu.classList.contains('hidden') && !mainMenu.contains(e.target) && !e.target.closest('#btn-menu')) {
    closeMenu();
  }
});

omnibox.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') navigateTo(omnibox.value);
});

findInput.addEventListener('input', () => {
  const q = findInput.value;
  const wv = getActiveWebview();
  if (!wv) return;
  if (q) wv.findInPage(q);
  else {
    wv.stopFindInPage('clearSelection');
    findCount.textContent = '';
  }
});
document.getElementById('find-next').onclick = () => findInput.value && getActiveWebview()?.findInPage(findInput.value, { forward: true, findNext: true });
document.getElementById('find-prev').onclick = () => findInput.value && getActiveWebview()?.findInPage(findInput.value, { forward: false, findNext: true });
document.getElementById('find-close').onclick = () => {
  findBar.classList.add('hidden');
  getActiveWebview()?.stopFindInPage('clearSelection');
};

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMenu();
    panelModal.classList.add('hidden');
    findBar.classList.add('hidden');
  } else if (e.key === 'F11') {
    e.preventDefault();
    window.desktopBrowser.toggleFullscreen();
  } else if (e.key === 'F12') {
    e.preventDefault();
    getActiveWebview()?.openDevTools();
  } else if (e.ctrlKey || e.metaKey) {
    const k = e.key.toLowerCase();
    if (k === 't') { e.preventDefault(); createTab(); }
    else if (k === 'w') { e.preventDefault(); if (activeTabId) closeTab(activeTabId); }
    else if (k === 'n' && e.shiftKey) { e.preventDefault(); window.desktopBrowser.newIncognito(); }
    else if (k === 'n') { e.preventDefault(); window.desktopBrowser.newWindow(); }
    else if (k === 'l') { e.preventDefault(); omnibox.focus(); omnibox.select(); }
    else if (k === 'h') { e.preventDefault(); openHistoryPanel(); }
    else if (k === 'j') { e.preventDefault(); openDownloadsPanel(); }
    else if (k === 'b') { e.preventDefault(); openBookmarksPanel(); }
    else if (k === 'e' && e.shiftKey) { e.preventDefault(); openExtensionsPanel(); }
    else if (k === 'd') { e.preventDefault(); document.getElementById('btn-star').click(); }
    else if (k === 'f') { e.preventDefault(); handleAction('find'); }
    else if (k === 'p') { e.preventDefault(); handleAction('print'); }
    else if (k === 's') { e.preventDefault(); handleAction('save-html'); }
    else if (k === 'r') { e.preventDefault(); getActiveWebview()?.reload(); }
    else if (k === ',') { e.preventDefault(); openSettingsPanel(false); }
    else if (k === '=' || k === '+') { e.preventDefault(); setZoom(zoomPercent + 10); }
    else if (k === '-') { e.preventDefault(); setZoom(zoomPercent - 10); }
    else if (k === '0') { e.preventDefault(); setZoom(100); }
    else if (k === 'delete' && e.shiftKey) { e.preventDefault(); handleAction('clear-data'); }
    else if (k === 'q' && e.shiftKey) { e.preventDefault(); window.desktopBrowser.quitApp(); }
  }
});

// Boot
(async function init() {
  appInfo = await window.desktopBrowser.getAppInfo();
  config = await window.desktopBrowser.getConfig();
  bookmarks = await window.desktopBrowser.getBookmarks();
  if (appInfo.incognito) {
    document.getElementById('incognito-badge').classList.remove('hidden');
  }
  applyConfig();
  renderBookmarksBar();
  createTab(config.homeUrl || 'https://www.google.com');
  window.desktopBrowser.onDownloadsUpdated(() => {
    if (!panelModal.classList.contains('hidden') && panelTitle.textContent === t('downloads')) {
      openDownloadsPanel();
    }
  });
})();
