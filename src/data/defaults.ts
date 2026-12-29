import type {
  AccentKey,
  BookmarkItem,
  BrowserExtension,
  BrowserSettings,
  DownloadItem,
  HistoryItem,
  SearchEngineKey,
  WallpaperId,
} from '../types/browser';

export const APP_VERSION = '1.4.0';
export const APP_BUILD = 5;

export const WALLPAPER_ASSETS: Record<
  WallpaperId,
  { id: WallpaperId; label: string; src: string | null; previewClass: string }
> = {
  alpine: {
    id: 'alpine',
    label: 'قمم الغسق',
    src: '/src/assets/images/wallpaper_alpine_dusk_1798544658653.jpg',
    previewClass: 'from-slate-800 via-blue-900 to-slate-900',
  },
  desert: {
    id: 'desert',
    label: 'كثبان الفجر',
    src: '/src/assets/images/wallpaper_desert_morning_1798544659366.jpg',
    previewClass: 'from-stone-300 via-amber-200 to-slate-600',
  },
  ocean: {
    id: 'ocean',
    label: 'أفق الضباب',
    src: '/src/assets/images/wallpaper_ocean_mist_1798544658364.jpg',
    previewClass: 'from-sky-200 via-blue-500 to-blue-900',
  },
  minimal: {
    id: 'minimal',
    label: 'لون محايد هادئ',
    src: null,
    previewClass: 'from-slate-100 via-slate-200 to-slate-300',
  },
};

export const HERO_ARTICLE_IMAGE =
  '/src/assets/images/article_browser_arch_1798544659632.jpg';

export const ACCENT_PRESETS: Record<
  AccentKey,
  { key: AccentKey; label: string; light: string; hover: string; dark: string; softLight: string; softDark: string }
> = {
  cobalt: {
    key: 'cobalt',
    label: 'أزرق ويندوز',
    light: '#0F6CBD',
    hover: '#0B5394',
    dark: '#479EF5',
    softLight: 'rgba(15, 108, 189, 0.11)',
    softDark: 'rgba(71, 158, 245, 0.18)',
  },
  teal: {
    key: 'teal',
    label: 'تركواز هادئ',
    light: '#0E7490',
    hover: '#155E75',
    dark: '#22D3EE',
    softLight: 'rgba(14, 116, 144, 0.11)',
    softDark: 'rgba(34, 211, 238, 0.16)',
  },
  forest: {
    key: 'forest',
    label: 'أخضر الصنوبر',
    light: '#166534',
    hover: '#14532D',
    dark: '#4ADE80',
    softLight: 'rgba(22, 101, 52, 0.11)',
    softDark: 'rgba(74, 222, 128, 0.16)',
  },
  copper: {
    key: 'copper',
    label: 'نحاسي دافئ',
    light: '#9A3412',
    hover: '#7C2D12',
    dark: '#FB923C',
    softLight: 'rgba(154, 52, 18, 0.11)',
    softDark: 'rgba(251, 146, 60, 0.18)',
  },
  slate: {
    key: 'slate',
    label: 'أردوازي داكن',
    light: '#334155',
    hover: '#1E293B',
    dark: '#94A3B8',
    softLight: 'rgba(51, 65, 85, 0.11)',
    softDark: 'rgba(148, 163, 184, 0.18)',
  },
};

export const SEARCH_ENGINES: Record<
  SearchEngineKey,
  { key: SearchEngineKey; label: string; domain: string; queryUrl: string }
> = {
  duckduckgo: {
    key: 'duckduckgo',
    label: 'DuckDuckGo',
    domain: 'duckduckgo.com',
    queryUrl: 'https://duckduckgo.com/?q=',
  },
  google: {
    key: 'google',
    label: 'Google',
    domain: 'google.com',
    queryUrl: 'https://www.google.com/search?q=',
  },
  bing: {
    key: 'bing',
    label: 'Microsoft Bing',
    domain: 'bing.com',
    queryUrl: 'https://www.bing.com/search?q=',
  },
  brave: {
    key: 'brave',
    label: 'Brave Search',
    domain: 'search.brave.com',
    queryUrl: 'https://search.brave.com/search?q=',
  },
};

export const DEFAULT_SETTINGS: BrowserSettings = {
  browserName: 'Desktop Browser',
  language: 'en',
  theme: 'light',
  accent: 'cobalt',
  tabLayout: 'horizontal',
  verticalSidebarExpanded: true,
  showBookmarksBar: true,
  showHomeButton: true,
  compactMode: false,
  micaBlur: 75,
  fontSize: 'medium',
  zoomPercent: 100,
  wallpaper: 'alpine',
  showClockOnNewTab: true,
  showShortcutsOnNewTab: true,
  adBlockerEnabled: true,
  privacyLevel: 'standard',
  blockThirdPartyCookies: true,
  httpsOnly: true,
  doNotTrack: true,
  searchEngine: 'duckduckgo',
  startupBehavior: 'newtab',
  homeUrl: 'browser://newtab',
  memorySaver: true,
  hardwareAcceleration: true,
  smoothScrolling: true,
  preloadPages: false,
  downloadPath: 'C:\\Users\\Desktop\\Downloads',
  askWhereToSave: true,
};

