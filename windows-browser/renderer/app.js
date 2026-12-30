const api = window.desktopBrowser;

const SEARCH_ENGINES = {
  google: { name: 'Google', url: 'https://www.google.com/search?q=' },
  duckduckgo: { name: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=' },
  bing: { name: 'Bing', url: 'https://www.bing.com/search?q=' },
  brave: { name: 'Brave Search', url: 'https://search.brave.com/search?q=' },
};

const ACCENTS = [
  { hex: '#2563EB', name: 'Ocean Blue' },
  { hex: '#0F6CBD', name: 'Windows Blue' },
  { hex: '#7C3AED', name: 'Iris Violet' },
  { hex: '#0D9488', name: 'Teal' },
  { hex: '#E11D48', name: 'Rose' },
];

const WALLPAPERS = {
  alpine: { id: 'alpine', nameEn: 'Alpine Dusk', nameAr: 'غسق الألب', file: './assets/alpine.jpg' },
  desert: { id: 'desert', nameEn: 'Desert Horizon', nameAr: 'أفق الصحراء', file: './assets/desert.jpg' },
  ocean: { id: 'ocean', nameEn: 'Deep Ocean', nameAr: 'أعماق المحيط', file: './assets/ocean.jpg' },
  minimal: { id: 'minimal', nameEn: 'Calm Neutral', nameAr: 'خلفية هادئة', file: null },
};
const WALLPAPER_ORDER = ['alpine', 'desert', 'ocean', 'minimal'];

const DNS_PROVIDERS = {
  cloudflare: { label: 'Cloudflare 1.1.1.1', host: 'cloudflare-dns.com' },
  quad9: { label: 'Quad9 9.9.9.9', host: 'dns.quad9.net' },
  google: { label: 'Google 8.8.8.8', host: 'dns.google' },
  off: { label: 'Off', host: '' },
};

const DEFAULT_SHORTCUTS = [
  { id: 'sc-settings', title: 'Settings', url: 'browser://settings' },
  { id: 'sc-extensions', title: 'Extensions', url: 'browser://extensions' },
  { id: 'sc-downloads', title: 'Downloads', url: 'browser://downloads' },
  { id: 'sc-history', title: 'History', url: 'browser://history' },
  { id: 'sc-google', title: 'Google', url: 'https://www.google.com' },
];

const I18N = {
  en: {
    newTab: 'New Tab',
    newWindow: 'New Window',
    incognito: 'Incognito',
    history: 'History',
    downloads: 'Downloads',
    bookmarks: 'Bookmarks',
    manageBookmarks: 'Manage Bookmarks',
    extensions: 'Extensions',
    vpnTitle: 'VPN & Encrypted DNS',
    deleteData: 'Delete browsing data',
    zoom: 'Zoom',
    saveAs: 'Save as',
    image: 'Image',
    file: 'HTML',
    tools: 'Tools',
    find: 'Find...',
    print: 'Print...',
    translate: 'Translate page',
    customUi: 'Quick Options',
    exit: 'Exit',
    settings: 'Settings',
    searchPlaceholder: 'Search the web or enter website address...',
    ntpSearchPlaceholder: 'Search the web or open an internal page...',
    searchBtn: 'Search',
    customize: 'Customize',
    addShortcut: 'Add Shortcut',
    shortcutTitle: 'Shortcut name',
    shortcutUrl: 'URL (https://... or browser://...)',
    add: 'Add',
    cancel: 'Cancel',
    editionLabel: 'Chromium Windows Edition',
    appearance: 'Appearance',
    privacy: 'Privacy & Security',
    vpnSection: 'VPN & DNS',
    searchStartup: 'Search & Startup',
    performance: 'Performance',
    about: 'About',
    restoreDefaults: 'Restore Defaults',
    settingsSubtitle: 'Customize appearance, privacy, VPN tunnel, and browsing behavior.',
    searchSettings: 'Search settings...',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    accentColor: 'Accent Color',
    wallpaper: 'Start Page Wallpaper',
    language: 'Language',
    bookmarksBar: 'Show Bookmarks Bar',
    bookmarksBarDesc: 'Keep favorite sites visible beneath the address bar.',
    compactToolbar: 'Compact Toolbar',
    compactToolbarDesc: 'Use tighter spacing for tabs and toolbar buttons.',
    pageZoom: 'Default Page Zoom',
    openFullSettings: 'Open Full Settings',
    close: 'Close',
    saveApply: 'Save & Apply',
    checkIp: 'Check Public IP',
    checkingIp: 'Checking...',
    testDns: 'Test Encrypted DNS',
    testingDns: 'Testing DNS...',
    dnsOkPrefix: 'DoH Active',
    dnsLabel: 'Encrypted DNS (DoH)',
    dnsDesc: 'Encrypts domain lookups natively inside Chromium with zero extra setup.',
    dnsOff: 'Off',
    proxyLabel: 'Proxy / VPN Tunnel',
    proxyDesc: 'Route all browser traffic through a real SOCKS5, HTTP, or HTTPS VPN proxy.',
    proxyPlaceholder: 'socks5://127.0.0.1:40000',
    proxyUser: 'Username (optional)',
    proxyPass: 'Password (optional)',
    proxyPresets: 'Quick presets',
    vpnHonestNote:
      'Encrypted DNS-over-HTTPS (DoH) is already active and free with zero setup (shown by the green DoH badge). To hide your IP address or change your country, this standalone browser cannot invent free VPN servers—run a real external VPN/proxy app such as Cloudflare WARP or Tor Browser and connect it above.',
    downloadWarp: 'Download Cloudflare WARP',
    downloadTor: 'Download Tor Browser',
    stopLoading: 'Stop loading',
    reloadPage: 'Reload (Ctrl+R)',
    vpnConnected: 'Tunnel Active',
    vpnDnsOnly: 'DNS Encrypted',
    vpnOff: 'Unencrypted',
    extSubtitle: 'Install extensions from the Chrome Web Store or load unpacked local folders.',
    openWebStore: 'Open Chrome Web Store',
    cwsHeroTitle: 'Browse Chrome Web Store',
    cwsHeroDesc:
      'Click "Add to Chrome" directly on any store page, use the top install bar, or paste a store URL / 32-char ID below.',
    extInputPlaceholder: 'Paste Chrome Web Store URL or 32-character extension ID...',
    install: 'Install',
    loadUnpacked: 'Load Unpacked Folder',
    openPopup: 'Open',
    openInTab: 'Open in Tab',
    extSettings: 'Settings',
    inspect: 'Inspect',
    remove: 'Remove',
    noExtensions: 'No extensions installed yet. Open the Chrome Web Store or load an unpacked folder.',
    extCompatNote:
      'Native chrome.webRequest access is enabled (no global request hijacking). If an extension settings window looks blank, try "Open in Tab". Note: Electron does not fully implement Chrome Manifest V3 APIs such as declarativeNetRequest, so extensions marked MV3 DNR (like AdBlock or uBlock Origin Lite) may show incomplete dashboards compared to Google Chrome.',
    mv3Badge: 'MV3 DNR',
    clearAll: 'Clear All',
    showInFolder: 'Show in Folder',
    noDownloads: 'No downloads recorded yet.',
    noHistory: 'No browsing history yet.',
    noBookmarks: 'No bookmarks saved yet.',
    today: 'Today',
    earlier: 'Earlier',
    openInNewTab: 'Open',
    searchHistory: 'Search history...',
    addBookmark: 'Add Bookmark',
    bmTitlePlaceholder: 'Bookmark title',
    bmUrlPlaceholder: 'https://example.com',
    dnsOnMenu: 'Encrypted DNS is on',
    dnsOffMenu: 'Encrypted DNS is off',
    proxyOnMenu: 'VPN Proxy Tunnel active',
    clearConfirmToast: 'Browsing data cleared',
    configSaved: 'Settings saved',
    configReset: 'Defaults restored',
    startupBehavior: 'On Startup',
    startupNewTab: 'Open Start Page',
    startupHome: 'Open Custom Home URL',
    homeUrl: 'Home Page URL',
    searchEngine: 'Default Search Engine',
    browserName: 'Browser Name',
    httpsOnly: 'HTTPS-Only Mode',
    httpsOnlyDesc: 'Prefer secure encrypted connections when supported.',
    doNotTrack: 'Send Do Not Track',
    doNotTrackDesc: 'Include the DNT header on outgoing website requests.',
    thirdPartyCookies: 'Block Third-Party Cookies',
    thirdPartyCookiesDesc: 'Reduce cross-site tracking across tabs.',
    memorySaver: 'Memory Saver',
    memorySaverDesc: 'Free memory from inactive background tabs.',
    hwAccel: 'Hardware Acceleration',
    hwAccelDesc: 'Use GPU rendering when available (applies on restart).',
    smoothScroll: 'Smooth Scrolling',
    smoothScrollDesc: 'Enable fluid scrolling animation (applies on restart).',
    preloadPages: 'Preload Pages',
    preloadPagesDesc: 'Prefetch links to make browsing feel faster.',
    totalDownloads: 'Total Files',
    completed: 'Completed',
    inProgress: 'Active',
    storeBarTitle: 'Chrome Web Store Extension',
    storeBarSub: 'Click Add to Chrome on the page or use this quick install bar.',
    storeBarInstall: 'Install Extension',
    storeBarInstalled: 'Installed',
    storeBarManage: 'Manage',
    installing: 'Installing...',
    versionLabel: 'Version',
    buildLabel: 'Build',
    chromiumLabel: 'Chromium',
    electronLabel: 'Electron',
    platformLabel: 'Platform',
    restartHint: 'Hardware and smooth scrolling changes take effect after restarting the browser.',
  },
  ar: {
    newTab: 'لسان جديد',
    newWindow: 'نافذة جديدة',
    incognito: 'تصفح متخفي',
    history: 'السجل',
    downloads: 'التنزيلات',
    bookmarks: 'المفضلة',
    manageBookmarks: 'إدارة المفضلة',
    extensions: 'الإضافات',
    vpnTitle: 'الشبكة الخاصة والتصفح المشفر',
    deleteData: 'مسح بيانات التصفح',
    zoom: 'التكبير',
    saveAs: 'حفظ كـ',
    image: 'صورة',
    file: 'ملف HTML',
    tools: 'أدوات',
    find: 'بحث...',
    print: 'طباعة...',
    translate: 'ترجمة الصفحة',
    customUi: 'الخيارات السريعة',
    exit: 'خروج',
    settings: 'الإعدادات',
    searchPlaceholder: 'ابحث في الويب أو أدخل عنوان موقع...',
    ntpSearchPlaceholder: 'ابحث في الويب أو افتح صفحة داخلية...',
    searchBtn: 'بحث',
    customize: 'تخصيص',
    addShortcut: 'إضافة اختصار',
    shortcutTitle: 'اسم الاختصار',
    shortcutUrl: 'الرابط (https://... أو browser://...)',
    add: 'إضافة',
    cancel: 'إلغاء',
    editionLabel: 'إصدار كروميوم لويندوز',
    appearance: 'المظهر',
    privacy: 'الخصوصية والأمان',
    vpnSection: 'الشبكة الخاصة و DNS',
    searchStartup: 'البحث وبدء التشغيل',
    performance: 'الأداء',
    about: 'حول المتصفح',
    restoreDefaults: 'استعادة الافتراضي',
    settingsSubtitle: 'خصّص المظهر والخصوصية ونفق الشبكة الخاصة وسلوك التصفح.',
    searchSettings: 'ابحث في الإعدادات...',
    theme: 'السمة',
    light: 'فاتح',
    dark: 'داكن',
    system: 'تلقائي',
    accentColor: 'اللون المميز',
    wallpaper: 'خلفية صفحة البداية',
    language: 'اللغة',
    bookmarksBar: 'إظهار شريط المفضلة',
    bookmarksBarDesc: 'إبقاء المواقع المفضلة ظاهرة أسفل شريط العنوان.',
    compactToolbar: 'شريط أدوات مضغوط',
    compactToolbarDesc: 'استخدام مسافات أصغر للألسنة وأزرار الشريط العلوي.',
    pageZoom: 'نسبة التكبير الافتراضية',
    openFullSettings: 'فتح الإعدادات الكاملة',
    close: 'إغلاق',
    saveApply: 'حفظ وتطبيق',
    checkIp: 'فحص عنوان IP',
    checkingIp: 'جاري الفحص...',
    testDns: 'اختبار تشفير DNS',
    testingDns: 'جاري الاختبار...',
    dnsOkPrefix: 'DoH يعمل',
    dnsLabel: 'نظام DNS المشفر (DoH)',
    dnsDesc: 'يشفّر استعلامات النطاقات مباشرة داخل كروميوم بدون أي إعداد إضافي.',
    dnsOff: 'إيقاف',
    proxyLabel: 'نفق البروكسي / VPN',
    proxyDesc: 'توجيه حركة المتصفح عبر خادم SOCKS5 أو HTTP أو HTTPS حقيقي.',
    proxyPlaceholder: 'socks5://127.0.0.1:40000',
    proxyUser: 'اسم المستخدم (اختياري)',
    proxyPass: 'كلمة المرور (اختياري)',
    proxyPresets: 'إعدادات سريعة',
    vpnHonestNote:
      'نظام DNS المشفر (DoH) يعمل فعلياً ومجاناً بدون أي إعداد وتؤكده الشارة الخضراء DoH في شريط العنوان. لإخفاء عنوان IP أو تغيير الدولة لا يمكن لمتصفح مستقل توفير خوادم VPN مجانية بدون خادم خلفي؛ شغّل برنامجاً حقيقياً مثل Cloudflare WARP أو متصفح Tor واربط عنوانه بالأعلى.',
    downloadWarp: 'تحميل Cloudflare WARP',
    downloadTor: 'تحميل متصفح Tor',
    stopLoading: 'إيقاف التحميل',
    reloadPage: 'إعادة تحميل (Ctrl+R)',
    vpnConnected: 'النفق متصل',
    vpnDnsOnly: 'DNS مشفر',
    vpnOff: 'غير مشفر',
    extSubtitle: 'ثبّت الإضافات من متجر كروم أو حمّل مجلدات محلية غير مضغوطة.',
    openWebStore: 'فتح متجر كروم',
    cwsHeroTitle: 'تصفح متجر إضافات كروم',
    cwsHeroDesc:
      'اضغط Add to Chrome داخل صفحة الإضافة أو استخدم شريط التثبيت العلوي أو الصق الرابط أو المعرف بالأسفل.',
    extInputPlaceholder: 'الصق رابط متجر كروم أو معرف الإضافة المكون من 32 حرفاً...',
    install: 'تثبيت',
    loadUnpacked: 'تحميل مجلد محلي',
    openPopup: 'فتح',
    openInTab: 'فتح في لسان',
    extSettings: 'الإعدادات',
    inspect: 'فحص',
    remove: 'إزالة',
    noExtensions: 'لا توجد إضافات مثبتة بعد. افتح متجر كروم أو حمّل مجلداً محلياً.',
    extCompatNote:
      'تم تفعيل الوصول المباشر لـ chrome.webRequest بدون اعتراض عام للطلبات. إذا ظهرت نافذة إعدادات أي إضافة فارغة فجرّب زر "فتح في لسان". تنويه صريح: بيئة Electron لا تدعم جميع واجهات Manifest V3 الحديثة مثل declarativeNetRequest بالكامل كما يفعل Google Chrome، لذلك قد تظهر الإضافات التي تحمل وسم MV3 DNR (مثل AdBlock أو uBlock Origin Lite) بلوحات تحكم غير مكتملة.',
    mv3Badge: 'MV3 DNR',
    clearAll: 'مسح الكل',
    showInFolder: 'عرض في المجلد',
    noDownloads: 'لا توجد تنزيلات مسجلة بعد.',
    noHistory: 'لا يوجد سجل تصفح بعد.',
    noBookmarks: 'لا توجد مفضلات محفوظة بعد.',
    today: 'اليوم',
    earlier: 'سابقاً',
    openInNewTab: 'فتح',
    searchHistory: 'ابحث في السجل...',
    addBookmark: 'إضافة مفضلة',
    bmTitlePlaceholder: 'عنوان الموقع',
    bmUrlPlaceholder: 'https://example.com',
    dnsOnMenu: 'نظام DNS المشفر مفعّل',
    dnsOffMenu: 'نظام DNS المشفر متوقف',
    proxyOnMenu: 'نفق الشبكة الخاصة مفعّل',
    clearConfirmToast: 'تم مسح بيانات التصفح',
    configSaved: 'تم حفظ الإعدادات',
    configReset: 'تمت استعادة الإعدادات الافتراضية',
    startupBehavior: 'عند بدء التشغيل',
    startupNewTab: 'فتح صفحة البداية',
    startupHome: 'فتح الصفحة الرئيسية المخصصة',
    homeUrl: 'رابط الصفحة الرئيسية',
    searchEngine: 'محرك البحث الافتراضي',
    browserName: 'اسم المتصفح',
    httpsOnly: 'وضع HTTPS فقط',
    httpsOnlyDesc: 'تفضيل الاتصالات المشفرة الآمنة عند توفرها.',
    doNotTrack: 'إرسال طلب عدم التتبع',
    doNotTrackDesc: 'تضمين ترويسة عدم التتبع مع الطلبات الصادرة.',
    thirdPartyCookies: 'حظر ملفات تعريف الارتباط الخارجية',
    thirdPartyCookiesDesc: 'تقليل التتبع عبر المواقع والألسنة.',
    memorySaver: 'موفر الذاكرة',
    memorySaverDesc: 'تحرير الذاكرة من الألسنة غير النشطة في الخلفية.',
    hwAccel: 'تسريع العتاد',
    hwAccelDesc: 'استخدام معالج الرسوميات عند توفره (بعد إعادة التشغيل).',
    smoothScroll: 'التمرير السلس',
    smoothScrollDesc: 'تفعيل حركة التمرير الانسيابية (بعد إعادة التشغيل).',
    preloadPages: 'التحميل المسبق للصفحات',
    preloadPagesDesc: 'تهيئة الروابط مسبقاً لتسريع التصفح.',
    totalDownloads: 'إجمالي الملفات',
    completed: 'المكتملة',
    inProgress: 'النشطة',
    storeBarTitle: 'إضافة من متجر كروم',
    storeBarSub: 'اضغط Add to Chrome في الصفحة أو استخدم شريط التثبيت السريع.',
    storeBarInstall: 'تثبيت الإضافة',
    storeBarInstalled: 'مثبتة',
    storeBarManage: 'إدارة',
    installing: 'جاري التثبيت...',
    versionLabel: 'الإصدار',
    buildLabel: 'البناء',
    chromiumLabel: 'كروميوم',
    electronLabel: 'إلكترون',
    platformLabel: 'النظام',
    restartHint: 'تسري تغييرات تسريع العتاد والتمرير السلس بعد إعادة تشغيل المتصفح.',
  },
};

const ICON_SVG = {
  globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  compass: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"/></svg>',
  settings: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>',
  puzzle: '<svg viewBox="0 0 24 24"><path d="M14.5 5.5a2 2 0 1 0-4 0H6a1 1 0 0 0-1 1v4a2 2 0 1 1 0 4v4a1 1 0 0 0 1 1h4a2 2 0 1 1 4 0h4a1 1 0 0 0 1-1v-4.5a2 2 0 1 0 0-4V6.5a1 1 0 0 0-1-1h-3.5z"/></svg>',
  download: '<svg viewBox="0 0 24 24"><path d="M12 4v12M7 11l5 5 5-5M5 20h14"/></svg>',
  history: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 3l2.8 5.6 6.2.9-4.5 4.4 1.1 6.2L12 17.2 6.4 20.1l1.1-6.2L3 9.5l6.2-.9L12 3z"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 5-3.5 8.5-7 9.5C8.5 20.5 5 17 5 12V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
  palette: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="14" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="16" cy="12.5" r="1.2" fill="currentColor" stroke="none"/></svg>',
  sliders: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',
  zap: '<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  reset: '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  reload: '<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/></svg>',
  image: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L5 20"/></svg>',
};

// ===== App State =====
let config = {
  browserName: 'Desktop Browser',
  language: 'en',
  theme: 'light',
  accentColor: '#2563EB',
  showBookmarksBar: true,
  compactMode: false,
  zoomPercent: 100,
  wallpaper: 'alpine',
  searchEngine: 'google',
  searchQueryUrl: 'https://www.google.com/search?q=',
  homeUrl: 'browser://newtab',
  startupBehavior: 'newtab',
  shortcuts: DEFAULT_SHORTCUTS.slice(),
  vpn: { mode: 'off', proxyRules: '', proxyUser: '', proxyPass: '', dnsProvider: 'cloudflare' },
  privacy: { adBlockerEnabled: false, privacyLevel: 'standard', blockThirdPartyCookies: true, httpsOnly: true, doNotTrack: true },
  performance: { memorySaver: true, hardwareAcceleration: true, smoothScrolling: true, preloadPages: false },
};
let appInfo = { version: '2.3.0', build: 9, chromium: '', electron: '', platform: 'win32', incognito: false, partition: '' };
let bookmarks = [];
let extensionsCache = [];
let tabs = [];
let activeTabId = null;
let tabCounter = 1;
let settingsSection = 'appearance';
let settingsSearchQuery = '';
let historySearchQuery = '';
let ntpClockTimer = null;
let lastNtpKey = '';
let showAddShortcutForm = false;
let toastTimer = null;
let lastIpResult = null;
let lastDnsResult = null;
let lastProxyError = null;
let isCheckingIp = false;
let isTestingDns = false;
let storeInstalling = false;
let storeBarError = '';
let hoverPreviewTimer = null;
let hoverPreviewTabId = null;
const tabPreviewCache = new Map();
const systemThemeMq = window.matchMedia('(prefers-color-scheme: dark)');

// ===== DOM Refs =====
const $ = (id) => document.getElementById(id);
const tabStrip = $('tab-strip');
const viewport = $('viewport');
const internalView = $('internal-view');
const omnibox = $('omnibox');
const bookmarksBar = $('bookmarks-bar');
const bookmarksList = $('bookmarks-list');
const storeBar = $('store-bar');
const findBar = $('find-bar');
const findInput = $('find-input');
const findCount = $('find-count');
const mainMenu = $('main-menu');
const vpnPopover = $('vpn-popover');
const quickDrawer = $('quick-drawer');
const quickBackdrop = $('quick-backdrop');
const tabPreview = $('tab-preview');
const toastEl = $('toast');

// ===== Helpers =====
const t = (key) => (I18N[config.language] || I18N.en)[key] || I18N.en[key] || key;

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isInternalUrl(url) {
  return typeof url === 'string' && url.startsWith('browser://');
}

function parseInternalRoute(url) {
  if (!isInternalUrl(url)) return null;
  const clean = url.replace('browser://', '').split(/[?#]/)[0].toLowerCase();
  if (['newtab', 'settings', 'extensions', 'downloads', 'history', 'bookmarks'].includes(clean)) {
    return clean;
  }
  return 'newtab';
}

function normalizeUrlInput(raw) {
  const value = String(raw || '').trim();
  if (!value) return 'browser://newtab';
  if (isInternalUrl(value)) return value;
  if (/^https?:\/\//i.test(value)) return value;
  if (/^chrome-extension:\/\//i.test(value)) return value;
  if (/^localhost(:\d+)?(\/|$)/i.test(value) || /^\d{1,3}(\.\d{1,3}){3}(:\d+)?(\/|$)/.test(value)) {
    return 'http://' + value;
  }
  if (!/\s/.test(value) && value.includes('.')) {
    return 'https://' + value;
  }
  const base = (SEARCH_ENGINES[config.searchEngine] || SEARCH_ENGINES.google).url;
  return base + encodeURIComponent(value);
}

function isSafeOpenUrl(url) {
  return isInternalUrl(url) || /^https?:\/\//i.test(url);
}

function getInternalTitle(route) {
  switch (route) {
    case 'settings': return t('settings');
    case 'extensions': return t('extensions');
    case 'downloads': return t('downloads');
    case 'history': return t('history');
    case 'bookmarks': return t('bookmarks');
    default: return t('newTab');
  }
}

function getInternalIcon(route) {
  switch (route) {
    case 'settings': return ICON_SVG.settings;
    case 'extensions': return ICON_SVG.puzzle;
    case 'downloads': return ICON_SVG.download;
    case 'history': return ICON_SVG.history;
    case 'bookmarks': return ICON_SVG.star;
    default: return ICON_SVG.compass;
  }
}

function getEffectiveTheme() {
  if (appInfo.incognito) return 'dark';
  if (config.theme === 'system') return systemThemeMq.matches ? 'dark' : 'light';
  return config.theme === 'dark' ? 'dark' : 'light';
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2600);
}

function formatClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const locale = config.language === 'ar' ? 'ar-SA' : 'en-US';
  const dateStr = now.toLocaleDateString(locale, { weekday: 'long', month: 'long', day: 'numeric' });
  return { time: hh + ':' + mm, date: dateStr };
}

function formatBytes(bytes) {
  const n = Number(bytes || 0);
  if (!n) return '—';
  if (n < 1024) return n + ' B';
  if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
  return (n / (1024 * 1024)).toFixed(2) + ' MB';
}

function getActiveTab() {
  return tabs.find((x) => x.id === activeTabId) || null;
}

function parseStoreExtensionUrl(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.hostname !== 'chromewebstore.google.com' && u.hostname !== 'chrome.google.com') return null;
    if (!u.pathname.includes('/detail/')) return null;
    const match = u.pathname.match(/([a-p]{32})/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

function closeOverlays(except = '') {
  if (except !== 'menu') mainMenu.classList.add('hidden');
  if (except !== 'vpn') vpnPopover.classList.add('hidden');
  if (except !== 'drawer') {
    quickDrawer.classList.add('hidden');
    quickBackdrop.classList.add('hidden');
  }
}

// ===== Config & Theme =====
async function persistConfig(showNotice = false) {
  const res = await api.saveConfig(config);
  if (res && res.proxyError) {
    lastProxyError = res.proxyError;
    config.vpn = { ...(config.vpn || {}), mode: 'off' };
    await api.saveConfig(config);
    applyAppearance();
    showToast(res.proxyError);
    return res;
  }
  lastProxyError = null;
  applyAppearance();
  if (showNotice) showToast(t('configSaved'));
  return res;
}

function applyAppearance() {
  const isAr = config.language === 'ar';
  document.documentElement.lang = isAr ? 'ar' : 'en';
  document.documentElement.dir = isAr ? 'rtl' : 'ltr';

  document.body.dataset.theme = getEffectiveTheme();
  document.body.classList.toggle('compact', Boolean(config.compactMode));
  document.documentElement.style.setProperty('--accent', config.accentColor || '#2563EB');

  const brandTextEl = $('brand-chip-text');
  if (brandTextEl) brandTextEl.textContent = config.browserName || 'Desktop Browser';
  document.title = appInfo.incognito ? `${config.browserName} (Incognito)` : config.browserName;
  $('incognito-badge').classList.toggle('hidden', !appInfo.incognito);

  omnibox.placeholder = t('searchPlaceholder');
  findInput.placeholder = t('find');
  bookmarksBar.classList.toggle('hidden', config.showBookmarksBar === false);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  // VPN / DNS indicators
  const vpn = config.vpn || {};
  const isProxyOn = vpn.mode === 'proxy' && Boolean((vpn.proxyRules || '').trim());
  const isDnsOn = (vpn.dnsProvider || 'cloudflare') !== 'off';
  const shieldBtn = $('btn-vpn-omni');
  const tbVpnBtn = $('btn-tb-vpn');
  const omniPill = $('vpn-omni-pill');
  const menuShield = $('menu-shield-toggle');

  shieldBtn.classList.toggle('shield-on', isProxyOn || isDnsOn);
  tbVpnBtn.classList.toggle('vpn-on', isProxyOn);
  if (isProxyOn) {
    omniPill.textContent = 'VPN';
    omniPill.classList.remove('hidden');
    $('menu-vpn-pill').textContent = 'VPN';
    $('menu-shield-text').textContent = t('proxyOnMenu');
    menuShield.className = 'shield-banner on';
  } else if (isDnsOn) {
    omniPill.textContent = 'DoH';
    omniPill.classList.remove('hidden');
    $('menu-vpn-pill').textContent = 'DoH';
    $('menu-shield-text').textContent = t('dnsOnMenu');
    menuShield.className = 'shield-banner on';
  } else {
    omniPill.classList.add('hidden');
    $('menu-vpn-pill').textContent = 'OFF';
    $('menu-shield-text').textContent = t('dnsOffMenu');
    menuShield.className = 'shield-banner off';
  }

  $('menu-lang-pill').textContent = isAr ? 'AR' : 'EN';
  $('menu-ver-pill').textContent = 'v' + appInfo.version;
  $('zoom-reset').textContent = (config.zoomPercent || 100) + '%';

  // Apply zoom to all live webviews
  const zoomFactor = (config.zoomPercent || 100) / 100;
  tabs.forEach((tab) => {
    if (tab.webview && tab.domReady) {
      try { tab.webview.setZoomFactor(zoomFactor); } catch {}
    }
  });
}

// ===== Bookmarks Bar =====
async function refreshBookmarks() {
  bookmarks = await api.getBookmarks();
  renderBookmarksBar();
  updateStarIcon();
}

function renderBookmarksBar() {
  bookmarksList.innerHTML = '';
  bookmarks.forEach((bm) => {
    const btn = document.createElement('button');
    btn.className = 'bm-chip';
    btn.title = bm.url;
    btn.innerHTML = `${ICON_SVG.star}<span>${esc(bm.title || bm.url)}</span>`;
    btn.addEventListener('click', () => navigateActiveTab(bm.url));
    bookmarksList.appendChild(btn);
  });
}

function updateStarIcon() {
  const tab = getActiveTab();
  const isBm = tab && tab.url && bookmarks.some((b) => b.url === tab.url);
  $('btn-star').classList.toggle('bookmarked', Boolean(isBm));
}

// ===== Toolbar Extensions & Store Bar =====
function renderToolbarExtensions() {
  const wrap = $('ext-toolbar');
  wrap.innerHTML = '';
  extensionsCache.forEach((ext) => {
    const btn = document.createElement('button');
    btn.className = 'ext-tb-btn';
    btn.title = ext.name + (ext.usesDnr ? ' (MV3 DNR)' : '');
    btn.innerHTML = ext.iconDataUrl
      ? `<img src="${ext.iconDataUrl}" alt="${esc(ext.name)}" />`
      : ICON_SVG.puzzle;
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      let res = null;
      if (ext.hasPopup) res = await api.openExtensionPopup(ext.id);
      else if (ext.hasOptions) res = await api.openExtensionOptions(ext.id);
      else { openInternalTab('extensions'); return; }
      if (res && !res.ok && res.error) showToast(res.error);
    });
    btn.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
      api.showExtensionMenu(ext.id);
    });
    wrap.appendChild(btn);
  });
  $('btn-tb-ext').classList.toggle('ext-ready', extensionsCache.length > 0);
}

