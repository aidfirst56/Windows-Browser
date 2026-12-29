import { useState } from 'react';
import {
  Cpu,
  Download,
  Info,
  Palette,
  RotateCcw,
  Search,
  Shield,
  Trash2,
} from 'lucide-react';
import { ACCENT_PRESETS, SEARCH_ENGINES, WALLPAPER_ASSETS } from '../../data/defaults';
import { ACCENT_LABELS, UI_TEXT, WALLPAPER_LABELS } from '../../data/i18n';
import type {
  AccentKey,
  BrowserSettings,
  LanguageCode,
  PrivacyLevel,
  SearchEngineKey,
  SettingsSectionId,
  StartupBehavior,
  ThemeMode,
  WallpaperId,
} from '../../types/browser';
import { ToggleSwitch } from '../ui/ToggleSwitch';

interface SettingsPageProps {
  settings: BrowserSettings;
  historyCount: number;
  bookmarkCount: number;
  downloadCount: number;
  onUpdate: <K extends keyof BrowserSettings>(key: K, value: BrowserSettings[K]) => void;
  onClearHistory: () => void;
  onResetDefaults: () => void;
  onOpenProjectFiles: () => void;
  onDownloadZip: () => void;
}

const NAV_ITEMS: { id: SettingsSectionId; label: string; icon: typeof Palette; keywords: string }[] = [
  { id: 'appearance', label: 'المظهر والتخصيص', icon: Palette, keywords: 'سمة فاتح داكن لون خلفية ألسنة خط تكبير mica' },
  { id: 'privacy', label: 'الخصوصية والأمان', icon: Shield, keywords: 'حجب إعلانات تتبع كوكيز https سجل مسح' },
  { id: 'search', label: 'البحث وعند البدء', icon: Search, keywords: 'محرك google bing duckduckgo brave بداية رئيسية' },
  { id: 'performance', label: 'الأداء ونواة كروميوم', icon: Cpu, keywords: 'ذاكرة gpu عتاد تمرير تسريع ram' },
  { id: 'downloads', label: 'التنزيلات والملفات', icon: Download, keywords: 'مجلد حفظ سؤال مسار' },
  { id: 'about', label: 'حول المشروع', icon: Info, keywords: 'نسخة ويندوز كروميوم electron تحميل' },
];

