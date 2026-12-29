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
const panelSubtitle = document.getElementById('panel-subtitle');
const panelBody = document.getElementById('panel-body');
const hubNav = document.getElementById('hub-nav');
const hubSearch = document.getElementById('hub-search');
const toastEl = document.getElementById('toast');
const storeBar = document.getElementById('store-bar');
const storeBarTitle = document.getElementById('store-bar-title');
const storeBarSub = document.getElementById('store-bar-sub');
const storeBarStatus = document.getElementById('store-bar-status');
const storeBarManage = document.getElementById('store-bar-manage');
const storeBarInstall = document.getElementById('store-bar-install');
const btnTbExt = document.getElementById('btn-tb-ext');
const extToolbar = document.getElementById('ext-toolbar');

const CHROME_STORE_URL = 'https://chromewebstore.google.com/category/extensions';

const SEARCH_ENGINES = {
  google: { label: 'Google', domain: 'google.com', url: 'https://www.google.com/search?q=' },
  bing: { label: 'Microsoft Bing', domain: 'bing.com', url: 'https://www.bing.com/search?q=' },
  duckduckgo: { label: 'DuckDuckGo', domain: 'duckduckgo.com', url: 'https://duckduckgo.com/?q=' },
  brave: { label: 'Brave Search', domain: 'search.brave.com', url: 'https://search.brave.com/search?q=' },
};

const ACCENT_PRESETS = [
  { hex: '#2563eb', en: 'Windows Blue', ar: 'أزرق ويندوز' },
  { hex: '#0e7490', en: 'Calm Teal', ar: 'تركواز هادئ' },
  { hex: '#166534', en: 'Pine Green', ar: 'أخضر الصنوبر' },
  { hex: '#9a3412', en: 'Warm Copper', ar: 'نحاسي دافئ' },
  { hex: '#334155', en: 'Dark Slate', ar: 'أردوازي داكن' },
];

const ICONS = {
  appearance: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18 3 3 0 0 0 0-6 3 3 0 0 1 0-6"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  privacy: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 5-3.5 8.5-7 9.5C8.5 20.5 5 17 5 12V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
  performance: '<svg viewBox="0 0 24 24"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>',
  history: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  bookmarks: '<svg viewBox="0 0 24 24"><path d="M12 3l2.8 5.6 6.2.9-4.5 4.4 1.1 6.2L12 17.2 6.4 20.1l1.1-6.2L3 9.5l6.2-.9L12 3z"/></svg>',
  downloads: '<svg viewBox="0 0 24 24"><path d="M12 4v12M7 11l5 5 5-5M5 20h14"/></svg>',
  extensions: '<svg viewBox="0 0 24 24"><path d="M14.5 5.5a2 2 0 1 0-4 0H6a1 1 0 0 0-1 1v4a2 2 0 1 1 0 4v4a1 1 0 0 0 1 1h4a2 2 0 1 1 4 0h4a1 1 0 0 0 1-1v-4.5a2 2 0 1 0 0-4V6.5a1 1 0 0 0-1-1h-3.5z"/></svg>',
  about: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>',
  store: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4L10 14M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/></svg>',
};