async function refreshExtensions() {
  extensionsCache = await api.listExtensions();
  renderToolbarExtensions();
  updateStoreBar();
  const active = getActiveTab();
  if (active && parseInternalRoute(active.url) === 'extensions') {
    renderInternalView('extensions');
  }
}

function updateStoreBar() {
  // Keep Chrome Web Store clean by default since the native "Add to Chrome" button
  // works directly via electron-chrome-web-store. Only display the bar during an
  // active install or to report an error.
  if (!storeInstalling && !storeBarError) {
    storeBar.classList.add('hidden');
    return;
  }
  const tab = getActiveTab();
  const storeId = tab && !isInternalUrl(tab.url) ? parseStoreExtensionUrl(tab.url) : null;
  if (!storeId && !storeBarError) {
    storeBar.classList.add('hidden');
    return;
  }
  storeBar.classList.remove('hidden');
  $('store-bar-title').textContent = t('storeBarTitle');
  $('store-bar-sub').textContent = storeBarError || t('installing');
  const statusEl = $('store-bar-status');
  statusEl.textContent = storeBarError || t('installing');
  statusEl.className = 'store-bar-status ' + (storeBarError ? 'err' : '');
  statusEl.classList.remove('hidden');
  $('store-bar-manage').classList.toggle('hidden', !storeBarError);
  $('store-bar-install').classList.add('hidden');
}

