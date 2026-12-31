import React, { useState } from 'react';
import { Check, Copy, Download, ExternalLink, ShieldCheck } from 'lucide-react';
import type { SyncConfigState } from '../types';

interface InstallGuideProps {
  apiEndpoint: string;
  syncConfig: SyncConfigState | null;
}

export const InstallGuide: React.FC<InstallGuideProps> = ({ apiEndpoint, syncConfig }) => {
  const [copiedKey, setCopiedKey] = useState(false);

  const handleCopyKey = async () => {
    if (!syncConfig?.unifiedKey) return;
    try {
      await navigator.clipboard.writeText(syncConfig.unifiedKey);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              نصب افزونه سئو دسته‌بندی ووکامرس و وبلاگ روی وردپرس
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              فایل ZIP به‌صورت خودکار با کلید اتصال واحد فعلی شما جفت (Pre-paired) شده است و آماده نصب مستقیم است.
            </p>
          </div>
          <a
            href="/api/plugin/download"
            download="seo-cat-blog-studio.zip"
            className="px-4 py-2.5 text-xs font-medium text-white bg-rose-700 hover:bg-rose-800 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Download className="w-4 h-4" />
            <span>دانلود بسته نصبی افزونه (.zip)</span>
          </a>
        </div>

        <ol className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <li className="space-y-2">
            <div className="text-xs font-semibold text-rose-700">01. دانلود و آپلود در وردپرس</div>
            <h3 className="text-sm font-bold text-slate-900">نصب از پیشخوان وردپرس</h3>
            <p className="text-xs text-slate-600 leading-6">
              در پیشخوان وردپرس به مسیر <strong>افزونه‌ها ← افزودن افزونه ← بارگذاری افزونه</strong> بروید، فایل{' '}
              <code className="font-mono text-slate-900">seo-cat-blog-studio.zip</code> را انتخاب، نصب و فعال کنید.
            </p>
          </li>

          <li className="space-y-2">
            <div className="text-xs font-semibold text-rose-700">02. بررسی کلید اتصال واحد</div>
            <h3 className="text-sm font-bold text-slate-900">تطابق خودکار کلید API</h3>
            <p className="text-xs text-slate-600 leading-6">
              پس از فعال‌سازی، منوی <strong>سئو دسته و وبلاگ</strong> در پیشخوان ظاهر می‌شود. کلید اتصال واحد از پیش درون بسته قرار داده شده است؛ همچنین می‌توانید هر زمان کلید را در هر دو سمت یکسان تنظیم کنید.
            </p>
          </li>

          <li className="space-y-2">
            <div className="text-xs font-semibold text-rose-700">03. اتصال و شروع آپدیت یا نگارش</div>
            <h3 className="text-sm font-bold text-slate-900">اتصال مستقیم به دسته‌بندی و وبلاگ</h3>
            <p className="text-xs text-slate-600 leading-6">
              در نوار بالای همین استودیو، آدرس سایت مقصد را وارد کرده و روی <strong>اتصال و همگام‌سازی</strong> بزنید. بلافاصله لیست تمام دسته‌بندی‌های ووکامرس و مقالات وبلاگ شما برای بروزرسانی یا ساخت جدید آماده خواهد بود.
            </p>
          </li>
        </ol>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <ShieldCheck className="w-4 h-4 text-rose-700" />
            <span>اطلاعات کلید واحد و مسیرهای REST API افزونه</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <div className="text-slate-500 mb-1">کلید اتصال واحد فعلی (X-SCACB-Sync-Key):</div>
              <div className="flex items-center gap-2">
                <code
                  dir="ltr"
                  className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono text-slate-900 text-left overflow-x-auto"
                >
                  {syncConfig?.unifiedKey || '...'}
                </code>
                <button
                  type="button"
                  onClick={handleCopyKey}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey ? 'کپی شد' : 'کپی'}</span>
                </button>
              </div>
            </div>

            <div>
              <div className="text-slate-500 mb-1">نقطه اتصال سرور تولید محتوا (API Endpoint):</div>
              <code
                dir="ltr"
                className="block px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono text-slate-800 text-left overflow-x-auto"
              >
                {apiEndpoint || '...'}
              </code>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <div className="font-semibold text-slate-800 mb-2">مسیرهای REST فعال روی سایت وردپرس شما:</div>
              <ul className="space-y-1.5 font-mono text-[11px] text-slate-700" dir="ltr">
                <li>GET  /wp-json/scacb/v1/status</li>
                <li>GET  /wp-json/scacb/v1/product-categories</li>
                <li>GET  /wp-json/scacb/v1/blog-categories</li>
                <li>POST /wp-json/scacb/v1/blog-posts</li>
                <li>POST /wp-json/scacb/v1/extract</li>
                <li>POST /wp-json/scacb/v1/sync-category  (update &amp; create)</li>
                <li>POST /wp-json/scacb/v1/sync-blog      (update &amp; create)</li>
                <li>POST /wp-json/scacb/v1/restore-backup</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900">
            تضمین‌های فنی و قوانین سئو پیاده‌سازی‌شده در افزونه
          </h3>
          <ul className="space-y-2.5 text-xs text-slate-700 leading-6">
            <li>
              <strong>حفظ کامل استایل‌های Grid و SVG در توضیحات دسته‌بندی ووکامرس:</strong> وردپرس به‌صورت پیش‌فرض تگ‌های HTML و Grid را از <code className="font-mono">term_description</code> حذف می‌کند؛ این افزونه پس از پالایش ایمن اختصاصی (<code className="font-mono">SCACB_Sanitizer</code>)، فیلتر مخرب را موقتاً کنار می‌گذارد تا کارت‌های تیروژ بدون نقص در صفحه دسته‌بندی نمایش داده شوند.
            </li>
            <li>
              <strong>همگام‌سازی کامل Yoast SEO و RankMath برای دسته‌بندی و وبلاگ:</strong> متادیسکریپشن جداشده با پایپ (۱۴۲ تا ۱۵۵ کاراکتر) و کلمه کلیدی کانونی هم در متای پست و هم در آرایه تاکسونومی <code className="font-mono">wpseo_taxonomy_meta</code> و <code className="font-mono">rank_math_description</code> ذخیره می‌شود.
            </li>
            <li>
              <strong>بکاپ یک‌کلیکی قبل از هر بروزرسانی:</strong> پیش از اولین بروزرسانی هر دسته‌بندی یا مقاله، متن اصلی بدون تغییر ذخیره می‌شود و هر زمان با یک کلیک قابل بازگردانی است.
            </li>
            <li>
              <strong>قابل نصب همزمان با افزونه محصولات pass-SEO:</strong> تمام توابع، کلاس‌ها و مسیرهای REST با پیشوند اختصاصی <code className="font-mono">scacb</code> طراحی شده‌اند تا هیچ تداخلی با افزونه محصولات ایجاد نشود.
            </li>
          </ul>
          {syncConfig?.connected && syncConfig.siteUrl && (
            <div className="pt-2 border-t border-slate-100">
              <a
                href={`${syncConfig.siteUrl}/wp-admin/admin.php?page=scacb-studio`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 hover:text-rose-800"
              >
                <span>باز کردن تنظیمات افزونه در پیشخوان وردپرس</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