const I18N = {
  en: {
    placeholder: 'Search the web or enter URL...',
    searchSettings: 'Search options...',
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
    cleared: 'Selected browsing data cleared',
    bmAdded: 'Added to bookmarks',
    bmRemoved: 'Removed from bookmarks',
    emptyList: 'Nothing here yet.',
    searchPh: 'Search...',
    remove: 'Remove',
    open: 'Open',
    openNewTab: 'New tab',
    clearAll: 'Clear all',
    showFolder: 'Show in folder',
    extInstall: 'Install',
    extFolder: 'Load Unpacked Folder',
    extUrlPh: 'Paste Chrome Web Store URL or 32-char ID...',
    extDownloading: 'Downloading & unpacking from Chrome Web Store...',
    extStoreTitle: 'Browse Chrome Web Store',
    extStoreDesc: 'Open any extension page in the store — a direct Install Extension bar will appear right at the top, or paste the link below.',
    extStoreBtn: 'Open Chrome Web Store',
    storeBarSub: 'One-click install directly into Desktop Browser (replaces Store button)',
    storeBarInstall: 'Install Extension',
    storeBarInstalling: 'Installing...',
    storeBarInstalled: 'Installed',
    storeBarRemove: 'Remove',
    storeBarManage: 'Manage',
    extOpen: 'Open',
    extSettings: 'Settings',
    extNoUi: 'Background extension (no popup or settings page)',
    extToolbarTip: 'Click any extension icon in the toolbar to open its popup, or click Settings on a card below to configure filters and options.',
    groupSettings: 'Preferences',
    groupLibrary: 'Library & Tools',
    navAppearance: 'Appearance',
    navSearch: 'Search & Startup',
    navPrivacy: 'Privacy & Security',
    navPerformance: 'Performance',
    navAbout: 'About & Shortcuts',
    subAppearance: 'Customize language, theme, accent color, and toolbar layout.',
    subSearch: 'Choose default search engine and start page behavior.',
    subPrivacy: 'Control blocking shields, tracking protection, and browsing data.',
    subPerformance: 'Tune Chromium hardware and scrolling performance.',
    subHistory: 'Sites visited recently — click to reopen or remove.',
    subBookmarks: 'Manage your saved websites and shortcuts bar.',
    subDownloads: 'Files downloaded in this browser.',
    subExtensions: 'Install extensions from Chrome Web Store or local folders.',
    subAbout: 'Version details, engine info, and keyboard shortcuts.',
    language: 'Language',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    lightDesc: 'Bright, crisp look for daytime browsing',
    darkDesc: 'Low-glare palette for comfortable night use',
    accent: 'Accent Color',
    searchEngine: 'Default Search Engine',
    homeUrl: 'Home Page URL',
    showBookmarksBar: 'Show Bookmarks Bar',
    showBookmarksBarDesc: 'Keep saved links visible beneath the address bar',
    compactMode: 'Compact Toolbar',
    compactModeDesc: 'Slim down toolbar padding for more reading space',
    defaultZoom: 'Default Page Zoom',
    adBlocker: 'Ad & Tracker Blocker',
    adBlockerDesc: 'Block known ad and tracking domains at the network layer',
    doNotTrack: 'Send Do Not Track Header',
    doNotTrackDesc: 'Ask websites not to track your browsing activity',
    httpsOnly: 'Prefer HTTPS Connections',
    httpsOnlyDesc: 'Upgrade sites to encrypted connections automatically',
    hwAccel: 'Hardware Acceleration',
    hwAccelDesc: 'Use GPU acceleration when available (applies on restart)',
    smoothScroll: 'Smooth Scrolling',
    smoothScrollDesc: 'Enable smoother page scrolling motion',
    clearSelected: 'Clear Selected Data',
    today: 'Today',
    earlier: 'Earlier',
    save: 'Save',
    add: 'Add',
    version: 'Version',
    build: 'Build',
    blocked: 'Blocked',
    shortcutsTitle: 'Keyboard Shortcuts',
    copied: 'URL copied',
  },
  ar: {
    placeholder: 'ابحث في الويب أو اكتب رابط الموقع...',
    searchSettings: 'ابحث داخل الخيارات...',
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
    cleared: 'تم مسح البيانات المحددة',
    bmAdded: 'تمت الإضافة إلى المفضلة',
    bmRemoved: 'تمت الإزالة من المفضلة',
    emptyList: 'لا توجد عناصر بعد.',
    searchPh: 'بحث...',
    remove: 'إزالة',
    open: 'فتح',
    openNewTab: 'لسان جديد',
    clearAll: 'مسح الكل',
    showFolder: 'فتح المجلد',
    extInstall: 'تثبيت',
    extFolder: 'تحميل مجلد إضافة',
    extUrlPh: 'الصق رابط إضافة من متجر كروم أو معرّفها...',
    extDownloading: 'جاري التنزيل وفك الضغط من متجر كروم...',
    extStoreTitle: 'تصفح متجر كروم للإضافات',
    extStoreDesc: 'افتح صفحة أي إضافة في المتجر وسيظهر لك شريط تثبيت مباشر في الأعلى بضغطة واحدة، أو الصق الرابط بالأسفل.',
    extStoreBtn: 'فتح متجر كروم للإضافات',
    storeBarSub: 'تثبيت مباشر بضغطة واحدة داخل المتصفح (بديل زر المتجر)',
    storeBarInstall: 'تثبيت الإضافة',
    storeBarInstalling: 'جاري التثبيت...',
    storeBarInstalled: 'مُثبّتة',
    storeBarRemove: 'إزالة',
    storeBarManage: 'الإضافات',
    extOpen: 'فتح',
    extSettings: 'الإعدادات',
    extNoUi: 'إضافة تعمل في الخلفية (بدون نافذة أو صفحة إعدادات)',
    extToolbarTip: 'اضغط على أيقونة أي إضافة في الشريط العلوي لفتح نافذة التحكم الخاصة بها، أو اضغط الإعدادات بالأسفل لضبط خياراتها وفلاترها.',
    groupSettings: 'التفضيلات',
    groupLibrary: 'المكتبة والأدوات',
    navAppearance: 'المظهر والتخصيص',
    navSearch: 'البحث والبدء',
    navPrivacy: 'الخصوصية والأمان',
    navPerformance: 'الأداء والسرعة',
    navAbout: 'حول المتصفح',
    subAppearance: 'تحكم في اللغة والسمة ولون التمييز وتخطيط شريط الأدوات.',
    subSearch: 'اختر محرك البحث الافتراضي ورابط صفحة البداية.',
    subPrivacy: 'تحكم في حاجب الإعلانات والحماية ومسح بيانات التصفح.',
    subPerformance: 'ضبط تسريع الرسوميات وسلاسة التصفح لنواة كروميوم.',
    subHistory: 'المواقع التي زرتها مؤخراً — اضغط لفتحها أو إزالتها.',
    subBookmarks: 'إدارة مواقعك المحفوظة وشريط المفضلة.',
    subDownloads: 'قائمة الملفات التي تم تنزيلها داخل المتصفح.',
    subExtensions: 'تثبيت إضافات متجر كروم أو مجلدات الإضافات غير المضغوطة.',
    subAbout: 'رقم الإصدار والبناء وتفاصيل النواة واختصارات لوحة المفاتيح.',
    language: 'اللغة',
    theme: 'المظهر',
    light: 'فاتح',
    dark: 'داكن',
    lightDesc: 'واجهة مشرقة وواضحة للعمل النهاري',
    darkDesc: 'ألوان مريحة للعين في الإضاءة الهادئة',
    accent: 'لون التمييز',
    searchEngine: 'محرك البحث الافتراضي',
    homeUrl: 'رابط الصفحة الرئيسية',
    showBookmarksBar: 'إظهار شريط المفضلة',
    showBookmarksBarDesc: 'عرض الروابط المحفوظة أسفل شريط العنوان',
    compactMode: 'الشريط المدمج',
    compactModeDesc: 'تقليص ارتفاع الأشرطة لمساحة قراءة أوسع',
    defaultZoom: 'تكبير الصفحات الافتراضي',
    adBlocker: 'حاجب الإعلانات والمتتبعات',
    adBlockerDesc: 'يمنع تحميل نطاقات الإعلانات والتتبع تلقائياً',
    doNotTrack: 'إرسال طلب عدم التتبع',
    doNotTrackDesc: 'يطلب من المواقع عدم تتبع نشاط تصفحك',
    httpsOnly: 'تفضيل الاتصال المشفر HTTPS',
    httpsOnlyDesc: 'الترقية التلقائية للاتصالات الآمنة متى توفرت',
    hwAccel: 'تسريع الرسوميات',
    hwAccelDesc: 'الاستفادة من بطاقة الشاشة (يطبق بعد إعادة التشغيل)',
    smoothScroll: 'التمرير الانسيابي',
    smoothScrollDesc: 'حركة تمرير أكثر سلاسة داخل الصفحات',
    clearSelected: 'مسح البيانات المحددة',
    today: 'اليوم',
    earlier: 'سابقاً',
    save: 'حفظ',
    add: 'إضافة',
    version: 'الإصدار',
    build: 'البناء',
    blocked: 'المحجوب',
    shortcutsTitle: 'اختصارات لوحة المفاتيح',
    copied: 'تم نسخ الرابط',
  },
};

let appInfo = { version: '2.0.0', build: 6, incognito: false, partition: '', userAgent: '', chromium: '', electron: '', blockedCount: 0 };
let config = null;
let bookmarks = [];
let installedExtensions = [];
let storeBarBusy = false;
let tabs = [];
let activeTabId = null;
let activeHubSection = 'appearance';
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

