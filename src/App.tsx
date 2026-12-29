/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Compass } from 'lucide-react';
import { AddressBar } from './components/AddressBar';
import { BookmarksBar } from './components/BookmarksBar';
import { BrowserMenu } from './components/BrowserMenu';
import { QuickOptionsDrawer } from './components/QuickOptionsDrawer';
import { HorizontalTabBar, VerticalTabSidebar, WindowCaptionControls } from './components/TabBar';
import { BuiltInWebPage } from './components/pages/BuiltInWebPage';
import {
  BookmarksPage,
  DownloadsPage,
  ExtensionsPage,
  HistoryPage,
} from './components/pages/ManagementPages';
import { NewTabPage } from './components/pages/NewTabPage';
import { ProjectFilesPage } from './components/pages/ProjectFilesPage';
import { SettingsPage } from './components/pages/SettingsPage';
import {
  ACCENT_PRESETS,
  DEFAULT_BOOKMARKS,
  DEFAULT_DOWNLOADS,
  DEFAULT_EXTENSIONS,
  DEFAULT_HISTORY,
  DEFAULT_SETTINGS,
  SEARCH_ENGINES,
} from './data/defaults';
import { TAB_TITLES, UI_TEXT } from './data/i18n';
import type {
  BookmarkItem,
  BrowserExtension,
  BrowserSettings,
  BrowserTab,
  DownloadItem,
  HistoryItem,
  LanguageCode,
} from './types/browser';
import { downloadProjectZip } from './utils/projectGenerator';

