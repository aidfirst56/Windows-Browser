import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Code2,
  Compass,
  Download,
  Home,
  Lock,
  MoreVertical,
  Puzzle,
  RotateCw,
  Search,
  Settings,
  ShieldCheck,
  ShieldOff,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { INTERNAL_SUGGESTIONS, SEARCH_ENGINES } from '../data/defaults';
import { TAB_TITLES, UI_TEXT } from '../data/i18n';
import type { BookmarkItem, BrowserSettings, HistoryItem } from '../types/browser';

interface AddressBarProps {
  currentUrl: string;
  canGoBack: boolean;
  canGoForward: boolean;
  isBookmarked: boolean;
  settings: BrowserSettings;
  blockedCount: number;
  bookmarks: BookmarkItem[];
  history: HistoryItem[];
  quickOptionsOpen: boolean;
  mainMenuOpen: boolean;
  addressInputRef: React.RefObject<HTMLInputElement | null>;
  onBack: () => void;
  onForward: () => void;
  onReload: () => void;
  onHome: () => void;
  onNavigate: (input: string) => void;
  onToggleBookmark: () => void;
  onToggleAdBlocker: () => void;
  onToggleQuickOptions: () => void;
  onToggleMainMenu: () => void;
  onOpenInternal: (url: string) => void;
  onDownloadZip: () => void;
}