function getDomainLetter(url) {
  try {
    const u = new URL(url);
    return (u.hostname.replace(/^www\./, '')[0] || 'W').toUpperCase();
  } catch {
    return 'W';
  }
}

function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString(config?.language === 'ar' ? 'ar-SA' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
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
  hubSearch.placeholder = t('searchSettings');
  document.getElementById('hub-brand-name').textContent = config.browserName || 'Desktop Browser';
  document.getElementById('hub-brand-ver').textContent = 'v' + appInfo.version + ' · Build ' + appInfo.build;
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

  const toolbar = document.querySelector('.toolbar');
  if (toolbar) toolbar.style.padding = config.compactMode ? '4px 10px' : '7px 12px';
  updateStoreBar();
}

async function saveConfigPatch(patch) {
  config = {
    ...config,
    ...patch,
    privacy: { ...config.privacy, ...(patch.privacy || {}) },
    performance: { ...config.performance, ...(patch.performance || {}) },
  };
  await window.desktopBrowser.saveConfig(config);
  applyConfig();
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
  document.getElementById('btn-star').classList.toggle('bookmarked', bookmarks.some((b) => b.url === url));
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
    el.append(title, closeBtn);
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

function parseStoreExtensionUrl(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    const isStore =
      (u.hostname === 'chromewebstore.google.com' && u.pathname.includes('/detail/')) ||
      (u.hostname === 'chrome.google.com' && u.pathname.includes('/webstore/detail/'));
    if (!isStore) return null;
    const match = u.pathname.match(/\/([a-p]{32})(?:\/|$)/);
    if (!match) return null;
    const slugMatch = u.pathname.match(/\/detail\/([^/]+)\/[a-p]{32}/);
    const slugName = slugMatch
      ? decodeURIComponent(slugMatch[1]).replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
      : 'Chrome Extension';
    return { id: match[1], name: slugName, url };
  } catch {
    return null;
  }
}

function renderToolbarExtensions() {
  if (!extToolbar) return;
  extToolbar.innerHTML = '';
  installedExtensions.slice(0, 8).forEach((ext) => {
    const btn = document.createElement('button');
    btn.className = 'ext-tb-btn';
    btn.title = ext.name + (ext.hasPopup || ext.hasOptions ? '' : ' (' + t('extNoUi') + ')');
    if (ext.iconDataUrl) {
      const img = document.createElement('img');
      img.src = ext.iconDataUrl;
      img.alt = ext.name;
      btn.appendChild(img);
    } else {
      btn.innerHTML = ICONS.extensions;
    }
    btn.onclick = async () => {
      if (ext.hasPopup) {
        const res = await window.desktopBrowser.openExtensionPopup(ext.id);
        if (res && !res.ok && res.error) showToast(res.error);
      } else if (ext.hasOptions) {
        const res = await window.desktopBrowser.openExtensionOptions(ext.id);
        if (res && !res.ok && res.error) showToast(res.error);
      } else {
        openHub('extensions');
      }
    };
    extToolbar.appendChild(btn);
  });
}

async function refreshExtensionsCache() {
  try {
    installedExtensions = await window.desktopBrowser.listExtensions();
  } catch {
    installedExtensions = [];
  }
  renderToolbarExtensions();
}

function updateStoreBar() {
  const tab = getActiveTab();
  const detected = tab ? parseStoreExtensionUrl(tab.url) : null;
  btnTbExt.classList.toggle('ext-ready', Boolean(detected));
  if (!detected) {
    storeBar.classList.add('hidden');
    return;
  }

  const cleanTitle =
    tab.title && tab.title !== t('newTab') && !tab.title.startsWith('http')
      ? tab.title.replace(/\s*[-–|]\s*Chrome Web Store.*$/i, '').trim()
      : detected.name;

  storeBarTitle.textContent = cleanTitle || detected.name;
  storeBarSub.textContent = t('storeBarSub') + ' · ' + detected.id.slice(0, 8) + '...';
  storeBarManage.textContent = t('storeBarManage');

  const existing = installedExtensions.find((e) => e.storeId === detected.id);
  storeBar.classList.remove('hidden');

  if (storeBarBusy) {
    storeBarInstall.disabled = true;
    storeBarInstall.textContent = t('storeBarInstalling');
    return;
  }

  storeBarInstall.disabled = false;
  if (existing) {
    storeBarStatus.className = 'store-bar-status ok';
    storeBarStatus.textContent = t('storeBarInstalled');
    storeBarStatus.classList.remove('hidden');
    storeBarManage.classList.remove('hidden');
    storeBarInstall.className = 'btn-danger';
    storeBarInstall.textContent = t('storeBarRemove');
    storeBarInstall.onclick = async () => {
      storeBarBusy = true;
      updateStoreBar();
      await window.desktopBrowser.removeExtension(existing.id);
      await refreshExtensionsCache();
      storeBarBusy = false;
      storeBarStatus.classList.add('hidden');
      showToast(t('remove'));
      updateStoreBar();
    };
  } else {
    storeBarManage.classList.add('hidden');
    storeBarInstall.className = 'btn-primary';
    storeBarInstall.textContent = t('storeBarInstall');
    storeBarInstall.onclick = async () => {
      storeBarBusy = true;
      storeBarStatus.className = 'store-bar-status';
      storeBarStatus.textContent = t('extDownloading');
      storeBarStatus.classList.remove('hidden');
      updateStoreBar();
      const res = await window.desktopBrowser.installStoreExtension(detected.id);
      storeBarBusy = false;
      if (res && res.ok) {
        await refreshExtensionsCache();
        showToast((res.name || cleanTitle) + ' — ' + t('storeBarInstalled'));
        storeBarStatus.className = 'store-bar-status ok';
        storeBarStatus.textContent = t('storeBarInstalled');
      } else {
        storeBarStatus.className = 'store-bar-status err';
        storeBarStatus.textContent = (res && res.error) || 'Installation failed.';
        storeBarStatus.title = storeBarStatus.textContent;
      }
      updateStoreBar();
    };
  }
}

storeBarManage.onclick = () => openHub('extensions');

function getTabWebContentsId(tab) {
  try {
    return tab && tab.webview ? tab.webview.getWebContentsId() : null;
  } catch {
    return null;
  }
}

function notifyActiveTabToExtensions(tab) {
  const wcId = getTabWebContentsId(tab);
  if (wcId && window.desktopBrowser.selectActiveTab) {
    window.desktopBrowser.selectActiveTab(wcId);
  }
}

