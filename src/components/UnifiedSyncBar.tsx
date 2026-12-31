import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  KeyRound,
  Link2,
  Loader2,
  RefreshCw,
  Unplug,
} from 'lucide-react';
import type { SyncConfigState } from '../types';

interface UnifiedSyncBarProps {
  syncConfig: SyncConfigState | null;
  onSyncUpdated: (cfg: SyncConfigState) => void;
  onKeyChanged: () => void;
}

export const UnifiedSyncBar: React.FC<UnifiedSyncBarProps> = ({
  syncConfig,
  onSyncUpdated,
  onKeyChanged,
}) => {
  const [siteUrl, setSiteUrl] = useState('');
  const [keyInput, setKeyInput] = useState('');
  const [connecting, setConnecting] = useState(false);
  const [disconnecting, setDisconnecting] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  useEffect(() => {
    if (syncConfig) {
      setSiteUrl((prev) => (prev ? prev : syncConfig.siteUrl || ''));
      setKeyInput(syncConfig.unifiedKey || '');
    }
  }, [syncConfig]);

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (!siteUrl.trim()) {
      setFeedback({ ok: false, msg: 'لطفاً آدرس سایت وردپرسی مقصد را وارد کنید.' });
      return;
    }
    setConnecting(true);
    try {
      const res = await fetch('/api/sync/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          siteUrl: siteUrl.trim(),
          unifiedKey: keyInput.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.config) onSyncUpdated(data.config);
        setFeedback({ ok: false, msg: data.error || 'اتصال به سایت وردپرسی ناموفق بود.' });
        return;
      }
      onSyncUpdated(data.config);
      onKeyChanged();
      setFeedback({
        ok: true,
        msg: `اتصال موفق به ${data.config.siteName} — ${data.config.productCatCount} دسته‌بندی محصول و ${data.config.blogPostCount} مقاله وبلاگ شناسایی شد.`,
      });
    } catch {
      setFeedback({ ok: false, msg: 'خطا در برقراری ارتباط با سرور.' });
    } finally {
      setConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    setDisconnecting(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/sync/disconnect', { method: 'POST' });
      const data = await res.json();
      onSyncUpdated(data);
    } finally {
      setDisconnecting(false);
    }
  };

  const handleRegenerateKey = async () => {
    setRegenerating(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/sync/key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'regenerate' }),
      });
      const data = await res.json();
      onSyncUpdated(data);
      setKeyInput(data.unifiedKey);
      onKeyChanged();
      setFeedback({
        ok: true,
        msg: 'کلید اتصال واحد جدید ساخته شد. افزونه ZIP جدید را دانلود کنید یا کلید را در تنظیمات افزونه وردپرس ذخیره نمایید.',
      });
    } finally {
      setRegenerating(false);
    }
  };

  const handleCopyKey = async () => {
    if (!keyInput) return;
    try {
      await navigator.clipboard.writeText(keyInput);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const isConnected = Boolean(syncConfig?.connected);

  return (
    <section className="mb-6 bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 mb-4 border-b border-slate-100">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <Link2 className="w-4 h-4 text-rose-700 shrink-0" />
          <span>اتصال مستقیم API به سایت وردپرسی مقصد</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums">
          <span className={isConnected ? 'text-emerald-700 font-semibold' : 'text-amber-700 font-medium'}>
            {isConnected ? `متصل به ${syncConfig?.siteName || syncConfig?.siteUrl}` : 'آماده اتصال با کلید واحد'}
          </span>
          {isConnected && (
            <>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>{syncConfig?.productCatCount ?? 0} دسته‌بندی ووکامرس</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>{syncConfig?.blogPostCount ?? 0} مقاله وبلاگ</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>نسخه افزونه {syncConfig?.pluginVersion || '1.0.0'}</span>
            </>
          )}
        </div>
      </div>

      <form onSubmit={handleConnect} className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-end">
        <div className="lg:col-span-4">
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            آدرس سایت وردپرسی (Site URL)
          </label>
          <input
            type="url"
            dir="ltr"
            value={siteUrl}
            onChange={(e) => setSiteUrl(e.target.value)}
            placeholder="https://example.com"
            className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-rose-600 text-left"
          />
        </div>

        <div className="lg:col-span-5">
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            کلید دسترسی واحد (Unified API Key)
          </label>
          <div className="flex items-center gap-1.5">
            <div className="relative flex-1 min-w-0">
              <KeyRound className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                dir="ltr"
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="scacb_..."
                className="w-full pl-8 pr-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-rose-600 text-left"
              />
            </div>
            <button
              type="button"
              onClick={handleCopyKey}
              className="px-2.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'کپی شد' : 'کپی'}</span>
            </button>
            <button
              type="button"
              onClick={handleRegenerateKey}
              disabled={regenerating}
              className="px-2.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 rounded-lg transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${regenerating ? 'animate-spin' : ''}`} />
              <span>جدید</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-3 flex items-center gap-2">
          <button
            type="submit"
            disabled={connecting}
            className="flex-1 px-4 py-2 text-xs font-medium text-white bg-rose-700 hover:bg-rose-800 disabled:opacity-60 rounded-lg transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
          >
            {connecting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>در حال اتصال...</span>
              </>
            ) : (
              <span>{isConnected ? 'بروزرسانی اتصال' : 'اتصال و همگام‌سازی'}</span>
            )}
          </button>

          {isConnected && (
            <button
              type="button"
              onClick={handleDisconnect}
              disabled={disconnecting}
              className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <Unplug className="w-3.5 h-3.5" />
              <span>قطع</span>
            </button>
          )}
        </div>
      </form>

      {(feedback || (!feedback && syncConfig?.lastError)) && (
        <div
          className={`mt-3 p-2.5 text-xs rounded-lg border flex items-start gap-2 ${
            feedback?.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-900'
          }`}
        >
          {feedback?.ok ? (
            <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" />
          )}
          <span>{feedback ? feedback.msg : syncConfig?.lastError}</span>
        </div>
      )}
    </section>
  );
};
