import { useCallback, useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import type {
  ActiveTab,
  ApiLogItem,
  DisplayThemeId,
  PluginFileItem,
  SyncConfigState,
} from './types';
import { UnifiedSyncBar } from './components/UnifiedSyncBar';
import { StudioWorkspace } from './components/StudioWorkspace';
import { TemplateShowcase } from './components/TemplateShowcase';
import { InstallGuide } from './components/InstallGuide';
import { PluginCodeViewer } from './components/PluginCodeViewer';
import { ApiLogsView } from './components/ApiLogsView';

const THEME_STORAGE_KEY = 'scacb_display_theme';

function loadSavedTheme(): DisplayThemeId {
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (
      raw === 'editorial_magazine' ||
      raw === 'minimal_swiss' ||
      raw === 'soft_bento' ||
      raw === 'classic_tiroojh'
    ) {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 'editorial_magazine';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('templates');
  const [selectedTheme, setSelectedTheme] = useState<DisplayThemeId>(() => loadSavedTheme());
  const [syncConfig, setSyncConfig] = useState<SyncConfigState | null>(null);
  const [pluginFiles, setPluginFiles] = useState<PluginFileItem[]>([]);
  const [apiEndpoint, setApiEndpoint] = useState('');
  const [logs, setLogs] = useState<ApiLogItem[]>([]);
  const [logsLoading, setLogsLoading] = useState(false);

  const handleSelectTheme = useCallback((nextTheme: DisplayThemeId) => {
    setSelectedTheme(nextTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // ignore storage errors
    }
  }, []);

  const fetchSyncConfig = useCallback(async () => {
    try {
      const res = await fetch('/api/sync/config');
      if (res.ok) {
        const data = await res.json();
        setSyncConfig(data);
      }
    } catch {
      // ignore initial network error
    }
  }, []);

  const fetchPluginMetadata = useCallback(async () => {
    try {
      const res = await fetch('/api/plugin/files');
      if (res.ok) {
        const data = await res.json();
        setPluginFiles(Array.isArray(data.files) ? data.files : []);
        setApiEndpoint(String(data.apiEndpoint || ''));
      }
    } catch {
      // ignore
    }
  }, []);

  const fetchLogs = useCallback(async () => {
    setLogsLoading(true);
    try {
      const res = await fetch('/api/wp-plugin/logs');
      if (res.ok) {
        const data = await res.json();
        setLogs(Array.isArray(data.logs) ? data.logs : []);
      }
    } finally {
      setLogsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSyncConfig();
    fetchPluginMetadata();
    fetchLogs();
  }, [fetchSyncConfig, fetchPluginMetadata, fetchLogs]);

  useEffect(() => {
    if (!syncConfig?.connected) return;
    const timer = setInterval(() => {
      fetchSyncConfig();
      fetchLogs();
    }, 8000);
    return () => clearInterval(timer);
  }, [syncConfig?.connected, fetchSyncConfig, fetchLogs]);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'templates', label: 'انتخاب قالب نمایش' },
    { id: 'studio', label: 'استودیو تولید و آپدیت' },
    { id: 'install', label: 'نصب در وردپرس' },
    { id: 'code', label: 'کدهای افزونه' },
    { id: 'logs', label: 'گزارش API' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('studio');
            }}
            className="text-sm sm:text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            سئو دسته‌بندی و وبلاگ
          </a>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-rose-700 text-slate-900 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center shrink-0">
            <a
              href="/api/plugin/download"
              download="seo-cat-blog-studio.zip"
              className="px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>دانلود افزونه (.zip)</span>
            </a>
          </div>
        </div>

        {/* Mobile / Compact Nav Row */}
        <div className="lg:hidden border-t border-slate-100 px-4 sm:px-6 py-2 flex items-center gap-5 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`text-xs py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === item.id
                  ? 'border-rose-700 text-slate-900 font-semibold'
                  : 'border-transparent text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 text-balance">
            {activeTab === 'templates' && 'پیش‌نمایش و انتخاب ساختار نمایشی توضیحات دسته‌بندی و وبلاگ'}
            {activeTab === 'studio' && 'مدیریت، بروزرسانی و نگارش محتوای سئو دسته‌بندی ووکامرس و وبلاگ'}
            {activeTab === 'install' && 'نصب افزونه وردپرس و اتصال امن با کلید API واحد'}
            {activeTab === 'code' && 'بررسی سورس‌کد PHP افزونه دسته‌بندی و وبلاگ'}
            {activeTab === 'logs' && 'گزارش زنده درخواست‌ها و همگام‌سازی API'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {activeTab === 'templates' &&
              '۳ ساختار نمایشی جدید و متمایز (به‌علاوه نسخه مرجع برای مقایسه) با حفظ کامل تمام ۸ قانون سئو تیروژ. روی هر قالب کلیک کنید یا دو قالب را کنار هم مقایسه نمایید.'}
            {activeTab === 'studio' &&
              'اجرای دقیق تمام ۸ قانون سئو تیروژ (بدون نیم‌فاصله، بدون کلیشه، متای پایپ ۱۵۵ کاراکتری) برای آپدیت موجود و نگارش جدید دسته‌بندی محصولات ووکامرس و مقالات وبلاگ.'}
            {activeTab === 'install' &&
              'بسته نصبی افزونه با کلید اتصال واحد شما جفت شده است و از آپدیت، ساخت جدید، حفظ جداول/Grid/SVG و بکاپ یک‌کلیکی پشتیبانی می‌کند.'}
            {activeTab === 'code' &&
              'تمام فایل‌های PHP افزونه شامل REST API اختصاصی (scacb/v1)، پالایشگر نیم‌فاصله و جدول/CSS Grid، استخراجگر ووکامرس/وبلاگ و پنل پیشخوان.'}
            {activeTab === 'logs' &&
              'تاریخچه عملیات تولید، بروزرسانی و ساخت جدید ارسال‌شده از استودیو وب و پیشخوان وردپرس.'}
          </p>
        </div>

        <UnifiedSyncBar
          syncConfig={syncConfig}
          onSyncUpdated={setSyncConfig}
          onKeyChanged={fetchPluginMetadata}
        />

        {activeTab === 'templates' && (
          <TemplateShowcase
            selectedTheme={selectedTheme}
            onSelectTheme={handleSelectTheme}
            onGoToStudio={() => setActiveTab('studio')}
          />
        )}
        {activeTab === 'studio' && (
          <StudioWorkspace
            syncConfig={syncConfig}
            selectedTheme={selectedTheme}
            onSelectTheme={handleSelectTheme}
            onOpenTemplates={() => setActiveTab('templates')}
            onActivityLogged={fetchLogs}
          />
        )}
        {activeTab === 'install' && (
          <InstallGuide apiEndpoint={apiEndpoint} syncConfig={syncConfig} />
        )}
        {activeTab === 'code' && <PluginCodeViewer files={pluginFiles} />}
        {activeTab === 'logs' && (
          <ApiLogsView
            logs={logs}
            loading={logsLoading}
            onRefresh={fetchLogs}
            onGoToStudio={() => setActiveTab('studio')}
          />
        )}
      </main>
    </div>
  );
}