function createTab(initialUrl, { activate = true, onReady = null } = {}) {
  const id = 'tab-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
  const url = initialUrl || (config?.homeUrl || 'https://www.google.com');
  const wv = document.createElement('webview');
  wv.setAttribute('allowpopups', '');
  if (appInfo.partition) {
    wv.setAttribute('partition', appInfo.partition);
  }
  if (appInfo.userAgent) {
    wv.setAttribute('useragent', appInfo.userAgent);
  }
  wv.src = url;
  viewport.appendChild(wv);

  const tab = { id, url, title: t('newTab'), webview: wv };
  tabs.push(tab);

  let readyNotified = false;
  wv.addEventListener('dom-ready', () => {
    if (!readyNotified && typeof onReady === 'function') {
      readyNotified = true;
      const wcId = getTabWebContentsId(tab);
      if (wcId) onReady(wcId);
    }
    if (tab.id === activeTabId) notifyActiveTabToExtensions(tab);
  });
  wv.addEventListener('page-title-updated', (e) => {
    tab.title = e.title || tab.url;
    renderTabs();
    if (tab.url && e.title) {
      window.desktopBrowser.updateHistoryTitle({ url: tab.url, title: e.title });
    }
    if (tab.id === activeTabId) updateStoreBar();
  });
  wv.addEventListener('did-navigate', (e) => {
    tab.url = e.url;
    if (tab.id === activeTabId) {
      omnibox.value = e.url;
      updateStarState();
      storeBarStatus.classList.add('hidden');
      updateStoreBar();
      notifyActiveTabToExtensions(tab);
    }
    window.desktopBrowser.addHistory({ title: tab.title, url: e.url });
  });
  wv.addEventListener('did-navigate-in-page', (e) => {
    if (e.isMainFrame) {
      tab.url = e.url;
      if (tab.id === activeTabId) {
        omnibox.value = e.url;
        updateStarState();
        storeBarStatus.classList.add('hidden');
        updateStoreBar();
        notifyActiveTabToExtensions(tab);
      }
    }
  });
  wv.addEventListener('found-in-page', (e) => {
    const r = e.result;
    findCount.textContent = r.matches ? r.activeMatchOrdinal + '/' + r.matches : '0/0';
  });

  if (activate) {
    switchTab(id);
  } else {
    wv.classList.add('inactive');
    renderTabs();
  }
  return tab;
}

function switchTab(id) {
  activeTabId = id;
  tabs.forEach((tab) => {
    tab.webview.classList.toggle('inactive', tab.id !== id);
  });
  const active = getActiveTab();
  if (active) {
    omnibox.value = active.url;
    try { active.webview.setZoomFactor(zoomPercent / 100); } catch {}
    notifyActiveTabToExtensions(active);
  }
  renderTabs();
  updateStarState();
  storeBarStatus.classList.add('hidden');
  updateStoreBar();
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
    switchTab(tabs[Math.min(idx, tabs.length - 1)].id);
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

function makeToggleRow(titleText, descText, checked, onChange) {
  const row = document.createElement('div');
  row.className = 'setting-row';
  const left = document.createElement('div');
  const title = document.createElement('div');
  title.className = 's-title';
  title.textContent = titleText;
  left.appendChild(title);
  if (descText) {
    const desc = document.createElement('div');
    desc.className = 's-desc';
    desc.textContent = descText;
    left.appendChild(desc);
  }
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'switch' + (checked ? ' on' : '');
  btn.onclick = () => {
    const next = !btn.classList.contains('on');
    btn.classList.toggle('on', next);
    onChange(next);
  };
  row.append(left, btn);
  return row;
}

function getHubItems() {
  return [
    { group: t('groupSettings'), id: 'appearance', label: t('navAppearance'), sub: t('subAppearance'), icon: ICONS.appearance },
    { group: t('groupSettings'), id: 'search', label: t('navSearch'), sub: t('subSearch'), icon: ICONS.search },
    { group: t('groupSettings'), id: 'privacy', label: t('navPrivacy'), sub: t('subPrivacy'), icon: ICONS.privacy },
    { group: t('groupSettings'), id: 'performance', label: t('navPerformance'), sub: t('subPerformance'), icon: ICONS.performance },
    { group: t('groupLibrary'), id: 'history', label: t('history'), sub: t('subHistory'), icon: ICONS.history },
    { group: t('groupLibrary'), id: 'bookmarks', label: t('bookmarks'), sub: t('subBookmarks'), icon: ICONS.bookmarks, badge: bookmarks.length },
    { group: t('groupLibrary'), id: 'downloads', label: t('downloads'), sub: t('subDownloads'), icon: ICONS.downloads },
    { group: t('groupLibrary'), id: 'extensions', label: t('extensions'), sub: t('subExtensions'), icon: ICONS.extensions },
    { group: t('groupLibrary'), id: 'about', label: t('navAbout'), sub: t('subAbout'), icon: ICONS.about },
  ];
}

function renderHubNav(filter = '') {
  const q = filter.trim().toLowerCase();
  const items = getHubItems().filter((i) => !q || i.label.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q));
  hubNav.innerHTML = '';
  let lastGroup = '';
  items.forEach((item) => {
    if (item.group !== lastGroup) {
      lastGroup = item.group;
      const g = document.createElement('div');
      g.className = 'hub-nav-group';
      g.textContent = item.group;
      hubNav.appendChild(g);
    }
    const btn = document.createElement('button');
    btn.className = 'hub-nav-item' + (item.id === activeHubSection ? ' active' : '');
    btn.innerHTML = item.icon + '<span>' + item.label + '</span>' + (item.badge ? '<span class="nav-badge">' + item.badge + '</span>' : '');
    btn.onclick = () => openHub(item.id);
    hubNav.appendChild(btn);
  });
}

async function openHub(sectionId = 'appearance') {
  closeMenu();
  activeHubSection = sectionId;
  const meta = getHubItems().find((i) => i.id === sectionId) || getHubItems()[0];
  panelTitle.textContent = meta.label;
  panelSubtitle.textContent = meta.sub;
  renderHubNav(hubSearch.value);
  panelBody.innerHTML = '';
  panelModal.classList.remove('hidden');

  if (sectionId === 'appearance') renderAppearance(panelBody);
  else if (sectionId === 'search') renderSearch(panelBody);
  else if (sectionId === 'privacy') await renderPrivacy(panelBody);
  else if (sectionId === 'performance') renderPerformance(panelBody);
  else if (sectionId === 'history') await renderHistory(panelBody);
  else if (sectionId === 'bookmarks') renderBookmarks(panelBody);
  else if (sectionId === 'downloads') await renderDownloads(panelBody);
  else if (sectionId === 'extensions') await renderExtensions(panelBody);
  else if (sectionId === 'about') renderAbout(panelBody);
}

