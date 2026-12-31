import React, { useEffect, useState } from 'react';
import { Check, Copy, FileCode2 } from 'lucide-react';
import type { PluginFileItem } from '../types';

interface PluginCodeViewerProps {
  files: PluginFileItem[];
}

export const PluginCodeViewer: React.FC<PluginCodeViewerProps> = ({ files }) => {
  const [selectedPath, setSelectedPath] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (files.length > 0 && !files.some((f) => f.path === selectedPath)) {
      setSelectedPath(files[0].path);
    }
  }, [files, selectedPath]);

  const activeFile = files.find((f) => f.path === selectedPath) || files[0];

  const handleCopy = async () => {
    if (!activeFile) return;
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  if (files.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
        در حال بارگذاری فایل‌های سورس افزونه...
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-3 space-y-1 self-start">
        <div className="px-2.5 py-2 text-xs font-semibold text-slate-500 border-b border-slate-100 mb-1">
          ساختار فایل‌های افزونه (seo-cat-blog-studio.zip)
        </div>
        {files.map((file) => {
          const active = file.path === activeFile?.path;
          return (
            <button
              key={file.path}
              type="button"
              onClick={() => setSelectedPath(file.path)}
              className={`w-full text-right p-2.5 rounded-lg transition-colors flex items-start gap-2.5 ${
                active ? 'bg-rose-50 text-rose-900' : 'hover:bg-slate-50 text-slate-700'
              }`}
            >
              <FileCode2
                className={`w-4 h-4 shrink-0 mt-0.5 ${active ? 'text-rose-700' : 'text-slate-400'}`}
              />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-mono font-semibold truncate" dir="ltr">
                  {file.title}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 leading-5">{file.description}</div>
              </div>
            </button>
          );
        })}
      </aside>

      <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
        {activeFile && (
          <>
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50">
              <div className="min-w-0">
                <div className="text-xs font-mono font-semibold text-slate-900 truncate" dir="ltr">
                  {activeFile.path}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">{activeFile.description}</div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'کپی شد' : 'کپی کد'}</span>
              </button>
            </div>
            <pre
              dir="ltr"
              className="p-4 text-[12px] leading-6 font-mono text-slate-100 bg-slate-950 overflow-x-auto max-h-[680px] overflow-y-auto text-left"
            >
              <code>{activeFile.content}</code>
            </pre>
          </>
        )}
      </div>
    </div>
  );
};