export function AddressBar({
  currentUrl,
  canGoBack,
  canGoForward,
  isBookmarked,
  settings,
  blockedCount,
  bookmarks,
  history,
  quickOptionsOpen,
  mainMenuOpen,
  addressInputRef,
  onBack,
  onForward,
  onReload,
  onHome,
  onNavigate,
  onToggleBookmark,
  onToggleAdBlocker,
  onToggleQuickOptions,
  onToggleMainMenu,
  onOpenInternal,
  onDownloadZip,
}: AddressBarProps) {
  const [inputValue, setInputValue] = useState(
    currentUrl === 'browser://newtab' ? '' : currentUrl
  );
  const [focused, setFocused] = useState(false);
  const [shieldOpen, setShieldOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!focused) {
      setInputValue(currentUrl === 'browser://newtab' ? '' : currentUrl);
    }
  }, [currentUrl, focused]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
        setShieldOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const isInternal = currentUrl.startsWith('browser://');
  const searchEngine = SEARCH_ENGINES[settings.searchEngine];
  const t = UI_TEXT[settings.language];
  const isRtl = settings.language === 'ar';

  const suggestions = useMemo(() => {
    const q = inputValue.trim().toLowerCase();
    const internalMatches = INTERNAL_SUGGESTIONS.filter(
      (s) =>
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.url.toLowerCase().includes(q) ||
        s.hint.toLowerCase().includes(q)
    ).slice(0, 4);

    const bookmarkMatches = bookmarks
      .filter(
        (b) =>
          q &&
          (b.title.toLowerCase().includes(q) || b.url.toLowerCase().includes(q)) &&
          !internalMatches.some((i) => i.url === b.url)
      )
      .slice(0, 3);

    const historyMatches = history
      .filter(
        (h) =>
          q &&
          (h.title.toLowerCase().includes(q) || h.url.toLowerCase().includes(q)) &&
          !internalMatches.some((i) => i.url === h.url) &&
          !bookmarkMatches.some((b) => b.url === h.url)
      )
      .slice(0, 2);

    return { internalMatches, bookmarkMatches, historyMatches };
  }, [inputValue, bookmarks, history]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = inputValue.trim();
    if (!target) return;
    setFocused(false);
    addressInputRef.current?.blur();
    onNavigate(target);
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center gap-2 px-3 bg-white dark:bg-[#191C24] border-b border-slate-900/8 dark:border-white/8 z-20 ${
        settings.compactMode ? 'h-11' : 'h-13'
      }`}
    >
      {/* Navigation Controls */}
      <div className="flex items-center gap-0.5 shrink-0">
        <button
          type="button"
          onClick={onBack}
          disabled={!canGoBack}
          title={t.back}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/8 disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
        >
          {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={onForward}
          disabled={!canGoForward}
          title={t.forward}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/8 disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
        >
          {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={onReload}
          title={t.reload}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/8 transition-colors"
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>
        {settings.showHomeButton && (
          <button
            type="button"
            onClick={onHome}
            title={t.home}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/8 transition-colors"
          >
            <Home className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Omnibox */}
      <form onSubmit={handleSubmit} className="relative flex-1 min-w-0">
        <div
          className={`flex items-center gap-2 px-3 rounded-lg border transition-colors ${
            settings.compactMode ? 'h-8' : 'h-9'
          } ${
            focused
              ? 'bg-white dark:bg-[#111318] border-[var(--accent)] ring-2 ring-[var(--accent-soft)]'
              : 'bg-[#F2F4F8] dark:bg-[#111318] border-transparent hover:border-slate-900/12 dark:hover:border-white/12'
          }`}
        >
          <span className="shrink-0 text-slate-500 dark:text-slate-400">
            {currentUrl === 'browser://newtab' ? (
              <Search className="w-3.5 h-3.5" />
            ) : isInternal ? (
              <Compass className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
            ) : (
              <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            )}
          </span>

          <input
            ref={addressInputRef}
            type="text"
            value={inputValue}
            onFocus={() => {
              setFocused(true);
              setShieldOpen(false);
            }}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t.addressPlaceholder}
            className="flex-1 min-w-0 bg-transparent text-[13px] text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 outline-none font-normal"
            dir="auto"
          />

          {/* Privacy shield inside omnibox */}
          <button
            type="button"
            onClick={() => {
              setShieldOpen((prev) => !prev);
              setFocused(false);
            }}
            title={settings.adBlockerEnabled ? t.shieldOn : t.shieldOff}
            className="flex items-center gap-1 px-1.5 h-6 rounded text-xs tabular-nums transition-colors hover:bg-slate-200/70 dark:hover:bg-white/10 shrink-0"
          >
            {settings.adBlockerEnabled ? (
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <ShieldOff className="w-3.5 h-3.5 text-slate-400" />
            )}
            {settings.adBlockerEnabled && (
              <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 hidden sm:inline">
                {blockedCount}
              </span>
            )}
          </button>

          {/* Bookmark star */}
          <button
            type="button"
            onClick={onToggleBookmark}
            title={isBookmarked ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
            className="w-6 h-6 rounded flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors shrink-0"
          >
            <Star
              className={`w-3.5 h-3.5 ${
                isBookmarked ? 'fill-amber-500 text-amber-500' : ''
              }`}
            />
          </button>
        </div>

        {/* Autocomplete dropdown */}
        {focused && (
          <div className="absolute top-full inset-x-0 mt-1.5 bg-white dark:bg-[#191C24] border border-slate-900/12 dark:border-white/12 rounded-xl overflow-hidden py-1.5 z-40">
            {inputValue.trim() && (
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onNavigate(inputValue.trim());
                  setFocused(false);
                }}
                className="w-full px-3.5 py-2 flex items-center gap-3 text-start hover:bg-slate-100 dark:hover:bg-white/6 transition-colors"
              >
                <Search className="w-4 h-4 text-[var(--accent)] shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
                    {inputValue.trim()}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t.searchDirect}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5" dir="ltr">
                    {searchEngine.label}
                  </div>
                </div>
              </button>
            )}

            {suggestions.internalMatches.length > 0 && (
              <div className="pt-1">
                <div className="px-3.5 py-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {t.quickPages}
                </div>
                {suggestions.internalMatches.map((item) => (
                  <button
                    key={item.url}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      onOpenInternal(item.url);
                      setFocused(false);
                    }}
                    className="w-full px-3.5 py-2 flex items-center gap-3 text-start hover:bg-slate-100 dark:hover:bg-white/6 transition-colors"
                  >
                    <Compass className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="text-xs font-medium text-slate-800 dark:text-slate-100 whitespace-nowrap">
                      {TAB_TITLES[settings.language][item.url] || item.title}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate flex-1">
                      {settings.language === 'ar' ? item.hint : ''}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 hidden md:inline" dir="ltr">
                      {item.url}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {suggestions.bookmarkMatches.length > 0 && (
              <div className="pt-1 border-t border-slate-900/6 dark:border-white/6 mt-1">
                <div className="px-3.5 py-1 text-[11px] text-slate-500 dark:text-slate-400">
                  المفضلة
                </div>
                {suggestions.bookmarkMatches.map((bm) => (
                  <button
                    key={bm.id}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      onNavigate(bm.url);
                      setFocused(false);
                    }}
                    className="w-full px-3.5 py-2 flex items-center gap-3 text-start hover:bg-slate-100 dark:hover:bg-white/6 transition-colors"
                  >
                    <Star className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span className="text-xs font-medium text-slate-800 dark:text-slate-100 truncate flex-1">
                      {bm.title}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400" dir="ltr">
                      {bm.url}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {suggestions.historyMatches.length > 0 && (
              <div className="pt-1 border-t border-slate-900/6 dark:border-white/6 mt-1">
                <div className="px-3.5 py-1 text-[11px] text-slate-500 dark:text-slate-400">
                  من السجل
                </div>
                {suggestions.historyMatches.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      onNavigate(item.url);
                      setFocused(false);
                    }}
                    className="w-full px-3.5 py-2 flex items-center gap-3 text-start hover:bg-slate-100 dark:hover:bg-white/6 transition-colors"
                  >
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="text-xs font-medium text-slate-800 dark:text-slate-100 truncate flex-1">
                      {item.title}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Privacy Shield Popover */}
        {shieldOpen && (
          <div className="absolute top-full end-0 mt-1.5 w-72 bg-white dark:bg-[#191C24] border border-slate-900/12 dark:border-white/12 rounded-xl p-4 z-40">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t.privacyShield}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {settings.adBlockerEnabled
                    ? t.blockedSession(blockedCount)
                    : t.shieldPausedDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={onToggleAdBlocker}
                role="switch"
                aria-checked={settings.adBlockerEnabled}
                className={`relative w-10 h-5.5 rounded-full transition-colors shrink-0 ${
                  settings.adBlockerEnabled ? 'bg-[var(--accent)]' : 'bg-slate-300 dark:bg-slate-600'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                    settings.adBlockerEnabled
                      ? 'ltr:translate-x-5 rtl:-translate-x-5'
                      : 'ltr:translate-x-1 rtl:-translate-x-1'
                  }`}
                />
              </button>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-900/8 dark:border-white/8 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
              <span>{t.secureConnection}</span>
              <span>{settings.httpsOnly ? t.on : t.off}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
              <span>{t.protectionLevel}</span>
              <span>
                {settings.privacyLevel === 'strict'
                  ? t.strict
                  : settings.privacyLevel === 'standard'
                  ? t.standard
                  : t.custom}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setShieldOpen(false);
                onOpenInternal('browser://settings');
              }}
              className="mt-3 w-full h-8 rounded-lg text-xs font-medium border border-slate-900/10 dark:border-white/10 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/6 transition-colors"
            >
              {t.managePrivacy}
            </button>
          </div>
        )}
      </form>

      {/* Toolbar Actions */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onDownloadZip}
          title={t.downloadProject}
          className="h-8 px-3 rounded-lg flex items-center gap-1.5 text-xs font-medium text-white transition-opacity hover:opacity-92 whitespace-nowrap shrink-0"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>{t.downloadBundle}</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenInternal('browser://project')}
          title={t.buildGuide}
          className={`h-8 px-2.5 rounded-lg flex items-center gap-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            currentUrl === 'browser://project'
              ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/8'
          }`}
        >
          <Code2 className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden md:inline">{t.buildGuide}</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenInternal('browser://extensions')}
          title={t.extensions}
          className="w-8 h-8 rounded-lg hidden sm:flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/8 transition-colors"
        >
          <Puzzle className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => onOpenInternal('browser://downloads')}
          title={t.downloads}
          className="w-8 h-8 rounded-lg hidden sm:flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/8 transition-colors"
        >
          <Download className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onToggleQuickOptions}
          title={t.quickOptions}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
            quickOptionsOpen
              ? 'bg-[var(--accent)] text-white'
              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/8'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => onOpenInternal('browser://settings')}
          title={t.settings}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
            currentUrl === 'browser://settings'
              ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/8'
          }`}
        >
          <Settings className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onToggleMainMenu}
          title={settings.language === 'en' ? 'Menu' : 'القائمة'}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
            mainMenuOpen
              ? 'bg-[var(--accent)] text-white'
              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/8'
          }`}
        >
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