function renderAppearance(root) {
  // Language cards
  const langSec = document.createElement('div');
  langSec.className = 'section-block';
  langSec.innerHTML = '<div class="section-label">' + t('language') + '</div>';
  const langGrid = document.createElement('div');
  langGrid.className = 'card-grid-2';
  [
    { id: 'en', title: 'English', desc: 'Default interface (LTR)' },
    { id: 'ar', title: 'العربية', desc: 'دعم كامل من اليمين إلى اليسار (RTL)' },
  ].forEach((opt) => {
    const card = document.createElement('button');
    card.className = 'choice-card' + ((config.language || 'en') === opt.id ? ' active' : '');
    card.innerHTML = '<div class="c-title">' + opt.title + '</div><div class="c-desc">' + opt.desc + '</div>';
    card.onclick = async () => { await saveConfigPatch({ language: opt.id }); openHub('appearance'); };
    langGrid.appendChild(card);
  });
  langSec.appendChild(langGrid);

  // Theme cards
  const themeSec = document.createElement('div');
  themeSec.className = 'section-block';
  themeSec.innerHTML = '<div class="section-label">' + t('theme') + '</div>';
  const themeGrid = document.createElement('div');
  themeGrid.className = 'card-grid-2';
  [
    { id: 'light', title: t('light'), desc: t('lightDesc') },
    { id: 'dark', title: t('dark'), desc: t('darkDesc') },
  ].forEach((opt) => {
    const card = document.createElement('button');
    card.className = 'choice-card' + ((config.theme || 'light') === opt.id ? ' active' : '');
    card.innerHTML = '<div class="c-title">' + opt.title + '</div><div class="c-desc">' + opt.desc + '</div>';
    card.onclick = async () => { await saveConfigPatch({ theme: opt.id }); openHub('appearance'); };
    themeGrid.appendChild(card);
  });
  themeSec.appendChild(themeGrid);

  // Accent swatches
  const accSec = document.createElement('div');
  accSec.className = 'section-block';
  accSec.innerHTML = '<div class="section-label">' + t('accent') + '</div>';
  const swatches = document.createElement('div');
  swatches.className = 'swatches';
  ACCENT_PRESETS.forEach((p) => {
    const pill = document.createElement('button');
    pill.className = 'swatch-pill' + ((config.accentColor || '#2563eb').toLowerCase() === p.hex ? ' active' : '');
    pill.innerHTML = '<span class="swatch-dot" style="background:' + p.hex + '"></span><span>' + (config.language === 'ar' ? p.ar : p.en) + '</span>';
    pill.onclick = async () => { await saveConfigPatch({ accentColor: p.hex }); openHub('appearance'); };
    swatches.appendChild(pill);
  });
  accSec.appendChild(swatches);

  // Toggles group
  const group = document.createElement('div');
  group.className = 'setting-group';
  group.appendChild(makeToggleRow(t('showBookmarksBar'), t('showBookmarksBarDesc'), config.showBookmarksBar !== false, (v) => saveConfigPatch({ showBookmarksBar: v })));
  group.appendChild(makeToggleRow(t('compactMode'), t('compactModeDesc'), Boolean(config.compactMode), (v) => saveConfigPatch({ compactMode: v })));

  const zoomRow = document.createElement('div');
  zoomRow.className = 'setting-row';
  const zoomLeft = document.createElement('div');
  zoomLeft.innerHTML = '<div class="s-title">' + t('defaultZoom') + '</div>';
  const zoomRight = document.createElement('div');
  zoomRight.className = 'inline-row';
  const range = document.createElement('input');
  range.type = 'range';
  range.min = 50;
  range.max = 200;
  range.step = 10;
  range.value = zoomPercent;
  const valSpan = document.createElement('span');
  valSpan.className = 'status-pill';
  valSpan.textContent = zoomPercent + '%';
  range.oninput = () => {
    setZoom(Number(range.value));
    valSpan.textContent = zoomPercent + '%';
  };
  zoomRight.append(range, valSpan);
  zoomRow.append(zoomLeft, zoomRight);
  group.appendChild(zoomRow);

  root.append(langSec, themeSec, accSec, group);
}

function renderSearch(root) {
  const sec = document.createElement('div');
  sec.className = 'section-block';
  sec.innerHTML = '<div class="section-label">' + t('searchEngine') + '</div>';
  const grid = document.createElement('div');
  grid.className = 'card-grid-2';
  Object.entries(SEARCH_ENGINES).forEach(([key, eng]) => {
    const card = document.createElement('button');
    card.className = 'choice-card' + (config.searchEngine === key ? ' active' : '');
    card.innerHTML = '<div class="c-title">' + eng.label + '</div><div class="c-desc">' + eng.domain + '</div>';
    card.onclick = async () => {
      await saveConfigPatch({ searchEngine: key, searchQueryUrl: eng.url });
      openHub('search');
    };
    grid.appendChild(card);
  });
  sec.appendChild(grid);

  const homeSec = document.createElement('div');
  homeSec.className = 'section-block';
  homeSec.innerHTML = '<div class="section-label">' + t('homeUrl') + '</div>';
  const row = document.createElement('div');
  row.className = 'inline-row';
  const input = document.createElement('input');
  input.className = 'field-input';
  input.value = config.homeUrl || 'https://www.google.com';
  const btn = document.createElement('button');
  btn.className = 'btn-primary';
  btn.textContent = t('save');
  btn.onclick = async () => {
    await saveConfigPatch({ homeUrl: input.value.trim() || 'https://www.google.com' });
    showToast(t('saved'));
  };
  row.append(input, btn);
  homeSec.appendChild(row);

  root.append(sec, homeSec);
}

