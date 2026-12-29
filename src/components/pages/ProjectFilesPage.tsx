import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  FileCode,
  FolderOpen,
} from 'lucide-react';
import { ACCENT_PRESETS, SEARCH_ENGINES } from '../../data/defaults';
import { ACCENT_LABELS, UI_TEXT } from '../../data/i18n';
import type { BrowserSettings, LanguageCode } from '../../types/browser';
import { buildWindowsProjectFiles, downloadSingleFile } from '../../utils/projectGenerator';

interface ProjectFilesPageProps {
  settings: BrowserSettings;
  onDownloadZip: () => void;
}

function IsolatedTerm({ value }: { value: string }) {
  return (
    <div
      dir="ltr"
      className="mt-2 w-fit max-w-full px-3 py-1.5 rounded-lg bg-[#F2F4F8] dark:bg-[#111318] border border-slate-900/8 dark:border-white/10 font-mono text-xs text-slate-800 dark:text-slate-100 select-all"
    >
      {value}
    </div>
  );
}

const GITHUB_STEPS: Record<
  LanguageCode,
  { number: string; title: string; description: string; terms: string[] }[]
> = {
  en: [
    {
      number: '01',
      title: 'Download and unzip the package',
      description:
        'Click the download button above to save the archive, then extract all files and folders into a new folder.',
      terms: ['desktop-browser-windows-chromium.zip'],
    },
    {
      number: '02',
      title: 'Create a GitHub repository and upload',
      description:
        'Open your GitHub account, create a new repository, and upload all folders and files keeping their structure.',
      terms: ['github.com', 'New repository', 'Upload files'],
    },
    {
      number: '03',
      title: 'Run the automated Windows build',
      description:
        'Add the workflow file if skipped during upload, open the Actions tab, and run the Windows build workflow.',
      terms: ['.github/workflows/build-windows.yml', 'Actions', 'Build Windows Browser'],
    },
    {
      number: '04',
      title: 'Download your ready Windows installer',
      description:
        'Once the build turns green, scroll down to Artifacts and download the generated EXE installer.',
      terms: ['Artifacts', 'windows-desktop-browser', 'DesktopBrowser-Setup.exe'],
    },
  ],
  ar: [
    {
      number: '01',
      title: 'نزّل حزمة المشروع وفك الضغط عنها',
      description:
        'اضغط على زر التنزيل بالأعلى لحفظ الملف المضغوط على جهازك، ثم استخرج جميع الملفات داخل مجلد جديد.',
      terms: ['desktop-browser-windows-chromium.zip'],
    },
    {
      number: '02',
      title: 'أنشئ مستودعاً جديداً على موقع جيت هب',
      description:
        'افتح حسابك في الموقع التالي، ثم أنشئ مستودعاً جديداً وارفع إليه الملفات والمجلدات بنفس ترتيبها.',
      terms: ['github.com', 'New repository', 'Upload files'],
    },
    {
      number: '03',
      title: 'شغّل البناء السحابي التلقائي',
      description:
        'داخل المستودع، افتح تبويب الإجراءات، واختر سير العمل الخاص ببناء متصفح ويندوز، ثم اضغط زر التشغيل.',
      terms: ['.github/workflows/build-windows.yml', 'Actions', 'Build Windows Browser'],
    },
    {
      number: '04',
      title: 'نزّل ملف التثبيت الجاهز لويندوز',
      description:
        'انتظر دقائق قليلة حتى تنتهي العملية، ثم ادخل إلى قسم الملفات الجاهزة لتنزيل برنامج التثبيت مباشرة على جهازك.',
      terms: ['Artifacts', 'windows-desktop-browser', 'DesktopBrowser-Setup.exe'],
    },
  ],
};

