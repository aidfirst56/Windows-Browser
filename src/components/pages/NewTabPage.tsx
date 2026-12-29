import { useEffect, useState } from 'react';
import {
  BookOpen,
  Code2,
  Download,
  Globe,
  Image as ImageIcon,
  Plus,
  Search,
  Settings,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import { WALLPAPER_ASSETS } from '../../data/defaults';
import { TAB_TITLES, UI_TEXT, WALLPAPER_LABELS } from '../../data/i18n';
import type { BookmarkItem, BrowserSettings, WallpaperId } from '../../types/browser';

interface NewTabPageProps {
  settings: BrowserSettings;
  bookmarks: BookmarkItem[];
  onNavigate: (input: string) => void;
  onAddBookmark: (title: string, url: string) => void;
  onRemoveBookmark: (id: string) => void;
  onChangeWallpaper: (id: WallpaperId) => void;
  onOpenQuickOptions: () => void;
  onDownloadZip: () => void;
}

function getShortcutIcon(url: string) {
  if (url === 'browser://project') return Code2;
  if (url === 'browser://settings') return Settings;
  if (url.startsWith('browser://guide/')) return BookOpen;
  return Globe;
}

export function NewTabPage({
  settings,
  bookmarks,
  onNavigate,
  onAddBookmark,
  onRemoveBookmark,
  onChangeWallpaper,
  onOpenQuickOptions,
  onDownloadZip,
}: NewTabPageProps) {
  const [now, setNow] = useState(() => new Date());
  const [searchText, setSearchText] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [wpMenuOpen, setWpMenuOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const wp = WALLPAPER_ASSETS[settings.wallpaper];
  const hasPhoto = Boolean(wp.src);
  const t = UI_TEXT[settings.language];
  const locale = settings.language === 'ar' ? 'ar-SA' : 'en-US';

  const timeString = now.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const dateString = now.toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchText.trim()) return;
    onNavigate(searchText.trim());
    setSearchText('');
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newUrl.trim()) return;
    onAddBookmark(newTitle.trim(), newUrl.trim());
    setNewTitle('');
    setNewUrl('');
    setShowAddModal(false);
  };

  return (
    <div className="relative min-h-full w-full flex flex-col justify-between overflow-hidden">
      {/* Background wallpaper */}
      {wp.src ? (
        <img
          src={wp.src}
          alt={wp.label}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#F2F4F8] via-[#E8EDF4] to-[#DCE4EE] dark:from-[#12151C] dark:via-[#171B24] dark:to-[#0E1117]" />
      )}

      {/* Measured contrast scrim */}
      {hasPhoto && (
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/28 to-slate-950/60" />
      )}

      {/* Subtle top action bar */}
      <div className="relative z-10 flex items-center justify-between px-6 py-4">
        <div
          className={`flex items-center gap-3 text-xs ${
            hasPhoto ? 'text-white/90' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          <span>{settings.browserName}</span>
          <span aria-hidden="true">·</span>
          <span>{t.chromiumTag}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenQuickOptions}
            className={`h-8.5 px-3 rounded-lg flex items-center gap-1.5 text-xs font-medium backdrop-blur-md transition-colors whitespace-nowrap shrink-0 ${
              hasPhoto
                ? 'bg-black/30 hover:bg-black/45 text-white border border-white/15'
                : 'bg-white/80 dark:bg-white/8 hover:bg-white dark:hover:bg-white/12 text-slate-800 dark:text-slate-100 border border-slate-900/10 dark:border-white/10'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{t.customize}</span>
          </button>
          <button
            type="button"
            onClick={onDownloadZip}
            className="h-8.5 px-3 rounded-lg flex items-center gap-1.5 text-xs font-medium text-white transition-opacity hover:opacity-92 whitespace-nowrap shrink-0"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.downloadProject}</span>
          </button>
        </div>
      </div>

      {/* Main Centered Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-10 max-w-3xl w-full mx-auto">
        {settings.showClockOnNewTab && (
          <div className="text-center mb-8">
            <div
              className={`text-5xl md:text-6xl font-semibold tracking-tight tabular-nums leading-none ${
                hasPhoto ? 'text-white' : 'text-slate-900 dark:text-white'
              }`}
            >
              {timeString}
            </div>
            <div
              className={`text-sm mt-2 ${
                hasPhoto ? 'text-white/85' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {dateString}
            </div>
          </div>
        )}

        {/* Search input */}
        <form onSubmit={handleSearch} className="w-full max-w-xl mb-10">
          <div className="relative flex items-center h-13 rounded-2xl bg-white/92 dark:bg-[#191C24]/90 backdrop-blur-xl border border-slate-900/10 dark:border-white/14 px-4 gap-3 focus-within:ring-2 focus-within:ring-[var(--accent)]">
            <Search className="w-4.5 h-4.5 text-slate-500 dark:text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder={t.searchPlaceholderNewTab}
              className="flex-1 min-w-0 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 outline-none"
            />
            <button
              type="submit"
              className="h-8 px-4 rounded-lg text-xs font-medium text-white shrink-0 transition-opacity hover:opacity-92 whitespace-nowrap"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {t.searchBtn}
            </button>
          </div>
        </form>

        {/* Pinned Shortcuts */}
        {settings.showShortcutsOnNewTab && (
          <div className="w-full grid grid-cols-3 sm:grid-cols-6 gap-3">
            {bookmarks.slice(0, 5).map((bm) => {
              const Icon = getShortcutIcon(bm.url);
              return (
                <div key={bm.id} className="group relative">
                  <button
                    type="button"
                    onClick={() => onNavigate(bm.url)}
                    className={`w-full flex flex-col items-center gap-2.5 p-3 rounded-xl transition-colors ${
                      hasPhoto
                        ? 'hover:bg-white/12 text-white'
                        : 'hover:bg-slate-900/5 dark:hover:bg-white/6 text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    <span className="w-11 h-11 rounded-xl bg-white/90 dark:bg-[#1E222D]/90 border border-slate-900/8 dark:border-white/10 flex items-center justify-center text-slate-800 dark:text-slate-100">
                      <Icon className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                    </span>
                    <span className="text-xs font-medium text-center line-clamp-1 w-full">
                      {TAB_TITLES[settings.language][bm.url] || bm.title}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveBookmark(bm.id)}
                    title={t.deleteShortcut}
                    className="absolute top-1.5 end-1.5 w-6 h-6 rounded-full bg-slate-900/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className={`w-full flex flex-col items-center gap-2.5 p-3 rounded-xl transition-colors ${
                hasPhoto
                  ? 'hover:bg-white/12 text-white'
                  : 'hover:bg-slate-900/5 dark:hover:bg-white/6 text-slate-800 dark:text-slate-100'
              }`}
            >
              <span
                className={`w-11 h-11 rounded-xl border border-dashed flex items-center justify-center ${
                  hasPhoto
                    ? 'border-white/45 bg-white/10 text-white'
                    : 'border-slate-400 dark:border-slate-600 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Plus className="w-5 h-5" />
              </span>
              <span className="text-xs font-medium">{t.addShortcut}</span>
            </button>
          </div>
        )}
      </div>

      {/* Bottom quiet bar with wallpaper switcher */}
      <div className="relative z-10 flex items-center justify-between px-6 py-4">
        <div
          className={`flex items-center gap-4 text-xs ${
            hasPhoto ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <button
            type="button"
            onClick={() => onNavigate('browser://project')}
            className="hover:underline underline-offset-4"
          >
            {t.buildGuide}
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onNavigate('browser://settings')}
            className="hover:underline underline-offset-4"
          >
            {t.settings}
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onNavigate('browser://guide/chromium')}
            className="hover:underline underline-offset-4"
          >
            {t.chromiumGuideLink}
          </button>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setWpMenuOpen((prev) => !prev)}
            className={`h-8 px-2.5 rounded-lg flex items-center gap-1.5 text-xs backdrop-blur-md transition-colors ${
              hasPhoto
                ? 'bg-black/30 hover:bg-black/45 text-white border border-white/15'
                : 'bg-white/80 dark:bg-white/8 text-slate-700 dark:text-slate-200 border border-slate-900/10 dark:border-white/10'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{WALLPAPER_LABELS[settings.language][settings.wallpaper]}</span>
          </button>

          {wpMenuOpen && (
            <div className="absolute bottom-full end-0 mb-2 w-56 bg-white dark:bg-[#191C24] border border-slate-900/12 dark:border-white/12 rounded-xl p-2 space-y-1 z-30">
              {(Object.keys(WALLPAPER_ASSETS) as WallpaperId[]).map((id) => {
                const item = WALLPAPER_ASSETS[id];
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      onChangeWallpaper(id);
                      setWpMenuOpen(false);
                    }}
                    className={`w-full px-2.5 py-2 rounded-lg flex items-center gap-2.5 text-xs transition-colors ${
                      settings.wallpaper === id
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/6'
                    }`}
                  >
                    <span
                      className={`w-6 h-4 rounded overflow-hidden shrink-0 bg-gradient-to-br ${item.previewClass}`}
                    >
                      {item.src && (
                        <img
                          src={item.src}
                          alt={item.label}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </span>
                    <span>{WALLPAPER_LABELS[settings.language][id]}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Add Shortcut Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4">
          <div className="w-full max-w-sm bg-white dark:bg-[#191C24] border border-slate-900/12 dark:border-white/12 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                {t.addShortcutTitle}
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/8"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddSubmit} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-600 dark:text-slate-300 mb-1">
                  {t.siteName}
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Wikipedia"
                  className="w-full h-9.5 px-3 rounded-lg bg-[#F2F4F8] dark:bg-[#111318] border border-slate-900/10 dark:border-white/10 text-sm outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 dark:text-slate-300 mb-1">
                  {t.siteUrl}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  required
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://wikipedia.org"
                  className="w-full h-9.5 px-3 rounded-lg bg-[#F2F4F8] dark:bg-[#111318] border border-slate-900/10 dark:border-white/10 text-xs font-mono outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="h-9 px-4 rounded-lg border border-slate-900/10 dark:border-white/10 text-xs text-slate-700 dark:text-slate-200"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="h-9 px-4 rounded-lg text-xs font-medium text-white"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  {t.saveShortcut}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
