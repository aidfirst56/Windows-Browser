import { BookOpen, Clock, Code2, Download, Globe, Settings } from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import type { BookmarkItem, LanguageCode } from '../types/browser';

interface BookmarksBarProps {
  language: LanguageCode;
  bookmarks: BookmarkItem[];
  onOpenUrl: (url: string) => void;
  onOpenManage: () => void;
}

function getBookmarkIcon(url: string) {
  if (url === 'browser://project') return Code2;
  if (url === 'browser://settings') return Settings;
  if (url === 'browser://history') return Clock;
  if (url === 'browser://downloads') return Download;
  if (url.startsWith('browser://guide/')) return BookOpen;
  return Globe;
}

export function BookmarksBar({ language, bookmarks, onOpenUrl, onOpenManage }: BookmarksBarProps) {
  const t = UI_TEXT[language];
  return (
    <div className="flex items-center justify-between gap-2 px-3 h-8.5 bg-white dark:bg-[#191C24] border-b border-slate-900/8 dark:border-white/8 overflow-x-auto no-scrollbar">
      <div className="flex items-center gap-1 min-w-0">
        {bookmarks.slice(0, 7).map((bm) => {
          const Icon = getBookmarkIcon(bm.url);
          return (
            <button
              key={bm.id}
              type="button"
              onClick={() => onOpenUrl(bm.url)}
              className="flex items-center gap-1.5 px-2 h-6.5 rounded-md text-[12px] text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/8 transition-colors whitespace-nowrap shrink-0"
            >
              <Icon className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" />
              <span>{bm.title}</span>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={onOpenManage}
        className="text-[11px] text-slate-500 dark:text-slate-400 hover:text-[var(--accent)] whitespace-nowrap shrink-0 px-2"
      >
        {t.manageBookmarks}
      </button>
    </div>
  );
}