async function renderPrivacy(root) {
  const blocked = await window.desktopBrowser.getBlockedCount();
  const hist = await window.desktopBrowser.getHistory();
  const dls = await window.desktopBrowser.getDownloads();

  const stats = document.createElement('div');
  stats.className = 'stat-row';
  stats.innerHTML =
    '<div class="stat-box"><div class="k">' + t('blocked') + '</div><div class="v">' + blocked + '</div></div>' +
    '<div class="stat-box"><div class="k">' + t('history') + '</div><div class="v">' + hist.length + '</div></div>' +
    '<div class="stat-box"><div class="k">' + t('downloads') + '</div><div class="v">' + dls.length + '</div></div>';

  const group = document.createElement('div');
  group.className = 'setting-group';
  group.appendChild(makeToggleRow(t('adBlocker'), t('adBlockerDesc'), Boolean(config.privacy?.adBlockerEnabled), (v) => saveConfigPatch({ privacy: { adBlockerEnabled: v } })));
  group.appendChild(makeToggleRow(t('doNotTrack'), t('doNotTrackDesc'), Boolean(config.privacy?.doNotTrack), (v) => saveConfigPatch({ privacy: { doNotTrack: v } })));
  group.appendChild(makeToggleRow(t('httpsOnly'), t('httpsOnlyDesc'), config.privacy?.httpsOnly !== false, (v) => saveConfigPatch({ privacy: { httpsOnly: v } })));

  const clearSec = document.createElement('div');
  clearSec.className = 'setting-group';
  const opts = { history: true, downloads: true, cookies: false, cache: true };
  clearSec.appendChild(makeToggleRow(t('history'), '', opts.history, (v) => { opts.history = v; }));
  clearSec.appendChild(makeToggleRow(t('downloads'), '', opts.downloads, (v) => { opts.downloads = v; }));
  clearSec.appendChild(makeToggleRow('Cache & Cookies', '', opts.cache, (v) => { opts.cache = v; opts.cookies = v; }));
  const actRow = document.createElement('div');
  actRow.className = 'setting-row';
  const clearBtn = document.createElement('button');
  clearBtn.className = 'btn-primary';
  clearBtn.style.background = 'var(--danger)';
  clearBtn.textContent = t('clearSelected');
  clearBtn.onclick = async () => {
    await window.desktopBrowser.clearBrowsingData(opts);
    showToast(t('cleared'));
    openHub('privacy');
  };
  actRow.innerHTML = '<div class="s-title">' + t('deleteData') + '</div>';
  actRow.appendChild(clearBtn);
  clearSec.appendChild(actRow);

  root.append(stats, group, clearSec);
}

function renderPerformance(root) {
  const group = document.createElement('div');
  group.className = 'setting-group';
  group.appendChild(makeToggleRow(t('hwAccel'), t('hwAccelDesc'), config.performance?.hardwareAcceleration !== false, (v) => saveConfigPatch({ performance: { hardwareAcceleration: v } })));
  group.appendChild(makeToggleRow(t('smoothScroll'), t('smoothScrollDesc'), config.performance?.smoothScrolling !== false, (v) => saveConfigPatch({ performance: { smoothScrolling: v } })));
  root.appendChild(group);
}

async function renderHistory(root) {
  let list = await window.desktopBrowser.getHistory();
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
    openHub('history');
  };
  top.append(search, clearBtn);

  const container = document.createElement('div');
  container.className = 'section-block';

  const draw = (items) => {
    container.innerHTML = '';
    if (!items.length) {
      container.innerHTML = '<div class="status-line">' + t('emptyList') + '</div>';
      return;
    }
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const groups = [
      { title: t('today'), rows: items.filter((i) => i.visitedAt >= todayStart.getTime()) },
      { title: t('earlier'), rows: items.filter((i) => i.visitedAt < todayStart.getTime()) },
    ];
    groups.forEach((g) => {
      if (!g.rows.length) return;
      const lbl = document.createElement('div');
      lbl.className = 'section-label';
      lbl.textContent = g.title;
      container.appendChild(lbl);
      g.rows.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'list-item';
        const icon = document.createElement('div');
        icon.className = 'item-icon';
        icon.textContent = getDomainLetter(item.url);
        const meta = document.createElement('div');
        meta.className = 'meta';
        meta.style.cursor = 'pointer';
        meta.onclick = () => { navigateTo(item.url); panelModal.classList.add('hidden'); };
        meta.innerHTML = '<div class="title"></div><div class="sub"></div>';
        meta.querySelector('.title').textContent = item.title;
        meta.querySelector('.sub').textContent = item.url;
        const time = document.createElement('span');
        time.className = 'item-time';
        time.textContent = formatTime(item.visitedAt);
        const nt = document.createElement('button');
        nt.className = 'btn-secondary';
        nt.style.height = '28px';
        nt.textContent = t('openNewTab');
        nt.onclick = () => { createTab(item.url); panelModal.classList.add('hidden'); };
        const del = document.createElement('button');
        del.className = 'btn-danger';
        del.textContent = t('remove');
        del.onclick = async () => {
          list = await window.desktopBrowser.removeHistory(item.id);
          draw(list);
        };
        row.append(icon, meta, time, nt, del);
        container.appendChild(row);
      });
    });
  };
  search.oninput = () => {
    const q = search.value.toLowerCase();
    draw(list.filter((i) => i.title.toLowerCase().includes(q) || i.url.toLowerCase().includes(q)));
  };
  draw(list);
  root.append(top, container);
}

function renderBookmarks(root) {
  const addRow = document.createElement('div');
  addRow.className = 'inline-row';
  const titleIn = document.createElement('input');
  titleIn.className = 'field-input';
  titleIn.placeholder = config.language === 'ar' ? 'اسم الموقع' : 'Site title';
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
    openHub('bookmarks');
  };
  addRow.append(titleIn, urlIn, addBtn);
  root.appendChild(addRow);

  if (!bookmarks.length) {
    root.innerHTML += '<div class="status-line">' + t('emptyList') + '</div>';
    return;
  }
  const grid = document.createElement('div');
  grid.className = 'card-grid-2';
  bookmarks.forEach((bm) => {
    const card = document.createElement('div');
    card.className = 'bm-card';
    const top = document.createElement('div');
    top.className = 'bm-card-top';
    top.innerHTML = '<div class="item-icon">' + getDomainLetter(bm.url) + '</div><div class="meta"><div class="title"></div><div class="sub"></div></div>';
    top.querySelector('.title').textContent = bm.title;
    top.querySelector('.sub').textContent = bm.url;
    const actions = document.createElement('div');
    actions.className = 'bm-card-actions';
    const openBtn = document.createElement('button');
    openBtn.className = 'btn-secondary';
    openBtn.style.height = '28px';
    openBtn.textContent = t('open');
    openBtn.onclick = () => { navigateTo(bm.url); panelModal.classList.add('hidden'); };
    const delBtn = document.createElement('button');
    delBtn.className = 'btn-danger';
    delBtn.textContent = t('remove');
    delBtn.onclick = async () => {
      bookmarks = bookmarks.filter((x) => x.id !== bm.id);
      await window.desktopBrowser.saveBookmarks(bookmarks);
      renderBookmarksBar();
      updateStarState();
      openHub('bookmarks');
    };
    actions.append(openBtn, delBtn);
    card.append(top, actions);
    grid.appendChild(card);
  });
  root.appendChild(grid);
}

