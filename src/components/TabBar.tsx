import {
  Bookmark,
  BookOpen,
  Clock,
  Code2,
  Compass,
  Download,
  Globe,
  Maximize2,
  Minimize2,
  Minus,
  PanelRightClose,
  PanelRightOpen,
  Pin,
  Plus,
  Puzzle,
  Settings,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import type { BrowserTab, LanguageCode } from '../types/browser';

export function getTabIcon(url: string) {
  if (url === 'browser://newtab') return Compass;
  if (url === 'browser://settings') return Settings;
  if (url === 'browser://project') return Code2;
  if (url === 'browser://history') return Clock;
  if (url === 'browser://bookmarks') return Bookmark;
  if (url === 'browser://downloads') return Download;
  if (url === 'browser://extensions') return Puzzle;
  if (url.startsWith('browser://guide/')) return BookOpen;
  return Globe;
}

interface WindowCaptionControlsProps {
  language?: LanguageCode;
  isMaximized: boolean;
  isCompact: boolean;
  onToggleMinimize: () => void;
  onToggleMaximize: () => void;
  onToggleCompact: () => void;
}

export function WindowCaptionControls({
  language = 'en',
  isMaximized,
  isCompact,
  onToggleMinimize,
  onToggleMaximize,
  onToggleCompact,
}: WindowCaptionControlsProps) {
  const t = UI_TEXT[language];
  return (
    <div className="flex items-stretch h-full shrink-0">
      <button
        type="button"
        onClick={onToggleCompact}
        title={isCompact ? t.normalMode : t.compactMode}
        className="w-10 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-900/6 dark:hover:bg-white/10 transition-colors"
      >
        {isCompact ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
      </button>
      <button
        type="button"
        onClick={onToggleMinimize}
        title={t.minimizeWindow}
        className="w-11 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-900/6 dark:hover:bg-white/10 transition-colors"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={onToggleMaximize}
        title={isMaximized ? t.restoreWindow : t.maximizeWindow}
        className="w-11 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-900/6 dark:hover:bg-white/10 transition-colors"
      >
        <span className="w-3 h-3 border border-current rounded-[2px] block" />
      </button>
    </div>
  );
}

interface HorizontalTabBarProps {
  language?: LanguageCode;
  tabs: BrowserTab[];
  activeTabId: string;
  compactMode: boolean;
  isMaximized: boolean;
  onSelectTab: (id: string) => void;
  onCloseTab: (id: string) => void;
  onNewTab: () => void;
  onTogglePin: (id: string) => void;
  onToggleMute: (id: string) => void;
  onToggleMinimize: () => void;
  onToggleMaximize: () => void;
  onToggleCompact: () => void;
}

export function HorizontalTabBar({
  language = 'en',
  tabs,
  activeTabId,
  compactMode,
  isMaximized,
  onSelectTab,
  onCloseTab,
  onNewTab,
  onTogglePin,
  onToggleMute,
  onToggleMinimize,
  onToggleMaximize,
  onToggleCompact,
}: HorizontalTabBarProps) {
  const t = UI_TEXT[language];
  return (
    <div
      className={`flex items-end justify-between gap-2 ps-3 border-b border-slate-900/8 dark:border-white/8 select-none ${
        compactMode ? 'h-9' : 'h-11'
      }`}
    >
      {/* Brand mark + tabs */}
      <div className="flex items-end gap-1.5 min-w-0 flex-1 overflow-x-auto no-scrollbar pt-1.5">
        <div
          className="hidden sm:flex items-center gap-2 pb-2 pe-2.5 shrink-0"
          title={t.brandShort}
        >
          <span
            className="w-5 h-5 rounded-md flex items-center justify-center text-white shrink-0"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Compass className="w-3.5 h-3.5" />
          </span>
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">
            {t.brandShort}
          </span>
        </div>

        <div className="flex items-end gap-1 min-w-0">
          {tabs.map((tab) => {
            const Icon = getTabIcon(tab.url);
            const active = tab.id === activeTabId;
            return (
              <div
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                onDoubleClick={() => onTogglePin(tab.id)}
                role="tab"
                aria-selected={active}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectTab(tab.id);
                  }
                }}
                className={`group relative flex items-center gap-2 px-3 rounded-t-lg border border-b-0 transition-all duration-150 cursor-pointer ${
                  compactMode ? 'h-7' : 'h-8.5'
                } ${
                  tab.pinned ? 'w-11 justify-center px-0' : 'min-w-[138px] max-w-[215px]'
                } ${
                  active
                    ? 'bg-white dark:bg-[#191C24] border-slate-900/10 dark:border-white/10 text-slate-900 dark:text-white'
                    : 'bg-transparent border-transparent text-slate-600 dark:text-slate-400 hover:bg-white/55 dark:hover:bg-white/6 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon
                  className="w-3.5 h-3.5 shrink-0"
                  style={active ? { color: 'var(--accent)' } : undefined}
                />
                {!tab.pinned && (
                  <span className="text-xs font-medium truncate flex-1">{tab.title}</span>
                )}
                {!tab.pinned && tab.muted && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleMute(tab.id);
                    }}
                    title={language === 'en' ? 'Unmute tab' : 'إلغاء كتم اللسان'}
                    className="p-0.5 rounded hover:bg-slate-200 dark:hover:bg-white/15 shrink-0"
                  >
                    <VolumeX className="w-3 h-3" />
                  </button>
                )}
                {!tab.pinned && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onCloseTab(tab.id);
                    }}
                    aria-label={language === 'en' ? `Close ${tab.title}` : `إغلاق ${tab.title}`}
                    className={`p-0.5 rounded transition-opacity hover:bg-slate-200 dark:hover:bg-white/15 shrink-0 ${
                      active ? 'opacity-70 hover:opacity-100' : 'opacity-0 group-hover:opacity-80'
                    }`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
                {tab.pinned && (
                  <span className="sr-only">{tab.title}</span>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={onNewTab}
            title={t.newTab}
            className={`mb-1 ms-0.5 w-7 rounded-md flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-900/8 dark:hover:bg-white/10 transition-colors shrink-0 ${
              compactMode ? 'h-6' : 'h-7'
            }`}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Caption controls */}
      <WindowCaptionControls
        language={language}
        isMaximized={isMaximized}
        isCompact={compactMode}
        onToggleMinimize={onToggleMinimize}
        onToggleMaximize={onToggleMaximize}
        onToggleCompact={onToggleCompact}
      />
    </div>
  );
}

interface VerticalTabSidebarProps {
  language?: LanguageCode;
  tabs: BrowserTab[];
  activeTabId: string;
  expanded: boolean;
  onToggleExpanded: () => void;
  onSelectTab: (id: string) => void;
  onCloseTab: (id: string) => void;
  onNewTab: () => void;
  onTogglePin: (id: string) => void;
  onToggleMute: (id: string) => void;
}

export function VerticalTabSidebar({
  language = 'en',
  tabs,
  activeTabId,
  expanded,
  onToggleExpanded,
  onSelectTab,
  onCloseTab,
  onNewTab,
  onTogglePin,
  onToggleMute,
}: VerticalTabSidebarProps) {
  const t = UI_TEXT[language];
  return (
    <aside
      className={`flex flex-col shrink-0 border-e border-slate-900/8 dark:border-white/8 bg-[#ECEFF4]/90 dark:bg-[#13161D]/95 transition-all duration-150 ${
        expanded ? 'w-56' : 'w-14'
      }`}
    >
      <div className="flex items-center justify-between px-2.5 h-11 border-b border-slate-900/6 dark:border-white/6">
        {expanded && (
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap truncate">
            {t.openTabs}
          </span>
        )}
        <button
          type="button"
          onClick={onToggleExpanded}
          title={expanded ? t.collapseSidebar : t.expandSidebar}
          className="w-8 h-8 rounded-md flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-900/8 dark:hover:bg-white/10 transition-colors mx-auto"
        >
          {expanded ? (
            <PanelRightClose className="w-4 h-4" />
          ) : (
            <PanelRightOpen className="w-4 h-4" />
          )}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {tabs.map((tab) => {
          const Icon = getTabIcon(tab.url);
          const active = tab.id === activeTabId;
          return (
            <div
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              role="tab"
              aria-selected={active}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTab(tab.id);
                }
              }}
              className={`group flex items-center gap-2.5 px-2.5 h-9 rounded-lg cursor-pointer transition-colors ${
                expanded ? '' : 'justify-center px-0'
              } ${
                active
                  ? 'bg-white dark:bg-[#1E222D] text-slate-900 dark:text-white border border-slate-900/8 dark:border-white/10'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-white/6 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent'
              }`}
              title={tab.title}
            >
              <Icon
                className="w-4 h-4 shrink-0"
                style={active ? { color: 'var(--accent)' } : undefined}
              />
              {expanded && (
                <>
                  <span className="text-xs font-medium truncate flex-1">{tab.title}</span>
                  <div className="flex items-center gap-0.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleMute(tab.id);
                      }}
                      title={
                        language === 'en'
                          ? tab.muted
                            ? 'Unmute'
                            : 'Mute'
                          : tab.muted
                          ? 'تشغيل الصوت'
                          : 'كتم الصوت'
                      }
                      className="p-1 rounded hover:bg-slate-200 dark:hover:bg-white/10"
                    >
                      {tab.muted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onTogglePin(tab.id);
                      }}
                      title={
                        language === 'en'
                          ? tab.pinned
                            ? 'Unpin tab'
                            : 'Pin tab'
                          : tab.pinned
                          ? 'إلغاء التثبيت'
                          : 'تثبيت اللسان'
                      }
                      className={`p-1 rounded hover:bg-slate-200 dark:hover:bg-white/10 ${
                        tab.pinned ? 'text-[var(--accent)] opacity-100' : ''
                      }`}
                    >
                      <Pin className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onCloseTab(tab.id);
                      }}
                      title={language === 'en' ? 'Close tab' : 'إغلاق اللسان'}
                      className="p-1 rounded hover:bg-slate-200 dark:hover:bg-white/10"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-2 border-t border-slate-900/6 dark:border-white/6">
        <button
          type="button"
          onClick={onNewTab}
          className={`w-full h-9 rounded-lg flex items-center justify-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/8 border border-slate-900/8 dark:border-white/8 transition-colors`}
        >
          <Plus className="w-4 h-4 shrink-0" />
          {expanded && <span>{t.newTab}</span>}
        </button>
      </div>
    </aside>
  );
}
