import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Code2,
  Columns2,
  Copy,
  Eye,
  FolderTree,
  Monitor,
  Smartphone,
} from 'lucide-react';
import {
  buildMergedAppendHtml,
  buildShortDescriptionHtml,
  DEFAULT_TIROOJH_SECTIONS,
  DISPLAY_THEMES,
  SAMPLE_BLOG_PAYLOAD,
  SAMPLE_CATEGORY_PAYLOAD,
  type ContentDomain,
  type DisplayThemeId,
} from '../../shared/tiroojhTemplate';

interface TemplateShowcaseProps {
  selectedTheme: DisplayThemeId;
  onSelectTheme: (themeId: DisplayThemeId) => void;
  onGoToStudio: () => void;
}

export const TemplateShowcase: React.FC<TemplateShowcaseProps> = ({
  selectedTheme,
  onSelectTheme,
  onGoToStudio,
}) => {
  const [sampleDomain, setSampleDomain] = useState<ContentDomain>('product_cat');
  const [viewMode, setViewMode] = useState<'single' | 'compare'>('single');
  const [inspectThemeId, setInspectThemeId] = useState<DisplayThemeId>(selectedTheme);
  const [compareLeftId, setCompareLeftId] = useState<DisplayThemeId>('editorial_magazine');
  const [compareRightId, setCompareRightId] = useState<DisplayThemeId>('minimal_swiss');
  const [deviceWidth, setDeviceWidth] = useState<'desktop' | 'mobile'>('desktop');
  const [showCode, setShowCode] = useState(false);
  const [showShortBox, setShowShortBox] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);

  const samplePayload =
    sampleDomain === 'product_cat' ? SAMPLE_CATEGORY_PAYLOAD : SAMPLE_BLOG_PAYLOAD;
  const sampleTitle =
    sampleDomain === 'product_cat'
      ? 'کرم ضد آفتاب پوست چرب'
      : 'روتین پوست چرب و مستعد جوش';

  const inspectedMeta = useMemo(
    () => DISPLAY_THEMES.find((t) => t.id === inspectThemeId) || DISPLAY_THEMES[0],
    [inspectThemeId]
  );

  const singleRender = useMemo(() => {
    const main = buildMergedAppendHtml(samplePayload, {
      domain: sampleDomain,
      paragraphCount: 3,
      storeName: 'فروشگاه لوازم آرایشی تیروژ',
      brandNiche: 'عرضه محصولات تخصصی مراقبت پوست، مو و آرایشی اورجینال',
      sections: DEFAULT_TIROOJH_SECTIONS,
      primaryKeyword: sampleTitle,
      displayTheme: inspectThemeId,
    });
    const shortHtml = buildShortDescriptionHtml(samplePayload, sampleDomain, inspectThemeId);
    return { ...main, shortHtml };
  }, [samplePayload, sampleDomain, sampleTitle, inspectThemeId]);

  const compareLeftRender = useMemo(() => {
    return buildMergedAppendHtml(samplePayload, {
      domain: sampleDomain,
      paragraphCount: 3,
      storeName: 'فروشگاه لوازم آرایشی تیروژ',
      brandNiche: 'عرضه محصولات تخصصی مراقبت پوست، مو و آرایشی اورجینال',
      sections: DEFAULT_TIROOJH_SECTIONS,
      primaryKeyword: sampleTitle,
      displayTheme: compareLeftId,
    });
  }, [samplePayload, sampleDomain, sampleTitle, compareLeftId]);

  const compareRightRender = useMemo(() => {
    return buildMergedAppendHtml(samplePayload, {
      domain: sampleDomain,
      paragraphCount: 3,
      storeName: 'فروشگاه لوازم آرایشی تیروژ',
      brandNiche: 'عرضه محصولات تخصصی مراقبت پوست، مو و آرایشی اورجینال',
      sections: DEFAULT_TIROOJH_SECTIONS,
      primaryKeyword: sampleTitle,
      displayTheme: compareRightId,
    });
  }, [samplePayload, sampleDomain, sampleTitle, compareRightId]);

  const handleActivateTheme = (id: DisplayThemeId) => {
    onSelectTheme(id);
    setInspectThemeId(id);
  };

  const handleCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(singleRender.html);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const activeThemeName =
    DISPLAY_THEMES.find((t) => t.id === selectedTheme)?.name || DISPLAY_THEMES[0].name;

  return (
    <div className="space-y-6">
      {/* Control Strip: Sample Domain + View Mode + Active Theme Summary */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setSampleDomain('product_cat')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                sampleDomain === 'product_cat'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FolderTree className="w-3.5 h-3.5 text-rose-700" />
              <span>نمونه دسته‌بندی محصول ووکامرس</span>
            </button>
            <button
              type="button"
              onClick={() => setSampleDomain('blog_post')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                sampleDomain === 'blog_post'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-rose-700" />
              <span>نمونه مقاله وبلاگ وردپرس</span>
            </button>
          </div>

          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                viewMode === 'single'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>پیش‌نمایش تمام‌عرض</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('compare')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                viewMode === 'compare'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              <span>مقایسه دو قالب کنار هم</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="text-slate-500">
            قالب فعال در استودیو:{' '}
            <strong className="text-slate-900 font-semibold">{activeThemeName}</strong>
          </span>
          <button
            type="button"
            onClick={onGoToStudio}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-rose-700 hover:bg-rose-800 rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>اجرا در استودیو</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4 Theme Cards Selector Grid */}
      {viewMode === 'single' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {DISPLAY_THEMES.map((theme, index) => {
            const isInspecting = inspectThemeId === theme.id;
            const isActive = selectedTheme === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => setInspectThemeId(theme.id)}
                className={`text-right p-4 rounded-xl border transition-all flex flex-col justify-between gap-3 ${
                  isInspecting
                    ? 'bg-white border-slate-900 ring-1 ring-slate-900'
                    : 'bg-white border-slate-200 hover:border-slate-400'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3.5 h-3.5 rounded-sm border border-black/10 shrink-0"
                        style={{ backgroundColor: theme.accentHex }}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-sm border border-black/10 shrink-0"
                        style={{ backgroundColor: theme.surfaceHex }}
                      />
                      <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                        0{index + 1}
                      </span>
                    </div>
                    {isActive && (
                      <span className="text-[11px] font-semibold text-emerald-700 inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>فعال</span>
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-bold text-slate-900">{theme.name}</div>
                  <p className="text-xs text-slate-600 leading-5">{theme.tagline}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                  <span className={isInspecting ? 'text-rose-700 font-semibold' : 'text-slate-500'}>
                    {isInspecting ? 'در حال پیش‌نمایش' : 'مشاهده ساختار'}
                  </span>
                  {theme.id === 'classic_tiroojh' && (
                    <span className="text-slate-400">مرجع قبلی</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* SINGLE FULL-WIDTH INTERACTIVE PREVIEW */}
      {viewMode === 'single' ? (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {/* Theme Architectural Spec Header */}
          <div className="p-5 border-b border-slate-200 bg-slate-50/70 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="space-y-1.5 max-w-3xl">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: inspectedMeta.accentHex }}
                  />
                  <h2 className="text-base font-bold text-slate-900">{inspectedMeta.name}</h2>
                  {selectedTheme === inspectedMeta.id && (
                    <span className="text-xs font-semibold text-emerald-700">
                      · انتخاب فعلی شما
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 leading-6">{inspectedMeta.summary}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div className="inline-flex items-center p-0.5 bg-white border border-slate-200 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setDeviceWidth('desktop')}
                    className={`px-2.5 py-1.5 text-xs rounded-md inline-flex items-center gap-1 ${
                      deviceWidth === 'desktop'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title="نمای دسکتاپ"
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    <span>دسکتاپ</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeviceWidth('mobile')}
                    className={`px-2.5 py-1.5 text-xs rounded-md inline-flex items-center gap-1 ${
                      deviceWidth === 'mobile'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title="نمای موبایل"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>موبایل</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowCode((v) => !v)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                    showCode
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{showCode ? 'بازگشت به پیش‌نمایش' : 'مشاهده کد HTML'}</span>
                </button>

                {selectedTheme === inspectedMeta.id ? (
                  <button
                    type="button"
                    onClick={onGoToStudio}
                    className="px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>قالب فعال است · رفتن به استودیو</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleActivateTheme(inspectedMeta.id)}
                    className="px-4 py-2 text-xs font-semibold text-white bg-rose-700 hover:bg-rose-800 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>انتخاب و فعال‌سازی این قالب</span>
                  </button>
                )}
              </div>
            </div>

            {/* Key visual & structural distinctions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1 text-xs text-slate-700">
              {inspectedMeta.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-lg px-3 py-2 leading-5 flex items-start gap-2"
                >
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums mt-0.5">
                    {idx + 1}.
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Preview Body or Raw HTML */}
          {showCode ? (
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-600">
                  خروجی HTML استاندارد وردپرس (سازگار با wp_kses، بدون نیاز به فایل CSS خارجی و بدون نیم‌فاصله)
                </span>
                <button
                  type="button"
                  onClick={handleCopyHtml}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg inline-flex items-center gap-1.5"
                >
                  {copiedCode ? (
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedCode ? 'کپی شد' : 'کپی کد نمونه'}</span>
                </button>
              </div>
              <pre
                dir="ltr"
                className="p-4 text-[12px] leading-6 font-mono text-slate-100 bg-slate-950 rounded-lg overflow-x-auto whitespace-pre-wrap break-words text-left max-h-[680px]"
              >
                {singleRender.html}
              </pre>
            </div>
          ) : (
            <div className="p-5 sm:p-8 bg-slate-100/70">
              <div
                className={`mx-auto bg-white border border-slate-200 rounded-xl shadow-sm transition-all ${
                  deviceWidth === 'mobile' ? 'max-w-[390px] p-4' : 'max-w-[920px] p-6 sm:p-8'
                }`}
              >
                {/* Simulated Storefront / Blog Page Header */}
                <div className="pb-4 mb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] text-slate-500">
                      {sampleDomain === 'product_cat'
                        ? 'فروشگاه / مراقبت از پوست / ' + sampleTitle
                        : 'وبلاگ تخصصی پوست و مو / راهنمای روتین روزانه'}
                    </div>
                    <h1 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
                      {sampleTitle}
                    </h1>
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer shrink-0">
                    <input
                      type="checkbox"
                      checked={showShortBox}
                      onChange={(e) => setShowShortBox(e.target.checked)}
                    />
                    <span>نمایش باکس خلاصه بالای صفحه</span>
                  </label>
                </div>

                {/* Short Description / Excerpt Box Preview */}
                {showShortBox && singleRender.shortHtml && (
                  <div className="mb-6">
                    <div className="text-[11px] font-medium text-slate-400 mb-2">
                      {sampleDomain === 'product_cat'
                        ? 'باکس خلاصه بالای لیست محصولات (Short Category Box)'
                        : 'باکس چکیده بالای مقاله (Excerpt Summary)'}
                    </div>
                    <div
                      dir="rtl"
                      dangerouslySetInnerHTML={{ __html: singleRender.shortHtml }}
                    />
                  </div>
                )}

                {/* Full Rendered Theme Preview */}
                <div
                  dir="rtl"
                  className="text-sm text-slate-900"
                  dangerouslySetInnerHTML={{ __html: singleRender.html }}
                />
              </div>
            </div>
          )}
        </section>
      ) : (
        /* SIDE-BY-SIDE 2-THEME COMPARISON VIEW */
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {[
            {
              side: 'right' as const,
              themeId: compareLeftId,
              setThemeId: setCompareLeftId,
              html: compareLeftRender.html,
            },
            {
              side: 'left' as const,
              themeId: compareRightId,
              setThemeId: setCompareRightId,
              html: compareRightRender.html,
            },
          ].map((col) => {
            const meta = DISPLAY_THEMES.find((t) => t.id === col.themeId) || DISPLAY_THEMES[0];
            const isActive = selectedTheme === col.themeId;
            return (
              <div
                key={col.side}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: meta.accentHex }}
                    />
                    <select
                      value={col.themeId}
                      onChange={(e) => col.setThemeId(e.target.value as DisplayThemeId)}
                      className="px-2.5 py-1.5 text-xs font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg"
                    >
                      {DISPLAY_THEMES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {isActive ? (
                    <span className="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span>قالب فعال</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleActivateTheme(col.themeId)}
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-rose-700 hover:bg-rose-800 rounded-lg whitespace-nowrap shrink-0"
                    >
                      انتخاب این قالب
                    </button>
                  )}
                </div>

                <div className="p-4 sm:p-5 overflow-y-auto max-h-[820px]">
                  <div
                    dir="rtl"
                    className="text-sm text-slate-900"
                    dangerouslySetInnerHTML={{ __html: col.html }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