async function renderDownloads(root) {
  const list = await window.desktopBrowser.getDownloads();
  const top = document.createElement('div');
  top.className = 'inline-row';
  top.style.justifyContent = 'flex-end';
  const clearBtn = document.createElement('button');
  clearBtn.className = 'btn-secondary';
  clearBtn.textContent = t('clearAll');
  clearBtn.onclick = async () => {
    await window.desktopBrowser.clearDownloads();
    openHub('downloads');
  };
  top.appendChild(clearBtn);
  root.appendChild(top);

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
    const icon = document.createElement('div');
    icon.className = 'item-icon';
    icon.innerHTML = ICONS.downloads;
    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.innerHTML = '<div class="title"></div><div class="sub"></div>';
    meta.querySelector('.title').textContent = dl.fileName;
    meta.querySelector('.sub').textContent = (dl.totalBytes ? Math.round(dl.totalBytes / 1024) + ' KB · ' : '') + dl.url;
    const pill = document.createElement('span');
    pill.className = 'status-pill';
    pill.textContent = dl.status;
    row.append(icon, meta, pill);
    if (dl.savePath) {
      const show = document.createElement('button');
      show.className = 'btn-secondary';
      show.style.height = '28px';
      show.textContent = t('showFolder');
      show.onclick = () => window.desktopBrowser.showDownload(dl.savePath);
      row.appendChild(show);
    }
    root.appendChild(row);
  });
}

async function renderExtensions(root) {
  const items = await window.desktopBrowser.listExtensions();

  // Prominent Chrome Web Store Hero Card
  const hero = document.createElement('div');
  hero.className = 'store-hero';
  const heroInfo = document.createElement('div');
  heroInfo.className = 'store-hero-info';
  heroInfo.innerHTML = '<h3>' + t('extStoreTitle') + '</h3><p>' + t('extStoreDesc') + '</p>';
  const storeBtn = document.createElement('button');
  storeBtn.className = 'btn-primary';
  storeBtn.innerHTML = ICONS.store + '<span>' + t('extStoreBtn') + '</span>';
  storeBtn.onclick = () => {
    createTab(CHROME_STORE_URL);
    panelModal.classList.add('hidden');
  };
  hero.append(heroInfo, storeBtn);

  // URL/ID Installer
  const installRow = document.createElement('div');
  installRow.className = 'inline-row';
  const urlInput = document.createElement('input');
  urlInput.className = 'field-input';
  urlInput.placeholder = t('extUrlPh');
  const installBtn = document.createElement('button');
  installBtn.className = 'btn-primary';
  installBtn.textContent = t('extInstall');
  const folderBtn = document.createElement('button');
  folderBtn.className = 'btn-secondary';
  folderBtn.textContent = t('extFolder');
  installRow.append(urlInput, installBtn, folderBtn);

  const status = document.createElement('div');
  status.className = 'status-line';

  folderBtn.onclick = async () => {
    const res = await window.desktopBrowser.loadExtension();
    if (res.ok) { await refreshExtensionsCache(); updateStoreBar(); showToast(res.name); openHub('extensions'); }
    else if (res.error) status.textContent = res.error;
  };
  installBtn.onclick = async () => {
    if (!urlInput.value.trim()) return;
    status.textContent = t('extDownloading');
    const res = await window.desktopBrowser.installStoreExtension(urlInput.value.trim());
    if (res.ok) { await refreshExtensionsCache(); updateStoreBar(); showToast(res.name); openHub('extensions'); }
    else status.textContent = res.error || 'Failed.';
  };

  root.append(hero, installRow, status);

  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'status-line';
    empty.textContent = t('emptyList');
    root.appendChild(empty);
    return;
  }

  const tip = document.createElement('div');
  tip.className = 'ext-note';
  tip.textContent = t('extToolbarTip');
  root.appendChild(tip);

  const grid = document.createElement('div');
  grid.className = 'card-grid-2';
  items.forEach((ext) => {
    const card = document.createElement('div');
    card.className = 'bm-card';
    const top = document.createElement('div');
    top.className = 'bm-card-top';
    const iconBox = document.createElement('div');
    iconBox.className = 'item-icon';
    if (ext.iconDataUrl) {
      const img = document.createElement('img');
      img.className = 'ext-icon-img';
      img.src = ext.iconDataUrl;
      img.alt = ext.name;
      iconBox.appendChild(img);
    } else {
      iconBox.innerHTML = ICONS.extensions;
    }
    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.innerHTML = '<div class="title"></div><div class="sub">v' + ext.version + '</div>';
    meta.querySelector('.title').textContent = ext.name;
    top.append(iconBox, meta);
    card.appendChild(top);

    if (ext.description) {
      const desc = document.createElement('div');
      desc.className = 'ext-desc';
      desc.textContent = ext.description;
      card.appendChild(desc);
    }

    const actions = document.createElement('div');
    actions.className = 'bm-card-actions';

    if (ext.hasPopup) {
      const openBtn = document.createElement('button');
      openBtn.className = 'btn-primary';
      openBtn.style.height = '30px';
      openBtn.textContent = t('extOpen');
      openBtn.onclick = async () => {
        const res = await window.desktopBrowser.openExtensionPopup(ext.id);
        if (res && !res.ok && res.error) showToast(res.error);
      };
      actions.appendChild(openBtn);
    }

    if (ext.hasOptions) {
      const optBtn = document.createElement('button');
      optBtn.className = 'btn-secondary';
      optBtn.style.height = '30px';
      optBtn.textContent = t('extSettings');
      optBtn.onclick = async () => {
        const res = await window.desktopBrowser.openExtensionOptions(ext.id);
        if (res && !res.ok && res.error) showToast(res.error);
      };
      actions.appendChild(optBtn);
    }

    const del = document.createElement('button');
    del.className = 'btn-danger';
    del.textContent = t('remove');
    del.onclick = async () => {
      await window.desktopBrowser.removeExtension(ext.id);
      await refreshExtensionsCache();
      updateStoreBar();
      openHub('extensions');
    };
    actions.appendChild(del);
    card.appendChild(actions);
    grid.appendChild(card);
  });
  root.appendChild(grid);
}