// ===== Tab Management (Lazy Webview + Internal Full-Page Views) =====
function notifyActiveTabToExtensions() {
  const active = getActiveTab();
  if (active && active.webview && active.wcId && !appInfo.incognito) {
    api.selectActiveTab(active.wcId);
  }
}

function attachWebviewToTab(tab, initialUrl, extRequestId = null) {
  const wv = document.createElement('webview');
  wv.setAttribute('src', initialUrl);
  wv.setAttribute('allowpopups', '');
  if (appInfo.incognito && appInfo.partition) {
    wv.setAttribute('partition', appInfo.partition);
  }
  if (tab.id !== activeTabId) {
    wv.classList.add('inactive');
  }
  tab.webview = wv;
  tab.domReady = false;

  wv.addEventListener('dom-ready', () => {
    tab.domReady = true;
    try {
      tab.wcId = wv.getWebContentsId();
      wv.setZoomFactor((config.zoomPercent || 100) / 100);
    } catch {}
    if (extRequestId && tab.wcId) {
      api.notifyExtTabCreated(extRequestId, tab.wcId);
      extRequestId = null;
    }
    if (tab.id === activeTabId) {
      notifyActiveTabToExtensions();
      updateNavButtons();
    }
  });

  wv.addEventListener('did-start-loading', () => {
    tab.loading = true;
    updateTabDom(tab);
    if (tab.id === activeTabId) updateReloadButton();
  });

  wv.addEventListener('did-stop-loading', () => {
    tab.loading = false;
    updateTabDom(tab);
    if (tab.id === activeTabId) {
      updateNavButtons();
      updateReloadButton();
    }
  });

  wv.addEventListener('did-fail-load', (e) => {
    if (e.isMainFrame !== false) {
      tab.loading = false;
      updateTabDom(tab);
      if (tab.id === activeTabId) {
        updateNavButtons();
        updateReloadButton();
      }
    }
  });

  wv.addEventListener('page-favicon-updated', (e) => {
    const valid = Array.isArray(e.favicons)
      ? e.favicons.find((u) => typeof u === 'string' && (/^https?:\/\//i.test(u) || u.startsWith('data:image/')))
      : '';
    if (valid && valid !== tab.favicon) {
      tab.favicon = valid;
      updateTabDom(tab);
    }
  });

  wv.addEventListener('page-title-updated', (e) => {
    if (e.title) {
      tab.title = e.title;
      if (!isInternalUrl(tab.url) && !appInfo.incognito) {
        api.updateHistoryTitle({ url: tab.url, title: e.title });
      }
      updateTabDom(tab);
    }
  });

  wv.addEventListener('did-navigate', (e) => {
    try {
      const prevHost = tab.url ? new URL(tab.url).host : '';
      const nextHost = e.url ? new URL(e.url).host : '';
      if (prevHost !== nextHost) tab.favicon = '';
    } catch {
      tab.favicon = '';
    }
    tab.url = e.url;
    if (!appInfo.incognito && /^https?:\/\//i.test(e.url)) {
      api.addHistory({ title: tab.title, url: e.url });
    }
    if (tab.id === activeTabId) syncChromeToActiveTab();
    updateTabDom(tab);
  });

  wv.addEventListener('did-navigate-in-page', (e) => {
    if (e.isMainFrame) {
      tab.url = e.url;
      if (tab.id === activeTabId) syncChromeToActiveTab();
    }
  });

  wv.addEventListener('found-in-page', (e) => {
    if (tab.id === activeTabId && e.result) {
      findCount.textContent = e.result.matches > 0
        ? `${e.result.activeMatchOrdinal}/${e.result.matches}`
        : '0/0';
    }
  });

  wv.addEventListener('new-window', (e) => {
    if (e.url) createTab(e.url, { activate: true });
  });

  viewport.appendChild(wv);
}

function createTab(url = 'browser://newtab', { activate = true, extRequestId = null } = {}) {
  const finalUrl = normalizeUrlInput(url);
  const route = parseInternalRoute(finalUrl);
  const tab = {
    id: 'tab-' + tabCounter++,
    url: finalUrl,
    title: route ? getInternalTitle(route) : finalUrl,
    webview: null,
    wcId: null,
    domReady: false,
    loading: !route,
    favicon: '',
  };
  tabs.push(tab);

  if (!route) {
    attachWebviewToTab(tab, finalUrl, extRequestId);
  }

  renderTabs();
  if (activate) {
    activateTab(tab.id);
  }
  return tab;
}

function activateTab(id) {
  const tab = tabs.find((x) => x.id === id);
  if (!tab) return;
  hideTabPreview();
  activeTabId = id;

  tabs.forEach((item) => {
    if (item.webview) {
      item.webview.classList.toggle('inactive', item.id !== id);
    }
  });

  tabStrip.querySelectorAll('.tab-item').forEach((el) => {
    el.classList.toggle('active', el.dataset.tabId === id);
  });

  syncChromeToActiveTab();
  notifyActiveTabToExtensions();
}

function closeTab(id) {
  hideTabPreview();
  const idx = tabs.findIndex((x) => x.id === id);
  if (idx === -1) return;
  const tab = tabs[idx];
  tabPreviewCache.delete(id);
  if (tab.webview) {
    tab.webview.remove();
  }
  tabs.splice(idx, 1);

  if (tabs.length === 0) {
    createTab('browser://newtab', { activate: true });
    return;
  }
  renderTabs();
  if (activeTabId === id) {
    const next = tabs[Math.min(idx, tabs.length - 1)];
    activateTab(next.id);
  }
}

function navigateActiveTab(rawInput) {
  const tab = getActiveTab();
  if (!tab) {
    createTab(rawInput, { activate: true });
    return;
  }
  const target = normalizeUrlInput(rawInput);
  const route = parseInternalRoute(target);
  tab.url = target;
  tab.favicon = '';
  tabPreviewCache.delete(tab.id);

  if (route) {
    tab.loading = false;
    tab.title = getInternalTitle(route);
    if (tab.webview) tab.webview.classList.add('inactive');
    syncChromeToActiveTab();
    updateTabDom(tab);
    return;
  }

  tab.loading = true;
  if (!tab.webview) {
    attachWebviewToTab(tab, target);
  } else {
    tab.webview.classList.remove('inactive');
    try { tab.webview.loadURL(target); } catch { tab.webview.setAttribute('src', target); }
  }
  tab.title = target;
  syncChromeToActiveTab();
  updateTabDom(tab);
}

function openInternalTab(route) {
  const target = 'browser://' + route;
  const existing = tabs.find((x) => parseInternalRoute(x.url) === route);
  if (existing && route !== 'newtab') {
    activateTab(existing.id);
    return;
  }
  createTab(target, { activate: true });
}

function getCurrentNtpKey() {
  const shortcuts = Array.isArray(config.shortcuts) && config.shortcuts.length > 0
    ? config.shortcuts
    : DEFAULT_SHORTCUTS;
  return JSON.stringify([
    config.browserName,
    config.language,
    config.wallpaper,
    showAddShortcutForm,
    shortcuts.map((s) => [s.id, s.title, s.url]),
  ]);
}

function startNtpClock() {
  clearClockTimer();
  const tick = () => {
    const c = formatClock();
    const clkEl = $('ntp-clock');
    const dateEl = $('ntp-date');
    if (clkEl) clkEl.textContent = c.time;
    if (dateEl) dateEl.textContent = c.date;
  };
  tick();
  ntpClockTimer = setInterval(tick, 1000);
}

function syncChromeToActiveTab() {
  const tab = getActiveTab();
  if (!tab) return;
  const route = parseInternalRoute(tab.url);

  if (document.activeElement !== omnibox) {
    omnibox.value = route === 'newtab' ? '' : tab.url;
  }

  if (route) {
    internalView.classList.remove('hidden');
    tabs.forEach((item) => item.webview && item.webview.classList.add('inactive'));
    if (route === 'newtab' && $('ntp-root') && lastNtpKey === getCurrentNtpKey()) {
      if (!ntpClockTimer) startNtpClock();
    } else {
      renderInternalView(route);
    }
  } else {
    clearClockTimer();
    internalView.classList.add('hidden');
    if (tab.webview) tab.webview.classList.remove('inactive');
  }

  updateStarIcon();
  updateNavButtons();
  updateReloadButton();
  updateStoreBar();
}

function updateNavButtons() {
  const tab = getActiveTab();
  let canBack = false;
  let canFwd = false;
  if (tab && tab.webview && tab.domReady && !isInternalUrl(tab.url)) {
    try { canBack = tab.webview.canGoBack(); } catch {}
    try { canFwd = tab.webview.canGoForward(); } catch {}
  }
  $('btn-back').disabled = !canBack;
  $('btn-forward').disabled = !canFwd;
}

function updateReloadButton() {
  const btn = $('btn-reload');
  if (!btn) return;
  const tab = getActiveTab();
  const loading = Boolean(tab && !isInternalUrl(tab.url) && tab.loading);
  btn.innerHTML = loading ? ICON_SVG.close : ICON_SVG.reload;
  btn.title = loading ? t('stopLoading') : t('reloadPage');
}

function renderTabLeadingIcon(slot, tab, route) {
  if (!route && tab.loading) {
    slot.innerHTML = '<span class="tab-spinner" aria-label="Loading"></span>';
    return;
  }
  if (!route && tab.favicon) {
    const img = document.createElement('img');
    img.className = 'tab-favicon';
    img.src = tab.favicon;
    img.alt = '';
    img.addEventListener('error', () => {
      tab.favicon = '';
      slot.innerHTML = ICON_SVG.globe;
    }, { once: true });
    slot.innerHTML = '';
    slot.appendChild(img);
    return;
  }
  slot.innerHTML = route ? getInternalIcon(route) : ICON_SVG.globe;
}

function updateTabDom(tab) {
  const el = tabStrip.querySelector(`.tab-item[data-tab-id="${tab.id}"]`);
  if (!el) {
    renderTabs();
    return;
  }
  const route = parseInternalRoute(tab.url);
  const label = route ? getInternalTitle(route) : (tab.title || tab.url);
  const titleEl = el.querySelector('.tab-title');
  if (titleEl && titleEl.textContent !== label) titleEl.textContent = label;
  const iconSlot = el.querySelector('.tab-icon');
  if (iconSlot) renderTabLeadingIcon(iconSlot, tab, route);
  el.classList.toggle('active', tab.id === activeTabId);
}

function renderTabs() {
  tabStrip.innerHTML = '';
  tabs.forEach((tab) => {
    const route = parseInternalRoute(tab.url);
    const el = document.createElement('div');
    el.className = 'tab-item' + (tab.id === activeTabId ? ' active' : '');
    el.dataset.tabId = tab.id;
    const label = route ? getInternalTitle(route) : (tab.title || tab.url);
    el.innerHTML = `
      <span class="tab-icon"></span>
      <span class="tab-title">${esc(label)}</span>
      <button class="tab-close" title="${esc(t('close'))}">${ICON_SVG.close}</button>
    `;
    renderTabLeadingIcon(el.querySelector('.tab-icon'), tab, route);
    el.addEventListener('pointerdown', (e) => {
      hideTabPreview();
      if (e.button !== 0 || e.target.closest('.tab-close')) return;
      e.preventDefault();
      activateTab(tab.id);
    });
    el.querySelector('.tab-close').addEventListener('click', (e) => {
      e.stopPropagation();
      closeTab(tab.id);
    });
    el.addEventListener('mouseenter', () => scheduleTabPreview(tab, el));
    el.addEventListener('mouseleave', hideTabPreview);
    tabStrip.appendChild(el);
  });
}

// ===== Live Tab Hover Preview Card =====
function scheduleTabPreview(tab, el) {
  clearTimeout(hoverPreviewTimer);
  hoverPreviewTabId = tab.id;
  hoverPreviewTimer = setTimeout(async () => {
    if (hoverPreviewTabId !== tab.id) return;
    const rect = el.getBoundingClientRect();
    const width = 268;
    const left = Math.max(8, Math.min(rect.left + rect.width / 2 - width / 2, window.innerWidth - width - 8));
    tabPreview.style.left = left + 'px';
    tabPreview.style.top = rect.bottom + 4 + 'px';

    const route = parseInternalRoute(tab.url);
    const shot = $('tab-preview-shot');
    $('tab-preview-title').textContent = route ? getInternalTitle(route) : (tab.title || tab.url);
    $('tab-preview-url').textContent = route === 'newtab' ? 'browser://newtab' : tab.url;

    if (route === 'newtab') {
      const wp = WALLPAPERS[config.wallpaper] || WALLPAPERS.alpine;
      const clk = formatClock();
      const bgStyle = wp.file ? `background-image:url('${wp.file}')` : 'background:linear-gradient(135deg,#334155,#0f172a)';
      shot.innerHTML = `<div class="tab-preview-wp" style="${bgStyle}"><div class="tp-clock">${clk.time}</div><div class="tp-label">${esc(config.language === 'ar' ? wp.nameAr : wp.nameEn)}</div></div>`;
      tabPreview.classList.remove('hidden');
      return;
    }

    if (route) {
      shot.innerHTML = `<div class="tab-preview-mini">${getInternalIcon(route)}<span>${esc(getInternalTitle(route))}</span></div>`;
      tabPreview.classList.remove('hidden');
      return;
    }

    const cached = tabPreviewCache.get(tab.id);
    if (cached) {
      shot.innerHTML = `<img src="${cached}" alt="" />`;
    } else {
      shot.innerHTML = `<div class="tab-preview-mini">${ICON_SVG.globe}<span>${esc(tab.title || 'Web Page')}</span></div>`;
    }
    tabPreview.classList.remove('hidden');

    if (tab.wcId && tab.domReady && tab.id !== activeTabId) {
      const dataUrl = await api.captureTabPreview(tab.wcId);
      if (dataUrl) {
        tabPreviewCache.set(tab.id, dataUrl);
        if (hoverPreviewTabId === tab.id && !tabPreview.classList.contains('hidden')) {
          shot.innerHTML = `<img src="${dataUrl}" alt="" />`;
        }
      }
    }
  }, 350);
}

function hideTabPreview() {
  clearTimeout(hoverPreviewTimer);
  hoverPreviewTabId = null;
  tabPreview.classList.add('hidden');
}

// ===== Internal Full-Page Views =====
function clearClockTimer() {
  if (ntpClockTimer) {
    clearInterval(ntpClockTimer);
    ntpClockTimer = null;
  }
}

function renderInternalView(route) {
  clearClockTimer();
  if (route !== 'newtab') lastNtpKey = '';
  switch (route) {
    case 'newtab': renderNewTabPage(); break;
    case 'settings': renderSettingsPage(); break;
    case 'extensions': renderExtensionsPage(); break;
    case 'downloads': renderDownloadsPage(); break;
    case 'history': renderHistoryPage(); break;
    case 'bookmarks': renderBookmarksPage(); break;
    default: renderNewTabPage();
  }
}

// ----- 1. Alpine Dusk Start Page -----
function getShortcutIcon(url) {
  const r = parseInternalRoute(url);
  if (r) return getInternalIcon(r);
  const host = url.replace(/^https?:\/\/(www\.)?/i, '');
  const letter = (host[0] || 'G').toUpperCase();
  return `<span>${esc(letter)}</span>`;
}

function renderNewTabPage() {
  const wp = WALLPAPERS[config.wallpaper] || WALLPAPERS.alpine;
  const clk = formatClock();
  const shortcuts = Array.isArray(config.shortcuts) && config.shortcuts.length > 0
    ? config.shortcuts
    : DEFAULT_SHORTCUTS;
  const wpLabel = config.language === 'ar' ? wp.nameAr : wp.nameEn;
  lastNtpKey = getCurrentNtpKey();

  internalView.innerHTML = `
    <div class="ntp ${wp.id === 'minimal' ? 'wp-minimal' : ''}" id="ntp-root" ${wp.file ? `style="background-image:url('${wp.file}')"` : ''}>
      <div class="ntp-top">
        <div class="ntp-brand">${esc(config.browserName)} · ${esc(t('editionLabel'))}</div>
        <div class="ntp-top-actions">
          <button class="ntp-pill-btn" id="ntp-btn-customize">${ICON_SVG.sliders}<span>${esc(t('customize'))}</span></button>
        </div>
      </div>

      <div class="ntp-center">
        <div class="ntp-clock-wrap">
          <div class="ntp-clock" id="ntp-clock">${clk.time}</div>
          <div class="ntp-date" id="ntp-date">${esc(clk.date)}</div>
        </div>

        <form class="ntp-search" id="ntp-search-form">
          ${ICON_SVG.search}
          <input id="ntp-search-input" type="text" placeholder="${esc(t('ntpSearchPlaceholder'))}" autocomplete="off" />
          <button type="submit">${esc(t('searchBtn'))}</button>
        </form>

        <div class="ntp-shortcuts">
          ${shortcuts.map((sc) => `
            <div class="ntp-tile" data-url="${esc(sc.url)}">
              <button class="ntp-tile-del" data-del="${esc(sc.id)}" title="${esc(t('remove'))}">×</button>
              <div class="ntp-tile-box">${getShortcutIcon(sc.url)}</div>
              <div class="ntp-tile-label">${esc(sc.title)}</div>
            </div>
          `).join('')}
          <button class="ntp-tile" id="ntp-add-shortcut-btn" type="button">
            <div class="ntp-tile-box dashed">${ICON_SVG.plus}</div>
            <div class="ntp-tile-label">${esc(t('addShortcut'))}</div>
          </button>
        </div>

        ${showAddShortcutForm ? `
          <form class="ntp-add-card" id="ntp-add-form">
            <input class="field-input" id="ntp-sc-title" placeholder="${esc(t('shortcutTitle'))}" required />
            <input class="field-input" id="ntp-sc-url" placeholder="${esc(t('shortcutUrl'))}" required />
            <div class="inline-row">
              <button class="btn-primary" type="submit">${esc(t('add'))}</button>
              <button class="btn-secondary" type="button" id="ntp-sc-cancel">${esc(t('cancel'))}</button>
            </div>
          </form>
        ` : ''}
      </div>

      <div class="ntp-bottom">
        <div class="ntp-links">
          <button data-nav="browser://settings">${esc(t('settings'))}</button>
          <span>·</span>
          <button data-nav="browser://extensions">${esc(t('extensions'))}</button>
          <span>·</span>
          <button data-nav="browser://history">${esc(t('history'))}</button>
          <span>·</span>
          <button data-nav="browser://downloads">${esc(t('downloads'))}</button>
        </div>
        <button class="ntp-pill-btn" id="ntp-wp-cycle">${ICON_SVG.image}<span>${esc(wpLabel)}</span></button>
      </div>
    </div>
  `;

  startNtpClock();

  $('ntp-btn-customize').addEventListener('click', () => openQuickDrawer());
  $('ntp-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = $('ntp-search-input').value.trim();
    if (val) navigateActiveTab(val);
  });

  internalView.querySelectorAll('.ntp-tile[data-url]').forEach((tile) => {
    tile.addEventListener('click', (e) => {
      if (e.target.closest('.ntp-tile-del')) return;
      navigateActiveTab(tile.getAttribute('data-url'));
    });
  });

  internalView.querySelectorAll('.ntp-tile-del').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-del');
      config.shortcuts = (config.shortcuts || DEFAULT_SHORTCUTS).filter((s) => s.id !== id);
      await persistConfig(false);
      renderNewTabPage();
    });
  });

  $('ntp-add-shortcut-btn').addEventListener('click', () => {
    showAddShortcutForm = !showAddShortcutForm;
    renderNewTabPage();
    if (showAddShortcutForm) $('ntp-sc-title')?.focus();
  });

  const addForm = $('ntp-add-form');
  if (addForm) {
    $('ntp-sc-cancel').addEventListener('click', () => {
      showAddShortcutForm = false;
      renderNewTabPage();
    });
    addForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = $('ntp-sc-title').value.trim();
      const rawUrl = $('ntp-sc-url').value.trim();
      if (!title || !rawUrl) return;
      const url = normalizeUrlInput(rawUrl);
      if (!isSafeOpenUrl(url)) return;
      config.shortcuts = [...(config.shortcuts || DEFAULT_SHORTCUTS), { id: 'sc-' + Date.now(), title, url }];
      showAddShortcutForm = false;
      await persistConfig(false);
      renderNewTabPage();
    });
  }

  internalView.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => navigateActiveTab(btn.getAttribute('data-nav')));
  });

  $('ntp-wp-cycle').addEventListener('click', async () => {
    const idx = WALLPAPER_ORDER.indexOf(config.wallpaper || 'alpine');
    config.wallpaper = WALLPAPER_ORDER[(idx + 1) % WALLPAPER_ORDER.length];
    await persistConfig(false);
    renderNewTabPage();
  });
}

