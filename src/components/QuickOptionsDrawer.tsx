import {
  Code2,
  Download,
  Monitor,
  Moon,
  PanelLeft,
  PanelTop,
  Settings,
  Sun,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ACCENT_PRESETS, WALLPAPER_ASSETS } from '../data/defaults';
import { ACCENT_LABELS, UI_TEXT, WALLPAPER_LABELS } from '../data/i18n';
import type { AccentKey, BrowserSettings, LanguageCode, ThemeMode, WallpaperId } from '../types/browser';
import { ToggleSwitch } from './ui/ToggleSwitch';

interface QuickOptionsDrawerProps {
  open: boolean;
  settings: BrowserSettings;
  onClose: () => void;
  onUpdate: <K extends keyof BrowserSettings>(key: K, value: BrowserSettings[K]) => void;
  onOpenFullSettings: () => void;
  onOpenProjectFiles: () => void;
  onDownloadZip: () => void;
}

export function QuickOptionsDrawer({
  open,
  settings,
  onClose,
  onUpdate,
  onOpenFullSettings,
  onOpenProjectFiles,
  onDownloadZip,
}: QuickOptionsDrawerProps) {
  if (!open) return null;

  const t = UI_TEXT[settings.language];
  const themes: { id: ThemeMode; label: string; icon: typeof Sun }[] = [
    { id: 'light', label: t.light, icon: Sun },
    { id: 'dark', label: t.dark, icon: Moon },
    { id: 'system', label: t.system, icon: Monitor },
  ];

  const langs: { id: LanguageCode; label: string }[] = [
    { id: 'en', label: 'English' },
    { id: 'ar', label: 'العربية' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-slate-950/20 dark:bg-black/45 transition-opacity"
        onClick={onClose}
      />

      <aside
        className="relative w-full max-w-[340px] h-full bg-white/95 dark:bg-[#161921]/95 backdrop-blur-xl border-s border-slate-900/10 dark:border-white/10 flex flex-col overflow-hidden"
        aria-label={t.quickOptions}
      >
        <div className="flex items-center justify-between px-5 h-14 border-b border-slate-900/8 dark:border-white/8 shrink-0">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              {t.quickOptions}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {t.quickOptionsSub}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cancel}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-white/8 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Language Switcher */}
          <section>
            <div className="text-xs font-medium text-slate-700 dark:text-slate-200 mb-2.5">
              {t.language}
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 dark:bg-white/6 rounded-xl">
              {langs.map((l) => {
                const active = settings.language === l.id;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onUpdate('language', l.id)}
                    className={`h-9 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white dark:bg-[#232836] text-slate-900 dark:text-white border border-slate-900/8 dark:border-white/10'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {l.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Theme selector */}
          <section>
            <div className="text-xs font-medium text-slate-700 dark:text-slate-200 mb-2.5">
              {t.theme}
            </div>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 dark:bg-white/6 rounded-xl">
              {themes.map(({ id, label, icon: Icon }) => {
                const active = settings.theme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onUpdate('theme', id)}
                    className={`h-9 rounded-lg flex items-center justify-center gap-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white dark:bg-[#232836] text-slate-900 dark:text-white border border-slate-900/8 dark:border-white/10'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Accent color */}
          <section>
            <div className="text-xs font-medium text-slate-700 dark:text-slate-200 mb-2.5">
              {t.accentColor}
            </div>
            <div className="grid grid-cols-5 gap-2">
              {(Object.keys(ACCENT_PRESETS) as AccentKey[]).map((key) => {
                const preset = ACCENT_PRESETS[key];
                const active = settings.accent === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onUpdate('accent', key)}
                    title={ACCENT_LABELS[settings.language][key]}
                    className={`h-9 rounded-lg border transition-transform flex items-center justify-center ${
                      active
                        ? 'border-slate-900 dark:border-white scale-[1.03]'
                        : 'border-slate-900/10 dark:border-white/10 hover:scale-[1.03]'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full"
                      style={{ backgroundColor: preset.light }}
                    />
                  </button>
                );
              })}
            </div>
          </section>

          {/* Tab Layout */}
          <section>
            <div className="text-xs font-medium text-slate-700 dark:text-slate-200 mb-2.5">
              {t.tabLayout}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onUpdate('tabLayout', 'horizontal')}
                className={`h-11 rounded-xl border flex items-center justify-center gap-2 text-xs font-medium transition-colors ${
                  settings.tabLayout === 'horizontal'
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'
                }`}
              >
                <PanelTop className="w-4 h-4" />
                <span>{t.horizontal}</span>
              </button>
              <button
                type="button"
                onClick={() => onUpdate('tabLayout', 'vertical')}
                className={`h-11 rounded-xl border flex items-center justify-center gap-2 text-xs font-medium transition-colors ${
                  settings.tabLayout === 'vertical'
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'
                }`}
              >
                <PanelLeft className="w-4 h-4" />
                <span>{t.vertical}</span>
              </button>
            </div>
          </section>

          {/* Wallpaper picker */}
          <section>
            <div className="text-xs font-medium text-slate-700 dark:text-slate-200 mb-2.5">
              {t.wallpaperTitle}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(WALLPAPER_ASSETS) as WallpaperId[]).map((id) => {
                const wp = WALLPAPER_ASSETS[id];
                const label = WALLPAPER_LABELS[settings.language][id];
                const active = settings.wallpaper === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onUpdate('wallpaper', id)}
                    className={`relative h-14 rounded-lg overflow-hidden border text-start transition-colors ${
                      active
                        ? 'border-[var(--accent)] ring-2 ring-[var(--accent-soft)]'
                        : 'border-slate-900/10 dark:border-white/10'
                    }`}
                  >
                    {wp.src ? (
                      <img
                        src={wp.src}
                        alt={label}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <div className={`absolute inset-0 bg-gradient-to-br ${wp.previewClass}`} />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <span className="absolute bottom-1.5 start-2 text-[11px] font-medium text-white">
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Zoom */}
          <section>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                {t.zoomLevel}
              </span>
              <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                {settings.zoomPercent}%
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onUpdate('zoomPercent', Math.max(75, settings.zoomPercent - 5))}
                className="w-9 h-9 rounded-lg border border-slate-900/10 dark:border-white/10 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/6 transition-colors"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <input
                type="range"
                min={75}
                max={135}
                step={5}
                value={settings.zoomPercent}
                onChange={(e) => onUpdate('zoomPercent', Number(e.target.value))}
                className="flex-1 accent-[var(--accent)]"
              />
              <button
                type="button"
                onClick={() => onUpdate('zoomPercent', Math.min(135, settings.zoomPercent + 5))}
                className="w-9 h-9 rounded-lg border border-slate-900/10 dark:border-white/10 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/6 transition-colors"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* Quick switches */}
          <section className="space-y-3.5 pt-2 border-t border-slate-900/8 dark:border-white/8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-medium text-slate-800 dark:text-slate-100">
                  {t.bookmarksBar}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.bookmarksBarDesc}
                </div>
              </div>
              <ToggleSwitch
                checked={settings.showBookmarksBar}
                onChange={(v) => onUpdate('showBookmarksBar', v)}
                label={t.bookmarksBar}
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-medium text-slate-800 dark:text-slate-100">
                  {t.adBlocker}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.adBlockerDesc}
                </div>
              </div>
              <ToggleSwitch
                checked={settings.adBlockerEnabled}
                onChange={(v) => onUpdate('adBlockerEnabled', v)}
                label={t.adBlocker}
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-medium text-slate-800 dark:text-slate-100">
                  {t.memorySaver}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.memorySaverDesc}
                </div>
              </div>
              <ToggleSwitch
                checked={settings.memorySaver}
                onChange={(v) => onUpdate('memorySaver', v)}
                label={t.memorySaver}
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-medium text-slate-800 dark:text-slate-100">
                  {t.compactMode}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.compactDesc}
                </div>
              </div>
              <ToggleSwitch
                checked={settings.compactMode}
                onChange={(v) => onUpdate('compactMode', v)}
                label={t.compactMode}
              />
            </div>
          </section>
        </div>

        <div className="p-4 border-t border-slate-900/8 dark:border-white/8 space-y-2 shrink-0 bg-slate-50/70 dark:bg-[#111318]/70">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFullSettings();
            }}
            className="w-full h-9.5 rounded-lg flex items-center justify-center gap-2 text-xs font-medium text-white transition-opacity hover:opacity-92"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Settings className="w-4 h-4" />
            <span>{t.openFullSettings}</span>
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenProjectFiles();
              }}
              className="h-9 rounded-lg border border-slate-900/10 dark:border-white/10 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/6 transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>{t.buildGuide}</span>
            </button>
            <button
              type="button"
              onClick={onDownloadZip}
              className="h-9 rounded-lg border border-slate-900/10 dark:border-white/10 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/6 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.downloadBundle}</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