export function SettingsPage({
  settings,
  historyCount,
  bookmarkCount,
  downloadCount,
  onUpdate,
  onClearHistory,
  onResetDefaults,
  onOpenProjectFiles,
  onDownloadZip,
}: SettingsPageProps) {
  const [section, setSection] = useState<SettingsSectionId>('appearance');
  const [query, setQuery] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const t = UI_TEXT[settings.language];
  const localizedNav = NAV_ITEMS.map((item) => ({
    ...item,
    label:
      item.id === 'appearance'
        ? t.navAppearance
        : item.id === 'privacy'
        ? t.navPrivacy
        : item.id === 'search'
        ? t.navSearch
        : item.id === 'performance'
        ? t.navPerf
        : item.id === 'downloads'
        ? t.navDownloads
        : t.navAbout,
  }));

  const visibleNav = localizedNav.filter(
    (item) =>
      !query.trim() ||
      item.label.toLowerCase().includes(query.trim().toLowerCase()) ||
      item.keywords.toLowerCase().includes(query.trim().toLowerCase())
  );

  const activeSection = visibleNav.some((n) => n.id === section)
    ? section
    : visibleNav[0]?.id || 'appearance';

  return (
    <div className="min-h-full bg-[#F5F7FA] dark:bg-[#111318] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 shrink-0 border-b lg:border-b-0 lg:border-e border-slate-900/8 dark:border-white/8 bg-white dark:bg-[#161921] p-5 flex flex-col gap-5">
        <div>
          <h1 className="text-lg font-semibold text-slate-900 dark:text-white">
            {t.settingsTitle}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {t.settingsSub}
          </p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchSettings}
            className="w-full h-9 ps-9 pe-3 rounded-lg bg-[#F2F4F8] dark:bg-[#111318] border border-transparent focus:border-[var(--accent)] text-xs text-slate-900 dark:text-white placeholder:text-slate-500 outline-none"
          />
        </div>

        <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`flex items-center gap-2.5 px-3 h-10 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 text-start ${
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/6 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:block mt-auto pt-4 border-t border-slate-900/8 dark:border-white/8">
          <button
            type="button"
            onClick={onResetDefaults}
            className="w-full h-9 rounded-lg flex items-center justify-center gap-2 text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/6 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.resetDefaults}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-4xl">
        {activeSection === 'appearance' && (
          <div className="space-y-8">
            <header>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                {t.appearanceTitle}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {t.appearanceDesc}
              </p>
            </header>

            <section className="space-y-3 pb-8 border-b border-slate-900/8 dark:border-white/8">
              <h3 className="text-sm font-medium text-slate-900 dark:text-white">{t.language}</h3>
              <div className="grid grid-cols-2 gap-3 max-w-sm">
                {(
                  [
                    { id: 'en', title: 'English', desc: 'Default (LTR)' },
                    { id: 'ar', title: 'العربية', desc: 'دعم كامل (RTL)' },
                  ] as { id: LanguageCode; title: string; desc: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onUpdate('language', item.id)}
                    className={`p-3.5 rounded-xl border text-start bg-white dark:bg-[#191C24] transition-colors ${
                      settings.language === item.id
                        ? 'border-[var(--accent)] ring-2 ring-[var(--accent-soft)]'
                        : 'border-slate-900/8 dark:border-white/8 hover:border-slate-900/20 dark:hover:border-white/20'
                    }`}
                  >
                    <div className="text-sm font-medium text-slate-900 dark:text-white">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {item.desc}
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="space-y-4 pb-8 border-b border-slate-900/8 dark:border-white/8">
              <div>
                <h3 className="text-sm font-medium text-slate-900 dark:text-white">{t.browserNameLabel}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.browserNameDesc}
                </p>
              </div>
              <input
                type="text"
                value={settings.browserName}
                onChange={(e) => onUpdate('browserName', e.target.value)}
                className="w-full max-w-sm h-10 px-3.5 rounded-lg bg-white dark:bg-[#191C24] border border-slate-900/12 dark:border-white/12 text-sm text-slate-900 dark:text-white outline-none focus:border-[var(--accent)]"
              />
            </section>

            <section className="space-y-4 pb-8 border-b border-slate-900/8 dark:border-white/8">
              <h3 className="text-sm font-medium text-slate-900 dark:text-white">{t.theme}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    {
                      id: 'light',
                      title: settings.language === 'en' ? 'Light Theme' : 'السمة الفاتحة',
                      desc:
                        settings.language === 'en'
                          ? 'Bright, crisp interface for daytime work'
                          : 'واجهة مشرقة وواضحة للعمل النهاري',
                    },
                    {
                      id: 'dark',
                      title: settings.language === 'en' ? 'Dark Theme' : 'السمة الداكنة',
                      desc:
                        settings.language === 'en'
                          ? 'Comfortable contrast in low-light rooms'
                          : 'تباين مريح للعين في الإضاءة الهادئة',
                    },
                    {
                      id: 'system',
                      title: settings.language === 'en' ? 'Follow System' : 'تتبع النظام',
                      desc:
                        settings.language === 'en'
                          ? 'Sync automatically with Windows theme'
                          : 'تزامن تلقائي مع تفضيل ويندوز',
                    },
                  ] as { id: ThemeMode; title: string; desc: string }[]
                ).map((item) => {
                  const active = settings.theme === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onUpdate('theme', item.id)}
                      className={`p-4 rounded-xl border text-start transition-colors ${
                        active
                          ? 'bg-white dark:bg-[#191C24] border-[var(--accent)] ring-2 ring-[var(--accent-soft)]'
                          : 'bg-white dark:bg-[#191C24] border-slate-900/8 dark:border-white/8 hover:border-slate-900/20 dark:hover:border-white/20'
                      }`}
                    >
                      <div className="text-sm font-medium text-slate-900 dark:text-white">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {item.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="space-y-4 pb-8 border-b border-slate-900/8 dark:border-white/8">
              <h3 className="text-sm font-medium text-slate-900 dark:text-white">{t.accentColor}</h3>
              <div className="flex flex-wrap gap-2.5">
                {(Object.keys(ACCENT_PRESETS) as AccentKey[]).map((key) => {
                  const preset = ACCENT_PRESETS[key];
                  const active = settings.accent === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => onUpdate('accent', key)}
                      className={`h-10 px-3.5 rounded-lg border flex items-center gap-2 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-white dark:bg-[#191C24] border-[var(--accent)] text-slate-900 dark:text-white'
                          : 'bg-white dark:bg-[#191C24] border-slate-900/10 dark:border-white/10 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0"
                        style={{ backgroundColor: preset.light }}
                      />
                      <span>{ACCENT_LABELS[settings.language][key]}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="space-y-5 pb-8 border-b border-slate-900/8 dark:border-white/8">
              <h3 className="text-sm font-medium text-slate-900 dark:text-white">{t.tabLayout}</h3>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm text-slate-800 dark:text-slate-100">
                    {settings.language === 'en' ? 'Tab Bar Orientation' : 'اتجاه شريط الألسنة'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {settings.language === 'en'
                      ? 'Switch between classic top strip and collapsible vertical sidebar'
                      : 'التبديل بين الشريط العلوي الكلاسيكي والقائمة الجانبية القابلة للطي'}
                  </div>
                </div>
                <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-white/8 rounded-lg shrink-0">
                  <button
                    type="button"
                    onClick={() => onUpdate('tabLayout', 'horizontal')}
                    className={`px-3.5 h-8 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                      settings.tabLayout === 'horizontal'
                        ? 'bg-white dark:bg-[#232836] text-slate-900 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {t.horizontal}
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdate('tabLayout', 'vertical')}
                    className={`px-3.5 h-8 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                      settings.tabLayout === 'vertical'
                        ? 'bg-white dark:bg-[#232836] text-slate-900 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {t.vertical}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm text-slate-800 dark:text-slate-100">{t.bookmarksBar}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t.bookmarksBarDesc}</div>
                </div>
                <ToggleSwitch
                  checked={settings.showBookmarksBar}
                  onChange={(v) => onUpdate('showBookmarksBar', v)}
                  label={t.bookmarksBar}
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm text-slate-800 dark:text-slate-100">{t.homeButton}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t.homeButtonDesc}</div>
                </div>
                <ToggleSwitch
                  checked={settings.showHomeButton}
                  onChange={(v) => onUpdate('showHomeButton', v)}
                  label={t.homeButton}
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm text-slate-800 dark:text-slate-100">{t.micaLabel}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t.micaDesc}</div>
                </div>
                <div className="flex items-center gap-3 w-44">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={settings.micaBlur}
                    onChange={(e) => onUpdate('micaBlur', Number(e.target.value))}
                    className="flex-1 accent-[var(--accent)]"
                  />
                  <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300 w-9 text-end">
                    {settings.micaBlur}%
                  </span>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-sm font-medium text-slate-900 dark:text-white">
                {t.wallpaperTitle}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {(Object.keys(WALLPAPER_ASSETS) as WallpaperId[]).map((id) => {
                  const wp = WALLPAPER_ASSETS[id];
                  const active = settings.wallpaper === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onUpdate('wallpaper', id)}
                      className={`relative h-24 rounded-xl overflow-hidden border transition-colors ${
                        active
                          ? 'border-[var(--accent)] ring-2 ring-[var(--accent-soft)]'
                          : 'border-slate-900/10 dark:border-white/10'
                      }`}
                    >
                      {wp.src ? (
                        <img
                          src={wp.src}
                          alt={WALLPAPER_LABELS[settings.language][id]}
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      ) : (
                        <div className={`absolute inset-0 bg-gradient-to-br ${wp.previewClass}`} />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                      <span className="absolute bottom-2 start-2.5 text-xs font-medium text-white">
                        {WALLPAPER_LABELS[settings.language][id]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {activeSection === 'privacy' && (
          <div className="space-y-8">
            <header>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                {t.privacyTitle}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {t.privacyDesc}
              </p>
            </header>

            <section className="space-y-3 pb-8 border-b border-slate-900/8 dark:border-white/8">
              <h3 className="text-sm font-medium text-slate-900 dark:text-white">{t.protectionLevel}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    {
                      id: 'standard',
                      title: t.standard,
                      desc:
                        settings.language === 'en'
                          ? 'Balanced privacy and site compatibility'
                          : 'توازن مريح بين الخصوصية وتوافق المواقع',
                    },
                    {
                      id: 'strict',
                      title: t.strict,
                      desc:
                        settings.language === 'en'
                          ? 'Maximum blocking of trackers and cookies'
                          : 'حجب أقصى للمتتبعات وملفات الارتباط',
                    },
                    {
                      id: 'custom',
                      title: t.custom,
                      desc:
                        settings.language === 'en'
                          ? 'Tune each protection toggle manually'
                          : 'ضبط كل خيار حماية على حدة',
                    },
                  ] as { id: PrivacyLevel; title: string; desc: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onUpdate('privacyLevel', item.id)}
                    className={`p-4 rounded-xl border text-start bg-white dark:bg-[#191C24] transition-colors ${
                      settings.privacyLevel === item.id
                        ? 'border-[var(--accent)] ring-2 ring-[var(--accent-soft)]'
                        : 'border-slate-900/8 dark:border-white/8'
                    }`}
                  >
                    <div className="text-sm font-medium text-slate-900 dark:text-white">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.desc}</div>
                  </button>
                ))}
              </div>
            </section>

            <section className="space-y-5 pb-8 border-b border-slate-900/8 dark:border-white/8">
              {[
                {
                  key: 'adBlockerEnabled' as const,
                  title: t.adBlocker,
                  desc: t.adBlockerDesc,
                },
                {
                  key: 'blockThirdPartyCookies' as const,
                  title:
                    settings.language === 'en'
                      ? 'Block Third-Party Cookies'
                      : 'حظر ملفات تعريف الارتباط للطرف الثالث',
                  desc:
                    settings.language === 'en'
                      ? 'Prevent cross-site tracking across websites'
                      : 'يمنع تتبع نشاط التصفح عبر المواقع المختلفة',
                },
                {
                  key: 'httpsOnly' as const,
                  title: t.secureConnection,
                  desc:
                    settings.language === 'en'
                      ? 'Automatically upgrade connections to HTTPS when available'
                      : 'الترقية التلقائية للاتصالات المشفرة متى توفرت',
                },
                {
                  key: 'doNotTrack' as const,
                  title:
                    settings.language === 'en'
                      ? 'Send Do Not Track Request'
                      : 'إرسال طلب عدم التتبع',
                  desc:
                    settings.language === 'en'
                      ? 'Send the DNT header asking websites not to track you'
                      : 'يطلب من المواقع احترام خصوصيتك وعدم تتبع تصفحك',
                },
              ].map((opt) => (
                <div key={opt.key} className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm text-slate-800 dark:text-slate-100">{opt.title}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{opt.desc}</div>
                  </div>
                  <ToggleSwitch
                    checked={settings[opt.key]}
                    onChange={(v) => onUpdate(opt.key, v)}
                    label={opt.title}
                  />
                </div>
              ))}
            </section>

            <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#191C24] border border-slate-900/8 dark:border-white/8 rounded-xl p-5">
              <div>
                <div className="text-sm font-medium text-slate-900 dark:text-white">
                  {t.clearDataTitle}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                  {settings.language === 'en'
                    ? `${historyCount} history · ${bookmarkCount} bookmarks · ${downloadCount} downloads`
                    : `${historyCount} عنصر في السجل · ${bookmarkCount} مفضلة محفوظة · ${downloadCount} تنزيل`}
                </div>
              </div>
              {confirmClear ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClearHistory();
                      setConfirmClear(false);
                    }}
                    className="h-9 px-4 rounded-lg bg-red-600 text-white text-xs font-medium hover:bg-red-700 transition-colors"
                  >
                    {t.confirmClear}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="h-9 px-3 rounded-lg border border-slate-900/10 dark:border-white/10 text-xs text-slate-700 dark:text-slate-200"
                  >
                    {t.cancel}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="h-9 px-4 rounded-lg border border-red-600/30 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 text-xs font-medium flex items-center gap-2 transition-colors shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.clearHistoryBtn}</span>
                </button>
              )}
            </section>
          </div>
        )}

        {activeSection === 'search' && (
          <div className="space-y-8">
            <header>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                {t.searchTitle}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {t.searchDesc}
              </p>
            </header>

            <section className="space-y-3 pb-8 border-b border-slate-900/8 dark:border-white/8">
              <h3 className="text-sm font-medium text-slate-900 dark:text-white">{t.defaultSearchEngine}</h3>
              <div className="divide-y divide-slate-900/8 dark:divide-white/8 bg-white dark:bg-[#191C24] border border-slate-900/8 dark:border-white/8 rounded-xl overflow-hidden">
                {(Object.keys(SEARCH_ENGINES) as SearchEngineKey[]).map((key) => {
                  const eng = SEARCH_ENGINES[key];
                  const active = settings.searchEngine === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => onUpdate('searchEngine', key)}
                      className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-white/4 transition-colors text-start"
                    >
                      <div>
                        <div className="text-sm font-medium text-slate-900 dark:text-white">
                          {eng.label}
                        </div>
                        <div className="text-xs font-mono text-slate-500 dark:text-slate-400" dir="ltr">
                          {eng.domain}
                        </div>
                      </div>
                      <span
                        className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${
                          active
                            ? 'border-[var(--accent)]'
                            : 'border-slate-300 dark:border-slate-600'
                        }`}
                      >
                        {active && (
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: 'var(--accent)' }}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-sm font-medium text-slate-900 dark:text-white">{t.onStartup}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    { id: 'newtab', title: t.startupNewTab, desc: t.startupNewTabDesc },
                    { id: 'restore', title: t.startupRestore, desc: t.startupRestoreDesc },
                    { id: 'home', title: t.startupHome, desc: t.startupHomeDesc },
                  ] as { id: StartupBehavior; title: string; desc: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdate('startupBehavior', opt.id)}
                    className={`p-4 rounded-xl border text-start bg-white dark:bg-[#191C24] transition-colors ${
                      settings.startupBehavior === opt.id
                        ? 'border-[var(--accent)] ring-2 ring-[var(--accent-soft)]'
                        : 'border-slate-900/8 dark:border-white/8'
                    }`}
                  >
                    <div className="text-sm font-medium text-slate-900 dark:text-white">
                      {opt.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeSection === 'performance' && (
          <div className="space-y-8">
            <header>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                {t.perfTitle}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {t.perfDesc}
              </p>
            </header>

            <section className="space-y-5 bg-white dark:bg-[#191C24] border border-slate-900/8 dark:border-white/8 rounded-xl p-6">
              {[
                { key: 'memorySaver' as const, title: t.memorySaver, desc: t.memorySaverDesc },
                { key: 'hardwareAcceleration' as const, title: t.hwAccel, desc: t.hwAccelDesc },
                { key: 'smoothScrolling' as const, title: t.smoothScroll, desc: t.smoothScrollDesc },
                { key: 'preloadPages' as const, title: t.preloadPages, desc: t.preloadPagesDesc },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-medium text-slate-900 dark:text-white">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {item.desc}
                    </div>
                  </div>
                  <ToggleSwitch
                    checked={settings[item.key]}
                    onChange={(v) => onUpdate(item.key, v)}
                    label={item.title}
                  />
                </div>
              ))}
            </section>
          </div>
        )}

        {activeSection === 'downloads' && (
          <div className="space-y-8">
            <header>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                {t.downloadsTitle}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {t.downloadsDesc}
              </p>
            </header>

            <section className="space-y-5 bg-white dark:bg-[#191C24] border border-slate-900/8 dark:border-white/8 rounded-xl p-6">
              <div>
                <label className="text-sm font-medium text-slate-900 dark:text-white block mb-2">
                  {t.downloadPathLabel}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={settings.downloadPath}
                  onChange={(e) => onUpdate('downloadPath', e.target.value)}
                  className="w-full h-10 px-3.5 rounded-lg bg-[#F2F4F8] dark:bg-[#111318] border border-slate-900/10 dark:border-white/10 font-mono text-xs text-slate-800 dark:text-slate-100 outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-900/8 dark:border-white/8">
                <div>
                  <div className="text-sm font-medium text-slate-900 dark:text-white">
                    {t.askSaveLabel}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t.askSaveDesc}
                  </div>
                </div>
                <ToggleSwitch
                  checked={settings.askWhereToSave}
                  onChange={(v) => onUpdate('askWhereToSave', v)}
                  label={t.askSaveLabel}
                />
              </div>
            </section>
          </div>
        )}

        {activeSection === 'about' && (
          <div className="space-y-6">
            <header>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                {t.aboutTitle}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {t.aboutDesc}
              </p>
            </header>

            <div className="bg-white dark:bg-[#191C24] border border-slate-900/8 dark:border-white/8 rounded-xl p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t.targetOs}</div>
                  <div dir="ltr" className="font-mono text-xs font-medium text-slate-900 dark:text-white mt-1 w-fit">
                    Windows 10 / 11
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t.browserEngine}</div>
                  <div dir="ltr" className="font-mono text-xs font-medium text-slate-900 dark:text-white mt-1 w-fit">
                    Chromium / Electron
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t.buildMethod}</div>
                  <div className="font-medium text-slate-900 dark:text-white mt-1">
                    {t.buildMethodVal}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t.langSupport}</div>
                  <div className="font-medium text-slate-900 dark:text-white mt-1">
                    {t.langSupportVal}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-4 border-t border-slate-900/8 dark:border-white/8">
                <button
                  type="button"
                  onClick={onDownloadZip}
                  className="h-10 px-5 rounded-lg text-xs font-medium text-white transition-opacity hover:opacity-92"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  {t.downloadProject}
                </button>
                <button
                  type="button"
                  onClick={onOpenProjectFiles}
                  className="h-10 px-5 rounded-lg text-xs font-medium border border-slate-900/12 dark:border-white/12 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors"
                >
                  {t.openBuildGuide}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
