import { ArrowLeft, Code2, ExternalLink, Globe, ShieldCheck } from 'lucide-react';
import { HERO_ARTICLE_IMAGE } from '../../data/defaults';

import { UI_TEXT } from '../../data/i18n';
import type { LanguageCode } from '../../types/browser';

interface BuiltInWebPageProps {
  language?: LanguageCode;
  url: string;
  darkReaderEnabled: boolean;
  onNavigate: (url: string) => void;
  onDownloadZip: () => void;
}

interface ArticleSection {
  heading: string;
  body: string;
  terms?: string[];
}

const ARTICLES: Record<
  string,
  { title: string; kicker: string; summary: string; sections: ArticleSection[] }
> = {
  'browser://guide/chromium': {
    title: 'هندسة نواة كروميوم في متصفحات ويندوز الحديثة',
    kicker: 'دليل مبسط · البنية الأساسية للمتصفح',
    summary:
      'تعتمد متصفحات سطح المكتب الحديثة على فصل العمليات بين محرك العرض وطبقة النظام الأساسية لضمان الأمان والسرعة وتقليل استهلاك الذاكرة.',
    sections: [
      {
        heading: '1. فصل عملية المتصفح عن عملية العرض',
        body: 'تدير العملية الرئيسية نوافذ ويندوز والألسنة والتنزيلات وحاجب الإعلانات على مستوى الشبكة. أما كل صفحة ويب فتعمل في بيئة معزولة لضمان عدم تأثر المتصفح بالكامل إذا توقفت إحدى الصفحات.',
        terms: ['Main Process', 'Sandbox', 'Renderer'],
      },
      {
        heading: '2. طبقة الخصوصية واعتراض الطلبات',
        body: 'يسمح المشروع باعتراض روابط الإعلانات والمتتبعات قبل تحميلها، وإرسال طلب عدم التتبع، وإجبار الترقية نحو الاتصال المشفر تلقائياً.',
        terms: ['session.defaultSession.webRequest', 'Do Not Track', 'HTTPS'],
      },
      {
        heading: '3. خامة الزجاج وأناقة ويندوز 11',
        body: 'بدلاً من الإطار التقليدي الثقيل، يعتمد المشروع على إخفاء الإطار القديم وتفعيل خامة الشفافية الناعمة لتنسجم الألسنة مع خلفية سطح المكتب والوضع الفاتح أو الداكن.',
        terms: ['frame: false', 'backgroundMaterial: "mica"'],
      },
    ],
  },
  'browser://guide/design': {
    title: 'مبادئ التصميم الهادئ لمتصفحات ويندوز',
    kicker: 'تصميم الواجهة · وضوح وبساطة',
    summary:
      'جمال المتصفح لا يأتي من ازدحام الأيقونات، بل من التباين الهادئ، وضوح المسار البصري، وسرعة الوصول للخيارات الأساسية دون تشتيت.',
    sections: [
      {
        heading: 'التسلسل البصري في الأشرطة العلوية',
        body: 'يندمج اللسان النشط بسلاسة مع شريط العنوان ليشعر المستخدم بالارتباط المباشر بين العنوان والمحتوى المعروض.',
      },
      {
        heading: 'دعم القراءة العربية الكامل',
        body: 'في الواجهة العربية ينتقل زر الرجوع لليمين وزر التقدم لليسار، كما تتوضع الألسنة العمودية وأيقونات التحكم بالنافذة بطريقة طبيعية ومريحة للعين، مع عزل الكلمات الإنجليزية في أسطر منفصلة.',
      },
    ],
  },
  'browser://guide/news': {
    title: 'النشرة التقنية — مستجدات متصفحات سطح المكتب',
    kicker: 'قراءة سريعة · تحديثات التصميم',
    summary:
      'أبرز التوجهات التي تركز عليها المتصفحات المعاصرة: الألسنة العمودية، توفير الذاكرة، وحجب التتبع المدمج دون إضافات خارجية.',
    sections: [
      {
        heading: 'صعود الألسنة العمودية على الشاشات العريضة',
        body: 'مع اتساع شاشات الحواسيب المحمولة والمكتبية، يوفر نقل الألسنة إلى شريط جانبي قابل للطي مساحة عمودية إضافية ووضوحاً أكبر لعناوين الصفحات.',
      },
      {
        heading: 'إعدادات واضحة في لوحة واحدة',
        body: 'تتيح لوحة الخيارات السريعة تعديل السمة ولون التمييز وتخطيط الألسنة فوراً دون مغادرة الصفحة المفتوحة.',
      },
    ],
  },
  'browser://guide/shortcuts': {
    title: 'اختصارات لوحة المفاتيح السريعة',
    kicker: 'إنتاجية · التحكم الكامل',
    summary: 'استخدم الاختصارات التالية للتنقل السريع داخل المتصفح كما في متصفحات ويندوز الأصلية.',
    sections: [
      { heading: 'فتح لسان جديد', body: 'يفتح علامة تبويب جديدة وينتقل إليها فوراً.', terms: ['Ctrl + T'] },
      { heading: 'إغلاق اللسان الحالي', body: 'يغلق علامة التبويب النشطة حالياً.', terms: ['Ctrl + W'] },
      { heading: 'التركيز على شريط العنوان', body: 'يحدد شريط العنوان للبحث السريع أو كتابة رابط جديد.', terms: ['Ctrl + L'] },
      { heading: 'فتح الإعدادات', body: 'يفتح لوحة الخيارات والإعدادات الكاملة.', terms: ['Ctrl + ,'] },
      { heading: 'فتح السجل', body: 'يعرض قائمة الصفحات التي تمت زيارتها مؤخراً.', terms: ['Ctrl + H'] },
      { heading: 'إضافة إلى المفضلة', body: 'يحفظ الصفحة الحالية في المفضلة أو يزيلها.', terms: ['Ctrl + D'] },
    ],
  },
};