// ----- 2. Full-Page Settings -----
function renderSettingsPage() {
  const navItems = [
    { id: 'appearance', label: t('appearance'), icon: ICON_SVG.palette },
    { id: 'privacy', label: t('privacy'), icon: ICON_SVG.shield },
    { id: 'vpn', label: t('vpnSection'), icon: ICON_SVG.globe },
    { id: 'startup', label: t('searchStartup'), icon: ICON_SVG.search },
    { id: 'performance', label: t('performance'), icon: ICON_SVG.zap },
    { id: 'downloads', label: t('downloads'), icon: ICON_SVG.download },
    { id: 'about', label: t('about'), icon: ICON_SVG.info },
  ];
  const filtered = settingsSearchQuery.trim()
    ? navItems.filter((i) => i.label.toLowerCase().includes(settingsSearchQuery.toLowerCase()))
    : navItems;

  internalView.innerHTML = `
    <div class="settings-shell">
      <aside class="settings-sidebar">
        <div class="settings-sb-head">
          <h1>${esc(t('settings'))}</h1>
          <p>${esc(t('settingsSubtitle'))}</p>
        </div>
        <div class="settings-search">
          ${ICON_SVG.search}
          <input id="settings-search-input" type="text" placeholder="${esc(t('searchSettings'))}" value="${esc(settingsSearchQuery)}" />
        </div>
        <nav class="settings-nav">
          ${filtered.map((item) => `
            <button class="settings-nav-btn ${settingsSection === item.id ? 'active' : ''}" data-sec="${item.id}">
              ${item.icon}<span>${esc(item.label)}</span>
            </button>
          `).join('')}
        </nav>
        <button class="settings-reset" id="btn-reset-defaults">${ICON_SVG.reset}<span>${esc(t('restoreDefaults'))}</span></button>
      </aside>
      <div class="settings-main" id="settings-main"></div>
    </div>
  `;

  $('settings-search-input').addEventListener('input', (e) => {
    settingsSearchQuery = e.target.value;
    renderSettingsPage();
    const inp = $('settings-search-input');
    inp.focus();
    inp.setSelectionRange(inp.value.length, inp.value.length);
  });

  internalView.querySelectorAll('.settings-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      settingsSection = btn.getAttribute('data-sec');
      renderSettingsSection();
      internalView.querySelectorAll('.settings-nav-btn').forEach((b) =>
        b.classList.toggle('active', b.getAttribute('data-sec') === settingsSection)
      );
    });
  });

  $('btn-reset-defaults').addEventListener('click', async () => {
    config = await api.resetConfig();
    applyAppearance();
    renderSettingsPage();
    showToast(t('configReset'));
  });

  renderSettingsSection();
}

function toggleHtml(id, on) {
  return `<button class="switch ${on ? 'on' : ''}" id="${id}" type="button" aria-pressed="${on}"></button>`;
}

