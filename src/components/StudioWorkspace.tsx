import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FilePlus2,
  FolderTree,
  Globe,
  Loader2,
  Play,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  SlidersHorizontal,
  Square,
  Upload,
} from 'lucide-react';
import { DISPLAY_THEMES } from '../../shared/tiroojhTemplate';
import type {
  BatchCardState,
  BlogPostStatus,
  ContentDomain,
  DisplayThemeId,
  ExtractedTarget,
  GeneratedResult,
  MergeMode,
  OperationMode,
  OutputMode,
  SyncConfigState,
  TiroojhSectionToggles,
  WpBlogCategory,
  WpBlogPostItem,
  WpProductCategory,
} from '../types';

const DEFAULT_SECTIONS: TiroojhSectionToggles = {
  specs: true,
  compatibility: true,
  meters: true,
  properties: true,
  reviews: true,
  ingredients: true,
  usage: true,
  routine: true,
  faqs: true,
  closing: true,
};

const SECTION_LABELS: { key: keyof TiroojhSectionToggles; label: string }[] = [
  { key: 'specs', label: '۰۱. شناسنامه سریع (۴ کارت)' },
  { key: 'compatibility', label: '۰۲. مناسب چه کسانی است؟' },
  { key: 'meters', label: '۰۳. شاخص‌ها و معیارهای انتخاب' },
  { key: 'properties', label: '۰۴. ویژگی‌ها و نتایج' },
  { key: 'reviews', label: '۰۵. تجربه واقعی کاربران' },
  { key: 'ingredients', label: '۰۶. ترکیبات / عوامل کلیدی و هشدارها' },
  { key: 'usage', label: '۰۷. راهنمای انتخاب / مراحل اجرایی' },
  { key: 'routine', label: '۰۸. جایگاه در روتین / برنامه' },
  { key: 'faqs', label: '۰۹. ۵ پرسش پرتکرار' },
  { key: 'closing', label: '۱۰. باکس جمع‌بندی و برند تیروژ' },
];

interface StudioWorkspaceProps {
  syncConfig: SyncConfigState | null;
  selectedTheme: DisplayThemeId;
  onSelectTheme: (id: DisplayThemeId) => void;
  onOpenTemplates: () => void;
  onActivityLogged: () => void;
}

