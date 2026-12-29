import { useState } from 'react';
import {
  Clock,
  Download,
  ExternalLink,
  Plus,
  Puzzle,
  Search,
  Star,
  Trash2,
} from 'lucide-react';
import { UI_TEXT } from '../../data/i18n';
import type {
  BookmarkItem,
  BrowserExtension,
  DownloadItem,
  HistoryItem,
  LanguageCode,
} from '../../types/browser';
import { ToggleSwitch } from '../ui/ToggleSwitch';

function formatRelativeTime(timestamp: number, language: LanguageCode = 'en') {
  const diffMin = Math.max(1, Math.round((Date.now() - timestamp) / 60000));
  if (language === 'en') {
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.round(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDay = Math.round(diffHr / 24);
    return `${diffDay}d ago`;
  }
  if (diffMin < 60) return `منذ ${diffMin} دقيقة`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `منذ ${diffHr} ساعة`;
  const diffDay = Math.round(diffHr / 24);
  return `منذ ${diffDay} يوم`;
}

export function HistoryPage({
  language = 'en',
  items,
  onOpenUrl,
  onRemove,
  onClearAll,
}: {
  language?: LanguageCode;
  items: HistoryItem[];
  onOpenUrl: (url: string) => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
}) {
  const t = UI_TEXT[language];
  const [query, setQuery] = useState('');
  const filtered = items.filter(
    (item) =>
      !query.trim() ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.url.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-full bg-[#F5F7FA] dark:bg-[#111318] p-6 md:p-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
              {language === 'en' ? 'Browsing History' : 'سجل التصفح'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
              {language === 'en'
                ? `${items.length} saved locally`
                : `${items.length} صفحة مسجّلة محلياً`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchInHistory}
                className="h-9 ps-9 pe-3 rounded-lg bg-white dark:bg-[#191C24] border border-slate-900/10 dark:border-white/10 text-xs outline-none focus:border-[var(--accent)]"
              />
            </div>
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="h-9 px-3.5 rounded-lg border border-red-600/25 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 text-xs font-medium transition-colors whitespace-nowrap"
              >
                {t.clearAll}
              </button>
            )}
          </div>
        </header>

        {filtered.length === 0 ? (
          <div className="bg-white dark:bg-[#191C24] border border-slate-900/8 dark:border-white/8 rounded-xl p-10 text-center">
            <Clock className="w-7 h-7 text-slate-400 mx-auto mb-2" />
            <div className="text-sm font-medium text-slate-800 dark:text-slate-100">
              {t.emptyHistory}
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#191C24] border border-slate-900/8 dark:border-white/8 rounded-xl divide-y divide-slate-900/6 dark:divide-white/6 overflow-hidden">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="px-4 py-3 flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-white/4 transition-colors"
              >
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <button
                  type="button"
                  onClick={() => onOpenUrl(item.url)}
                  className="flex-1 min-w-0 text-start"
                >
                  <div className="text-sm font-medium text-slate-900 dark:text-white truncate">
                    {item.title}
                  </div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate" dir="ltr">
                    {item.url}
                  </div>
                </button>
                <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap hidden sm:inline">
                  {formatRelativeTime(item.visitedAt, language)}
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  title={language === 'en' ? 'Remove' : 'حذف'}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function BookmarksPage({
  language = 'en',
  items,
  onOpenUrl,
  onAdd,
  onRemove,
}: {
  language?: LanguageCode;
  items: BookmarkItem[];
  onOpenUrl: (url: string) => void;
  onAdd: (title: string, url: string) => void;
  onRemove: (id: string) => void;
}) {
  const t = UI_TEXT[language];
  const [query, setQuery] = useState('');
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');

  const filtered = items.filter(
    (b) =>
      !query.trim() ||
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.url.toLowerCase().includes(query.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;
    onAdd(title.trim(), url.trim());
    setTitle('');
    setUrl('');
  };

  return (
    <div className="min-h-full bg-[#F5F7FA] dark:bg-[#111318] p-6 md:p-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white">{t.bookmarks}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
              {language === 'en'
                ? `${items.length} saved bookmarks`
                : `${items.length} علامة مرجعية محفوظة`}
            </p>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchBookmarks}
              className="h-9 ps-9 pe-3 rounded-lg bg-white dark:bg-[#191C24] border border-slate-900/10 dark:border-white/10 text-xs outline-none focus:border-[var(--accent)]"
            />
          </div>
        </header>

        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-[#191C24] border border-slate-900/8 dark:border-white/8 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2.5"
        >
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.bookmarkTitlePlaceholder}
            className="h-9 px-3 rounded-lg bg-[#F2F4F8] dark:bg-[#111318] text-xs outline-none focus:ring-1 focus:ring-[var(--accent)]"
          />
          <input
            type="text"
            dir="ltr"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="h-9 px-3 rounded-lg bg-[#F2F4F8] dark:bg-[#111318] text-xs font-mono outline-none focus:ring-1 focus:ring-[var(--accent)]"
          />
          <button
            type="submit"
            className="h-9 px-4 rounded-lg text-xs font-medium text-white flex items-center justify-center gap-1.5"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.addBookmarkBtn}</span>
          </button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((bm) => (
            <div
              key={bm.id}
              className="bg-white dark:bg-[#191C24] border border-slate-900/8 dark:border-white/8 rounded-xl p-4 flex items-start justify-between gap-3"
            >
              <button
                type="button"
                onClick={() => onOpenUrl(bm.url)}
                className="flex-1 min-w-0 text-start"
              >
                <div className="flex items-center gap-2">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                  <span className="text-sm font-medium text-slate-900 dark:text-white truncate">
                    {bm.title}
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate mt-1" dir="ltr">
                  {bm.url}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
                  {bm.category} · {formatRelativeTime(bm.createdAt, language)}
                </div>
              </button>
              <button
                type="button"
                onClick={() => onRemove(bm.id)}
                title={language === 'en' ? 'Remove' : 'حذف'}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DownloadsPage({
  language = 'en',
  items,
  downloadPath,
  onDownloadZip,
  onRemove,
  onOpenSettings,
}: {
  language?: LanguageCode;
  items: DownloadItem[];
  downloadPath: string;
  onDownloadZip: () => void;
  onRemove: (id: string) => void;
  onOpenSettings: () => void;
}) {
  const t = UI_TEXT[language];
  return (
    <div className="min-h-full bg-[#F5F7FA] dark:bg-[#111318] p-6 md:p-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white">{t.downloads}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2">
              <span className="font-mono" dir="ltr">
                {downloadPath}
              </span>
              <span>·</span>
              <button
                type="button"
                onClick={onOpenSettings}
                className="text-[var(--accent)] hover:underline"
              >
                {t.changePath}
              </button>
            </p>
          </div>
          <button
            type="button"
            onClick={onDownloadZip}
            className="h-9 px-4 rounded-lg text-xs font-medium text-white flex items-center gap-2 shrink-0"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.downloadProject}</span>
          </button>
        </header>

        <div className="bg-white dark:bg-[#191C24] border border-slate-900/8 dark:border-white/8 rounded-xl divide-y divide-slate-900/6 dark:divide-white/6 overflow-hidden">
          {items.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">{t.emptyDownloads}</div>
          ) : (
            items.map((dl) => (
              <div key={dl.id} className="px-4 py-3.5 flex items-center gap-3.5">
                <span className="w-9 h-9 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                  <Download className="w-4 h-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-slate-900 dark:text-white truncate font-mono" dir="ltr">
                    {dl.fileName}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                    {dl.sizeLabel} · {language === 'en' ? 'Completed' : 'مكتمل'} · {formatRelativeTime(dl.downloadedAt, language)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onDownloadZip}
                  title={t.redownload}
                  className="h-8 px-2.5 rounded-lg border border-slate-900/10 dark:border-white/10 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/6 flex items-center gap-1"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>{t.redownload}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(dl.id)}
                  title={language === 'en' ? 'Remove from list' : 'إزالة من القائمة'}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function ExtensionsPage({
  language = 'en',
  extensions,
  onToggle,
}: {
  language?: LanguageCode;
  extensions: BrowserExtension[];
  onToggle: (id: string) => void;
}) {
  const t = UI_TEXT[language];
  return (
    <div className="min-h-full bg-[#F5F7FA] dark:bg-[#111318] p-6 md:p-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <header>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
            {t.extensionsPageTitle}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t.extensionsPageDesc}
          </p>
        </header>

        <div className="bg-white dark:bg-[#191C24] border border-slate-900/10 dark:border-white/10 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              {t.extensionsNoteTitle}
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t.extensionsNoteBody}
            </p>
            <div
              dir="ltr"
              className="w-fit mt-1 px-2.5 py-1 rounded-md bg-[#F2F4F8] dark:bg-[#111318] font-mono text-[11px] text-slate-700 dark:text-slate-200"
            >
              session.defaultSession.loadExtension()
            </div>
          </div>
          <a
            href="https://chromewebstore.google.com/category/extensions"
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-4 rounded-lg text-xs font-medium text-white flex items-center justify-center gap-2 shrink-0 whitespace-nowrap hover:opacity-92 transition-opacity"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'Open Chrome Web Store' : 'فتح متجر كروم للإضافات'}</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {extensions.map((ext) => (
            <div
              key={ext.id}
              className="bg-white dark:bg-[#191C24] border border-slate-900/8 dark:border-white/8 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      ext.enabled
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'bg-slate-100 dark:bg-white/6 text-slate-400'
                    }`}
                  >
                    <Puzzle className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {ext.name}
                    </h2>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                      {t.version} {ext.version} · {ext.enabled ? t.extStatusEnabled : t.extStatusDisabled}
                    </div>
                  </div>
                </div>
                <ToggleSwitch
                  checked={ext.enabled}
                  onChange={() => onToggle(ext.id)}
                  label={ext.name}
                />
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {ext.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