function renderSettingsSection() {
  const main = $('settings-main');
  if (!main) return;

  if (settingsSection === 'appearance') {
    main.innerHTML = `
      <div class="page-head"><div><h1>${esc(t('appearance'))}</h1></div></div>

      <div class="section-block">
        <div class="section-label">${esc(t('language'))}</div>
        <div class="card-grid-2">
          <button class="choice-card ${config.language === 'en' ? 'active' : ''}" data-lang="en">
            <div class="c-title">English</div>
            <div class="c-desc">Left-to-right desktop layout</div>
          </button>
          <button class="choice-card ${config.language === 'ar' ? 'active' : ''}" data-lang="ar">
            <div class="c-title">العربية</div>
            <div class="c-desc">واجهة عربية كاملة من اليمين إلى اليسار</div>
          </button>
        </div>
      </div>

      <div class="section-block">
        <div class="section-label">${esc(t('theme'))}</div>
        <div class="card-grid-3">
          <button class="choice-card ${config.theme === 'light' ? 'active' : ''}" data-theme="light">
            <div class="c-title">${esc(t('light'))}</div>
          </button>
          <button class="choice-card ${config.theme === 'dark' ? 'active' : ''}" data-theme="dark">
            <div class="c-title">${esc(t('dark'))}</div>
          </button>
          <button class="choice-card ${config.theme === 'system' ? 'active' : ''}" data-theme="system">
            <div class="c-title">${esc(t('system'))}</div>
          </button>
        </div>
      </div>

      <div class="section-block">
        <div class="section-label">${esc(t('accentColor'))}</div>
        <div class="swatches">
          ${ACCENTS.map((a) => `
            <button class="swatch-pill ${config.accentColor?.toLowerCase() === a.hex.toLowerCase() ? 'active' : ''}" data-accent="${a.hex}">
              <span class="swatch-dot" style="background:${a.hex}"></span>
              <span>${esc(a.name)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="section-block">
        <div class="section-label">${esc(t('wallpaper'))}</div>
        <div class="card-grid-4">
          ${WALLPAPER_ORDER.map((id) => {
            const wp = WALLPAPERS[id];
            const style = wp.file ? `background-image:url('${wp.file}')` : '';
            return `<button class="wp-card ${id === 'minimal' ? 'minimal' : ''} ${config.wallpaper === id ? 'active' : ''}" data-wp="${id}" style="${style}"><span>${esc(config.language === 'ar' ? wp.nameAr : wp.nameEn)}</span></button>`;
          }).join('')}
        </div>
      </div>

      <div class="setting-group">
        <div class="setting-row">
          <div><div class="s-title">${esc(t('bookmarksBar'))}</div><div class="s-desc">${esc(t('bookmarksBarDesc'))}</div></div>
          ${toggleHtml('set-bm-bar', config.showBookmarksBar !== false)}
        </div>
        <div class="setting-row">
          <div><div class="s-title">${esc(t('compactToolbar'))}</div><div class="s-desc">${esc(t('compactToolbarDesc'))}</div></div>
          ${toggleHtml('set-compact', Boolean(config.compactMode))}
        </div>
        <div class="setting-row">
          <div style="flex:1">
            <div class="s-title">${esc(t('pageZoom'))}: <span id="set-zoom-val">${config.zoomPercent || 100}%</span></div>
            <input class="range-input" id="set-zoom-range" type="range" min="50" max="200" step="10" value="${config.zoomPercent || 100}" />
          </div>
        </div>
      </div>
    `;

    main.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', async () => {
      config.language = b.getAttribute('data-lang');
      await persistConfig(false);
      renderSettingsPage();
      renderTabs();
    }));
    main.querySelectorAll('[data-theme]').forEach((b) => b.addEventListener('click', async () => {
      config.theme = b.getAttribute('data-theme');
      await persistConfig(false);
      renderSettingsSection();
    }));
    main.querySelectorAll('[data-accent]').forEach((b) => b.addEventListener('click', async () => {
      config.accentColor = b.getAttribute('data-accent');
      await persistConfig(false);
      renderSettingsSection();
    }));
    main.querySelectorAll('[data-wp]').forEach((b) => b.addEventListener('click', async () => {
      config.wallpaper = b.getAttribute('data-wp');
      await persistConfig(false);
      renderSettingsSection();
    }));
    $('set-bm-bar').addEventListener('click', async () => {
      config.showBookmarksBar = config.showBookmarksBar === false;
      await persistConfig(false);
      renderSettingsSection();
    });
    $('set-compact').addEventListener('click', async () => {
      config.compactMode = !config.compactMode;
      await persistConfig(false);
      renderSettingsSection();
    });
    $('set-zoom-range').addEventListener('input', (e) => {
      config.zoomPercent = Number(e.target.value);
      $('set-zoom-val').textContent = config.zoomPercent + '%';
      applyAppearance();
    });
    $('set-zoom-range').addEventListener('change', () => persistConfig(false));
    return;
  }

  if (settingsSection === 'privacy') {
    const p = config.privacy || {};
    main.innerHTML = `
      <div class="page-head"><div><h1>${esc(t('privacy'))}</h1></div></div>
      <div class="setting-group">
        <div class="setting-row">
          <div><div class="s-title">${esc(t('httpsOnly'))}</div><div class="s-desc">${esc(t('httpsOnlyDesc'))}</div></div>
          ${toggleHtml('set-https', Boolean(p.httpsOnly))}
        </div>
        <div class="setting-row">
          <div><div class="s-title">${esc(t('doNotTrack'))}</div><div class="s-desc">${esc(t('doNotTrackDesc'))}</div></div>
          ${toggleHtml('set-dnt', Boolean(p.doNotTrack))}
        </div>
        <div class="setting-row">
          <div><div class="s-title">${esc(t('thirdPartyCookies'))}</div><div class="s-desc">${esc(t('thirdPartyCookiesDesc'))}</div></div>
          ${toggleHtml('set-3p', Boolean(p.blockThirdPartyCookies))}
        </div>
        <div class="setting-row">
          <div><div class="s-title">${esc(t('deleteData'))}</div><div class="s-desc">${esc(t('history'))}, ${esc(t('downloads'))}, cookies & cache</div></div>
          <button class="btn-secondary" id="set-clear-data">${esc(t('clearAll'))}</button>
        </div>
      </div>
      <div class="ext-note">${esc(t('extCompatNote'))}</div>
    `;
    $('set-https').addEventListener('click', async () => { config.privacy.httpsOnly = !config.privacy.httpsOnly; await persistConfig(false); renderSettingsSection(); });
    $('set-dnt').addEventListener('click', async () => { config.privacy.doNotTrack = !config.privacy.doNotTrack; await persistConfig(false); renderSettingsSection(); });
    $('set-3p').addEventListener('click', async () => { config.privacy.blockThirdPartyCookies = !config.privacy.blockThirdPartyCookies; await persistConfig(false); renderSettingsSection(); });
    $('set-clear-data').addEventListener('click', async () => {
      await api.clearBrowsingData({ history: true, downloads: true, cookies: true, cache: true });
      showToast(t('clearConfirmToast'));
    });
    return;
  }

  if (settingsSection === 'vpn') {
    const vpn = config.vpn || { mode: 'off', proxyRules: '', proxyUser: '', proxyPass: '', dnsProvider: 'cloudflare' };
    main.innerHTML = `
      <div class="page-head"><div><h1>${esc(t('vpnTitle'))}</h1></div></div>
      <div class="section-block">
        <div class="inline-row" style="justify-content:space-between">
          <div class="section-label">${esc(t('dnsLabel'))}</div>
          <button class="btn-secondary" id="set-test-dns" style="height:30px;padding:0 12px">${esc(isTestingDns ? t('testingDns') : t('testDns'))}</button>
        </div>
        <div class="card-grid-4">
          ${Object.entries(DNS_PROVIDERS).map(([id, meta]) => `
            <button class="choice-card ${(vpn.dnsProvider || 'cloudflare') === id ? 'active' : ''}" data-dns="${id}">
              <div class="c-title">${esc(id === 'off' ? t('dnsOff') : meta.label)}</div>
              <div class="c-desc">${esc(meta.host || 'System default')}</div>
            </button>
          `).join('')}
        </div>
        <div id="set-dns-out" class="vpn-ip-box ${lastDnsResult ? (lastDnsResult.ok ? 'ok' : 'err') : 'hidden'}">${formatDnsHtml(lastDnsResult)}</div>
      </div>
      <div class="setting-group">
        <div class="setting-row">
          <div><div class="s-title">${esc(t('proxyLabel'))}</div><div class="s-desc">${esc(t('proxyDesc'))}</div></div>
          ${toggleHtml('set-proxy-toggle', vpn.mode === 'proxy')}
        </div>
        <div class="setting-row" style="flex-direction:column;align-items:stretch;gap:10px">
          <div class="preset-row">
            <span class="vpn-field-label" style="margin:0;align-self:center">${esc(t('proxyPresets'))}:</span>
            <button class="preset-chip" data-preset="socks5://127.0.0.1:40000">Cloudflare WARP (40000)</button>
            <button class="preset-chip" data-preset="socks5://127.0.0.1:9050">Tor (9050)</button>
            <button class="preset-chip" data-preset="">Clear</button>
          </div>
          <input class="field-input" id="set-proxy-url" placeholder="${esc(t('proxyPlaceholder'))}" value="${esc(vpn.proxyRules || '')}" />
          <div class="vpn-two-col">
            <input class="field-input" id="set-proxy-user" placeholder="${esc(t('proxyUser'))}" value="${esc(vpn.proxyUser || '')}" />
            <input class="field-input" id="set-proxy-pass" type="password" placeholder="${esc(t('proxyPass'))}" value="${esc(vpn.proxyPass || '')}" />
          </div>
          <div class="inline-row">
            <button class="btn-primary" id="set-vpn-save">${esc(t('saveApply'))}</button>
            <button class="btn-secondary" id="set-vpn-ip">${esc(isCheckingIp ? t('checkingIp') : t('checkIp'))}</button>
          </div>
          ${lastProxyError ? `<div class="vpn-ip-box err">${esc(lastProxyError)}</div>` : ''}
          <div id="set-ip-out" class="vpn-ip-box ${lastIpResult ? (lastIpResult.ok ? 'ok' : 'err') : 'hidden'}">${formatIpHtml(lastIpResult)}</div>
        </div>
      </div>
      <div class="ext-note">${esc(t('vpnHonestNote'))}</div>
      <div class="inline-row" style="margin-top:8px;flex-wrap:wrap">
        <button class="btn-secondary" id="set-dl-warp">${esc(t('downloadWarp'))}</button>
        <button class="btn-secondary" id="set-dl-tor">${esc(t('downloadTor'))}</button>
      </div>
    `;

    main.querySelectorAll('[data-dns]').forEach((b) => b.addEventListener('click', async () => {
      config.vpn = { ...vpn, dnsProvider: b.getAttribute('data-dns') };
      lastDnsResult = null;
      await persistConfig(true);
      renderSettingsSection();
    }));
    $('set-test-dns').addEventListener('click', async () => {
      await runDnsTest();
      renderSettingsSection();
    });
    $('set-proxy-toggle').addEventListener('click', async () => {
      config.vpn = { ...vpn, mode: vpn.mode === 'proxy' ? 'off' : 'proxy' };
      await persistConfig(true);
      renderSettingsSection();
    });
    main.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => {
      $('set-proxy-url').value = b.getAttribute('data-preset');
    }));
    $('set-vpn-save').addEventListener('click', async () => {
      config.vpn = {
        ...config.vpn,
        proxyRules: $('set-proxy-url').value.trim(),
        proxyUser: $('set-proxy-user').value.trim(),
        proxyPass: $('set-proxy-pass').value,
      };
      if (config.vpn.proxyRules) config.vpn.mode = 'proxy';
      await persistConfig(true);
      renderSettingsSection();
    });
    $('set-vpn-ip').addEventListener('click', async () => {
      await runIpCheck();
      renderSettingsSection();
    });
    $('set-dl-warp').addEventListener('click', () => createTab('https://one.one.one.one/', { activate: true }));
    $('set-dl-tor').addEventListener('click', () => createTab('https://www.torproject.org/download/', { activate: true }));
    return;
  }

  if (settingsSection === 'startup') {
    main.innerHTML = `
      <div class="page-head"><div><h1>${esc(t('searchStartup'))}</h1></div></div>
      <div class="section-block">
        <div class="section-label">${esc(t('searchEngine'))}</div>
        <div class="card-grid-2">
          ${Object.entries(SEARCH_ENGINES).map(([id, eng]) => `
            <button class="choice-card ${config.searchEngine === id ? 'active' : ''}" data-se="${id}">
              <div class="c-title">${esc(eng.name)}</div>
              <div class="c-desc">${esc(eng.url)}</div>
            </button>
          `).join('')}
        </div>
      </div>
      <div class="setting-group">
        <div class="setting-row">
          <div style="flex:1">
            <div class="s-title">${esc(t('browserName'))}</div>
            <input class="field-input" id="set-bname" style="margin-top:8px" value="${esc(config.browserName || 'Desktop Browser')}" />
          </div>
        </div>
        <div class="setting-row">
          <div style="flex:1">
            <div class="s-title">${esc(t('homeUrl'))}</div>
            <input class="field-input" id="set-home" style="margin-top:8px" value="${esc(config.homeUrl || 'browser://newtab')}" />
          </div>
        </div>
        <div class="setting-row">
          <div><div class="s-title">${esc(t('startupBehavior'))}</div></div>
          <div class="inline-row">
            <button class="qd-chip ${config.startupBehavior !== 'home' ? 'active' : ''}" data-su="newtab" style="padding:0 14px">${esc(t('startupNewTab'))}</button>
            <button class="qd-chip ${config.startupBehavior === 'home' ? 'active' : ''}" data-su="home" style="padding:0 14px">${esc(t('startupHome'))}</button>
          </div>
        </div>
      </div>
      <div><button class="btn-primary" id="set-startup-save">${esc(t('saveApply'))}</button></div>
    `;

    main.querySelectorAll('[data-se]').forEach((b) => b.addEventListener('click', async () => {
      const id = b.getAttribute('data-se');
      config.searchEngine = id;
      config.searchQueryUrl = SEARCH_ENGINES[id].url;
      await persistConfig(false);
      renderSettingsSection();
    }));
    main.querySelectorAll('[data-su]').forEach((b) => b.addEventListener('click', async () => {
      config.startupBehavior = b.getAttribute('data-su');
      await persistConfig(false);
      renderSettingsSection();
    }));
    $('set-startup-save').addEventListener('click', async () => {
      config.browserName = $('set-bname').value.trim() || 'Desktop Browser';
      config.homeUrl = $('set-home').value.trim() || 'browser://newtab';
      await persistConfig(true);
    });
    return;
  }

  if (settingsSection === 'performance') {
    const perf = config.performance || {};
    main.innerHTML = `
      <div class="page-head"><div><h1>${esc(t('performance'))}</h1></div></div>
      <div class="setting-group">
        <div class="setting-row">
          <div><div class="s-title">${esc(t('memorySaver'))}</div><div class="s-desc">${esc(t('memorySaverDesc'))}</div></div>
          ${toggleHtml('set-mem', Boolean(perf.memorySaver))}
        </div>
        <div class="setting-row">
          <div><div class="s-title">${esc(t('hwAccel'))}</div><div class="s-desc">${esc(t('hwAccelDesc'))}</div></div>
          ${toggleHtml('set-hw', Boolean(perf.hardwareAcceleration))}
        </div>
        <div class="setting-row">
          <div><div class="s-title">${esc(t('smoothScroll'))}</div><div class="s-desc">${esc(t('smoothScrollDesc'))}</div></div>
          ${toggleHtml('set-smooth', Boolean(perf.smoothScrolling))}
        </div>
        <div class="setting-row">
          <div><div class="s-title">${esc(t('preloadPages'))}</div><div class="s-desc">${esc(t('preloadPagesDesc'))}</div></div>
          ${toggleHtml('set-preload', Boolean(perf.preloadPages))}
        </div>
      </div>
      <div class="ext-note">${esc(t('restartHint'))}</div>
    `;
    $('set-mem').addEventListener('click', async () => { config.performance.memorySaver = !config.performance.memorySaver; await persistConfig(false); renderSettingsSection(); });
    $('set-hw').addEventListener('click', async () => { config.performance.hardwareAcceleration = !config.performance.hardwareAcceleration; await persistConfig(false); renderSettingsSection(); });
    $('set-smooth').addEventListener('click', async () => { config.performance.smoothScrolling = !config.performance.smoothScrolling; await persistConfig(false); renderSettingsSection(); });
    $('set-preload').addEventListener('click', async () => { config.performance.preloadPages = !config.performance.preloadPages; await persistConfig(false); renderSettingsSection(); });
    return;
  }

  if (settingsSection === 'downloads') {
    main.innerHTML = `<div class="page-head"><div><h1>${esc(t('downloads'))}</h1></div><button class="btn-primary" id="goto-dl">${esc(t('downloads'))}</button></div><div id="set-dl-preview"></div>`;
    $('goto-dl').addEventListener('click', () => navigateActiveTab('browser://downloads'));
    api.getDownloads().then((list) => {
      const box = $('set-dl-preview');
      if (!box) return;
      if (!list.length) {
        box.innerHTML = `<div class="empty-state">${esc(t('noDownloads'))}</div>`;
        return;
      }
      box.innerHTML = list.slice(0, 5).map((d) => `
        <div class="list-item" style="margin-bottom:8px">
          <div class="item-icon">${ICON_SVG.download}</div>
          <div class="meta"><div class="title">${esc(d.fileName)}</div><div class="sub">${esc(d.url)}</div></div>
          <span class="status-pill ${d.status === 'completed' ? 'ok' : ''}">${esc(d.status)}</span>
        </div>
      `).join('');
    });
    return;
  }

  // About
  main.innerHTML = `
    <div class="page-head"><div><h1>${esc(t('about'))}</h1><p>${esc(config.browserName)}</p></div></div>
    <div class="about-grid">
      <div class="about-box"><div class="k">${esc(t('versionLabel'))}</div><div class="v">v${esc(appInfo.version)}</div></div>
      <div class="about-box"><div class="k">${esc(t('buildLabel'))}</div><div class="v">Build ${esc(appInfo.build)}</div></div>
      <div class="about-box"><div class="k">${esc(t('chromiumLabel'))}</div><div class="v">${esc(appInfo.chromium || '—')}</div></div>
      <div class="about-box"><div class="k">${esc(t('electronLabel'))}</div><div class="v">${esc(appInfo.electron || '—')}</div></div>
    </div>
    <div class="setting-group">
      <div class="setting-row">
        <div><div class="s-title">${esc(t('platformLabel'))}</div><div class="s-desc">${esc(appInfo.platform)}</div></div>
        <button class="btn-secondary" id="about-open-ext">${esc(t('extensions'))}</button>
      </div>
    </div>
  `;
  $('about-open-ext').addEventListener('click', () => navigateActiveTab('browser://extensions'));
}

// ----- 3. Full-Page Extensions -----
async function renderExtensionsPage() {
  extensionsCache = await api.listExtensions();
  renderToolbarExtensions();

  internalView.innerHTML = `
    <div class="page-wrap">
      <div class="page-head">
        <div>
          <h1>${esc(t('extensions'))}</h1>
          <p>${esc(t('extSubtitle'))}</p>
        </div>
      </div>

      <div class="store-hero">
        <div class="store-hero-info">
          <h3>${esc(t('cwsHeroTitle'))}</h3>
          <p>${esc(t('cwsHeroDesc'))}</p>
        </div>
        <button class="btn-primary" id="ext-open-store">${ICON_SVG.globe}<span>${esc(t('openWebStore'))}</span></button>
      </div>

      <div class="inline-row">
        <input class="field-input" id="ext-install-input" placeholder="${esc(t('extInputPlaceholder'))}" />
        <button class="btn-primary" id="ext-install-btn">${esc(t('install'))}</button>
        <button class="btn-secondary" id="ext-load-unpacked">${esc(t('loadUnpacked'))}</button>
      </div>
      <div class="status-line" id="ext-status-line"></div>

      <div class="ext-note">${esc(t('extCompatNote'))}</div>

      ${extensionsCache.length === 0 ? `<div class="empty-state">${esc(t('noExtensions'))}</div>` : `
        <div class="card-grid-2">
          ${extensionsCache.map((ext) => `
            <div class="bm-card">
              <div class="bm-card-top">
                <div class="item-icon">${ext.iconDataUrl ? `<img class="ext-icon-img" src="${ext.iconDataUrl}" alt="" />` : ICON_SVG.puzzle}</div>
                <div class="meta">
                  <div class="title" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span>${esc(ext.name)}</span>
                    ${ext.usesDnr ? `<span class="dnr-badge">${esc(t('mv3Badge'))}</span>` : ''}
                  </div>
                  <div class="sub">v${esc(ext.version)} · ${esc(ext.id)}</div>
                </div>
              </div>
              ${ext.description ? `<div class="ext-desc">${esc(ext.description)}</div>` : ''}
              <div class="bm-card-actions">
                ${ext.hasPopup ? `<button class="btn-secondary" data-ext-open="${esc(ext.id)}">${esc(t('openPopup'))}</button>` : ''}
                ${ext.hasOptions || ext.hasPopup ? `<button class="btn-secondary" data-ext-opts="${esc(ext.id)}">${esc(t('extSettings'))}</button>` : ''}
                ${ext.hasOptions || ext.hasPopup ? `<button class="btn-secondary" data-ext-tab="${esc(ext.id)}">${esc(t('openInTab'))}</button>` : ''}
                ${ext.hasOptions || ext.hasPopup ? `<button class="btn-secondary" data-ext-inspect="${esc(ext.id)}">${esc(t('inspect'))}</button>` : ''}
                <button class="btn-danger" data-ext-remove="${esc(ext.id)}">${esc(t('remove'))}</button>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    </div>
  `;

  $('ext-open-store').addEventListener('click', () => {
    createTab('https://chromewebstore.google.com/category/extensions', { activate: true });
  });

  $('ext-install-btn').addEventListener('click', async () => {
    const val = $('ext-install-input').value.trim();
    const status = $('ext-status-line');
    if (!val) return;
    status.textContent = t('installing');
    const res = await api.installStoreExtension(val);
    if (res && res.ok) {
      status.textContent = '';
      showToast((res.name || 'Extension') + ' ✓');
      renderExtensionsPage();
    } else {
      status.textContent = res?.error || 'Install failed';
    }
  });

  $('ext-load-unpacked').addEventListener('click', async () => {
    const res = await api.loadExtension();
    if (res && res.ok) {
      showToast((res.name || 'Extension') + ' ✓');
      renderExtensionsPage();
    } else if (res && res.error) {
      $('ext-status-line').textContent = res.error;
    }
  });

  internalView.querySelectorAll('[data-ext-open]').forEach((b) =>
    b.addEventListener('click', async () => {
      const r = await api.openExtensionPopup(b.getAttribute('data-ext-open'));
      if (r && !r.ok && r.error) showToast(r.error);
    })
  );
  internalView.querySelectorAll('[data-ext-opts]').forEach((b) =>
    b.addEventListener('click', async () => {
      const r = await api.openExtensionOptions(b.getAttribute('data-ext-opts'));
      if (r && !r.ok && r.error) showToast(r.error);
    })
  );
  internalView.querySelectorAll('[data-ext-tab]').forEach((b) =>
    b.addEventListener('click', async () => {
      const r = await api.openExtensionInTab(b.getAttribute('data-ext-tab'));
      if (r && !r.ok && r.error) showToast(r.error);
    })
  );
  internalView.querySelectorAll('[data-ext-inspect]').forEach((b) =>
    b.addEventListener('click', async () => {
      const r = await api.inspectExtension(b.getAttribute('data-ext-inspect'));
      if (r && !r.ok && r.error) showToast(r.error);
    })
  );
  internalView.querySelectorAll('[data-ext-remove]').forEach((b) =>
    b.addEventListener('click', async () => {
      await api.removeExtension(b.getAttribute('data-ext-remove'));
      renderExtensionsPage();
    })
  );
}

// ----- 4. Full-Page Downloads -----
async function renderDownloadsPage() {
  const list = await api.getDownloads();
  const completed = list.filter((d) => d.status === 'completed').length;
  const active = list.filter((d) => d.status === 'downloading').length;

  internalView.innerHTML = `
    <div class="page-wrap">
      <div class="page-head">
        <div><h1>${esc(t('downloads'))}</h1></div>
        ${list.length ? `<button class="btn-secondary" id="dl-clear">${esc(t('clearAll'))}</button>` : ''}
      </div>
      <div class="stat-row">
        <div class="stat-box"><div class="k">${esc(t('totalDownloads'))}</div><div class="v">${list.length}</div></div>
        <div class="stat-box"><div class="k">${esc(t('completed'))}</div><div class="v">${completed}</div></div>
        <div class="stat-box"><div class="k">${esc(t('inProgress'))}</div><div class="v">${active}</div></div>
      </div>
      ${list.length === 0 ? `<div class="empty-state">${esc(t('noDownloads'))}</div>` : list.map((d) => `
        <div class="list-item">
          <div class="item-icon">${ICON_SVG.download}</div>
          <div class="meta">
            <div class="title">${esc(d.fileName)}</div>
            <div class="sub">${esc(formatBytes(d.totalBytes))} · ${esc(d.url)}</div>
          </div>
          <div class="list-actions">
            <span class="status-pill ${d.status === 'completed' ? 'ok' : ''}">${esc(d.status)}</span>
            ${d.savePath ? `<button class="btn-secondary" data-show="${esc(d.savePath)}">${esc(t('showInFolder'))}</button>` : ''}
          </div>
        </div>
      `).join('')}
    </div>
  `;

  $('dl-clear')?.addEventListener('click', async () => {
    await api.clearDownloads();
    renderDownloadsPage();
  });
  internalView.querySelectorAll('[data-show]').forEach((b) =>
    b.addEventListener('click', () => api.showDownload(b.getAttribute('data-show')))
  );
}

// ----- 5. Full-Page History -----
async function renderHistoryPage() {
  const rawList = await api.getHistory();
  const q = historySearchQuery.trim().toLowerCase();
  const list = q
    ? rawList.filter((h) => (h.title || '').toLowerCase().includes(q) || (h.url || '').toLowerCase().includes(q))
    : rawList;

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const todayItems = list.filter((h) => (h.visitedAt || 0) >= startOfToday.getTime());
  const earlierItems = list.filter((h) => (h.visitedAt || 0) < startOfToday.getTime());

  const renderGroup = (title, items) => {
    if (!items.length) return '';
    return `<div class="group-heading">${esc(title)}</div>` + items.map((h) => {
      const time = h.visitedAt ? new Date(h.visitedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
      return `
        <div class="list-item">
          <div class="item-icon">${ICON_SVG.history}</div>
          <div class="meta">
            <div class="title">${esc(h.title || h.url)}</div>
            <div class="sub">${esc(h.url)}</div>
          </div>
          <div class="list-actions">
            <span class="item-time">${esc(time)}</span>
            <button class="btn-secondary" data-open="${esc(h.url)}">${esc(t('openInNewTab'))}</button>
            <button class="btn-danger" data-rm="${esc(h.id)}">${esc(t('remove'))}</button>
          </div>
        </div>
      `;
    }).join('');
  };

  internalView.innerHTML = `
    <div class="page-wrap">
      <div class="page-head">
        <div><h1>${esc(t('history'))}</h1></div>
        ${rawList.length ? `<button class="btn-secondary" id="hist-clear">${esc(t('clearAll'))}</button>` : ''}
      </div>
      <div class="inline-row">
        <input class="field-input" id="hist-search" placeholder="${esc(t('searchHistory'))}" value="${esc(historySearchQuery)}" />
      </div>
      ${list.length === 0 ? `<div class="empty-state">${esc(t('noHistory'))}</div>` : renderGroup(t('today'), todayItems) + renderGroup(t('earlier'), earlierItems)}
    </div>
  `;

  $('hist-search').addEventListener('input', (e) => {
    historySearchQuery = e.target.value;
    renderHistoryPage();
    const inp = $('hist-search');
    inp.focus();
    inp.setSelectionRange(inp.value.length, inp.value.length);
  });
  $('hist-clear')?.addEventListener('click', async () => {
    await api.clearHistory();
    renderHistoryPage();
  });
  internalView.querySelectorAll('[data-open]').forEach((b) =>
    b.addEventListener('click', () => createTab(b.getAttribute('data-open'), { activate: true }))
  );
  internalView.querySelectorAll('[data-rm]').forEach((b) =>
    b.addEventListener('click', async () => {
      await api.removeHistory(b.getAttribute('data-rm'));
      renderHistoryPage();
    })
  );
}

// ----- 6. Full-Page Bookmarks -----
async function renderBookmarksPage() {
  bookmarks = await api.getBookmarks();
  renderBookmarksBar();

  internalView.innerHTML = `
    <div class="page-wrap">
      <div class="page-head"><div><h1>${esc(t('bookmarks'))}</h1></div></div>
      <form class="inline-row" id="bm-add-form">
        <input class="field-input" id="bm-title-input" placeholder="${esc(t('bmTitlePlaceholder'))}" required />
        <input class="field-input" id="bm-url-input" placeholder="${esc(t('bmUrlPlaceholder'))}" required />
        <button class="btn-primary" type="submit">${esc(t('addBookmark'))}</button>
      </form>
      ${bookmarks.length === 0 ? `<div class="empty-state">${esc(t('noBookmarks'))}</div>` : `
        <div class="card-grid-2">
          ${bookmarks.map((bm) => `
            <div class="bm-card">
              <div class="bm-card-top">
                <div class="item-icon">${ICON_SVG.star}</div>
                <div class="meta">
                  <div class="title">${esc(bm.title || bm.url)}</div>
                  <div class="sub">${esc(bm.url)}</div>
                </div>
              </div>
              <div class="bm-card-actions">
                <button class="btn-secondary" data-bm-open="${esc(bm.url)}">${esc(t('openInNewTab'))}</button>
                <button class="btn-danger" data-bm-rm="${esc(bm.id)}">${esc(t('remove'))}</button>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    </div>
  `;

  $('bm-add-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = $('bm-title-input').value.trim();
    const raw = $('bm-url-input').value.trim();
    if (!title || !raw) return;
    const url = normalizeUrlInput(raw);
    if (!isSafeOpenUrl(url)) return;
    bookmarks = [{ id: 'bm-' + Date.now(), title, url }, ...bookmarks];
    await api.saveBookmarks(bookmarks);
    renderBookmarksPage();
  });
  internalView.querySelectorAll('[data-bm-open]').forEach((b) =>
    b.addEventListener('click', () => createTab(b.getAttribute('data-bm-open'), { activate: true }))
  );
  internalView.querySelectorAll('[data-bm-rm]').forEach((b) =>
    b.addEventListener('click', async () => {
      const id = b.getAttribute('data-bm-rm');
      bookmarks = bookmarks.filter((x) => x.id !== id);
      await api.saveBookmarks(bookmarks);
      renderBookmarksPage();
    })
  );
}

// ===== Right-Side Quick Options Slide-Over Drawer =====
function openQuickDrawer() {
  closeOverlays('drawer');
  renderQuickDrawer();
  quickBackdrop.classList.remove('hidden');
  quickDrawer.classList.remove('hidden');
}

function renderQuickDrawer() {
  const vpn = config.vpn || {};
  const isDnsOn = (vpn.dnsProvider || 'cloudflare') !== 'off';
  quickDrawer.innerHTML = `
    <div class="qd-head">
      <div>
        <h3>${esc(t('customUi'))}</h3>
        <p>${esc(config.browserName)} · v${esc(appInfo.version)}</p>
      </div>
      <button class="icon-btn small" id="qd-close">${ICON_SVG.close}</button>
    </div>

    <div class="qd-body">
      <div class="section-block">
        <div class="section-label">${esc(t('language'))}</div>
        <div class="qd-seg-2">
          <button class="qd-chip ${config.language === 'en' ? 'active' : ''}" data-qd-lang="en">English</button>
          <button class="qd-chip ${config.language === 'ar' ? 'active' : ''}" data-qd-lang="ar">العربية</button>
        </div>
      </div>

      <div class="section-block">
        <div class="section-label">${esc(t('theme'))}</div>
        <div class="qd-seg-3">
          <button class="qd-chip ${config.theme === 'light' ? 'active' : ''}" data-qd-theme="light">${esc(t('light'))}</button>
          <button class="qd-chip ${config.theme === 'dark' ? 'active' : ''}" data-qd-theme="dark">${esc(t('dark'))}</button>
          <button class="qd-chip ${config.theme === 'system' ? 'active' : ''}" data-qd-theme="system">${esc(t('system'))}</button>
        </div>
      </div>

      <div class="section-block">
        <div class="section-label">${esc(t('accentColor'))}</div>
        <div class="swatches">
          ${ACCENTS.map((a) => `
            <button class="swatch-dot-btn ${config.accentColor?.toLowerCase() === a.hex.toLowerCase() ? 'active' : ''}" data-qd-accent="${a.hex}" style="background:${a.hex}" title="${esc(a.name)}"></button>
          `).join('')}
        </div>
      </div>

      <div class="section-block">
        <div class="section-label">${esc(t('wallpaper'))}</div>
        <div class="wp-grid">
          ${WALLPAPER_ORDER.map((id) => {
            const wp = WALLPAPERS[id];
            const style = wp.file ? `background-image:url('${wp.file}')` : '';
            return `<button class="wp-card ${id === 'minimal' ? 'minimal' : ''} ${config.wallpaper === id ? 'active' : ''}" data-qd-wp="${id}" style="${style}"><span>${esc(config.language === 'ar' ? wp.nameAr : wp.nameEn)}</span></button>`;
          }).join('')}
        </div>
      </div>

      <div class="section-block">
        <div class="section-label">${esc(t('pageZoom'))}: <span id="qd-zoom-val">${config.zoomPercent || 100}%</span></div>
        <input class="range-input" id="qd-zoom-range" type="range" min="50" max="200" step="10" value="${config.zoomPercent || 100}" />
      </div>

      <div>
        <div class="qd-toggle-row">
          <div><div class="t">${esc(t('bookmarksBar'))}</div></div>
          ${toggleHtml('qd-bm-bar', config.showBookmarksBar !== false)}
        </div>
        <div class="qd-toggle-row">
          <div><div class="t">${esc(t('compactToolbar'))}</div></div>
          ${toggleHtml('qd-compact', Boolean(config.compactMode))}
        </div>
        <div class="qd-toggle-row">
          <div><div class="t">${esc(t('dnsLabel'))}</div></div>
          ${toggleHtml('qd-dns', isDnsOn)}
        </div>
        <div class="qd-toggle-row">
          <div><div class="t">${esc(t('vpnTitle'))}</div><div class="d">${esc(vpn.mode === 'proxy' && vpn.proxyRules ? t('vpnConnected') : isDnsOn ? t('vpnDnsOnly') : t('vpnOff'))}</div></div>
          <button class="btn-secondary" id="qd-open-vpn" style="height:30px;padding:0 10px">${esc(t('openPopup'))}</button>
        </div>
      </div>
    </div>

    <div class="qd-foot">
      <button class="btn-primary" id="qd-full-settings">${esc(t('openFullSettings'))}</button>
    </div>
  `;

  const rerenderActiveIfInternal = () => {
    const active = getActiveTab();
    const r = active ? parseInternalRoute(active.url) : null;
    if (r === 'newtab' || r === 'settings') renderInternalView(r);
  };

  $('qd-close').addEventListener('click', () => closeOverlays());
  quickDrawer.querySelectorAll('[data-qd-lang]').forEach((b) => b.addEventListener('click', async () => {
    config.language = b.getAttribute('data-qd-lang');
    await persistConfig(false);
    renderQuickDrawer();
    renderTabs();
    rerenderActiveIfInternal();
  }));
  quickDrawer.querySelectorAll('[data-qd-theme]').forEach((b) => b.addEventListener('click', async () => {
    config.theme = b.getAttribute('data-qd-theme');
    await persistConfig(false);
    renderQuickDrawer();
    rerenderActiveIfInternal();
  }));
  quickDrawer.querySelectorAll('[data-qd-accent]').forEach((b) => b.addEventListener('click', async () => {
    config.accentColor = b.getAttribute('data-qd-accent');
    await persistConfig(false);
    renderQuickDrawer();
    rerenderActiveIfInternal();
  }));
  quickDrawer.querySelectorAll('[data-qd-wp]').forEach((b) => b.addEventListener('click', async () => {
    config.wallpaper = b.getAttribute('data-qd-wp');
    await persistConfig(false);
    renderQuickDrawer();
    rerenderActiveIfInternal();
  }));
  $('qd-zoom-range').addEventListener('input', (e) => {
    config.zoomPercent = Number(e.target.value);
    $('qd-zoom-val').textContent = config.zoomPercent + '%';
    applyAppearance();
  });
  $('qd-zoom-range').addEventListener('change', () => persistConfig(false));
  $('qd-bm-bar').addEventListener('click', async () => {
    config.showBookmarksBar = config.showBookmarksBar === false;
    await persistConfig(false);
    renderQuickDrawer();
  });
  $('qd-compact').addEventListener('click', async () => {
    config.compactMode = !config.compactMode;
    await persistConfig(false);
    renderQuickDrawer();
  });
  $('qd-dns').addEventListener('click', async () => {
    const cur = config.vpn?.dnsProvider || 'cloudflare';
    config.vpn = { ...(config.vpn || {}), dnsProvider: cur === 'off' ? 'cloudflare' : 'off' };
    await persistConfig(false);
    renderQuickDrawer();
  });
  $('qd-open-vpn').addEventListener('click', () => openVpnPopover());
  $('qd-full-settings').addEventListener('click', () => {
    closeOverlays();
    openInternalTab('settings');
  });
}

// ===== VPN & Encrypted DNS Popover =====
function formatIpHtml(res) {
  if (!res) return '';
  if (!res.ok) return esc(res.error || 'Error');
  return `IP: <strong>${esc(res.ip)}</strong><br>${esc([res.city, res.country].filter(Boolean).join(', '))}${res.isp ? ' · ' + esc(res.isp) : ''}`;
}

function formatDnsHtml(res) {
  if (!res) return '';
  if (!res.ok) return esc(res.error || 'DoH test failed');
  const label = DNS_PROVIDERS[res.provider]?.label || res.provider;
  return `${esc(t('dnsOkPrefix'))}: <strong>${esc(label)}</strong> · ${esc(res.latencyMs)} ms · ${esc(res.resolvedIp)}`;
}

async function runIpCheck() {
  isCheckingIp = true;
  lastIpResult = null;
  try {
    lastIpResult = await api.checkPublicIp();
  } catch (err) {
    lastIpResult = { ok: false, error: err?.message || 'Failed' };
  }
  isCheckingIp = false;
}

async function runDnsTest() {
  isTestingDns = true;
  lastDnsResult = null;
  try {
    lastDnsResult = await api.testDns();
  } catch (err) {
    lastDnsResult = { ok: false, error: err?.message || 'Failed' };
  }
  isTestingDns = false;
}

function openVpnPopover() {
  closeOverlays('vpn');
  renderVpnPopover();
  vpnPopover.classList.remove('hidden');
}

function renderVpnPopover() {
  const vpn = config.vpn || { mode: 'off', proxyRules: '', proxyUser: '', proxyPass: '', dnsProvider: 'cloudflare' };
  const isProxyOn = vpn.mode === 'proxy' && Boolean((vpn.proxyRules || '').trim());
  const isDnsOn = (vpn.dnsProvider || 'cloudflare') !== 'off';
  const badgeText = isProxyOn ? t('vpnConnected') : isDnsOn ? t('vpnDnsOnly') : t('vpnOff');

  vpnPopover.innerHTML = `
    <div class="vpn-popover-head">
      <h3>${esc(t('vpnTitle'))}</h3>
      <button class="icon-btn small" id="vpn-close">${ICON_SVG.close}</button>
    </div>

    <div class="vpn-status-card">
      <div>
        <div style="font-size:12.5px;font-weight:600">${esc(badgeText)}</div>
        <div style="font-size:11px;color:var(--muted)">${esc(isProxyOn ? vpn.proxyRules : DNS_PROVIDERS[vpn.dnsProvider || 'cloudflare']?.label || 'System DNS')}</div>
      </div>
      <span class="status-pill ${isProxyOn || isDnsOn ? 'ok' : ''}">${isProxyOn ? 'VPN' : isDnsOn ? 'DoH' : 'OFF'}</span>
    </div>

    <div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px">
        <span class="vpn-field-label" style="margin:0">${esc(t('dnsLabel'))}</span>
        <button class="preset-chip" id="vp-test-dns" style="height:24px">${esc(isTestingDns ? t('testingDns') : t('testDns'))}</button>
      </div>
      <div class="qd-seg-2">
        ${Object.entries(DNS_PROVIDERS).map(([id, meta]) => `
          <button class="qd-chip ${(vpn.dnsProvider || 'cloudflare') === id ? 'active' : ''}" data-vp-dns="${id}" style="height:30px;font-size:11px">
            ${esc(id === 'off' ? t('dnsOff') : meta.label.split(' ')[0])}
          </button>
        `).join('')}
      </div>
      <div class="vpn-ip-box ${lastDnsResult ? (lastDnsResult.ok ? 'ok' : 'err') : 'hidden'}" style="margin-top:6px">${formatDnsHtml(lastDnsResult)}</div>
    </div>

    <div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
        <span class="vpn-field-label" style="margin:0">${esc(t('proxyLabel'))}</span>
        ${toggleHtml('vp-proxy-toggle', vpn.mode === 'proxy')}
      </div>
      <div class="preset-row" style="margin-bottom:6px">
        <button class="preset-chip" data-vp-preset="socks5://127.0.0.1:40000">WARP</button>
        <button class="preset-chip" data-vp-preset="socks5://127.0.0.1:9050">Tor</button>
        <button class="preset-chip" data-vp-preset="">Clear</button>
      </div>
      <input class="field-input" id="vp-proxy-url" style="height:34px;margin-bottom:6px" placeholder="${esc(t('proxyPlaceholder'))}" value="${esc(vpn.proxyRules || '')}" />
      <div class="vpn-two-col">
        <input class="field-input" id="vp-proxy-user" style="height:32px" placeholder="${esc(t('proxyUser'))}" value="${esc(vpn.proxyUser || '')}" />
        <input class="field-input" id="vp-proxy-pass" type="password" style="height:32px" placeholder="${esc(t('proxyPass'))}" value="${esc(vpn.proxyPass || '')}" />
      </div>
    </div>

    <div class="inline-row">
      <button class="btn-primary" id="vp-save" style="flex:1;height:34px">${esc(t('saveApply'))}</button>
      <button class="btn-secondary" id="vp-check-ip" style="height:34px">${esc(isCheckingIp ? t('checkingIp') : t('checkIp'))}</button>
    </div>

    ${lastProxyError ? `<div class="vpn-ip-box err">${esc(lastProxyError)}</div>` : ''}
    <div class="vpn-ip-box ${lastIpResult ? (lastIpResult.ok ? 'ok' : 'err') : 'hidden'}">${formatIpHtml(lastIpResult)}</div>
    <div class="vpn-note">${esc(t('vpnHonestNote'))}</div>
    <div class="preset-row" style="margin-top:6px;flex-wrap:wrap">
      <button class="preset-chip" id="vp-dl-warp">Cloudflare WARP</button>
      <button class="preset-chip" id="vp-dl-tor">Tor Browser</button>
    </div>
  `;

  $('vpn-close').addEventListener('click', () => closeOverlays());
  vpnPopover.querySelectorAll('[data-vp-dns]').forEach((b) => b.addEventListener('click', async () => {
    config.vpn = { ...config.vpn, dnsProvider: b.getAttribute('data-vp-dns') };
    lastDnsResult = null;
    await persistConfig(false);
    renderVpnPopover();
  }));
  $('vp-test-dns').addEventListener('click', async () => {
    await runDnsTest();
    if (!vpnPopover.classList.contains('hidden')) renderVpnPopover();
  });
  $('vp-proxy-toggle').addEventListener('click', async () => {
    config.vpn = { ...config.vpn, mode: config.vpn?.mode === 'proxy' ? 'off' : 'proxy' };
    await persistConfig(false);
    renderVpnPopover();
  });
  vpnPopover.querySelectorAll('[data-vp-preset]').forEach((b) => b.addEventListener('click', () => {
    $('vp-proxy-url').value = b.getAttribute('data-vp-preset');
  }));
  $('vp-save').addEventListener('click', async () => {
    config.vpn = {
      ...config.vpn,
      proxyRules: $('vp-proxy-url').value.trim(),
      proxyUser: $('vp-proxy-user').value.trim(),
      proxyPass: $('vp-proxy-pass').value,
    };
    if (config.vpn.proxyRules) config.vpn.mode = 'proxy';
    await persistConfig(true);
    renderVpnPopover();
  });
  $('vp-check-ip').addEventListener('click', async () => {
    await runIpCheck();
    if (!vpnPopover.classList.contains('hidden')) renderVpnPopover();
  });
  $('vp-dl-warp').addEventListener('click', () => {
    closeOverlays();
    createTab('https://one.one.one.one/', { activate: true });
  });
  $('vp-dl-tor').addEventListener('click', () => {
    closeOverlays();
    createTab('https://www.torproject.org/download/', { activate: true });
  });
}

// ===== Wire Toolbar, Menu & Keyboard Events =====
function wireStaticControls() {
  $('btn-min').addEventListener('click', () => api.minimize());
  $('btn-max').addEventListener('click', () => api.maximize());
  $('btn-close').addEventListener('click', () => api.close());
  $('btn-new-tab').addEventListener('click', () => createTab('browser://newtab', { activate: true }));

  $('btn-back').addEventListener('click', () => {
    const tab = getActiveTab();
    if (!tab || !tab.webview || !tab.domReady || isInternalUrl(tab.url)) return;
    try { if (tab.webview.canGoBack()) tab.webview.goBack(); } catch {}
  });
  $('btn-forward').addEventListener('click', () => {
    const tab = getActiveTab();
    if (!tab || !tab.webview || !tab.domReady || isInternalUrl(tab.url)) return;
    try { if (tab.webview.canGoForward()) tab.webview.goForward(); } catch {}
  });
  $('btn-reload').addEventListener('click', () => {
    const tab = getActiveTab();
    if (!tab) return;
    const r = parseInternalRoute(tab.url);
    if (r) { renderInternalView(r); return; }
    if (tab.webview) {
      if (tab.loading) {
        try { tab.webview.stop(); } catch {}
        tab.loading = false;
        updateTabDom(tab);
        updateReloadButton();
      } else {
        tab.loading = true;
        updateTabDom(tab);
        updateReloadButton();
        try { tab.webview.reload(); } catch { tab.webview.setAttribute('src', tab.url); }
      }
    }
  });
  $('btn-home').addEventListener('click', () => navigateActiveTab(config.homeUrl || 'browser://newtab'));

  omnibox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      navigateActiveTab(omnibox.value);
      omnibox.blur();
    }
  });
  omnibox.addEventListener('focus', () => omnibox.select());

  $('btn-star').addEventListener('click', async () => {
    const tab = getActiveTab();
    if (!tab || isInternalUrl(tab.url)) return;
    const exists = bookmarks.some((b) => b.url === tab.url);
    if (exists) {
      bookmarks = bookmarks.filter((b) => b.url !== tab.url);
    } else {
      bookmarks = [{ id: 'bm-' + Date.now(), title: tab.title || tab.url, url: tab.url }, ...bookmarks];
    }
    await api.saveBookmarks(bookmarks);
    renderBookmarksBar();
    updateStarIcon();
  });

  $('btn-manage-bm').addEventListener('click', () => openInternalTab('bookmarks'));
  $('btn-vpn-omni').addEventListener('click', (e) => {
    e.stopPropagation();
    if (vpnPopover.classList.contains('hidden')) openVpnPopover();
    else closeOverlays();
  });
  $('btn-tb-vpn').addEventListener('click', (e) => {
    e.stopPropagation();
    if (vpnPopover.classList.contains('hidden')) openVpnPopover();
    else closeOverlays();
  });
  $('btn-tb-ext').addEventListener('click', () => openInternalTab('extensions'));
  $('btn-tb-downloads').addEventListener('click', () => openInternalTab('downloads'));
  $('btn-tb-settings').addEventListener('click', () => openInternalTab('settings'));
  $('btn-tb-quick').addEventListener('click', (e) => {
    e.stopPropagation();
    if (quickDrawer.classList.contains('hidden')) openQuickDrawer();
    else closeOverlays();
  });

  $('btn-menu').addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = mainMenu.classList.contains('hidden');
    closeOverlays(willOpen ? 'menu' : '');
    mainMenu.classList.toggle('hidden', !willOpen);
  });

  quickBackdrop.addEventListener('click', () => closeOverlays());

  // Store bar buttons
  $('store-bar-manage').addEventListener('click', () => {
    storeBarError = '';
    updateStoreBar();
    openInternalTab('extensions');
  });
  $('store-bar-install').addEventListener('click', async () => {
    const tab = getActiveTab();
    const storeId = tab ? parseStoreExtensionUrl(tab.url) : null;
    if (!storeId || storeInstalling) return;
    storeInstalling = true;
    storeBarError = '';
    updateStoreBar();
    const res = await api.installStoreExtension(storeId);
    storeInstalling = false;
    if (res && res.ok) {
      storeBarError = '';
      showToast((res.name || 'Extension') + ' ✓');
      await refreshExtensions();
    } else {
      storeBarError = res?.error || 'Install failed';
      updateStoreBar();
    }
  });

  // Find bar
  const runFind = (forward = true) => {
    const tab = getActiveTab();
    const text = findInput.value;
    if (!tab || !tab.webview || isInternalUrl(tab.url)) return;
    if (!text) {
      tab.webview.stopFindInPage('clearSelection');
      findCount.textContent = '';
      return;
    }
    tab.webview.findInPage(text, { forward, findNext: true });
  };
  findInput.addEventListener('input', () => runFind(true));
  findInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runFind(!e.shiftKey);
    if (e.key === 'Escape') closeFindBar();
  });
  $('find-prev').addEventListener('click', () => runFind(false));
  $('find-next').addEventListener('click', () => runFind(true));
  $('find-close').addEventListener('click', closeFindBar);

  // Main menu controls
  $('menu-shield-toggle').addEventListener('click', async () => {
    const cur = config.vpn?.dnsProvider || 'cloudflare';
    config.vpn = { ...(config.vpn || {}), dnsProvider: cur === 'off' ? 'cloudflare' : 'off' };
    await persistConfig(false);
  });

  const adjustZoom = async (delta, reset = false) => {
    config.zoomPercent = reset ? 100 : Math.max(50, Math.min(200, (config.zoomPercent || 100) + delta));
    await persistConfig(false);
  };
  $('zoom-out').addEventListener('click', () => adjustZoom(-10));
  $('zoom-reset').addEventListener('click', () => adjustZoom(0, true));
  $('zoom-in').addEventListener('click', () => adjustZoom(10));
  $('btn-fullscreen').addEventListener('click', () => { closeOverlays(); api.toggleFullscreen(); });

  mainMenu.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const action = btn.getAttribute('data-action');
      closeOverlays();
      const active = getActiveTab();
      switch (action) {
        case 'new-tab': createTab('browser://newtab', { activate: true }); break;
        case 'new-window': api.newWindow(); break;
        case 'incognito': api.newIncognito(); break;
        case 'history': openInternalTab('history'); break;
        case 'downloads': openInternalTab('downloads'); break;
        case 'bookmarks': openInternalTab('bookmarks'); break;
        case 'extensions': openInternalTab('extensions'); break;
        case 'vpn': openVpnPopover(); break;
        case 'settings': openInternalTab('settings'); break;
        case 'help': settingsSection = 'about'; openInternalTab('settings'); break;
        case 'custom-ui': openQuickDrawer(); break;
        case 'clear-data':
          await api.clearBrowsingData({ history: true, downloads: true, cookies: true, cache: true });
          showToast(t('clearConfirmToast'));
          break;
        case 'save-screenshot': {
          const r = await api.saveScreenshot();
          if (r && r.ok) showToast('PNG saved');
          break;
        }
        case 'save-pdf': {
          const r = await api.savePdf();
          if (r && r.ok) showToast('PDF saved');
          break;
        }
        case 'save-html': {
          const r = await api.saveHtml();
          if (r && r.ok) showToast('HTML saved');
          break;
        }
        case 'find': openFindBar(); break;
        case 'print':
          if (active && active.webview && !isInternalUrl(active.url)) active.webview.print();
          else window.print();
          break;
        case 'devtools':
          if (active && active.webview && !isInternalUrl(active.url)) active.webview.openDevTools();
          break;
        case 'translate':
          if (active && !isInternalUrl(active.url)) {
            const target = config.language === 'ar' ? 'ar' : 'en';
            navigateActiveTab('https://translate.google.com/translate?sl=auto&tl=' + target + '&u=' + encodeURIComponent(active.url));
          }
          break;
        case 'exit': api.quitApp(); break;
      }
    });
  });

  // Close popovers on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#main-menu') && !e.target.closest('#btn-menu')) {
      mainMenu.classList.add('hidden');
    }
    if (!e.target.closest('#vpn-popover') && !e.target.closest('#btn-vpn-omni') && !e.target.closest('#btn-tb-vpn') && !e.target.closest('#qd-open-vpn')) {
      vpnPopover.classList.add('hidden');
    }
  });

  window.addEventListener('resize', hideTabPreview);
  systemThemeMq.addEventListener('change', () => {
    if (config.theme === 'system') applyAppearance();
  });

  document.addEventListener('keydown', (e) => {
    const ctrl = e.ctrlKey || e.metaKey;
    if (ctrl && e.key.toLowerCase() === 't') { e.preventDefault(); createTab('browser://newtab', { activate: true }); }
    else if (ctrl && e.key.toLowerCase() === 'w') { e.preventDefault(); if (activeTabId) closeTab(activeTabId); }
    else if (ctrl && e.key.toLowerCase() === 'l') { e.preventDefault(); omnibox.focus(); omnibox.select(); }
    else if (ctrl && e.key.toLowerCase() === 'r') { e.preventDefault(); $('btn-reload').click(); }
    else if (ctrl && e.key.toLowerCase() === 'h') { e.preventDefault(); openInternalTab('history'); }
    else if (ctrl && e.key.toLowerCase() === 'j') { e.preventDefault(); openInternalTab('downloads'); }
    else if (ctrl && e.key.toLowerCase() === 'b') { e.preventDefault(); openInternalTab('bookmarks'); }
    else if (ctrl && e.key.toLowerCase() === 'f') { e.preventDefault(); openFindBar(); }
    else if (ctrl && e.key === ',') { e.preventDefault(); openInternalTab('settings'); }
    else if (ctrl && e.shiftKey && e.key.toLowerCase() === 'e') { e.preventDefault(); openInternalTab('extensions'); }
    else if (e.key === 'F11') { e.preventDefault(); api.toggleFullscreen(); }
    else if (e.key === 'Escape') { closeOverlays(); closeFindBar(); hideTabPreview(); }
  });

  // Main-process extension & download events
  api.onExtensionsUpdated(() => refreshExtensions());
  api.onDownloadsUpdated(() => {
    const active = getActiveTab();
    if (active && parseInternalRoute(active.url) === 'downloads') renderDownloadsPage();
  });
  api.onCreateTabFromExtension((payload) => {
    if (!payload || !payload.url) return;
    createTab(payload.url, { activate: payload.active !== false, extRequestId: payload.requestId || null });
  });
  api.onSelectTabFromExtension((wcId) => {
    const found = tabs.find((x) => x.wcId === wcId);
    if (found) activateTab(found.id);
  });
  api.onRemoveTabFromExtension((wcId) => {
    const found = tabs.find((x) => x.wcId === wcId);
    if (found) closeTab(found.id);
  });
}

function openFindBar() {
  findBar.classList.remove('hidden');
  findInput.focus();
  findInput.select();
}

function closeFindBar() {
  findBar.classList.add('hidden');
  const tab = getActiveTab();
  if (tab && tab.webview && !isInternalUrl(tab.url)) {
    try { tab.webview.stopFindInPage('clearSelection'); } catch {}
  }
  findCount.textContent = '';
}

// ===== Boot =====
async function init() {
  appInfo = await api.getAppInfo();
  const loaded = await api.getConfig();
  config = {
    ...config,
    ...loaded,
    vpn: { ...config.vpn, ...(loaded.vpn || {}) },
    privacy: { ...config.privacy, ...(loaded.privacy || {}) },
    performance: { ...config.performance, ...(loaded.performance || {}) },
    shortcuts: Array.isArray(loaded.shortcuts) && loaded.shortcuts.length ? loaded.shortcuts : DEFAULT_SHORTCUTS,
  };
  applyAppearance();
  wireStaticControls();
  await Promise.all([refreshBookmarks(), refreshExtensions()]);

  const startUrl = config.startupBehavior === 'home' && config.homeUrl
    ? config.homeUrl
    : 'browser://newtab';
  createTab(startUrl, { activate: true });
}

init();