export const DEFAULT_BOOKMARKS: BookmarkItem[] = [
  {
    id: 'bm-project',
    title: 'دليل التنزيل والبناء',
    url: 'browser://project',
    category: 'التنزيل',
    shortLabel: 'تنزيل',
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'bm-settings',
    title: 'لوحة الخيارات',
    url: 'browser://settings',
    category: 'النظام',
    shortLabel: 'خيارات',
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'bm-architecture',
    title: 'هندسة نواة كروميوم',
    url: 'browser://guide/chromium',
    category: 'قراءة',
    shortLabel: 'دليل',
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'bm-news',
    title: 'النشرة التقنية',
    url: 'browser://guide/news',
    category: 'قراءة',
    shortLabel: 'نشرة',
    createdAt: Date.now() - 86400000,
  },
  {
    id: 'bm-docs',
    title: 'توثيق واجهة ويندوز 11',
    url: 'browser://guide/design',
    category: 'تصميم',
    shortLabel: 'واجهة',
    createdAt: Date.now() - 3600000 * 6,
  },
  {
    id: 'bm-shortcuts',
    title: 'دليل الاختصارات',
    url: 'browser://guide/shortcuts',
    category: 'إنتاجية',
    shortLabel: 'اختصارات',
    createdAt: Date.now() - 3600000 * 2,
  },
];

export const DEFAULT_HISTORY: HistoryItem[] = [
  {
    id: 'h-1',
    title: 'دليل التنزيل والبناء على جيت هب',
    url: 'browser://project',
    visitedAt: Date.now() - 1000 * 60 * 14,
  },
  {
    id: 'h-2',
    title: 'هندسة نواة كروميوم في تطبيقات سطح المكتب',
    url: 'browser://guide/chromium',
    visitedAt: Date.now() - 1000 * 60 * 48,
  },
  {
    id: 'h-3',
    title: 'مبادئ التصميم الهادئ على ويندوز 11',
    url: 'browser://guide/design',
    visitedAt: Date.now() - 1000 * 60 * 125,
  },
  {
    id: 'h-4',
    title: 'النشرة التقنية — آخر مستجدات الويب',
    url: 'browser://guide/news',
    visitedAt: Date.now() - 1000 * 60 * 290,
  },
];

export const DEFAULT_DOWNLOADS: DownloadItem[] = [
  {
    id: 'dl-1',
    fileName: 'desktop-browser-windows-blueprint.zip',
    sourceUrl: 'browser://project',
    sizeLabel: '42 كيلوبايت',
    status: 'completed',
    progress: 100,
    downloadedAt: Date.now() - 1000 * 60 * 22,
  },
  {
    id: 'dl-2',
    fileName: 'chromium-electron-builder-guide.md',
    sourceUrl: 'browser://guide/chromium',
    sizeLabel: '14 كيلوبايت',
    status: 'completed',
    progress: 100,
    downloadedAt: Date.now() - 1000 * 60 * 95,
  },
];

export const DEFAULT_EXTENSIONS: BrowserExtension[] = [
  {
    id: 'ext-adblock',
    name: 'حاجب الإعلانات والمتتبعات',
    description: 'يمنع نوافذ التتبع وسكربتات الإعلانات تلقائياً داخل الألسنة ويسرّع تحميل الصفحات.',
    version: '2.4.0',
    author: 'نواة الخصوصية',
    enabled: true,
    category: 'privacy',
  },
  {
    id: 'ext-darkreader',
    name: 'القارئ الداكن المريح',
    description: 'يعيد موازنة تباين الصفحات الداخلية لتقليل إجهاد العين أثناء القراءة المسائية.',
    version: '1.8.2',
    author: 'مختبر القراءة',
    enabled: false,
    category: 'appearance',
  },
  {
    id: 'ext-translator',
    name: 'مترجم الصفحات السريع',
    description: 'يوفر أداة ترجمة فورية للنصوص والفقرات الطويلة عند تصفح الوثائق الإنجليزية.',
    version: '1.3.1',
    author: 'أدوات اللغة',
    enabled: true,
    category: 'productivity',
  },
  {
    id: 'ext-focus',
    name: 'منظم القراءة بدون تشتيت',
    description: 'يخفي العناصر الجانبية غير الضرورية في صفحات المقالات لتركيز أفضل.',
    version: '1.1.0',
    author: 'استوديو الإنتاجية',
    enabled: true,
    category: 'productivity',
  },
];

export const INTERNAL_SUGGESTIONS = [
  { title: 'علامة تبويب جديدة', url: 'browser://newtab', hint: 'صفحة البداية والاختصارات' },
  { title: 'لوحة الخيارات والإعدادات', url: 'browser://settings', hint: 'المظهر، الخصوصية، البحث والأداء' },
  { title: 'دليل التنزيل والبناء', url: 'browser://project', hint: 'تنزيل الحزمة وخطوات البناء على جيت هب' },
  { title: 'السجل', url: 'browser://history', hint: 'الصفحات التي زرتها مؤخراً' },
  { title: 'المفضلة', url: 'browser://bookmarks', hint: 'إدارة العلامات المرجعية' },
  { title: 'التنزيلات', url: 'browser://downloads', hint: 'الملفات المحفوظة محلياً' },
  { title: 'الإضافات', url: 'browser://extensions', hint: 'تفعيل وتعطيل الإضافات' },
  { title: 'هندسة نواة كروميوم', url: 'browser://guide/chromium', hint: 'مقال مرجعي' },
  { title: 'تصميم واجهة ويندوز 11', url: 'browser://guide/design', hint: 'مبادئ التصميم الهادئ' },
];