export const StudioWorkspace: React.FC<StudioWorkspaceProps> = ({
  syncConfig,
  selectedTheme,
  onSelectTheme,
  onOpenTemplates,
  onActivityLogged,
}) => {
  // Primary mode switchers
  const [domain, setDomain] = useState<ContentDomain>('product_cat');
  const [operationMode, setOperationMode] = useState<OperationMode>('update');

  // Connected WordPress lists
  const [productCats, setProductCats] = useState<WpProductCategory[]>([]);
  const [blogCats, setBlogCats] = useState<WpBlogCategory[]>([]);
  const [blogPosts, setBlogPosts] = useState<WpBlogPostItem[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [listSearch, setListSearch] = useState('');
  const [blogFilterCatId, setBlogFilterCatId] = useState<number>(0);
  const [blogFilterStatus, setBlogFilterStatus] = useState<'any' | 'publish' | 'draft'>('any');

  // Batch selection & state (for update mode)
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [batchStates, setBatchStates] = useState<Record<number, BatchCardState>>({});
  const [batchRunning, setBatchRunning] = useState(false);
  const [batchBlogStatus, setBatchBlogStatus] = useState<BlogPostStatus>('draft');
  const stopBatchRef = useRef(false);

  // Single editor form state
  const [urlInput, setUrlInput] = useState('');
  const [extracting, setExtracting] = useState(false);
  const [extractError, setExtractError] = useState<string | null>(null);

  const [targetId, setTargetId] = useState<number>(0);
  const [targetUrl, setTargetUrl] = useState('');
  const [title, setTitle] = useState('');
  const [slugInput, setSlugInput] = useState('');
  const [parentCatId, setParentCatId] = useState<number>(0);
  const [selectedBlogCatIds, setSelectedBlogCatIds] = useState<number[]>([]);
  const [keywordsInput, setKeywordsInput] = useState('');
  const [existingContent, setExistingContent] = useState('');
  const [sampleProducts, setSampleProducts] = useState<string[]>([]);
  const [sourceNote, setSourceNote] = useState<string | null>(null);
  const [hasBackup, setHasBackup] = useState(false);

  // Tiroojh SEO Generation Controls
  const [instruction, setInstruction] = useState('');
  const [paragraphCount, setParagraphCount] = useState<2 | 3>(3);
  const [outputMode, setOutputMode] = useState<OutputMode>('tiroojh_merged');
  const [mergeMode, setMergeMode] = useState<MergeMode>('append_only');
  const [storeName, setStoreName] = useState('فروشگاه لوازم آرایشی تیروژ');
  const [brandNiche, setBrandNiche] = useState('فروشگاه تخصصی لوازم آرایشی، مراقبت پوست و مو');
  const [sections, setSections] = useState<TiroojhSectionToggles>(DEFAULT_SECTIONS);
  const [showSectionToggles, setShowSectionToggles] = useState(false);
  const [updateSeoMeta, setUpdateSeoMeta] = useState(true);
  const [updateShortDesc, setUpdateShortDesc] = useState(true);

  // Generation & Push output
  const [generating, setGenerating] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [previewTab, setPreviewTab] = useState<'visual' | 'html' | 'meta'>('visual');
  const [copiedKey, setCopiedKey] = useState<'html' | 'meta' | 'short' | null>(null);

  const [pushing, setPushing] = useState(false);
  const [pushFeedback, setPushFeedback] = useState<{
    ok: boolean;
    message: string;
    permalink?: string;
    editLink?: string;
  } | null>(null);
  const [restoringId, setRestoringId] = useState<number | null>(null);

  const isConnected = Boolean(syncConfig?.connected);

  // Fetch WordPress lists when connected
  const fetchProductCategories = useCallback(async () => {
    if (!isConnected) return;
    setLoadingList(true);
    setListError(null);
    try {
      const res = await fetch('/api/wp-site/product-categories');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'خطا در خواندن دسته‌بندی‌های ووکامرس.');
      setProductCats(Array.isArray(data.categories) ? data.categories : []);
    } catch (err) {
      setListError(err instanceof Error ? err.message : 'خطا در دریافت لیست دسته‌بندی‌ها.');
    } finally {
      setLoadingList(false);
    }
  }, [isConnected]);

  const fetchBlogCategories = useCallback(async () => {
    if (!isConnected) return;
    try {
      const res = await fetch('/api/wp-site/blog-categories');
      const data = await res.json();
      if (res.ok && Array.isArray(data.categories)) {
        setBlogCats(data.categories);
      }
    } catch {
      // ignore
    }
  }, [isConnected]);

  const fetchBlogPosts = useCallback(async () => {
    if (!isConnected) return;
    setLoadingList(true);
    setListError(null);
    try {
      const res = await fetch('/api/wp-site/blog-posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          categoryId: blogFilterCatId,
          status: blogFilterStatus,
          search: '',
          perPage: 100,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'خطا در خواندن مقالات وبلاگ.');
      setBlogPosts(Array.isArray(data.posts) ? data.posts : []);
    } catch (err) {
      setListError(err instanceof Error ? err.message : 'خطا در دریافت لیست مقالات وبلاگ.');
    } finally {
      setLoadingList(false);
    }
  }, [isConnected, blogFilterCatId, blogFilterStatus]);

  useEffect(() => {
    if (!isConnected) return;
    fetchProductCategories();
    fetchBlogCategories();
  }, [isConnected, fetchProductCategories, fetchBlogCategories]);

  useEffect(() => {
    if (!isConnected || domain !== 'blog_post') return;
    fetchBlogPosts();
  }, [isConnected, domain, fetchBlogPosts]);

  const resetEditorForSwitch = (nextDomain: ContentDomain, nextOp: OperationMode) => {
    setDomain(nextDomain);
    setOperationMode(nextOp);
    setSelectedIds([]);
    setBatchStates({});
    setTargetId(0);
    setTargetUrl('');
    setUrlInput('');
    setTitle('');
    setSlugInput('');
    setKeywordsInput('');
    setExistingContent('');
    setSampleProducts([]);
    setSourceNote(null);
    setHasBackup(false);
    setResult(null);
    setGenerateError(null);
    setExtractError(null);
    setPushFeedback(null);
  };

  // Filtered lists
  const filteredProductCats = useMemo(() => {
    const q = listSearch.trim().toLowerCase();
    if (!q) return productCats;
    return productCats.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.parentName.toLowerCase().includes(q)
    );
  }, [productCats, listSearch]);

  const filteredBlogPosts = useMemo(() => {
    const q = listSearch.trim().toLowerCase();
    if (!q) return blogPosts;
    return blogPosts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.categories.some((c) => c.name.toLowerCase().includes(q))
    );
  }, [blogPosts, listSearch]);

  // Extract single item (either by WP ID or URL)
  const handleExtractItem = async (opts: { id?: number; url?: string }) => {
    setExtracting(true);
    setExtractError(null);
    setPushFeedback(null);
    try {
      const res = await fetch('/api/wp-site/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domain,
          id: opts.id || 0,
          url: opts.url || urlInput.trim(),
        }),
      });
      const data: ExtractedTarget & { error?: string } = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'استخراج اطلاعات صفحه ناموفق بود.');
      }
      setTargetId(data.id || 0);
      setTargetUrl(data.url || opts.url || urlInput.trim());
      setUrlInput(data.url || opts.url || urlInput.trim());
      setTitle(data.title || '');
      setSlugInput(data.slug || '');
      setParentCatId(data.parentId || 0);
      setSelectedBlogCatIds(Array.isArray(data.categoryIds) ? data.categoryIds : []);
      setKeywordsInput((data.keywords || []).join('، '));
      setExistingContent(data.existingContent || '');
      setSampleProducts(Array.isArray(data.sampleProducts) ? data.sampleProducts : []);
      setHasBackup(Boolean(data.hasBackup));
      setSourceNote(
        `${data.sourceMethod || 'استخراج موفق'} · ${data.wordCount || 0} کلمه فعلی${
          data.sampleProducts?.length ? ` · ${data.sampleProducts.length} محصول نمونه شناسایی شد` : ''
        }`
      );
      setResult(null);
    } catch (err) {
      setExtractError(err instanceof Error ? err.message : 'خطا در استخراج صفحه.');
    } finally {
      setExtracting(false);
    }
  };

  // Generate SEO Content
  const handleGenerate = async () => {
    if (!title.trim()) {
      setGenerateError(
        domain === 'product_cat'
          ? 'نام دسته‌بندی محصول (عنوان H1) را وارد کنید.'
          : 'عنوان مقاله وبلاگ (عنوان H1) را وارد کنید.'
      );
      return;
    }

    setGenerating(true);
    setGenerateError(null);
    setPushFeedback(null);

    try {
      const kwList = keywordsInput
        .split(/[,،\n]/)
        .map((k) => k.trim())
        .filter(Boolean);

      const res = await fetch('/api/wp-plugin/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domain,
          operationMode,
          url: targetUrl || urlInput.trim(),
          title: title.trim(),
          keywords: kwList,
          existingContent: operationMode === 'update' ? existingContent : '',
          sampleProducts,
          instruction: instruction.trim(),
          paragraphCount,
          outputMode,
          displayTheme: selectedTheme,
          mergeMode,
          storeName: storeName.trim(),
          brandNiche: brandNiche.trim(),
          sections,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'خطا در تولید محتوای سئو.');
      }
      setResult(data);
      if (operationMode === 'create' && !slugInput.trim() && data.suggestedSlug) {
        setSlugInput(data.suggestedSlug);
      }
      onActivityLogged();
    } catch (err) {
      setGenerateError(err instanceof Error ? err.message : 'خطا در تولید محتوا.');
    } finally {
      setGenerating(false);
    }
  };

  // Push to WordPress (Update OR Create for Product Category or Blog Post)
  const handlePushToWordPress = async (blogStatus: BlogPostStatus = 'draft') => {
    if (!result) return;
    if (!isConnected) {
      setPushFeedback({
        ok: false,
        message: 'ابتدا در نوار بالای صفحه با کلید واحد به سایت وردپرسی متصل شوید.',
      });
      return;
    }

    setPushing(true);
    setPushFeedback(null);
    try {
      if (domain === 'product_cat') {
        const res = await fetch('/api/wp-site/sync-category', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: operationMode,
            termId: targetId,
            url: targetUrl,
            name: title.trim(),
            slug: slugInput.trim() || result.suggestedSlug,
            parentId: parentCatId,
            html: result.html,
            outputMode: result.outputMode,
            mergeMode,
            metaDescription: result.metaDescription,
            englishName: result.englishName,
            focusKeyword: result.mainKeywords?.[0] || title.trim(),
            shortDescriptionHtml: result.shortDescriptionHtml,
            updateSeoMeta,
            updateShortDesc,
            noveltyScore: result.noveltyScore,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          throw new Error(data.error || 'ثبت دسته‌بندی در ووکامرس ناموفق بود.');
        }
        setTargetId(data.termId || targetId);
        setPushFeedback({
          ok: true,
          message:
            data.action === 'created'
              ? `دسته‌بندی جدید «${data.title}» با موفقیت در ووکامرس ساخته و ثبت شد.`
              : `دسته‌بندی «${data.title}» با موفقیت در ووکامرس بروزرسانی شد (بکاپ قبلی محفوظ است).`,
          permalink: data.permalink,
          editLink: data.editLink,
        });
        fetchProductCategories();
        onActivityLogged();
      } else {
        const tags = Array.from(
          new Set([
            ...(result.secondaryKeywords || []),
            ...keywordsInput
              .split(/[,،\n]/)
              .map((s) => s.trim())
              .filter(Boolean),
          ])
        ).slice(0, 8);

        const res = await fetch('/api/wp-site/sync-blog', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: operationMode,
            postId: targetId,
            url: targetUrl,
            title: title.trim(),
            slug: slugInput.trim() || result.suggestedSlug,
            postStatus: blogStatus,
            categoryIds: selectedBlogCatIds,
            tags,
            html: result.html,
            outputMode: result.outputMode,
            mergeMode,
            metaDescription: result.metaDescription,
            englishName: result.englishName,
            focusKeyword: result.mainKeywords?.[0] || title.trim(),
            shortDescriptionHtml: result.shortDescriptionHtml,
            updateSeoMeta,
            updateShortDesc,
            noveltyScore: result.noveltyScore,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          throw new Error(data.error || 'ثبت مقاله وبلاگ در وردپرس ناموفق بود.');
        }
        setTargetId(data.postId || targetId);
        setPushFeedback({
          ok: true,
          message:
            data.action === 'created'
              ? `مقاله جدید «${data.title}» با وضعیت ${data.postStatus === 'publish' ? 'منتشرشده' : 'پیش‌نویس'} در وردپرس ساخته شد.`
              : `مقاله «${data.title}» با موفقیت بروزرسانی شد (بکاپ قبلی محفوظ است).`,
          permalink: data.permalink,
          editLink: data.editLink,
        });
        fetchBlogPosts();
        onActivityLogged();
      }
    } catch (err) {
      setPushFeedback({
        ok: false,
        message: err instanceof Error ? err.message : 'خطا در ارسال به وردپرس.',
      });
    } finally {
      setPushing(false);
    }
  };

  // Restore 1-click backup
  const handleRestoreBackup = async (itemId: number) => {
    if (!isConnected || !itemId) return;
    setRestoringId(itemId);
    try {
      const res = await fetch('/api/wp-site/restore-backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain, id: itemId }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'بازگردانی بکاپ ناموفق بود.');
      }
      setPushFeedback({ ok: true, message: 'متن قبلی از بکاپ با موفقیت بازگردانی شد.' });
      if (domain === 'product_cat') fetchProductCategories();
      else fetchBlogPosts();
    } catch (err) {
      setPushFeedback({
        ok: false,
        message: err instanceof Error ? err.message : 'خطا در بازگردانی بکاپ.',
      });
    } finally {
      setRestoringId(null);
    }
  };

  // Batch Generate & Push selected items (Update mode)
  const handleRunBatch = async (autoPush: boolean) => {
    if (selectedIds.length === 0 || batchRunning) return;
    stopBatchRef.current = false;
    setBatchRunning(true);

    for (const id of selectedIds) {
      if (stopBatchRef.current) break;

      setBatchStates((prev) => ({
        ...prev,
        [id]: { status: 'extracting', message: 'خواندن محتوای فعلی...' },
      }));

      try {
        const extRes = await fetch('/api/wp-site/extract', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ domain, id }),
        });
        const extData: ExtractedTarget & { error?: string } = await extRes.json();
        if (!extRes.ok || extData.error) {
          throw new Error(extData.error || 'خطا در استخراج');
        }

        setBatchStates((prev) => ({
          ...prev,
          [id]: { status: 'generating', message: 'تولید محتوای سئو تیروژ...', extracted: extData },
        }));

        const genRes = await fetch('/api/wp-plugin/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            domain,
            operationMode: 'update',
            url: extData.url,
            title: extData.title,
            keywords: extData.keywords,
            existingContent: extData.existingContent,
            sampleProducts: extData.sampleProducts || [],
            instruction: instruction.trim(),
            paragraphCount,
            outputMode,
            displayTheme: selectedTheme,
            mergeMode,
            storeName: storeName.trim(),
            brandNiche: brandNiche.trim(),
            sections,
          }),
        });
        const genData: GeneratedResult & { error?: string } = await genRes.json();
        if (!genRes.ok || genData.error) {
          throw new Error(genData.error || 'خطا در تولید محتوا');
        }

        if (!autoPush) {
          setBatchStates((prev) => ({
            ...prev,
            [id]: {
              status: 'ready',
              message: `آماده آپلود (${genData.wordCount} کلمه)`,
              extracted: extData,
              generated: genData,
            },
          }));
          continue;
        }

        setBatchStates((prev) => ({
          ...prev,
          [id]: {
            status: 'uploading',
            message: 'در حال آپلود به وردپرس...',
            extracted: extData,
            generated: genData,
          },
        }));

        const endpoint =
          domain === 'product_cat' ? '/api/wp-site/sync-category' : '/api/wp-site/sync-blog';
        const pushPayload =
          domain === 'product_cat'
            ? {
                action: 'update',
                termId: id,
                url: extData.url,
                name: extData.title,
                html: genData.html,
                outputMode: genData.outputMode,
                mergeMode,
                metaDescription: genData.metaDescription,
                englishName: genData.englishName,
                focusKeyword: genData.mainKeywords?.[0] || extData.title,
                shortDescriptionHtml: genData.shortDescriptionHtml,
                updateSeoMeta,
                updateShortDesc,
                noveltyScore: genData.noveltyScore,
              }
            : {
                action: 'update',
                postId: id,
                url: extData.url,
                title: extData.title,
                postStatus: batchBlogStatus,
                html: genData.html,
                outputMode: genData.outputMode,
                mergeMode,
                metaDescription: genData.metaDescription,
                englishName: genData.englishName,
                focusKeyword: genData.mainKeywords?.[0] || extData.title,
                shortDescriptionHtml: genData.shortDescriptionHtml,
                updateSeoMeta,
                updateShortDesc,
                noveltyScore: genData.noveltyScore,
              };

        const pushRes = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(pushPayload),
        });
        const pushData = await pushRes.json();
        if (!pushRes.ok || !pushData.ok) {
          throw new Error(pushData.error || 'خطا در آپلود');
        }

        setBatchStates((prev) => ({
          ...prev,
          [id]: {
            status: 'done',
            message: 'بروزرسانی شد',
            extracted: extData,
            generated: genData,
            pushedEditLink: pushData.editLink,
            pushedPermalink: pushData.permalink,
          },
        }));
      } catch (err) {
        setBatchStates((prev) => ({
          ...prev,
          [id]: {
            status: 'error',
            message: err instanceof Error ? err.message : 'خطا در پردازش',
          },
        }));
      }
    }

    setBatchRunning(false);
    onActivityLogged();
    if (autoPush) {
      if (domain === 'product_cat') fetchProductCategories();
      else fetchBlogPosts();
    }
  };

  const handleCopy = async (key: 'html' | 'meta' | 'short', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const toggleSelectId = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const visibleListIds =
    domain === 'product_cat'
      ? filteredProductCats.map((c) => c.id)
      : filteredBlogPosts.map((p) => p.id);

  const allVisibleSelected =
    visibleListIds.length > 0 && visibleListIds.every((id) => selectedIds.includes(id));

  const handleToggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(visibleListIds);
    }
  };

  const audit = result?.seoAudit;

  return (
    <div className="space-y-6">
      {/* Dual-Axis Mode Toolbar: Section (Woo Category vs Blog) + Operation (Update vs Create New) */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => resetEditorForSwitch('product_cat', operationMode)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                domain === 'product_cat'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FolderTree className="w-3.5 h-3.5 text-rose-700" />
              <span>دسته‌بندی محصولات ووکامرس</span>
            </button>
            <button
              type="button"
              onClick={() => resetEditorForSwitch('blog_post', operationMode)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                domain === 'blog_post'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-rose-700" />
              <span>بخش وبلاگ وردپرس</span>
            </button>
          </div>

          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => resetEditorForSwitch(domain, 'update')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                operationMode === 'update'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>آپدیت و تکمیل محتوای موجود</span>
            </button>
            <button
              type="button"
              onClick={() => resetEditorForSwitch(domain, 'create')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                operationMode === 'create'
                  ? 'bg-rose-700 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              <span>تولید و نگارش محتوای جدید</span>
            </button>
          </div>
        </div>

        <div className="text-xs text-slate-500">
          {operationMode === 'update'
            ? domain === 'product_cat'
              ? 'انتخاب تکی یا گروهی دسته‌بندی‌های ووکامرس برای ادغام هوشمند بدون تکرار و آپدیت مستقیم'
              : 'انتخاب تکی یا گروهی مقالات وبلاگ برای بروزرسانی سئو تیروژ بدون از دست رفتن رتبه'
            : domain === 'product_cat'
            ? 'نگارش کامل محتوای سئو و ساخت مستقیم دسته‌بندی محصول جدید در ووکامرس'
            : 'نگارش کامل مقاله سئو شده جدید و انتشار یا ذخیره پیش‌نویس مستقیم در وبلاگ وردپرس'}
        </div>
      </div>

      {/* Live WordPress Browser Table (Shown in UPDATE mode when connected) */}
      {operationMode === 'update' && isConnected && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                {domain === 'product_cat'
                  ? `لیست دسته‌بندی‌های محصولات ووکامرس (${filteredProductCats.length})`
                  : `لیست مقالات وبلاگ وردپرس (${filteredBlogPosts.length})`}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                برای ویرایش تکی روی «انتخاب» کلیک کنید، یا چند مورد را تیک بزنید و پردازش گروهی را اجرا نمایید.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={listSearch}
                  onChange={(e) => setListSearch(e.target.value)}
                  placeholder="جستجو در عنوان یا نامک..."
                  className="pr-8 pl-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-rose-600 w-48"
                />
              </div>

              {domain === 'blog_post' && (
                <>
                  <select
                    value={blogFilterCatId}
                    onChange={(e) => setBlogFilterCatId(Number(e.target.value))}
                    className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    <option value={0}>همه دسته‌های وبلاگ</option>
                    {blogCats.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.count})
                      </option>
                    ))}
                  </select>
                  <select
                    value={blogFilterStatus}
                    onChange={(e) =>
                      setBlogFilterStatus(e.target.value as 'any' | 'publish' | 'draft')
                    }
                    className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    <option value="any">همه وضعیت‌ها</option>
                    <option value="publish">منتشرشده</option>
                    <option value="draft">پیش‌نویس</option>
                  </select>
                </>
              )}

              <button
                type="button"
                onClick={() =>
                  domain === 'product_cat' ? fetchProductCategories() : fetchBlogPosts()
                }
                disabled={loadingList}
                className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingList ? 'animate-spin' : ''}`} />
                <span>بارگذاری مجدد</span>
              </button>
            </div>
          </div>

          {selectedIds.length > 0 && (
            <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-semibold text-slate-800 tabular-nums">
                {selectedIds.length} مورد انتخاب شده برای پردازش گروهی
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {domain === 'blog_post' && (
                  <select
                    value={batchBlogStatus}
                    onChange={(e) => setBatchBlogStatus(e.target.value as BlogPostStatus)}
                    className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                  >
                    <option value="draft">وضعیت پس از آپدیت: پیش‌نویس</option>
                    <option value="publish">وضعیت پس از آپدیت: انتشار</option>
                    <option value="keep">حفظ وضعیت فعلی</option>
                  </select>
                )}
                {!batchRunning ? (
                  <>
                    <button
                      type="button"
                      onClick={() => handleRunBatch(false)}
                      className="px-3 py-1.5 text-xs font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>تولید گروهی (پیش‌نمایش)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRunBatch(true)}
                      className="px-3.5 py-1.5 text-xs font-medium text-white bg-rose-700 hover:bg-rose-800 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>تولید و آپدیت مستقیم گروهی</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      stopBatchRef.current = true;
                    }}
                    className="px-3.5 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <Square className="w-3.5 h-3.5" />
                    <span>توقف پردازش گروهی</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {listError ? (
            <div className="p-4 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{listError}</span>
            </div>
          ) : loadingList ? (
            <div className="p-8 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-rose-700" />
              <span>در حال خواندن اطلاعات مستقیم از وردپرس...</span>
            </div>
          ) : visibleListIds.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              موردی مطابق جستجو یافت نشد.
            </div>
          ) : (
            <div className="overflow-x-auto max-h-72 overflow-y-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 sticky top-0 z-10">
                  <tr>
                    <th className="py-2.5 px-3 w-9">
                      <input
                        type="checkbox"
                        checked={allVisibleSelected}
                        onChange={handleToggleSelectAll}
                        aria-label="انتخاب همه"
                      />
                    </th>
                    <th className="py-2.5 px-3 font-semibold">عنوان</th>
                    <th className="py-2.5 px-3 font-semibold">
                      {domain === 'product_cat' ? 'دسته مادر / محصولات' : 'دسته‌بندی / وضعیت'}
                    </th>
                    <th className="py-2.5 px-3 font-semibold">کلمات فعلی</th>
                    <th className="py-2.5 px-3 font-semibold">وضعیت پردازش</th>
                    <th className="py-2.5 px-3 font-semibold">اقدام</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {domain === 'product_cat'
                    ? filteredProductCats.map((cat) => {
                        const bState = batchStates[cat.id];
                        const isSelected = targetId === cat.id;
                        return (
                          <tr
                            key={cat.id}
                            className={isSelected ? 'bg-rose-50/50' : 'hover:bg-slate-50'}
                          >
                            <td className="py-2.5 px-3">
                              <input
                                type="checkbox"
                                checked={selectedIds.includes(cat.id)}
                                onChange={() => toggleSelectId(cat.id)}
                              />
                            </td>
                            <td className="py-2.5 px-3 font-medium text-slate-900">
                              <div className="flex items-center gap-2">
                                <span>{cat.name}</span>
                                <a
                                  href={cat.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-slate-400 hover:text-rose-700"
                                  title="مشاهده در سایت"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-slate-600 tabular-nums">
                              {cat.parentName ? `${cat.parentName} · ` : ''}
                              {cat.count} محصول
                            </td>
                            <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700">
                              {cat.wordCount}
                            </td>
                            <td className="py-2.5 px-3 text-slate-600">
                              {bState ? (
                                <span
                                  className={
                                    bState.status === 'done'
                                      ? 'text-emerald-700 font-medium'
                                      : bState.status === 'error'
                                      ? 'text-red-700'
                                      : 'text-slate-700'
                                  }
                                >
                                  {bState.message}
                                </span>
                              ) : cat.hasBackup ? (
                                <span className="text-slate-500">دارای بکاپ قبلی</span>
                              ) : (
                                <span className="text-slate-400">—</span>
                              )}
                            </td>
                            <td className="py-2.5 px-3 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleExtractItem({ id: cat.id, url: cat.url })}
                                  className="px-2.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-50 border border-rose-200 rounded-md transition-colors"
                                >
                                  انتخاب و بارگذاری
                                </button>
                                {bState?.generated && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setTargetId(cat.id);
                                      setTargetUrl(cat.url);
                                      setTitle(cat.name);
                                      setResult(bState.generated!);
                                    }}
                                    className="px-2 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md"
                                  >
                                    پیش‌نمایش
                                  </button>
                                )}
                                {cat.hasBackup && (
                                  <button
                                    type="button"
                                    disabled={restoringId === cat.id}
                                    onClick={() => handleRestoreBackup(cat.id)}
                                    className="px-2 py-1 text-xs text-slate-600 hover:text-slate-900 inline-flex items-center gap-1"
                                    title="بازگردانی متن قبلی از بکاپ"
                                  >
                                    <RotateCcw className="w-3 h-3" />
                                    <span>بکاپ</span>
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    : filteredBlogPosts.map((post) => {
                        const bState = batchStates[post.id];
                        const isSelected = targetId === post.id;
                        return (
                          <tr
                            key={post.id}
                            className={isSelected ? 'bg-rose-50/50' : 'hover:bg-slate-50'}
                          >
                            <td className="py-2.5 px-3">
                              <input
                                type="checkbox"
                                checked={selectedIds.includes(post.id)}
                                onChange={() => toggleSelectId(post.id)}
                              />
                            </td>
                            <td className="py-2.5 px-3 font-medium text-slate-900 max-w-xs truncate">
                              <div className="flex items-center gap-2">
                                <span className="truncate">{post.title}</span>
                                <a
                                  href={post.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-slate-400 hover:text-rose-700 shrink-0"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-slate-600">
                              {post.categories.map((c) => c.name).join('، ') || 'بدون دسته'} ·{' '}
                              {post.status === 'publish' ? 'منتشرشده' : 'پیش‌نویس'}
                            </td>
                            <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700">
                              {post.wordCount}
                            </td>
                            <td className="py-2.5 px-3 text-slate-600">
                              {bState ? (
                                <span
                                  className={
                                    bState.status === 'done'
                                      ? 'text-emerald-700 font-medium'
                                      : bState.status === 'error'
                                      ? 'text-red-700'
                                      : 'text-slate-700'
                                  }
                                >
                                  {bState.message}
                                </span>
                              ) : post.hasBackup ? (
                                <span className="text-slate-500">دارای بکاپ قبلی</span>
                              ) : (
                                <span className="text-slate-400">—</span>
                              )}
                            </td>
                            <td className="py-2.5 px-3 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleExtractItem({ id: post.id, url: post.url })}
                                  className="px-2.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-50 border border-rose-200 rounded-md transition-colors"
                                >
                                  انتخاب و بارگذاری
                                </button>
                                {bState?.generated && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setTargetId(post.id);
                                      setTargetUrl(post.url);
                                      setTitle(post.title);
                                      setResult(bState.generated!);
                                    }}
                                    className="px-2 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md"
                                  >
                                    پیش‌نمایش
                                  </button>
                                )}
                                {post.hasBackup && (
                                  <button
                                    type="button"
                                    disabled={restoringId === post.id}
                                    onClick={() => handleRestoreBackup(post.id)}
                                    className="px-2 py-1 text-xs text-slate-600 hover:text-slate-900 inline-flex items-center gap-1"
                                  >
                                    <RotateCcw className="w-3 h-3" />
                                    <span>بکاپ</span>
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* Main 2-Column Workspace: Editor & Settings (Right in RTL) + Live Preview & 8-Rule Audit (Left in RTL) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left/Input Column (5 cols) */}
        <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-5">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {operationMode === 'update'
                ? domain === 'product_cat'
                  ? 'ورودی بروزرسانی دسته‌بندی محصول ووکامرس'
                  : 'ورودی بروزرسانی مقاله وبلاگ'
                : domain === 'product_cat'
                ? 'ساخت و نگارش دسته‌بندی محصول جدید ووکامرس'
                : 'نگارش و ثبت مقاله وبلاگ جدید'}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {operationMode === 'update'
                ? 'لینک صفحه را بخوانید یا از جدول بالا انتخاب کنید؛ تمام ۸ قانون سئو تیروژ به‌صورت خودکار اعمال می‌شود.'
                : 'عنوان دقیق H1 و جزئیات موضوع را وارد کنید تا محتوای کامل از صفر تولید و مستقیماً روی سایت مقصد ثبت شود.'}
            </p>
          </div>

          {/* URL Extractor in Update Mode */}
          {operationMode === 'update' && (
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700">
                خواندن مستقیم از لینک صفحه (URL)
              </label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1 min-w-0">
                  <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    dir="ltr"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder={
                      domain === 'product_cat'
                        ? 'https://site.com/product-category/...'
                        : 'https://site.com/blog/...'
                    }
                    className="w-full pl-8 pr-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-rose-600 text-left"
                  />
                </div>
                <button
                  type="button"
                  disabled={extracting || !urlInput.trim()}
                  onClick={() => handleExtractItem({ url: urlInput.trim() })}
                  className="px-3.5 py-2 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  {extracting ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
                  )}
                  <span>خواندن لینک</span>
                </button>
              </div>
              {sourceNote && <div className="text-[11px] text-emerald-700">{sourceNote}</div>}
              {extractError && <div className="text-[11px] text-red-700">{extractError}</div>}
            </div>
          )}

          {/* Core H1 Title / Category Name */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                {domain === 'product_cat'
                  ? 'نام دسته‌بندی محصول (کلمه کلیدی اصلی ثابت — دقیقاً H1)'
                  : 'عنوان مقاله وبلاگ (کلمه کلیدی اصلی ثابت — دقیقاً H1)'}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  domain === 'product_cat'
                    ? 'مثلاً: کرم ضد آفتاب پوست چرب'
                    : 'مثلاً: راهنمای کامل روتین پوست چرب و مستعد جوش'
                }
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-rose-600"
              />
            </div>

            {/* Extra fields for Create Mode (Slug + Parent Category / Blog Category) */}
            {operationMode === 'create' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    نامک URL (Slug — اختیاری)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={slugInput}
                    onChange={(e) => setSlugInput(e.target.value)}
                    placeholder="oily-skin-sunscreen"
                    className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-rose-600 text-left"
                  />
                </div>

                {domain === 'product_cat' ? (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      دسته‌بندی مادر در ووکامرس
                    </label>
                    <select
                      value={parentCatId}
                      onChange={(e) => setParentCatId(Number(e.target.value))}
                      className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                    >
                      <option value={0}>بدون دسته مادر (سطح اول)</option>
                      {productCats.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      دسته‌بندی مقاله در وبلاگ
                    </label>
                    <select
                      value={selectedBlogCatIds[0] || 0}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setSelectedBlogCatIds(val > 0 ? [val] : []);
                      }}
                      className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                    >
                      <option value={0}>دسته پیش‌فرض وردپرس</option>
                      {blogCats.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                کلمات کلیدی فرعی پیشنهادی (جدا با ویرگول — اختیاری)
              </label>
              <input
                type="text"
                value={keywordsInput}
                onChange={(e) => setKeywordsInput(e.target.value)}
                placeholder="مثلاً: ضد آفتاب فاقد چربی، ضد آفتاب بی رنگ، کنترل چربی پوست"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-rose-600"
              />
            </div>

            {operationMode === 'update' && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-medium text-slate-700">
                    متن فعلی موجود در صفحه (برای ادغام هوشمند و جلوگیری از تکرار)
                  </label>
                  {hasBackup && targetId > 0 && isConnected && (
                    <button
                      type="button"
                      onClick={() => handleRestoreBackup(targetId)}
                      disabled={restoringId === targetId}
                      className="text-[11px] font-medium text-rose-700 hover:underline inline-flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>بازگردانی بکاپ قبلی</span>
                    </button>
                  )}
                </div>
                <textarea
                  rows={4}
                  value={existingContent}
                  onChange={(e) => setExistingContent(e.target.value)}
                  placeholder="با انتخاب از جدول یا خواندن لینک، متن فعلی اینجا قرار می‌گیرد..."
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-rose-600 leading-6"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                توضیحات یا زاویه نگارش اختصاصی (اختیاری)
              </label>
              <textarea
                rows={2}
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                placeholder={
                  domain === 'product_cat'
                    ? 'مثلاً: روی برندهای معتبر کره‌ای و فرانسوی و تفاوت بافت فلوئیدی و ژل‌کرم تمرکز کن...'
                    : 'مثلاً: نکات کاربردی و اشتباهات رایج مصرف‌کنندگان را دقیق و علمی توضیح بده...'
                }
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-rose-600 leading-6"
              />
            </div>
          </div>

          {/* Tiroojh SEO Settings */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">قالب خروجی</label>
                <select
                  value={outputMode}
                  onChange={(e) => setOutputMode(e.target.value as OutputMode)}
                  className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                >
                  <option value="tiroojh_merged">قالب کامل تیروژ (پاراگراف + ۱۰ باکس)</option>
                  <option value="pure_paragraphs">پاراگراف خالص سئو (بدون کد HTML اضافه)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  تعداد پاراگراف ابتدایی
                </label>
                <select
                  value={paragraphCount}
                  onChange={(e) => setParagraphCount(Number(e.target.value) === 3 ? 3 : 2)}
                  className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                >
                  <option value={3}>۳ پاراگراف ۳ خطی تکمیلی (پیشنهادی)</option>
                  <option value={2}>۲ پاراگراف ۳ خطی</option>
                </select>
              </div>
            </div>

            {outputMode === 'tiroojh_merged' && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-medium text-slate-700">
                    قالب نمایشی جداول و ستون‌ها به کاربر
                  </label>
                  <button
                    type="button"
                    onClick={onOpenTemplates}
                    className="text-[11px] font-semibold text-rose-700 hover:underline"
                  >
                    پیش‌نمایش و مقایسه ۴ قالب
                  </button>
                </div>
                <select
                  value={selectedTheme}
                  onChange={(e) => onSelectTheme(e.target.value as DisplayThemeId)}
                  className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                >
                  {DISPLAY_THEMES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {operationMode === 'update' && outputMode === 'tiroojh_merged' && (
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  نحوه رفتار با محتوای قبلی هنگام آپدیت (حفظ رتبه سئو)
                </label>
                <select
                  value={mergeMode}
                  onChange={(e) => setMergeMode(e.target.value as MergeMode)}
                  className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                >
                  <option value="append_only">
                    حفظ ۱۰۰٪ محتوای قبلی بدون حذف + پیوست قالب جدید و ۳ پاراگراف تکمیلی (پیشنهادی)
                  </option>
                  <option value="merge_styled">
                    حفظ ۱۰۰٪ محتوای قبلی داخل کادر + پیوست قالب جدید در ادامه
                  </option>
                  <option value="smart_merge">
                    بازنویسی و ادغام کامل (جایگزینی متن قبلی — فقط در صورت نیاز)
                  </option>
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  نام برند / فروشگاه (باکس پایانی)
                </label>
                <input
                  type="text"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  حوزه کاری برند (در خلاصه اختصاصی باکس پایانی)
                </label>
                <input
                  type="text"
                  value={brandNiche}
                  onChange={(e) => setBrandNiche(e.target.value)}
                  placeholder="مثلاً: فروشگاه تخصصی لوازم آرایشی و مراقبت پوست"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>
            </div>

            {outputMode === 'tiroojh_merged' && (
              <div>
                <button
                  type="button"
                  onClick={() => setShowSectionToggles((v) => !v)}
                  className="w-full px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-between"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-rose-700" />
                    <span>تنظیم بخش‌های ۱۰گانه قالب تیروژ</span>
                  </span>
                  {showSectionToggles ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                {showSectionToggles && (
                  <div className="mt-2 p-3 bg-slate-50 border border-slate-200 rounded-lg grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SECTION_LABELS.map((sec) => (
                      <label
                        key={sec.key}
                        className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={sections[sec.key]}
                          onChange={(e) =>
                            setSections((prev) => ({ ...prev, [sec.key]: e.target.checked }))
                          }
                        />
                        <span>{sec.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col gap-2 pt-1 text-xs text-slate-700">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={updateSeoMeta}
                  onChange={(e) => setUpdateSeoMeta(e.target.checked)}
                />
                <span>همگام‌سازی خودکار متادیسکریپشن و کلمه کلیدی Yoast SEO و RankMath</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={updateShortDesc}
                  onChange={(e) => setUpdateShortDesc(e.target.checked)}
                />
                <span>
                  {domain === 'product_cat'
                    ? 'ذخیره باکس خلاصه کوتاه دسته‌بندی (_scacb_top_description)'
                    : 'ذخیره چکیده مقاله (post_excerpt)'}
                </span>
              </label>
            </div>
          </div>

          {generateError && (
            <div className="p-3 text-xs rounded-lg bg-red-50 border border-red-200 text-red-900 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" />
              <span>{generateError}</span>
            </div>
          )}

          <button
            type="button"
            disabled={generating}
            onClick={handleGenerate}
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-rose-700 hover:bg-rose-800 disabled:opacity-60 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>در حال نگارش با رعایت ۸ قانون سئو تیروژ...</span>
              </>
            ) : (
              <span>
                {operationMode === 'create'
                  ? domain === 'product_cat'
                    ? 'تولید محتوای سئو دسته‌بندی جدید'
                    : 'نگارش کامل مقاله وبلاگ جدید'
                  : domain === 'product_cat'
                  ? 'تولید محتوای بروزرسانی دسته‌بندی'
                  : 'تولید محتوای بروزرسانی مقاله'}
              </span>
            )}
          </button>
        </div>

        {/* Right/Output Preview & Push Column (7 cols) */}
        <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
          {!result ? (
            <div className="p-12 text-center space-y-3">
              <div className="text-sm font-bold text-slate-900">
                پیش‌نمایش زنده خروجی و گزارش انطباق ۸ قانون سئو تیروژ
              </div>
              <p className="text-xs text-slate-600 max-w-lg mx-auto leading-6">
                پس از تولید محتوا، ظاهر نهایی با قالب انتخابی شما (
                <strong className="text-slate-900">
                  {DISPLAY_THEMES.find((t) => t.id === selectedTheme)?.name}
                </strong>
                )، متادیسکریپشن جداشده با پایپ (۱۴۲ تا ۱۵۵ کاراکتر)، چک‌لیست دقیق ۸ قانون سئو و دکمه ارسال مستقیم به وردپرس اینجا نمایش داده می‌شود.
              </p>
              <div className="pt-3 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[11px] text-slate-500">
                <span>۵ بار کلمه کلیدی اصلی</span>
                <span aria-hidden="true">·</span>
                <span>۰ بار در H2/H3</span>
                <span aria-hidden="true">·</span>
                <span>۰ نیم‌فاصله (ZWNJ)</span>
                <span aria-hidden="true">·</span>
                <span>۰ کلیشه «اگر به دنبال»</span>
                <span aria-hidden="true">·</span>
                <span>۵ کلمه کلیدی فرعی</span>
                <span aria-hidden="true">·</span>
                <span>۵۰۰ تا ۹۰۰ کلمه</span>
              </div>
            </div>
          ) : (
            <>
              {/* Top Action Bar for Pushing directly to Target WordPress Site */}
              <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="inline-flex items-center p-1 bg-white border border-slate-200 rounded-lg self-start">
                  <button
                    type="button"
                    onClick={() => setPreviewTab('visual')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                      previewTab === 'visual'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>پیش‌نمایش ظاهری</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewTab('html')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                      previewTab === 'html'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>کد HTML</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewTab('meta')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                      previewTab === 'meta'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>متا سئو و خلاصه</span>
                  </button>
                </div>

                {/* Push / Create / Update Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  {domain === 'product_cat' ? (
                    <button
                      type="button"
                      disabled={pushing}
                      onClick={() => handlePushToWordPress('publish')}
                      className="px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      {pushing ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Send className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {operationMode === 'create'
                          ? 'ساخت دسته‌بندی جدید در ووکامرس'
                          : 'آپدیت مستقیم دسته‌بندی در ووکامرس'}
                      </span>
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled={pushing}
                        onClick={() => handlePushToWordPress('draft')}
                        className="px-3 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-60 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                      >
                        <span>
                          {operationMode === 'create' ? 'ثبت پیش‌نویس جدید' : 'آپدیت به‌صورت پیش‌نویس'}
                        </span>
                      </button>
                      <button
                        type="button"
                        disabled={pushing}
                        onClick={() => handlePushToWordPress('publish')}
                        className="px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                      >
                        {pushing ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Send className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {operationMode === 'create' ? 'انتشار مستقیم مقاله جدید' : 'انتشار آپدیت در وبلاگ'}
                        </span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {pushFeedback && (
                <div
                  className={`px-4 py-3 text-xs border-b flex flex-wrap items-center justify-between gap-2 ${
                    pushFeedback.ok
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-red-50 border-red-200 text-red-900'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {pushFeedback.ok ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-700 shrink-0" />
                    )}
                    <span>{pushFeedback.message}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {pushFeedback.permalink && (
                      <a
                        href={pushFeedback.permalink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline inline-flex items-center gap-1"
                      >
                        <span>مشاهده در سایت</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {pushFeedback.editLink && (
                      <a
                        href={pushFeedback.editLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline inline-flex items-center gap-1"
                      >
                        <span>ویرایش در وردپرس</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* 8-Rule Tiroojh SEO Compliance Audit Bar */}
              {audit && (
                <div className="px-4 py-3 bg-white border-b border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs tabular-nums">
                  <div>
                    <div className="text-[11px] text-slate-500">حجم کل محتوا</div>
                    <div
                      className={`font-semibold mt-0.5 ${
                        result.wordCount >= 480 && result.wordCount <= 960
                          ? 'text-emerald-700'
                          : 'text-amber-700'
                      }`}
                    >
                      {result.wordCount} کلمه (هدف ۵۰۰–۹۰۰)
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500">تکرار کلمه کلیدی اصلی</div>
                    <div
                      className={`font-semibold mt-0.5 ${
                        audit.mainKeywordCount >= 4 && audit.mainKeywordCount <= 6
                          ? 'text-emerald-700'
                          : 'text-amber-700'
                      }`}
                    >
                      {audit.mainKeywordCount} بار · {audit.startsWithPrimary ? 'شروع با H1' : 'بررسی شروع'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500">نیم‌فاصله / کلیشه / هدینگ</div>
                    <div
                      className={`font-semibold mt-0.5 ${
                        audit.zwnjCount === 0 && audit.bannedClicheCount === 0 && audit.headingsClean
                          ? 'text-emerald-700'
                          : 'text-red-700'
                      }`}
                    >
                      ZWNJ: {audit.zwnjCount} · کلیشه: {audit.bannedClicheCount} · H2/H3:{' '}
                      {audit.headingsClean ? 'پاک' : 'خطا'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500">متا سئو و کلمات فرعی</div>
                    <div
                      className={`font-semibold mt-0.5 ${
                        audit.metaLength >= 130 && audit.metaLength <= 155
                          ? 'text-emerald-700'
                          : 'text-amber-700'
                      }`}
                    >
                      متا: {audit.metaLength}/155 · فرعی: {audit.secondaryKeywordCount}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab Content */}
              <div className="p-5 overflow-y-auto max-h-[760px]">
                {previewTab === 'visual' && (
                  <div className="space-y-4">
                    {operationMode === 'update' && mergeMode !== 'smart_merge' && (
                      <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 leading-6">
                        <strong>حفظ ۱۰۰٪ محتوای فعلی:</strong> متن و ساختار قبلی این صفحه بدون هیچ تغییری روی سایت باقی می‌ماند و بسته تکمیلی زیر (شامل {result.paragraphCount} پاراگراف ۳ خطی جدید + قالب انتخابی و خلاصه اختصاصی باکس پایانی) دقیقاً در ادامه آن پیوست می‌شود.
                      </div>
                    )}
                    {result.seoAngleSummary && (
                      <div className="text-xs text-slate-600 pb-3 border-b border-slate-100">
                        <strong className="text-slate-900">زاویه تخصصی محتوا:</strong>{' '}
                        {result.seoAngleSummary}
                      </div>
                    )}
                    <div
                      dir="rtl"
                      className="text-sm text-slate-900"
                      dangerouslySetInnerHTML={{ __html: result.html }}
                    />
                  </div>
                )}

                {previewTab === 'html' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-600">
                        کد HTML فشرده‌شده (مقاوم در برابر wpautop و کاملاً بدون نیم‌فاصله)
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy('html', result.html)}
                        className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg inline-flex items-center gap-1.5"
                      >
                        {copiedKey === 'html' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedKey === 'html' ? 'کپی شد' : 'کپی HTML'}</span>
                      </button>
                    </div>
                    <pre
                      dir="ltr"
                      className="p-4 text-[12px] leading-6 font-mono text-slate-100 bg-slate-950 rounded-lg overflow-x-auto whitespace-pre-wrap break-words text-left"
                    >
                      {result.html}
                    </pre>
                  </div>
                )}

                {previewTab === 'meta' && (
                  <div className="space-y-5 text-xs">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-800">
                          متادیسکریپشن سئو (فرمت پایپ — {result.metaDescription.length} / 155 کاراکتر)
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy('meta', result.metaDescription)}
                          className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md inline-flex items-center gap-1"
                        >
                          {copiedKey === 'meta' ? (
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{copiedKey === 'meta' ? 'کپی شد' : 'کپی'}</span>
                        </button>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 leading-6">
                        {result.metaDescription}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
                      <div>
                        <div className="text-slate-500 mb-1">نام انگلیسی (Meta Field)</div>
                        <div className="font-mono text-slate-900" dir="ltr">
                          {result.englishName || '—'}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-500 mb-1">نامک پیشنهادی (Slug)</div>
                        <div className="font-mono text-slate-900" dir="ltr">
                          {result.suggestedSlug || '—'}
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100">
                      <div className="text-slate-500 mb-1.5">کلمه کلیدی اصلی و ۵ کلمه کلیدی فرعی</div>
                      <div className="text-slate-900 leading-7">
                        <strong>اصلی:</strong> {result.mainKeywords.join('، ')}
                        <br />
                        <strong>فرعی:</strong> {result.secondaryKeywords.join(' · ') || '—'}
                      </div>
                    </div>

                    {result.shortDescriptionHtml && (
                      <div className="pt-3 border-t border-slate-100 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-slate-800">
                            {domain === 'product_cat'
                              ? 'باکس خلاصه کوتاه دسته‌بندی'
                              : 'خلاصه و چکیده مقاله (Excerpt)'}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy('short', result.shortDescriptionHtml)}
                            className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md inline-flex items-center gap-1"
                          >
                            {copiedKey === 'short' ? (
                              <Check className="w-3.5 h-3.5 text-emerald-700" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            <span>{copiedKey === 'short' ? 'کپی شد' : 'کپی'}</span>
                          </button>
                        </div>
                        <div
                          dir="rtl"
                          dangerouslySetInnerHTML={{ __html: result.shortDescriptionHtml }}
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
