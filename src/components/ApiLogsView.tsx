import React from 'react';
import { RefreshCw } from 'lucide-react';
import type { ApiLogItem } from '../types';

interface ApiLogsViewProps {
  logs: ApiLogItem[];
  loading: boolean;
  onRefresh: () => void;
  onGoToStudio: () => void;
}

export const ApiLogsView: React.FC<ApiLogsViewProps> = ({
  logs,
  loading,
  onRefresh,
  onGoToStudio,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-slate-900">تاریخچه درخواست‌ها و ارسال‌های API</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            تمام تولیدها، بروزرسانی‌ها و ساخت‌های جدید برای دسته‌بندی ووکامرس و وبلاگ
          </p>
        </div>
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>بروزرسانی</span>
        </button>
      </div>

      {logs.length === 0 ? (
        <div className="p-12 text-center space-y-3">
          <p className="text-sm text-slate-600">هنوز هیچ تولید یا ارسالی ثبت نشده است.</p>
          <button
            type="button"
            onClick={onGoToStudio}
            className="px-4 py-2 text-xs font-medium text-white bg-rose-700 hover:bg-rose-800 rounded-lg transition-colors"
          >
            شروع در استودیو تولید و آپدیت
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-3 px-4 font-semibold">بخش</th>
                <th className="py-3 px-4 font-semibold">عملیات</th>
                <th className="py-3 px-4 font-semibold">عنوان</th>
                <th className="py-3 px-4 font-semibold">کلمات</th>
                <th className="py-3 px-4 font-semibold">نیم‌فاصله</th>
                <th className="py-3 px-4 font-semibold">غیرتکراری</th>
                <th className="py-3 px-4 font-semibold">زمان</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 whitespace-nowrap font-medium">
                    {log.domain === 'product_cat' ? 'دسته‌بندی ووکامرس' : 'مقاله وبلاگ'}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-slate-600">
                    {log.pushedAction === 'created'
                      ? 'ساخته شد در سایت'
                      : log.pushedAction === 'updated'
                      ? 'آپدیت شد در سایت'
                      : log.operationMode === 'create'
                      ? 'نگارش جدید'
                      : 'بروزرسانی'}
                  </td>
                  <td className="py-3 px-4 max-w-xs truncate font-medium text-slate-900">
                    {log.title}
                  </td>
                  <td className="py-3 px-4 tabular-nums font-mono">{log.wordCount}</td>
                  <td className="py-3 px-4 tabular-nums font-mono text-emerald-700">{log.zwnjCount}</td>
                  <td className="py-3 px-4 tabular-nums font-mono">{log.noveltyScore}%</td>
                  <td className="py-3 px-4 whitespace-nowrap text-slate-500 tabular-nums" dir="ltr">
                    {new Date(log.timestamp).toLocaleTimeString('fa-IR')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
