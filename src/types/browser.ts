export type ThemeMode = 'light' | 'dark' | 'system';

export type LanguageCode = 'en' | 'ar';

export type AccentKey = 'cobalt' | 'teal' | 'slate' | 'copper' | 'forest';

export type TabLayout = 'horizontal' | 'vertical';

export type SearchEngineKey = 'duckduckgo' | 'google' | 'bing' | 'brave';

export type StartupBehavior = 'newtab' | 'restore' | 'home';

export type PrivacyLevel = 'standard' | 'strict' | 'custom';

export type WallpaperId = 'alpine' | 'desert' | 'ocean' | 'minimal';

export interface BrowserTab {
  id: string;
  title: string;
  url: string;
  history: string[];
  historyIndex: number;
  pinned?: boolean;
  muted?: boolean;
  isLoading?: boolean;
  faviconKey?: string;
}

export interface BookmarkItem {
  id: string;
  title: string;
  url: string;
  category: string;
  shortLabel: string;
  createdAt: number;
}

export interface HistoryItem {
  id: string;
  title: string;
  url: string;
  visitedAt: number;
}

export interface DownloadItem {
  id: string;
  fileName: string;
  sourceUrl: string;
  sizeLabel: string;
  status: 'completed' | 'in_progress' | 'paused';
  progress: number;
  downloadedAt: number;
}

export interface BrowserExtension {
  id: string;
  name: string;
  description: string;
  version: string;
  author: string;
  enabled: boolean;
  category: 'privacy' | 'appearance' | 'productivity';
}

export interface BrowserSettings {
  browserName: string;
  language: LanguageCode;
  theme: ThemeMode;
  accent: AccentKey;
  tabLayout: TabLayout;
  verticalSidebarExpanded: boolean;
  showBookmarksBar: boolean;
  showHomeButton: boolean;
  compactMode: boolean;
  micaBlur: number; // 0 to 100
  fontSize: 'small' | 'medium' | 'large';
  zoomPercent: number; // 75 to 150
  wallpaper: WallpaperId;
  showClockOnNewTab: boolean;
  showShortcutsOnNewTab: boolean;
  // Privacy
  adBlockerEnabled: boolean;
  privacyLevel: PrivacyLevel;
  blockThirdPartyCookies: boolean;
  httpsOnly: boolean;
  doNotTrack: boolean;
  // Search & startup
  searchEngine: SearchEngineKey;
  startupBehavior: StartupBehavior;
  homeUrl: string;
  // Performance
  memorySaver: boolean;
  hardwareAcceleration: boolean;
  smoothScrolling: boolean;
  preloadPages: boolean;
  // Downloads
  downloadPath: string;
  askWhereToSave: boolean;
}

export type SettingsSectionId =
  | 'appearance'
  | 'privacy'
  | 'search'
  | 'performance'
  | 'downloads'
  | 'about';

export interface ProjectFileEntry {
  path: string;
  language: 'json' | 'js' | 'html' | 'css' | 'yaml' | 'md';
  description: string;
  content: string;
}