export function BuiltInWebPage({
  language = 'en',
  url,
  darkReaderEnabled,
  onNavigate,
  onDownloadZip,
}: BuiltInWebPageProps) {
  const t = UI_TEXT[language];
  const article = ARTICLES[url];

  const readerSurface = darkReaderEnabled
    ? 'bg-[#12151B] text-slate-100'
    : 'bg-white dark:bg-[#14171F] text-slate-900 dark:text-slate-100';

  if (article) {
    return (
      <div className={`min-h-full ${readerSurface}`}>
        <article className="max-w-3xl mx-auto px-6 py-10 md:py-14 space-y-8">
          <header className="space-y-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">{article.kicker}</div>
            <h1 className="text-3xl md:text-4xl font-semibold leading-tight text-balance">
              {article.title}
            </h1>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {article.summary}
            </p>
          </header>

          <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-900/10 dark:border-white/10 bg-slate-100 dark:bg-slate-800">
            <img
              src={HERO_ARTICLE_IMAGE}
              alt={article.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-7 pt-2">
            {article.sections.map((sec) => (
              <section
                key={sec.heading}
                className="space-y-2.5 pb-6 border-b border-slate-900/8 dark:border-white/8 last:border-0"
              >
                <h2 className="text-lg font-semibold">{sec.heading}</h2>
                <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {sec.body}
                </p>
                {sec.terms && sec.terms.length > 0 && (
                  <div className="pt-1 space-y-1.5">
                    {sec.terms.map((term) => (
                      <div
                        key={term}
                        dir="ltr"
                        className="w-fit max-w-full px-3 py-1 rounded-lg bg-[#F2F4F8] dark:bg-[#1B202B] font-mono text-xs text-slate-800 dark:text-slate-100"
                      >
                        {term}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => onNavigate('browser://project')}
              className="h-10 px-5 rounded-lg text-xs font-medium text-white flex items-center gap-2"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Code2 className="w-4 h-4" />
              <span>{t.buildGuide}</span>
            </button>
            <button
              type="button"
              onClick={onDownloadZip}
              className="h-10 px-5 rounded-lg border border-slate-900/12 dark:border-white/12 text-xs font-medium hover:bg-slate-50 dark:hover:bg-white/6 transition-colors"
            >
              {t.downloadProject}
            </button>
          </div>
        </article>
      </div>
    );
  }

  const safeHref = /^https?:\/\//i.test(url) ? url : `https://${url}`;

  return (
    <div className="min-h-full bg-[#F5F7FA] dark:bg-[#111318] flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white dark:bg-[#191C24] border border-slate-900/10 dark:border-white/10 rounded-2xl p-8 space-y-5">
        <div className="flex items-start gap-3">
          <span className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
            <Globe className="w-5 h-5" />
          </span>
          <div className="min-w-0 flex-1 space-y-1">
            <h1 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.externalTitle}
            </h1>
            <div
              className="text-xs font-mono text-slate-600 dark:text-slate-300 break-all"
              dir="ltr"
            >
              {safeHref}
            </div>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.externalDesc}
        </p>

        <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>{t.externalShield}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <a
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-5 rounded-lg text-xs font-medium text-white flex items-center gap-2 transition-opacity hover:opacity-92"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <ExternalLink className="w-4 h-4" />
            <span>{t.openExternalBtn}</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('browser://newtab')}
            className="h-10 px-4 rounded-lg border border-slate-900/12 dark:border-white/12 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backHomeBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
