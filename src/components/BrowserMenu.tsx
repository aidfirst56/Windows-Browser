import {
  Clock,
  Download,
  ExternalLink,
  EyeOff,
  FileText,
  HelpCircle,
  Languages,
  LayoutPanelTop,
  LogOut,
  Maximize2,
  PlusSquare,
  Printer,
  Puzzle,
  Search,
  Settings,
  ShieldCheck,
  ShieldOff,
  Star,
  Terminal,
  Trash2,
} from 'lucide-react';
import { APP_BUILD, APP_VERSION } from '../data/defaults';
import type { BrowserSettings } from '../types/browser';

interface BrowserMenuProps {
  open: boolean;
  settings: BrowserSettings;
  blockedCount: number;
  onClose: () => void;
  onNewTab: () => void;
  onOpenInternal: (url: string) => void;
  onToggleAdBlocker: () => void;
  onChangeZoom: (next: number) => void;
  onClearData: () => void;
  onOpenQuickOptions: () => void;
  onDownloadZip: () => void;
  onNotify: (message: string) => void;
}

export function BrowserMenu({
  open,
  settings,
  blockedCount,
  onClose,
  onNewTab,
  onOpenInternal,
  onToggleAdBlocker,
  onChangeZoom,
  onClearData,
  onOpenQuickOptions,
  onDownloadZip,
  onNotify,
}: BrowserMenuProps) {
  if (!open) return null;

  const isEn = settings.language === 'en';
  const labels = isEn
    ? {
        shieldOn: `Privacy Shield is on · ${blockedCount} blocked`,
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
        incognitoToast: 'Incognito window is supported inside the Windows app.',
        winToast: 'Multi-window is supported inside the Windows app.',
        devToast: 'DevTools (F12) opens inside the Windows app.',
        saveToast: 'Download the Windows app to export Screenshot, PDF, or HTML.',
        exitToast: 'Version ' + APP_VERSION + ' (Build ' + APP_BUILD + ')',
      }
    : {
        shieldOn: `درع الخصوصية مفعّل · ${blockedCount} محجوب`,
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
        exit: 'حول',
        settings: 'الإعدادات',
        help: 'مساعدة',
        incognitoToast: 'النافذة الخفية متوفرة في تطبيق ويندوز.',
        winToast: 'فتح النوافذ المتعددة متوفر في تطبيق ويندوز.',
        devToast: 'أدوات المطورين متوفرة داخل تطبيق ويندوز.',
        saveToast: 'استخدم نسخة ويندوز لحفظ لقطة شاشة أو ملف PDF.',
        exitToast: 'الإصدار ' + APP_VERSION + ' · بناء ' + APP_BUILD,
      };

  const run = (fn: () => void) => {
    onClose();
    fn();
  };

  return (
    <div
      role="menu"
      className="fixed top-[88px] end-3 z-50 w-[336px] max-w-[94vw] max-h-[calc(100vh-104px)] overflow-y-auto rounded-2xl bg-white dark:bg-[#181C25] border border-slate-900/12 dark:border-white/12 p-3 flex flex-col gap-2.5 shadow-xl"
    >
      {/* Chrome-inspired top privacy shield banner */}
      <button
        type="button"
        onClick={onToggleAdBlocker}
        className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[var(--accent-soft)] text-slate-900 dark:text-white text-xs font-medium text-start hover:opacity-90 transition-opacity"
      >
        {settings.adBlockerEnabled ? (
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
        ) : (
          <ShieldOff className="w-4 h-4 text-slate-400 shrink-0" />
        )}
        <span className="truncate">
          {settings.adBlockerEnabled ? labels.shieldOn : labels.shieldOff}
        </span>
      </button>

      {/* Chrome-inspired 3 quick action tiles */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => run(onNewTab)}
          className="py-2.5 px-1.5 rounded-xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-[#1E2330] hover:bg-slate-50 dark:hover:bg-white/6 flex flex-col items-center gap-1.5 text-[11px] font-medium text-slate-800 dark:text-slate-100"
        >
          <PlusSquare className="w-4 h-4 text-[var(--accent)]" />
          <span>{labels.newTab}</span>
        </button>
        <button
          type="button"
          onClick={() => run(() => onNotify(labels.winToast))}
          className="py-2.5 px-1.5 rounded-xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-[#1E2330] hover:bg-slate-50 dark:hover:bg-white/6 flex flex-col items-center gap-1.5 text-[11px] font-medium text-slate-800 dark:text-slate-100"
        >
          <ExternalLink className="w-4 h-4 text-[var(--accent)]" />
          <span>{labels.newWindow}</span>
        </button>
        <button
          type="button"
          onClick={() => run(() => onNotify(labels.incognitoToast))}
          className="py-2.5 px-1.5 rounded-xl border border-slate-900/10 dark:border-white/10 bg-white dark:bg-[#1E2330] hover:bg-slate-50 dark:hover:bg-white/6 flex flex-col items-center gap-1.5 text-[11px] font-medium text-slate-800 dark:text-slate-100"
        >
          <EyeOff className="w-4 h-4 text-[var(--accent)]" />
          <span>{labels.incognito}</span>
        </button>
      </div>

      {/* Grouped Library Card (Chrome + Firefox) */}
      <div className="rounded-xl bg-[#F5F7FB] dark:bg-[#212632] p-1 flex flex-col gap-0.5">
        {[
          { icon: Clock, label: labels.history, kbd: 'Ctrl+H', action: () => onOpenInternal('browser://history') },
          { icon: Download, label: labels.downloads, kbd: 'Ctrl+J', action: () => onOpenInternal('browser://downloads') },
          { icon: Star, label: labels.bookmarks, kbd: 'Ctrl+B', action: () => onOpenInternal('browser://bookmarks') },
          { icon: Puzzle, label: labels.extensions, kbd: 'Ctrl+Shift+E', action: () => onOpenInternal('browser://extensions') },
          { icon: Trash2, label: labels.deleteData, kbd: 'Ctrl+Shift+Del', danger: true, action: onClearData },
        ].map((row) => {
          const Icon = row.icon;
          return (
            <button
              key={row.label}
              type="button"
              onClick={() => run(row.action)}
              className={`w-full h-9 px-2.5 rounded-lg flex items-center gap-2.5 text-xs text-start hover:bg-slate-900/5 dark:hover:bg-white/8 transition-colors ${
                row.danger
                  ? 'text-slate-800 dark:text-slate-100 hover:text-red-600 dark:hover:text-red-400'
                  : 'text-slate-800 dark:text-slate-100'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0 opacity-80" />
              <span className="flex-1 truncate">{row.label}</span>
              <kbd className="font-mono text-[10px] text-slate-500 dark:text-slate-400" dir="ltr">
                {row.kbd}
              </kbd>
            </button>
          );
        })}
      </div>

      {/* Segmented Controls Card (Maxthon-inspired) */}
      <div className="rounded-xl bg-[#F5F7FB] dark:bg-[#212632] p-2.5 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="w-12 text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
            {labels.zoom}
          </span>
          <div className="flex-1 grid grid-cols-[34px_1fr_34px] rounded-lg border border-slate-900/10 dark:border-white/10 bg-white dark:bg-[#181C25] overflow-hidden">
            <button
              type="button"
              onClick={() => onChangeZoom(Math.max(70, settings.zoomPercent - 10))}
              className="h-7.5 text-sm hover:bg-slate-100 dark:hover:bg-white/8"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => onChangeZoom(100)}
              className="h-7.5 font-mono text-[11px] border-x border-slate-900/10 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/8"
            >
              {settings.zoomPercent}%
            </button>
            <button
              type="button"
              onClick={() => onChangeZoom(Math.min(150, settings.zoomPercent + 10))}
              className="h-7.5 text-sm hover:bg-slate-100 dark:hover:bg-white/8"
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
              else document.exitFullscreen?.();
              onClose();
            }}
            title="Fullscreen"
            className="w-7.5 h-7.5 rounded-lg border border-slate-900/10 dark:border-white/10 bg-white dark:bg-[#181C25] flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/8 shrink-0"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-12 text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
            {labels.saveAs}
          </span>
          <div className="flex-1 grid grid-cols-3 rounded-lg border border-slate-900/10 dark:border-white/10 bg-white dark:bg-[#181C25] overflow-hidden divide-x divide-slate-900/10 dark:divide-white/10 rtl:divide-x-reverse">
            <button
              type="button"
              onClick={() => run(() => onNotify(labels.saveToast))}
              className="h-7.5 text-[11px] hover:bg-slate-100 dark:hover:bg-white/8"
            >
              {labels.image}
            </button>
            <button
              type="button"
              onClick={() => run(() => onNotify(labels.saveToast))}
              className="h-7.5 text-[11px] hover:bg-slate-100 dark:hover:bg-white/8"
            >
              PDF
            </button>
            <button
              type="button"
              onClick={() => run(onDownloadZip)}
              className="h-7.5 text-[11px] hover:bg-slate-100 dark:hover:bg-white/8"
            >
              {labels.file}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-12 text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
            {labels.tools}
          </span>
          <div className="flex-1 grid grid-cols-3 rounded-lg border border-slate-900/10 dark:border-white/10 bg-white dark:bg-[#181C25] overflow-hidden divide-x divide-slate-900/10 dark:divide-white/10 rtl:divide-x-reverse">
            <button
              type="button"
              onClick={() => run(() => onNotify(labels.devToast))}
              className="h-7.5 text-[11px] flex items-center justify-center gap-1 hover:bg-slate-100 dark:hover:bg-white/8"
            >
              <Search className="w-3 h-3" />
              <span>{labels.find}</span>
            </button>
            <button
              type="button"
              onClick={() => run(() => window.print())}
              className="h-7.5 text-[11px] flex items-center justify-center gap-1 hover:bg-slate-100 dark:hover:bg-white/8"
            >
              <Printer className="w-3 h-3" />
              <span>{labels.print}</span>
            </button>
            <button
              type="button"
              onClick={() => run(() => onNotify(labels.devToast))}
              className="h-7.5 text-[11px] flex items-center justify-center gap-1 hover:bg-slate-100 dark:hover:bg-white/8"
            >
              <Terminal className="w-3 h-3" />
              <span>Dev</span>
            </button>
          </div>
        </div>
      </div>

      {/* Extra tools (Firefox + Maxthon) */}
      <div className="rounded-xl bg-[#F5F7FB] dark:bg-[#212632] p-1 flex flex-col gap-0.5">
        <button
          type="button"
          onClick={() => run(() => onOpenInternal('browser://guide/design'))}
          className="w-full h-9 px-2.5 rounded-lg flex items-center gap-2.5 text-xs text-slate-800 dark:text-slate-100 hover:bg-slate-900/5 dark:hover:bg-white/8 text-start"
        >
          <Languages className="w-4 h-4 shrink-0 opacity-80" />
          <span className="flex-1">{labels.translate}</span>
        </button>
        <button
          type="button"
          onClick={() => run(onOpenQuickOptions)}
          className="w-full h-9 px-2.5 rounded-lg flex items-center gap-2.5 text-xs text-slate-800 dark:text-slate-100 hover:bg-slate-900/5 dark:hover:bg-white/8 text-start"
        >
          <LayoutPanelTop className="w-4 h-4 shrink-0 opacity-80" />
          <span className="flex-1">{labels.customUi}</span>
          <span className="px-1.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] text-[10px] font-semibold">
            {isEn ? 'EN' : 'AR'}
          </span>
        </button>
      </div>

      {/* Footer Bar (Chrome-inspired) */}
      <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-slate-900/10 dark:border-white/10">
        <button
          type="button"
          onClick={() => run(() => onNotify(labels.exitToast))}
          className="h-8 rounded-lg flex items-center justify-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:bg-slate-100 dark:hover:bg-white/8"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>{labels.exit}</span>
        </button>
        <button
          type="button"
          onClick={() => run(() => onOpenInternal('browser://settings'))}
          className="h-8 rounded-lg flex items-center justify-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:bg-slate-100 dark:hover:bg-white/8"
        >
          <Settings className="w-3.5 h-3.5" />
          <span>{labels.settings}</span>
        </button>
        <button
          type="button"
          onClick={() => run(() => onOpenInternal('browser://project'))}
          className="h-8 rounded-lg flex items-center justify-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:bg-slate-100 dark:hover:bg-white/8"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span className="font-mono text-[11px]">v{APP_VERSION}</span>
        </button>
      </div>
    </div>
  );
}