const STORAGE_KEYS = {
  settings: 'desktop_browser_settings_v1',
  bookmarks: 'desktop_browser_bookmarks_v1',
  history: 'desktop_browser_history_v1',
  downloads: 'desktop_browser_downloads_v1',
  extensions: 'desktop_browser_extensions_v1',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function getTitleForUrl(url: string, lang: LanguageCode = 'en'): string {
  const mapped = TAB_TITLES[lang][url];
  if (mapped) return mapped;
  try {
    const parsed = new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function createInitialTabs(lang: LanguageCode = 'en'): BrowserTab[] {
  return [
    {
      id: 'tab-home',
      title: getTitleForUrl('browser://newtab', lang),
      url: 'browser://newtab',
      history: ['browser://newtab'],
      historyIndex: 0,
    },
    {
      id: 'tab-settings',
      title: getTitleForUrl('browser://settings', lang),
      url: 'browser://settings',
      history: ['browser://settings'],
      historyIndex: 0,
    },
    {
      id: 'tab-project',
      title: getTitleForUrl('browser://project', lang),
      url: 'browser://project',
      history: ['browser://project'],
      historyIndex: 0,
    },
  ];
}

export default function App() {
  const [settings, setSettings] = useState<BrowserSettings>(() => ({
    ...DEFAULT_SETTINGS,
    ...loadJson<Partial<BrowserSettings>>(STORAGE_KEYS.settings, {}),
  }));
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() =>
    loadJson(STORAGE_KEYS.bookmarks, DEFAULT_BOOKMARKS)
  );
  const [history, setHistory] = useState<HistoryItem[]>(() =>
    loadJson(STORAGE_KEYS.history, DEFAULT_HISTORY)
  );
  const [downloads, setDownloads] = useState<DownloadItem[]>(() =>
    loadJson(STORAGE_KEYS.downloads, DEFAULT_DOWNLOADS)
  );
  const [extensions, setExtensions] = useState<BrowserExtension[]>(() =>
    loadJson(STORAGE_KEYS.extensions, DEFAULT_EXTENSIONS)
  );

  const [tabs, setTabs] = useState<BrowserTab[]>(() => createInitialTabs(settings.language));
  const [activeTabId, setActiveTabId] = useState('tab-home');
  const [quickOptionsOpen, setQuickOptionsOpen] = useState(false);
  const [mainMenuOpen, setMainMenuOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [blockedCount, setBlockedCount] = useState(14);
  const [toast, setToast] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  const addressInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  // Persist user data locally
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
  }, [bookmarks]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
  }, [history]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.downloads, JSON.stringify(downloads));
  }, [downloads]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.extensions, JSON.stringify(extensions));
  }, [extensions]);

  // Apply language (en LTR default / ar RTL) and update internal tab titles
  useEffect(() => {
    const isRtl = settings.language === 'ar';
    document.documentElement.lang = settings.language;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    setTabs((prev) =>
      prev.map((tab) =>
        tab.url.startsWith('browser://')
          ? { ...tab, title: getTitleForUrl(tab.url, settings.language) }
          : tab
      )
    );
  }, [settings.language]);

  // Apply theme (.dark) and dynamic accent variables
  useEffect(() => {
    const apply = () => {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const useDark =
        settings.theme === 'dark' || (settings.theme === 'system' && prefersDark);
      document.documentElement.classList.toggle('dark', useDark);

      const preset = ACCENT_PRESETS[settings.accent] || ACCENT_PRESETS.cobalt;
      document.documentElement.style.setProperty('--accent', useDark ? preset.dark : preset.light);
      document.documentElement.style.setProperty('--accent-hover', preset.hover);
      document.documentElement.style.setProperty(
        '--accent-soft',
        useDark ? preset.softDark : preset.softLight
      );
    };
    apply();

    if (settings.theme === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      mq.addEventListener('change', apply);
      return () => mq.removeEventListener('change', apply);
    }
  }, [settings.theme, settings.accent]);

  const activeTab = useMemo(
    () => tabs.find((t) => t.id === activeTabId) || tabs[0],
    [tabs, activeTabId]
  );

  const updateSetting = useCallback(
    <K extends keyof BrowserSettings>(key: K, value: BrowserSettings[K]) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
      if (key === 'adBlockerEnabled') {
        setExtensions((prev) =>
          prev.map((ext) => (ext.id === 'ext-adblock' ? { ...ext, enabled: Boolean(value) } : ext))
        );
      }
    },
    []
  );

  const recordHistory = useCallback((url: string, title: string) => {
    if (url === 'browser://newtab' || url === 'browser://history') return;
    setHistory((prev) => [
      { id: `h-${Date.now()}`, title, url, visitedAt: Date.now() },
      ...prev.filter((item) => item.url !== url),
    ].slice(0, 60));
  }, []);

  const navigateActiveTab = useCallback(
    (rawInput: string) => {
      const trimmed = rawInput.trim();
      if (!trimmed) return;

      let resolved = trimmed;
      if (!trimmed.startsWith('browser://')) {
        const looksLikeUrl =
          /^(https?:\/\/|localhost|\w+\.\w+)/i.test(trimmed) && !trimmed.includes(' ');
        if (looksLikeUrl) {
          resolved = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
        } else {
          const eng = SEARCH_ENGINES[settings.searchEngine];
          resolved = `${eng.queryUrl}${encodeURIComponent(trimmed)}`;
        }
      }

      const title = getTitleForUrl(resolved, settings.language);
      setTabs((prev) =>
        prev.map((tab) => {
          if (tab.id !== activeTabId) return tab;
          const sliced = tab.history.slice(0, tab.historyIndex + 1);
          const nextHistory = [...sliced, resolved];
          return {
            ...tab,
            url: resolved,
            title,
            history: nextHistory,
            historyIndex: nextHistory.length - 1,
          };
        })
      );

      recordHistory(resolved, title);
      if (settings.adBlockerEnabled && !resolved.startsWith('browser://')) {
        setBlockedCount((c) => c + 3);
      }
    },
    [activeTabId, recordHistory, settings.adBlockerEnabled, settings.language, settings.searchEngine]
  );

  const openNewTab = useCallback(
    (url = 'browser://newtab') => {
      const id = `tab-${Date.now()}`;
      const title = getTitleForUrl(url, settings.language);
      setTabs((prev) => [
        ...prev,
        { id, title, url, history: [url], historyIndex: 0 },
      ]);
      setActiveTabId(id);
      recordHistory(url, title);
    },
    [recordHistory, settings.language]
  );

  const openInternal = useCallback(
    (url: string) => {
      const existing = tabs.find((t) => t.url === url);
      if (existing && url !== 'browser://newtab') {
        setActiveTabId(existing.id);
        return;
      }
      navigateActiveTab(url);
    },
    [navigateActiveTab, tabs]
  );

  const closeTab = useCallback(
    (id: string) => {
      setTabs((prev) => {
        if (prev.length === 1) {
          const fresh: BrowserTab = {
            id: `tab-${Date.now()}`,
            title: getTitleForUrl('browser://newtab', settings.language),
            url: 'browser://newtab',
            history: ['browser://newtab'],
            historyIndex: 0,
          };
          setActiveTabId(fresh.id);
          return [fresh];
        }
        const idx = prev.findIndex((t) => t.id === id);
        const next = prev.filter((t) => t.id !== id);
        if (id === activeTabId) {
          const fallback = next[Math.min(idx, next.length - 1)];
          setActiveTabId(fallback.id);
        }
        return next;
      });
    },
    [activeTabId, settings.language]
  );

  const goBack = useCallback(() => {
    setTabs((prev) =>
      prev.map((tab) => {
        if (tab.id !== activeTabId || tab.historyIndex <= 0) return tab;
        const nextIndex = tab.historyIndex - 1;
        const url = tab.history[nextIndex];
        return { ...tab, url, title: getTitleForUrl(url, settings.language), historyIndex: nextIndex };
      })
    );
  }, [activeTabId, settings.language]);

  const goForward = useCallback(() => {
    setTabs((prev) =>
      prev.map((tab) => {
        if (tab.id !== activeTabId || tab.historyIndex >= tab.history.length - 1) return tab;
        const nextIndex = tab.historyIndex + 1;
        const url = tab.history[nextIndex];
        return { ...tab, url, title: getTitleForUrl(url, settings.language), historyIndex: nextIndex };
      })
    );
  }, [activeTabId, settings.language]);

  const isCurrentBookmarked = bookmarks.some((b) => b.url === activeTab.url);

  const handleToggleBookmark = useCallback(() => {
    const t = UI_TEXT[settings.language];
    if (isCurrentBookmarked) {
      setBookmarks((prev) => prev.filter((b) => b.url !== activeTab.url));
      showToast(t.toastBookmarkRemoved);
    } else {
      setBookmarks((prev) => [
        {
          id: `bm-${Date.now()}`,
          title: activeTab.title,
          url: activeTab.url,
          category: activeTab.url.startsWith('browser://')
            ? settings.language === 'en'
              ? 'System'
              : 'النظام'
            : settings.language === 'en'
            ? 'Web'
            : 'ويب',
          shortLabel: activeTab.title.slice(0, 8),
          createdAt: Date.now(),
        },
        ...prev,
      ]);
      showToast(t.toastBookmarkAdded);
    }
  }, [activeTab.title, activeTab.url, isCurrentBookmarked, settings.language, showToast]);

  const handleAddBookmark = useCallback(
    (title: string, rawUrl: string) => {
      const normalized =
        rawUrl.startsWith('browser://') || /^https?:\/\//i.test(rawUrl)
          ? rawUrl
          : `https://${rawUrl}`;
      setBookmarks((prev) => [
        {
          id: `bm-${Date.now()}`,
          title,
          url: normalized,
          category: normalized.startsWith('browser://')
            ? settings.language === 'en'
              ? 'System'
              : 'النظام'
            : settings.language === 'en'
            ? 'Custom'
            : 'مخصص',
          shortLabel: title.slice(0, 8),
          createdAt: Date.now(),
        },
        ...prev,
      ]);
      showToast(UI_TEXT[settings.language].toastBookmarkSaved(title));
    },
    [settings.language, showToast]
  );

  const handleDownloadZip = useCallback(async () => {
    const t = UI_TEXT[settings.language];
    try {
      const result = await downloadProjectZip(settings);
      setDownloads((prev) => [
        {
          id: `dl-${Date.now()}`,
          fileName: result.fileName,
          sourceUrl: 'browser://project',
          sizeLabel: result.sizeLabel,
          status: 'completed',
          progress: 100,
          downloadedAt: Date.now(),
        },
        ...prev,
      ]);
      showToast(t.toastZipStarted);
    } catch {
      showToast(t.toastZipError);
    }
  }, [settings, showToast]);

  const handleToggleExtension = useCallback(
    (id: string) => {
      setExtensions((prev) => {
        const next = prev.map((ext) =>
          ext.id === id ? { ...ext, enabled: !ext.enabled } : ext
        );
        const changed = next.find((e) => e.id === id);
        if (changed && changed.id === 'ext-adblock') {
          setSettings((s) => ({ ...s, adBlockerEnabled: changed.enabled }));
        }
        if (changed) {
          const verb =
            settings.language === 'en'
              ? changed.enabled
                ? 'Enabled'
                : 'Disabled'
              : changed.enabled
              ? 'تم تفعيل'
              : 'تم إيقاف';
          showToast(`${verb} ${changed.name}`);
        }
        return next;
      });
    },
    [settings.language, showToast]
  );

  // Desktop keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();
      if (key === 't') {
        e.preventDefault();
        openNewTab();
      } else if (key === 'w') {
        e.preventDefault();
        closeTab(activeTabId);
      } else if (key === 'l') {
        e.preventDefault();
        addressInputRef.current?.focus();
        addressInputRef.current?.select();
      } else if (key === ',') {
        e.preventDefault();
        openInternal('browser://settings');
      } else if (key === 'h') {
        e.preventDefault();
        openInternal('browser://history');
      } else if (key === 'd') {
        e.preventDefault();
        handleToggleBookmark();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTabId, closeTab, handleToggleBookmark, openInternal, openNewTab]);

  const darkReaderEnabled = Boolean(
    extensions.find((e) => e.id === 'ext-darkreader')?.enabled
  );

  // Minimized Windows taskbar view
  if (isMinimized) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-end p-6 bg-gradient-to-br from-[#DCE4F0] to-[#C8D4E6] dark:from-[#0E1117] dark:to-[#181D27]">
        <button
          type="button"
          onClick={() => setIsMinimized(false)}
          className="h-14 px-6 rounded-2xl bg-white/90 dark:bg-[#191C24]/90 backdrop-blur-xl border border-slate-900/12 dark:border-white/12 flex items-center gap-3 hover:scale-[1.02] transition-transform"
        >
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Compass className="w-4.5 h-4.5" />
          </span>
          <div className="text-start">
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              {settings.browserName}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {UI_TEXT[settings.language].restoreHint(tabs.length)}
            </div>
          </div>
        </button>
      </div>
    );
  }

  const renderViewport = () => {
    const t = UI_TEXT[settings.language];
    const url = activeTab.url;
    if (url === 'browser://newtab') {
      return (
        <NewTabPage
          settings={settings}
          bookmarks={bookmarks}
          onNavigate={navigateActiveTab}
          onAddBookmark={handleAddBookmark}
          onRemoveBookmark={(id) => {
            setBookmarks((prev) => prev.filter((b) => b.id !== id));
            showToast(t.toastBookmarkRemoved);
          }}
          onChangeWallpaper={(id) => updateSetting('wallpaper', id)}
          onOpenQuickOptions={() => setQuickOptionsOpen(true)}
          onDownloadZip={handleDownloadZip}
        />
      );
    }
    if (url === 'browser://settings') {
      return (
        <SettingsPage
          settings={settings}
          historyCount={history.length}
          bookmarkCount={bookmarks.length}
          downloadCount={downloads.length}
          onUpdate={updateSetting}
          onClearHistory={() => {
            setHistory([]);
            showToast(t.toastHistoryCleared);
          }}
          onResetDefaults={() => {
            setSettings(DEFAULT_SETTINGS);
            showToast(t.toastDefaultsReset);
          }}
          onOpenProjectFiles={() => openInternal('browser://project')}
          onDownloadZip={handleDownloadZip}
        />
      );
    }
    if (url === 'browser://project') {
      return (
        <ProjectFilesPage
          settings={settings}
          onDownloadZip={handleDownloadZip}
        />
      );
    }
    if (url === 'browser://history') {
      return (
        <HistoryPage
          language={settings.language}
          items={history}
          onOpenUrl={navigateActiveTab}
          onRemove={(id) => setHistory((prev) => prev.filter((i) => i.id !== id))}
          onClearAll={() => {
            setHistory([]);
            showToast(t.toastHistoryCleared);
          }}
        />
      );
    }
    if (url === 'browser://bookmarks') {
      return (
        <BookmarksPage
          language={settings.language}
          items={bookmarks}
          onOpenUrl={navigateActiveTab}
          onAdd={handleAddBookmark}
          onRemove={(id) => {
            setBookmarks((prev) => prev.filter((b) => b.id !== id));
            showToast(t.toastBookmarkRemoved);
          }}
        />
      );
    }
    if (url === 'browser://downloads') {
      return (
        <DownloadsPage
          language={settings.language}
          items={downloads}
          downloadPath={settings.downloadPath}
          onDownloadZip={handleDownloadZip}
          onRemove={(id) => setDownloads((prev) => prev.filter((d) => d.id !== id))}
          onOpenSettings={() => openInternal('browser://settings')}
        />
      );
    }
    if (url === 'browser://extensions') {
      return (
        <ExtensionsPage
          language={settings.language}
          extensions={extensions}
          onToggle={handleToggleExtension}
        />
      );
    }
    return (
      <BuiltInWebPage
        language={settings.language}
        url={url}
        darkReaderEnabled={darkReaderEnabled}
        onNavigate={navigateActiveTab}
        onDownloadZip={handleDownloadZip}
      />
    );
  };

  return (
    <div
      className={`h-screen w-screen overflow-hidden flex flex-col transition-all duration-150 ${
        isMaximized
          ? 'p-0'
          : 'p-3 sm:p-5 bg-[#DCE4EE] dark:bg-[#0B0D11]'
      }`}
    >
      {/* Windows 11 Desktop Browser Window Frame */}
      <div
        className={`flex-1 flex flex-col overflow-hidden bg-[#E7EBF2] dark:bg-[#0F1218] ${
          isMaximized
            ? ''
            : 'rounded-2xl border border-slate-900/12 dark:border-white/12'
        }`}
        style={{
          backdropFilter: settings.micaBlur > 0 ? `blur(${Math.round(settings.micaBlur * 0.25)}px)` : undefined,
        }}
      >
        {/* Top bar (Horizontal tabs OR compact titlebar when vertical tabs are enabled) */}
        {settings.tabLayout === 'horizontal' ? (
          <HorizontalTabBar
            language={settings.language}
            tabs={tabs}
            activeTabId={activeTab.id}
            compactMode={settings.compactMode}
            isMaximized={isMaximized}
            onSelectTab={setActiveTabId}
            onCloseTab={closeTab}
            onNewTab={() => openNewTab()}
            onTogglePin={(id) =>
              setTabs((prev) =>
                prev.map((t) => (t.id === id ? { ...t, pinned: !t.pinned } : t))
              )
            }
            onToggleMute={(id) =>
              setTabs((prev) =>
                prev.map((t) => (t.id === id ? { ...t, muted: !t.muted } : t))
              )
            }
            onToggleMinimize={() => setIsMinimized(true)}
            onToggleMaximize={() => setIsMaximized((m) => !m)}
            onToggleCompact={() => updateSetting('compactMode', !settings.compactMode)}
          />
        ) : (
          <div className="h-9 flex items-center justify-between ps-3 border-b border-slate-900/8 dark:border-white/8 select-none">
            <div className="flex items-center gap-2">
              <span
                className="w-5 h-5 rounded-md flex items-center justify-center text-white"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <Compass className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                {settings.browserName}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
                — {activeTab.title}
              </span>
            </div>
            <WindowCaptionControls
              language={settings.language}
              isMaximized={isMaximized}
              isCompact={settings.compactMode}
              onToggleMinimize={() => setIsMinimized(true)}
              onToggleMaximize={() => setIsMaximized((m) => !m)}
              onToggleCompact={() => updateSetting('compactMode', !settings.compactMode)}
            />
          </div>
        )}

        {/* Main body (optional vertical sidebar + content column) */}
        <div className="flex-1 flex min-h-0 overflow-hidden">
          {settings.tabLayout === 'vertical' && (
            <VerticalTabSidebar
              language={settings.language}
              tabs={tabs}
              activeTabId={activeTab.id}
              expanded={settings.verticalSidebarExpanded}
              onToggleExpanded={() =>
                updateSetting('verticalSidebarExpanded', !settings.verticalSidebarExpanded)
              }
              onSelectTab={setActiveTabId}
              onCloseTab={closeTab}
              onNewTab={() => openNewTab()}
              onTogglePin={(id) =>
                setTabs((prev) =>
                  prev.map((t) => (t.id === id ? { ...t, pinned: !t.pinned } : t))
                )
              }
              onToggleMute={(id) =>
                setTabs((prev) =>
                  prev.map((t) => (t.id === id ? { ...t, muted: !t.muted } : t))
                )
              }
            />
          )}

          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            <AddressBar
              currentUrl={activeTab.url}
              canGoBack={activeTab.historyIndex > 0}
              canGoForward={activeTab.historyIndex < activeTab.history.length - 1}
              isBookmarked={isCurrentBookmarked}
              settings={settings}
              blockedCount={blockedCount}
              bookmarks={bookmarks}
              history={history}
              quickOptionsOpen={quickOptionsOpen}
              mainMenuOpen={mainMenuOpen}
              addressInputRef={addressInputRef}
              onBack={goBack}
              onForward={goForward}
              onReload={() => {
                setReloadTick((t) => t + 1);
                showToast(UI_TEXT[settings.language].toastReloaded);
              }}
              onHome={() => navigateActiveTab('browser://newtab')}
              onNavigate={navigateActiveTab}
              onToggleBookmark={handleToggleBookmark}
              onToggleAdBlocker={() => {
                const next = !settings.adBlockerEnabled;
                updateSetting('adBlockerEnabled', next);
                showToast(
                  next
                    ? UI_TEXT[settings.language].toastShieldOn
                    : UI_TEXT[settings.language].toastShieldOff
                );
              }}
              onToggleQuickOptions={() => {
                setMainMenuOpen(false);
                setQuickOptionsOpen((o) => !o);
              }}
              onToggleMainMenu={() => {
                setQuickOptionsOpen(false);
                setMainMenuOpen((o) => !o);
              }}
              onOpenInternal={openInternal}
              onDownloadZip={handleDownloadZip}
            />

            {settings.showBookmarksBar && (
              <BookmarksBar
                language={settings.language}
                bookmarks={bookmarks}
                onOpenUrl={navigateActiveTab}
                onOpenManage={() => openInternal('browser://bookmarks')}
              />
            )}

            {/* Viewport */}
            <div
              key={`${activeTab.id}-${reloadTick}`}
              className="flex-1 overflow-y-auto overflow-x-hidden relative"
              style={
                settings.zoomPercent !== 100
                  ? { zoom: settings.zoomPercent / 100 }
                  : undefined
              }
            >
              {renderViewport()}
            </div>
          </div>
        </div>
      </div>

      {/* Blended Chrome/Maxthon/Firefox Main Menu */}
      {mainMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setMainMenuOpen(false)}
          aria-hidden="true"
        />
      )}
      <BrowserMenu
        open={mainMenuOpen}
        settings={settings}
        blockedCount={blockedCount}
        onClose={() => setMainMenuOpen(false)}
        onNewTab={() => openNewTab()}
        onOpenInternal={openInternal}
        onToggleAdBlocker={() => {
          const next = !settings.adBlockerEnabled;
          updateSetting('adBlockerEnabled', next);
          showToast(
            next
              ? UI_TEXT[settings.language].toastShieldOn
              : UI_TEXT[settings.language].toastShieldOff
          );
        }}
        onChangeZoom={(next) => updateSetting('zoomPercent', next)}
        onClearData={() => {
          setHistory([]);
          showToast(UI_TEXT[settings.language].toastHistoryCleared);
        }}
        onOpenQuickOptions={() => setQuickOptionsOpen(true)}
        onDownloadZip={handleDownloadZip}
        onNotify={showToast}
      />

      {/* Quick Options Drawer */}
      <QuickOptionsDrawer
        open={quickOptionsOpen}
        settings={settings}
        onClose={() => setQuickOptionsOpen(false)}
        onUpdate={updateSetting}
        onOpenFullSettings={() => openInternal('browser://settings')}
        onOpenProjectFiles={() => openInternal('browser://project')}
        onDownloadZip={handleDownloadZip}
      />

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-medium pointer-events-none whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