export function ProjectFilesPage({ settings, onDownloadZip }: ProjectFilesPageProps) {
  const files = useMemo(() => buildWindowsProjectFiles(settings), [settings]);
  const [selectedPath, setSelectedPath] = useState(files[0].path);
  const [copiedFile, setCopiedFile] = useState(false);
  const [copiedRepo, setCopiedRepo] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const t = UI_TEXT[settings.language];
  const currentFile = files.find((f) => f.path === selectedPath) || files[0];
  const suggestedRepo = 'Desktop-Browser';

  const themeLabel =
    settings.theme === 'dark' ? t.dark : settings.theme === 'light' ? t.light : t.system;
  const accentLabel = ACCENT_LABELS[settings.language][settings.accent];
  const searchLabel = SEARCH_ENGINES[settings.searchEngine].label;
  const tabLayoutLabel = settings.tabLayout === 'vertical' ? t.vertical : t.horizontal;
  const shieldLabel = settings.adBlockerEnabled ? t.on : t.off;

  const handleCopyFile = async () => {
    try {
      await navigator.clipboard.writeText(currentFile.content);
      setCopiedFile(true);
      window.setTimeout(() => setCopiedFile(false), 1800);
    } catch {
      setCopiedFile(false);
    }
  };

  const handleCopyRepo = async () => {
    try {
      await navigator.clipboard.writeText(suggestedRepo);
      setCopiedRepo(true);
      window.setTimeout(() => setCopiedRepo(false), 1800);
    } catch {
      setCopiedRepo(false);
    }
  };

  return (
    <div className="min-h-full bg-[#F5F7FA] dark:bg-[#111318] px-5 sm:px-8 md:px-10 py-8 md:py-10">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Main Download Hero Card */}
        <section className="bg-white dark:bg-[#191C24] border border-slate-900/10 dark:border-white/10 rounded-2xl p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2 max-w-xl">
              <h1 className="text-2xl font-semibold text-slate-900 dark:text-white text-balance">
                {t.projectPageTitle}
              </h1>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t.projectPageDesc}
              </p>
            </div>

            <button
              type="button"
              onClick={onDownloadZip}
              className="h-12 px-6 rounded-xl flex items-center justify-center gap-2.5 text-sm font-medium text-white shrink-0 transition-opacity hover:opacity-92 whitespace-nowrap"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Download className="w-4.5 h-4.5" />
              <span>{t.downloadProject}</span>
            </button>
          </div>

          <div className="pt-5 border-t border-slate-900/8 dark:border-white/8 space-y-2">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.currentConfig}
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-700 dark:text-slate-200">
              <span>{t.language}: {settings.language === 'en' ? 'English' : 'العربية'}</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>{t.theme}: {themeLabel}</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>{t.accentColor}: {accentLabel}</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>{t.tabLayout}: {tabLayoutLabel}</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>{t.privacyShield}: {shieldLabel}</span>
            </div>
            <div className="pt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{t.defaultSearchEngine}:</span>
              <span dir="ltr" className="font-mono text-slate-800 dark:text-slate-100">
                {searchLabel}
              </span>
            </div>
          </div>
        </section>

        {/* Simplified 4-Step GitHub Guide */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                {settings.language === 'ar'
                  ? 'خطوات التحويل إلى برنامج ويندوز عبر جيت هب'
                  : 'GitHub Cloud Build Steps'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {settings.language === 'ar'
                  ? 'تم فصل كل اسم إنجليزي في سطر مستقل ليسهل تتبعه دون تداخل.'
                  : 'Follow these 4 steps to produce a Windows installer automatically.'}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs text-slate-500 dark:text-slate-400">{t.suggestedRepo}</span>
              <button
                type="button"
                onClick={handleCopyRepo}
                className="h-8 px-3 rounded-lg bg-white dark:bg-[#191C24] border border-slate-900/10 dark:border-white/10 flex items-center gap-1.5 text-xs text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors"
              >
                {copiedRepo ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                )}
                <span dir="ltr" className="font-mono">
                  {suggestedRepo}
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GITHUB_STEPS[settings.language].map((step) => (
              <article
                key={step.number}
                className="bg-white dark:bg-[#191C24] border border-slate-900/8 dark:border-white/8 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="text-xs font-mono tabular-nums text-slate-400">
                    {step.number}
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-900/6 dark:border-white/6">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                    {t.seeTerms}
                  </div>
                  <div className="space-y-1">
                    {step.terms.map((term) => (
                      <IsolatedTerm key={term} value={term} />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Collapsible Advanced Source Viewer */}
        <section className="bg-white dark:bg-[#191C24] border border-slate-900/8 dark:border-white/8 rounded-2xl overflow-hidden">
          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            className="w-full px-6 py-4 flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-white/4 transition-colors text-start"
          >
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                {t.advancedToggle}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t.advancedDesc}
              </div>
            </div>
            <span className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-300 shrink-0">
              {showAdvanced ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </span>
          </button>

          {showAdvanced && (
            <div className="border-t border-slate-900/8 dark:border-white/8 flex flex-col lg:flex-row min-h-[420px]">
              <aside className="w-full lg:w-68 shrink-0 border-b lg:border-b-0 lg:border-e border-slate-900/8 dark:border-white/8 p-4 overflow-y-auto">
                <div className="flex items-center gap-2 px-2 pb-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <FolderOpen className="w-4 h-4" />
                  <span>
                    {t.filesList} ({files.length})
                  </span>
                </div>

                <div className="space-y-1">
                  {files.map((file) => {
                    const active = file.path === currentFile.path;
                    return (
                      <button
                        key={file.path}
                        type="button"
                        onClick={() => {
                          setSelectedPath(file.path);
                          setCopiedFile(false);
                        }}
                        className={`w-full px-3 py-2 rounded-lg flex items-center gap-2 text-start transition-colors ${
                          active
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/6'
                        }`}
                      >
                        <FileCode className="w-3.5 h-3.5 shrink-0" />
                        <span className="font-mono text-xs truncate" dir="ltr">
                          {file.path}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </aside>

              <div className="flex-1 flex flex-col min-w-0 p-4 md:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div className="min-w-0">
                    <div
                      className="font-mono text-xs font-medium text-slate-900 dark:text-white truncate"
                      dir="ltr"
                    >
                      {currentFile.path}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyFile}
                      className="h-8 px-3 rounded-lg border border-slate-900/12 dark:border-white/12 flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors"
                    >
                      {copiedFile ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedFile ? t.copied : t.copy}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadSingleFile(currentFile)}
                      className="h-8 px-3 rounded-lg border border-slate-900/12 dark:border-white/12 flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{t.download}</span>
                    </button>
                  </div>
                </div>

                <div className="flex-1 rounded-xl bg-[#0F131A] border border-slate-900/15 dark:border-white/10 overflow-auto max-h-[380px]">
                  <pre
                    dir="ltr"
                    className="p-4 font-mono text-[12px] leading-6 text-slate-200 whitespace-pre"
                  >
                    {currentFile.content}
                  </pre>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