function renderAbout(root) {
  const grid = document.createElement('div');
  grid.className = 'about-grid';
  grid.innerHTML =
    '<div class="about-box"><div class="k">' + t('version') + '</div><div class="v">v' + appInfo.version + '</div></div>' +
    '<div class="about-box"><div class="k">' + t('build') + '</div><div class="v">Build ' + appInfo.build + '</div></div>' +
    '<div class="about-box"><div class="k">Chromium</div><div class="v">' + (appInfo.chromium || '-') + '</div></div>' +
    '<div class="about-box"><div class="k">Electron</div><div class="v">' + (appInfo.electron || '-') + '</div></div>';
  root.appendChild(grid);

  const label = document.createElement('div');
  label.className = 'section-label';
  label.textContent = t('shortcutsTitle');
  root.appendChild(label);

  const group = document.createElement('div');
  group.className = 'setting-group';
  [
    ['New Tab', 'Ctrl+T'],
    ['Close Tab', 'Ctrl+W'],
    ['New Window / Incognito', 'Ctrl+N / Ctrl+Shift+N'],
    ['Focus Address Bar', 'Ctrl+L'],
    ['History / Downloads / Bookmarks', 'Ctrl+H / J / B'],
    ['Extensions Manager', 'Ctrl+Shift+E'],
    ['Find / Print / Save HTML', 'Ctrl+F / Ctrl+P / Ctrl+S'],
    ['Fullscreen / DevTools', 'F11 / F12'],
    ['Settings / Exit', 'Ctrl+, / Ctrl+Shift+Q'],
  ].forEach(([k, v]) => {
    const r = document.createElement('div');
    r.className = 'setting-row';
    r.innerHTML = '<span class="s-title">' + k + '</span><kbd style="font-family:monospace;font-size:11px;color:var(--muted)">' + v + '</kbd>';
    group.appendChild(r);
  });
  root.appendChild(group);
}

async function handleAction(action) {
  closeMenu();
  const wv = getActiveWebview();
  if (action === 'new-tab') createTab();
  else if (action === 'new-window') window.desktopBrowser.newWindow();
  else if (action === 'incognito') window.desktopBrowser.newIncognito();
  else if (action === 'history') openHub('history');
  else if (action === 'downloads') openHub('downloads');
  else if (action === 'bookmarks') openHub('bookmarks');
  else if (action === 'extensions') openHub('extensions');
  else if (action === 'clear-data') openHub('privacy');
  else if (action === 'save-screenshot') {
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
  } else if (action === 'custom-ui') openHub('appearance');
  else if (action === 'settings') openHub('appearance');
  else if (action === 'help') openHub('about');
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
document.getElementById('btn-tb-downloads').onclick = () => openHub('downloads');
document.getElementById('btn-tb-ext').onclick = () => openHub('extensions');

document.getElementById('btn-shield').onclick = async () => {
  await saveConfigPatch({ privacy: { adBlockerEnabled: !config.privacy.adBlockerEnabled } });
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

hubSearch.addEventListener('input', () => renderHubNav(hubSearch.value));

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
    else if (k === 'h') { e.preventDefault(); openHub('history'); }
    else if (k === 'j') { e.preventDefault(); openHub('downloads'); }
    else if (k === 'b') { e.preventDefault(); openHub('bookmarks'); }
    else if (k === 'e' && e.shiftKey) { e.preventDefault(); openHub('extensions'); }
    else if (k === 'd') { e.preventDefault(); document.getElementById('btn-star').click(); }
    else if (k === 'f') { e.preventDefault(); handleAction('find'); }
    else if (k === 'p') { e.preventDefault(); handleAction('print'); }
    else if (k === 's') { e.preventDefault(); handleAction('save-html'); }
    else if (k === 'r') { e.preventDefault(); getActiveWebview()?.reload(); }
    else if (k === ',') { e.preventDefault(); openHub('appearance'); }
    else if (k === '=' || k === '+') { e.preventDefault(); setZoom(zoomPercent + 10); }
    else if (k === '-') { e.preventDefault(); setZoom(zoomPercent - 10); }
    else if (k === '0') { e.preventDefault(); setZoom(100); }
    else if (k === 'delete' && e.shiftKey) { e.preventDefault(); openHub('privacy'); }
    else if (k === 'q' && e.shiftKey) { e.preventDefault(); window.desktopBrowser.quitApp(); }
  }
});

// Boot
(async function init() {
  appInfo = await window.desktopBrowser.getAppInfo();
  config = await window.desktopBrowser.getConfig();
  bookmarks = await window.desktopBrowser.getBookmarks();
  await refreshExtensionsCache();
  if (appInfo.incognito) {
    document.getElementById('incognito-badge').classList.remove('hidden');
  }
  applyConfig();
  renderBookmarksBar();
  createTab(config.homeUrl || 'https://www.google.com');
  window.desktopBrowser.onDownloadsUpdated(() => {
    if (!panelModal.classList.contains('hidden') && activeHubSection === 'downloads') {
      openHub('downloads');
    }
  });
  window.desktopBrowser.onExtensionsUpdated(async () => {
    await refreshExtensionsCache();
    updateStoreBar();
    if (!panelModal.classList.contains('hidden') && activeHubSection === 'extensions') {
      openHub('extensions');
    }
  });
  window.desktopBrowser.onCreateTabFromExtension((payload) => {
    if (!payload) return;
    createTab(payload.url || 'https://www.google.com', {
      activate: payload.active !== false,
      onReady: payload.requestId
        ? (wcId) => window.desktopBrowser.notifyExtTabCreated(payload.requestId, wcId)
        : null,
    });
  });
  window.desktopBrowser.onSelectTabFromExtension((wcId) => {
    const target = tabs.find((tab) => getTabWebContentsId(tab) === wcId);
    if (target) switchTab(target.id);
  });
  window.desktopBrowser.onRemoveTabFromExtension((wcId) => {
    const target = tabs.find((tab) => getTabWebContentsId(tab) === wcId);
    if (target) closeTab(target.id);
  });
})();
