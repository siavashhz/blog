import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import express from 'express';
import * as cheerio from 'cheerio';
import JSZip from 'jszip';
import { GoogleGenAI } from '@google/genai';
import {
  buildMergedAppendHtml,
  buildShortDescriptionHtml,
  DEFAULT_TIROOJH_SECTIONS,
  enforceMetaDescription,
  removeHalfSpaces,
  sanitizeHalfSpacesDeep,
  stripBannedPhrasesDeep,
  stripTagsPlain,
  type ContentDomain,
  type DisplayThemeId,
  type MergeMode,
  type OutputMode,
  type TiroojhSectionToggles,
  type TiroojhStructuredPayload,
} from './shared/tiroojhTemplate.ts';
import { buildWpPluginFiles, CURRENT_PLUGIN_VERSION } from './shared/wpPluginFiles.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 3000;
const SYNC_CONFIG_FILE = path.resolve(__dirname, '.scacb-sync-config.json');

interface UnifiedSyncConfig {
  unifiedKey: string;
  siteUrl: string;
  connected: boolean;
  siteName: string;
  pluginVersion: string;
  wooActive: boolean;
  productCatCount: number;
  blogPostCount: number;
  lastHeartbeat: string | null;
  lastError: string | null;
  processedJobsCount: number;
}

interface ApiLogRecord {
  id: string;
  timestamp: string;
  source: 'wordpress_plugin' | 'web_studio';
  siteUrl: string;
  targetUrl: string;
  title: string;
  domain: ContentDomain;
  operationMode: 'update' | 'create';
  paragraphCount: number;
  wordCount: number;
  noveltyScore: number;
  zwnjCount: number;
  pushedAction?: 'updated' | 'created' | 'restored';
  pushedStatus?: string;
}

const generationLogs: ApiLogRecord[] = [];
let pollingInFlight = false;

function generateUnifiedKey(): string {
  return `scacb_${crypto.randomBytes(14).toString('hex')}`;
}

function normalizeSiteUrl(raw: string): string {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProto);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
    return `${parsed.origin}${parsed.pathname.replace(/\/+$/, '')}`;
  } catch {
    return '';
  }
}

function loadSyncConfig(): UnifiedSyncConfig {
  try {
    if (fs.existsSync(SYNC_CONFIG_FILE)) {
      const raw = JSON.parse(fs.readFileSync(SYNC_CONFIG_FILE, 'utf-8'));
      if (raw && typeof raw.unifiedKey === 'string' && raw.unifiedKey.trim().length >= 8) {
        return {
          unifiedKey: raw.unifiedKey.trim(),
          siteUrl: typeof raw.siteUrl === 'string' ? raw.siteUrl : '',
          connected: Boolean(raw.connected && raw.siteUrl),
          siteName: typeof raw.siteName === 'string' ? raw.siteName : '',
          pluginVersion: typeof raw.pluginVersion === 'string' ? raw.pluginVersion : '',
          wooActive: Boolean(raw.wooActive),
          productCatCount: Number(raw.productCatCount || 0),
          blogPostCount: Number(raw.blogPostCount || 0),
          lastHeartbeat: typeof raw.lastHeartbeat === 'string' ? raw.lastHeartbeat : null,
          lastError: null,
          processedJobsCount: Number(raw.processedJobsCount || 0),
        };
      }
    }
  } catch {
    // fallback to fresh config
  }
  const fresh: UnifiedSyncConfig = {
    unifiedKey: generateUnifiedKey(),
    siteUrl: '',
    connected: false,
    siteName: '',
    pluginVersion: '',
    wooActive: false,
    productCatCount: 0,
    blogPostCount: 0,
    lastHeartbeat: null,
    lastError: null,
    processedJobsCount: 0,
  };
  saveSyncConfig(fresh);
  return fresh;
}

function saveSyncConfig(cfg: UnifiedSyncConfig): void {
  try {
    fs.writeFileSync(SYNC_CONFIG_FILE, JSON.stringify(cfg, null, 2), 'utf-8');
  } catch {
    // ignore read-only fs errors
  }
}

let syncConfig: UnifiedSyncConfig = loadSyncConfig();

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('کلید GEMINI_API_KEY روی سرور تنظیم نشده است.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function getBaseUrl(req: express.Request): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && envUrl !== 'MY_APP_URL') {
    return envUrl.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`.replace(/\/+$/, '');
}

function stripHalfSpacesAndExtraCode(input: string): string {
  return removeHalfSpaces(input)
    .replace(/```[a-zA-Z]*\s*/g, '')
    .replace(/```/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\*\*|__/g, '')
    .replace(/^#+\s*/gm, '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

function countZwnj(text: string): number {
  const m = String(text || '').match(/[\u200B-\u200D\uFEFF]/g);
  return m ? m.length : 0;
}

function countWords(text: string): number {
  const plain = stripTagsPlain(text);
  if (!plain) return 0;
  return plain.split(/\s+/).filter(Boolean).length;
}

function countPhraseOccurrences(haystack: string, needle: string): number {
  if (!haystack || !needle) return 0;
  const esc = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return (haystack.match(new RegExp(esc, 'gi')) || []).length;
}

function computeNoveltyScore(existingText: string, newText: string): number {
  const norm = (s: string) =>
    stripTagsPlain(s)
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2);

  const existingWords = norm(existingText);
  const newWords = norm(newText);
  if (newWords.length === 0) return 0;
  if (existingWords.length < 10) return 100;

  const existingBigrams = new Set<string>();
  for (let i = 0; i < existingWords.length - 1; i++) {
    existingBigrams.add(`${existingWords[i]} ${existingWords[i + 1]}`);
  }
  let repeated = 0;
  let total = 0;
  for (let i = 0; i < newWords.length - 1; i++) {
    total++;
    if (existingBigrams.has(`${newWords[i]} ${newWords[i + 1]}`)) {
      repeated++;
    }
  }
  if (total === 0) return 100;
  return Math.max(0, Math.min(100, Math.round((1 - repeated / total) * 100)));
}

function sanitizeSlug(raw: string, fallbackTitle: string): string {
  const base = String(raw || '').trim() || String(fallbackTitle || '').trim();
  const clean = removeHalfSpaces(base)
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return clean.slice(0, 70);
}

function sleepMs(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function stripJsonCodeFences(raw: string): string {
  return String(raw || '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

function formatGeminiError(error: unknown): { status: number; message: string } {
  const msg = error instanceof Error ? error.message : String(error || '');
  if (/API_KEY_INVALID|403|PERMISSION_DENIED/i.test(msg)) {
    return {
      status: 403,
      message: 'کلید Gemini API معتبر نیست یا دسترسی لازم را ندارد. لطفاً تنظیمات Secrets را بررسی کنید.',
    };
  }
  if (/429|RESOURCE_EXHAUSTED|quota/i.test(msg)) {
    return {
      status: 429,
      message: 'سقف درخواست‌های هوش مصنوعی موقتاً پر شده است. چند لحظه صبر کنید و مجدد تلاش نمایید.',
    };
  }
  if (/503|UNAVAILABLE|overloaded|timeout/i.test(msg)) {
    return {
      status: 503,
      message: 'سرویس هوش مصنوعی موقتاً شلوغ است. لطفاً چند ثانیه بعد دوباره تلاش کنید.',
    };
  }
  return {
    status: 500,
    message: msg || 'خطا در تولید محتوای سئو.',
  };
}

async function generateJsonWithInteractions(
  ai: GoogleGenAI,
  userPrompt: string,
  systemInstruction: string,
  schema: Record<string, unknown>
): Promise<string> {
  const models = ['gemini-helium', 'gemini-3.5-flash-lite'];
  let lastError: unknown = null;

  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const interaction = await ai.interactions.create({
          model,
          input: userPrompt,
          system_instruction: systemInstruction,
          store: false,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema,
          },
        });

        const text = stripJsonCodeFences(interaction.output_text || '');
        if (!text) {
          throw new Error('پاسخ خالی از مدل دریافت شد.');
        }
        JSON.parse(text);
        return text;
      } catch (err) {
        lastError = err;
        const raw = err instanceof Error ? err.message : String(err);
        if (/403|API_KEY_INVALID|PERMISSION_DENIED/i.test(raw)) {
          throw err;
        }
        if (attempt === 0) {
          await sleepMs(700);
        }
      }
    }
  }
  throw lastError || new Error('خطا در تولید خروجی ساختاریافته سئو.');
}

async function scrapeExternalUrlFallback(targetUrl: string, domainHint?: ContentDomain) {
  const parsed = new URL(targetUrl);
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('فقط لینک‌های http و https پشتیبانی می‌شوند.');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 14000);
  try {
    const resp = await fetch(targetUrl, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; TiroojhSeoStudio/1.0)',
        Accept: 'text/html,application/xhtml+xml',
      },
    });
    if (!resp.ok) {
      throw new Error(`صفحه هدف در دسترس نیست (HTTP ${resp.status}).`);
    }
    const html = await resp.text();
    const $ = cheerio.load(html);
    $('script, style, nav, footer, header, noscript, iframe, form').remove();

    const h1 = stripTagsPlain($('h1').first().text());
    const pageTitle = stripTagsPlain($('title').first().text().split('|')[0].split('-')[0] || '');
    const title = h1 || pageTitle || 'بدون عنوان';
    const metaDesc = stripTagsPlain($('meta[name="description"]').attr('content') || '');
    const metaKw = ($('meta[name="keywords"]').attr('content') || '')
      .split(/[,،]/)
      .map((s) => stripTagsPlain(s))
      .filter(Boolean);

    const isLikelyCat =
      domainHint === 'product_cat' ||
      /product-category|product_cat|category-product/i.test(targetUrl) ||
      $('.term-description, .woocommerce-products-header').length > 0;

    let bodyText = '';
    if (isLikelyCat) {
      bodyText = stripTagsPlain(
        $('.term-description, .woocommerce-products-header__description, .category-description')
          .first()
          .text()
      );
    } else {
      bodyText = stripTagsPlain(
        $('article .entry-content, .post-content, main article, article, main').first().text()
      );
    }

    const sampleProducts: string[] = [];
    if (isLikelyCat) {
      $('.woocommerce-loop-product__title, .product-title, ul.products li h2')
        .slice(0, 8)
        .each((_, el) => {
          const t = stripTagsPlain($(el).text());
          if (t) sampleProducts.push(t);
        });
    }

    return {
      domain: (domainHint || (isLikelyCat ? 'product_cat' : 'blog_post')) as ContentDomain,
      id: 0,
      url: targetUrl,
      title,
      slug: decodeURIComponent(parsed.pathname.split('/').filter(Boolean).pop() || ''),
      keywords: metaKw.slice(0, 8),
      existingContent: bodyText.slice(0, 8000),
      wordCount: countWords(bodyText),
      metaDescription: metaDesc,
      sampleProducts,
      sourceMethod: 'External HTML Extractor',
      hasBackup: false,
    };
  } finally {
    clearTimeout(timeout);
  }
}

interface SeoGenerationInput {
  domain: ContentDomain;
  operationMode: 'update' | 'create';
  url?: string;
  title: string;
  keywords?: string[];
  existingContent?: string;
  sampleProducts?: string[];
  instruction?: string;
  paragraphCount?: number;
  outputMode?: OutputMode;
  displayTheme?: DisplayThemeId;
  mergeMode?: MergeMode;
  storeName?: string;
  brandNiche?: string;
  sections?: Partial<TiroojhSectionToggles>;
  siteUrl?: string;
  source?: 'wordpress_plugin' | 'web_studio';
}

function normalizeDisplayTheme(raw: unknown): DisplayThemeId {
  if (
    raw === 'editorial_magazine' ||
    raw === 'minimal_swiss' ||
    raw === 'soft_bento' ||
    raw === 'classic_tiroojh'
  ) {
    return raw;
  }
  return 'editorial_magazine';
}

async function runSeoGeneration(input: SeoGenerationInput) {
  const domain: ContentDomain = input.domain === 'blog_post' ? 'blog_post' : 'product_cat';
  const operationMode: 'update' | 'create' = input.operationMode === 'create' ? 'create' : 'update';
  const outputMode: OutputMode =
    input.outputMode === 'pure_paragraphs' ? 'pure_paragraphs' : 'tiroojh_merged';
  const displayTheme: DisplayThemeId = normalizeDisplayTheme(input.displayTheme);
  const mergeMode: MergeMode =
    input.mergeMode === 'smart_merge'
      ? 'smart_merge'
      : input.mergeMode === 'merge_styled'
      ? 'merge_styled'
      : 'append_only';
  const paragraphCount: 2 | 3 = Number(input.paragraphCount) === 2 ? 2 : 3;
  const storeName = stripTagsPlain(input.storeName || 'فروشگاه لوازم آرایشی تیروژ');
  const brandNiche = stripTagsPlain(
    input.brandNiche || 'فروشگاه تخصصی لوازم آرایشی، مراقبت پوست و مو'
  );
  const title = stripTagsPlain(input.title || '');
  const exactH1Keyword = title;
  const existingContent = stripTagsPlain(input.existingContent || '');
  const sampleProducts = (Array.isArray(input.sampleProducts) ? input.sampleProducts : [])
    .map(stripTagsPlain)
    .filter(Boolean)
    .slice(0, 8);
  const keywords = (Array.isArray(input.keywords) ? input.keywords : [])
    .map(stripTagsPlain)
    .filter(Boolean);
  const secondaryHintKeywords = keywords
    .filter((k) => k !== exactH1Keyword && !k.includes(exactH1Keyword))
    .slice(0, 8);
  const instruction = stripTagsPlain(input.instruction || '');

  const sections: TiroojhSectionToggles = {
    ...DEFAULT_TIROOJH_SECTIONS,
    ...(input.sections || {}),
  };

  if (!exactH1Keyword) {
    throw new Error(
      domain === 'product_cat'
        ? 'نام دسته‌بندی محصول (عنوان H1) الزامی است.'
        : 'عنوان مقاله وبلاگ (عنوان H1) الزامی است.'
    );
  }

  const ai = getGeminiClient();
  const isCategory = domain === 'product_cat';
  const domainLabel = isCategory ? 'دسته‌بندی محصولات ووکامرس' : 'مقاله وبلاگ وردپرس';
  const isCreate = operationMode === 'create';

  // =========================================================================
  // MODE A: Pure Paragraphs Only (<p>...</p>, zero extra HTML/CSS, zero ZWNJ)
  // =========================================================================
  if (outputMode === 'pure_paragraphs') {
    const systemInstruction = `شما یک کارشناس باتجربه پوست، مو، آرایش و زیبایی و متخصص ارشد سئو تکنیکال فارسی هستید.
وظیفه شما ${isCreate ? `نگارش جدید دقیقاً ${paragraphCount} پاراگراف تخصصی و سئو شده برای این ${domainLabel}` : `نوشتن دقیقاً ${paragraphCount} پاراگراف جدید، غیرتکراری و تخصصی در ادامه متن فعلی این ${domainLabel}`} است.

قوانین اجباری و غیرقابل نقض:
1. کلمه کلیدی اصلی دقیقاً عنوان H1 صفحه است: «${exactH1Keyword}».
2. دقیقاً ${paragraphCount} پاراگراف بنویس و هر پاراگراف حتماً حداقل ۳ خط کامل (۶۵ تا ۸۵ کلمه)، پرمغز و تخصصی باشد.
3. شروع اولین جمله پاراگراف اول حتماً و مستقیماً با خود کلمه کلیدی اصلی («${exactH1Keyword}») آغاز شود و بار دوم دقیقاً در وسط‌های پاراگراف دوم بیاید.
4. لحن متن: نه خیلی رسمی و کتابی، نه خیلی محاوره‌ای؛ لحن یک کارشناس واقعی و مسلط که راحت، شفاف و تخصصی راهنمایی می کند.
5. از یاوه‌گویی، پرحرفی و کلیشه‌های ماشینی مطلقاً خودداری کن: هرگز از «اگر به دنبال»، «کسانی که به دنبال»، «در دنیای امروز»، «امروزه»، «بدون شک»، «تحولی شگرف»، «به ارمغان می آورد»، «انتخاب یک محصول استاندارد» استفاده نکن.
6. قانون مطلق نیم‌فاصله: هرگز از نیم‌فاصله (U+200C) استفاده نکن! همیشه با فاصله معمولی بنویس («می شود»، «ویژگی ها»، «دسته بندی»، «پوست های»). هیچ تگ HTML، مارک‌داون، ایموجی یا لینک قرار نده.`;

    const userPrompt = `اطلاعات صفحه هدف:
- بخش: ${domainLabel}
- حالت عملیات: ${isCreate ? 'تولید و نگارش محتوای جدید از صفر' : 'بروزرسانی و تکمیل محتوای موجود'}
- کلمه کلیدی اصلی (دقیقاً عنوان H1): ${exactH1Keyword}
- کلمات کلیدی فرعی پیشنهادی: ${secondaryHintKeywords.length > 0 ? secondaryHintKeywords.join('، ') : 'استخراج هوشمند ۵ عبارت مرتبط واقعی'}
${sampleProducts.length > 0 ? `- نمونه محصولات واقعی داخل این دسته‌بندی: ${sampleProducts.join(' | ')}` : ''}
- دستور اختصاصی کاربر: ${instruction || 'مستقیم، کاربردی و تخصصی بنویس.'}
${!isCreate && existingContent ? `\nمتن فعلی موجود (برای مطالعه و پرهیز از تکرار):\n"""\n${existingContent.slice(0, 6000)}\n"""` : ''}

اکنون دقیقاً ${paragraphCount} پاراگراف خالص فارسی (هر کدام ۶۵ تا ۸۵ کلمه)، بدون نیم‌فاصله و بدون کلیشه تولید کن؛ پاراگراف اول دقیقاً با «${exactH1Keyword}» شروع شود.`;

    const rawJson = await generateJsonWithInteractions(ai, userPrompt, systemInstruction, {
      type: 'object',
      properties: {
        paragraphs: { type: 'array', items: { type: 'string' } },
        mainKeywords: { type: 'array', items: { type: 'string' } },
        secondaryKeywords: { type: 'array', items: { type: 'string' } },
        metaDescription: { type: 'string' },
        englishName: { type: 'string' },
        suggestedSlug: { type: 'string' },
        seoAngleSummary: { type: 'string' },
      },
      required: [
        'paragraphs',
        'mainKeywords',
        'secondaryKeywords',
        'metaDescription',
        'englishName',
        'suggestedSlug',
        'seoAngleSummary',
      ],
    });

    const parsed = stripBannedPhrasesDeep(
      sanitizeHalfSpacesDeep(JSON.parse(rawJson) as TiroojhStructuredPayload)
    );
    const cleanParagraphs = (Array.isArray(parsed.paragraphs) ? parsed.paragraphs : [])
      .map((p) => stripHalfSpacesAndExtraCode(p))
      .filter(Boolean)
      .slice(0, paragraphCount);

    if (cleanParagraphs.length === 0) {
      throw new Error('مدل خروجی معتبری تولید نکرد.');
    }

    if (!cleanParagraphs[0].startsWith(exactH1Keyword)) {
      cleanParagraphs[0] = `${exactH1Keyword} ${cleanParagraphs[0]}`;
    }

    const pureHtml = cleanParagraphs.map((p) => `<p>${p}</p>`).join('\n\n');
    const plainNewText = cleanParagraphs.join(' ');
    const secKws = Array.from(
      new Set(
        (parsed.secondaryKeywords || [])
          .map((k) => stripTagsPlain(k).replace(/^(?:خرید|قیمت)\s+/i, '').trim())
          .filter((k) => k && k !== exactH1Keyword && !k.includes(exactH1Keyword))
      )
    ).slice(0, 5);

    const metaDescription = enforceMetaDescription(
      parsed.metaDescription || '',
      exactH1Keyword,
      secKws,
      storeName,
      domain
    );

    const zwnjCount = countZwnj(pureHtml);
    const wordCount = countWords(plainNewText);
    const noveltyScore = isCreate ? 100 : computeNoveltyScore(existingContent, plainNewText);
    const englishName = stripTagsPlain(parsed.englishName || '');
    const suggestedSlug = sanitizeSlug(parsed.suggestedSlug || englishName, exactH1Keyword);

    const logSource = input.source || (input.siteUrl ? 'wordpress_plugin' : 'web_studio');
    generationLogs.unshift({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
      source: logSource,
      siteUrl: input.siteUrl || syncConfig.siteUrl || 'استودیو وب',
      targetUrl: input.url || (isCreate ? 'محتوای جدید' : 'ورودی دستی'),
      title: exactH1Keyword,
      domain,
      operationMode,
      paragraphCount: cleanParagraphs.length,
      wordCount,
      noveltyScore,
      zwnjCount,
    });
    if (generationLogs.length > 60) generationLogs.length = 60;

    return {
      domain,
      operationMode,
      html: pureHtml,
      paragraphs: cleanParagraphs,
      paragraphCount: cleanParagraphs.length,
      wordCount,
      zwnjCount,
      extraCodeCount: 0,
      noveltyScore,
      keywordsUsed: [exactH1Keyword, ...secKws],
      seoAngleSummary: stripHalfSpacesAndExtraCode(parsed.seoAngleSummary || ''),
      outputMode: 'pure_paragraphs' as OutputMode,
      displayTheme,
      metaDescription,
      englishName,
      suggestedSlug,
      shortDescriptionHtml: '',
      mainKeywords: [exactH1Keyword],
      secondaryKeywords: secKws,
      seoAudit: {
        mainKeyword: exactH1Keyword,
        mainKeywordCount: countPhraseOccurrences(plainNewText, exactH1Keyword),
        secondaryKeywordCount: secKws.length,
        metaLength: metaDescription.length,
        sectionCount: 1,
        headingsClean: true,
        bannedClicheCount: countPhraseOccurrences(plainNewText, 'اگر به دنبال'),
        zwnjCount,
        startsWithPrimary: plainNewText.trim().startsWith(exactH1Keyword),
      },
    };
  }

  // =========================================================================
  // MODE B (DEFAULT): Full Tiroojh SEO Visual Pattern + All 8 Strict SEO Rules
  // =========================================================================
  const hasExisting = !isCreate && existingContent.trim().length > 25;
  const isSmartMerge = !isCreate && mergeMode === 'smart_merge' && hasExisting;

  const strategyBlock = isCreate
    ? `حالت عملیات: **تولید و نگارش کامل محتوای جدید از صفر** برای این ${domainLabel}. محتوا باید یکپارچه، جامع، غیرکلیشه‌ای و آماده انتشار فوری در وردپرس/ووکامرس با قالب سئویی تیروژ باشد.`
    : isSmartMerge
    ? `استراتژی ادغام هوشمند بدون تکرار:
الف) کل متن فعلی صفحه را بخوان و تمام اطلاعات واقعی، نکات تخصصی، برندها یا کاربردهای مهم آن را حفظ و بروزرسانی کن.
ب) اطلاعات قبلی و جدید را یکپارچه در ساختار قالب تیروژ ادغام کن تا هیچ بخش یا جمله‌ای دو بار تکرار نشود.`
    : `استراتژی حفظ کامل محتوای قبلی و پیوست تکمیلی (حفظ ۱۰۰٪ رتبه سئو):
- محتوای فعلی موجود در سایت به‌هیچ‌وجه حذف یا بازنویسی نمی‌شود و عیناً روی صفحه باقی می‌ماند.
- وظیفه تو تولید **دقیقاً ${paragraphCount} پاراگراف ۳ خطی کاملاً جدید، تکمیل‌کننده و غیرتکراری** به همراه بلوک‌های ساختاریافته قالب جدید است که دقیقاً در ادامه متن قبلی پیوست می‌شود.
- متن قبلی صفحه را با دقت بخوان و هیچ جمله، تعریف یا نکته‌ای را که قبلاً گفته شده دوباره تکرار نکن؛ بلکه زوایای جدید، تکمیلی و تخصصی بر اساس کلمه کلیدی اصلی (H1) و کلمات کلیدی فرعی همین ${domainLabel} بنویس.`;

  const domainSpecificGuidance = isCategory
    ? `محتوا برای صفحه **دسته‌بندی محصولات ووکامرس** («${exactH1Keyword}») نوشته می‌شود:
- به جای صحبت درباره یک تک‌محصول، راهنمای تخصصی، کاربردی و خریدمحور برای کل این دسته محصول (انواع، معیارهای انتخاب، تفاوت‌ها، مناسب چه نوع پوست/مو/نیازی، ترکیبات کلیدی رایج در این دسته، نکات تشخیص اصل و جایگاه این دسته در روتین) بنویس.
- در پاراگراف پایانی (closingParagraph) دقیقاً یک جمله کوتاه و قانع‌کننده برای خرید محصولات این دسته‌بندی با شامل کردن ۱ بار <strong>${exactH1Keyword}</strong> بنویس.
- در فیلد closingSummary دقیقاً ۲ تا ۳ جمله (۴۵ تا ۶۵ کلمه) به‌عنوان **خلاصه اختصاصی و یکتای همین دسته‌بندی («${exactH1Keyword}»)** بنویس و به‌صورت طبیعی نام برند (**${storeName}**) و حوزه کاری آن (**${brandNiche}**) را در جمع‌بندی قرار بده. مطلقاً متن عمومی، ثابت یا تکراری فروشگاهی ننویس!
- برای متادیسکریپشن (metaDescription) الگوی تجاری جداشده با « | » را رعایت کن (۲ بار «${exactH1Keyword}» شامل «خرید ${exactH1Keyword} با بهترین قیمت» + نزدیک‌ترین کلمات کلیدی فرعی با «قیمت»، «خرید»، «اصل»).`
    : `محتوا برای **مقاله وبلاگ وردپرس** («${exactH1Keyword}») نوشته می‌شود:
- مقاله باید کاملاً آموزشی، تخصصی، ساختاریافته و کاربردی باشد (خلاصه سریع مقاله، مناسب چه کاربرانی است، شاخص‌های کلیدی ارزیابی، مزایا و نتایج، تجربه واقعی کاربران، عوامل کلیدی و اشتباهات رایج/هشدارها، مراحل اجرایی گام‌به‌گام، جایگاه در برنامه/روتین و ۵ پرسش پرتکرار).
- در پاراگراف پایانی (closingParagraph) دقیقاً یک جمله جمع‌بندی تخصصی و کاربردی با شامل کردن ۱ بار <strong>${exactH1Keyword}</strong> بنویس.
- در فیلد closingSummary دقیقاً ۲ تا ۳ جمله (۴۵ تا ۶۵ کلمه) به‌عنوان **خلاصه اختصاصی و یکتای همین مقاله («${exactH1Keyword}»)** بنویس و به‌صورت طبیعی نام برند (**${storeName}**) و حوزه کاری آن (**${brandNiche}**) را در انتهای جمع‌بندی قرار بده. مطلقاً متن عمومی، ثابت یا تکراری درباره فروشگاه ننویس!
- برای متادیسکریپشن (metaDescription) الگوی کلیدواژه‌ای جداشده با « | » را رعایت کن (۲ بار «${exactH1Keyword}» شامل «راهنمای کامل ${exactH1Keyword}» یا «بررسی تخصصی ${exactH1Keyword}» + نزدیک‌ترین کلمات کلیدی فرعی).`;

  const systemInstruction = `شما یک کارشناس ارشد تولید محتوای تخصصی و سئو تکنیکال فارسی (تخصص ویژه در فروشگاه‌های زیبایی، پوست، مو، آرایشی و محتوای وبلاگی و فروشگاهی) هستید.
${strategyBlock}
${domainSpecificGuidance}

قوانین قطعی، سفت‌وسخت و غیرقابل نقض سئو تیروژ (تک‌تک ۸ قانون باید دقیقاً اجرا شوند):
1. کلمه کلیدی اصلی (ثابت و غیرقابل تغییر): دقیقاً عنوان H1 صفحه است یعنی «${exactH1Keyword}». هرگز عنوان دیگری را جایگزین آن نکن! در خروجی JSON، مقدار mainKeywords[0] باید دقیقاً برابر با «${exactH1Keyword}» باشد.
2. تعداد و جایگاه دقیق کلمه کلیدی اصلی (سرجمع دقیقاً ۵ بار در کل محتوا و ۰ بار در هدینگ‌های H2 و H3):
   - بار ۱: دقیقاً در **ابتدای اولین جمله پاراگراف اول** با تگ <strong>${exactH1Keyword}</strong> آغاز شود (شروع متن حتماً و مستقیماً با خود کلمه کلیدی اصلی باشد!).
   - بار ۲: دقیقاً یک‌بار در **وسط‌های پاراگراف دوم** با تگ <strong>${exactH1Keyword}</strong> بیاید.
   - بار ۳، ۴ و ۵: دقیقاً ۳ بار دیگر در طول کل محتوا پخش شود: یک‌بار در ingredientsSummary، یک‌بار در usageParagraph و یک‌بار در closingParagraph با تگ <strong>${exactH1Keyword}</strong>.
   - ممنوعیت مطلق در تیترها: کلمه کلیدی اصلی هرگز و تحت هیچ شرایطی نباید داخل هیچ تگ H2 یا H3 یا عنوان سوال FAQ تکرار شود!
3. ساختار پاراگراف‌های تکمیلی ابتدایی: در آرایه paragraphs دقیقاً ${paragraphCount} پاراگراف بنویس. هر پاراگراف باید حتماً **دقیقاً ۳ خط کامل (۶۵ تا ۸۵ کلمه)**، پرمغز، غیرتکراری و مستقیم بر پایه کلمه کلیدی اصلی و کلمات کلیدی فرعی همین صفحه باشد و هیچ مقدمه‌چینی کلی نداشته باشد.
4. ممنوعیت مطلق «اگر به دنبال» و یاوه‌گویی / پرحرفی:
   - هرگز و در هیچ جمله‌ای (به‌خصوص ابتدای جمله‌ها و پاراگراف‌ها) از عبارت «اگر به دنبال» یا «کسانی که به دنبال» استفاده نکن!
   - از کلیشه‌هایی مثل «در دنیای امروز»، «امروزه»، «بدون شک»، «تحولی شگرف»، «به ارمغان می آورد»، «انتخاب یک محصول استاندارد»، «جایگاه ویژه ای پیدا کرده است» مطلقاً پرهیز کن.
5. لحن محتوا: نه خیلی رسمی و کتابی/اداری، نه خیلی محاوره‌ای؛ لحن یک کارشناس واقعی که راحت، روان، صمیمی اما تخصصی و علمی توضیح می دهد.
6. حجم کل محتوا: مجموع کلمات تمام بخش‌های تولیدشده حتماً بین **۵۵۰ تا ۹۵۰ کلمه** (هدف طلایی: ۷۰۰ تا ۸۵۰ کلمه) باشد! بنابراین پس از ${paragraphCount} پاراگراف ۳ خطی غنی، بخش‌های کارتی و جدولی را کوتاه، دقیق و بدون پرگویی بنویس:
   - quickSpecs: ۴ کارت کوتاه (هر مقدار ۲ تا ۵ کلمه)
   - compatibilityList: ۳ تا ۴ مورد کوتاه (هر توضیح ۸ تا ۱۴ کلمه)
   - visualMeters: ۲ تا ۳ شاخص کوتاه (هر توضیح ۱۰ تا ۱۵ کلمه)
   - propertiesList: ۴ بولت مفید و دقیق؛ resultsList: ۳ بولت کوتاه
   - reviewsList: ۳ نظر یا تجربه کوتاه و طبیعی (۷ تا ۱۲ کلمه، بدون ذکر نام فرد، شهر یا «گفت:»)
   - ingredientsList: ۳ تا ۴ ترکیب یا عامل کلیدی با توضیح کوتاه (۱۰ تا ۱۶ کلمه)
   - usageSteps: ۳ تا ۴ مرحله کوتاه؛ routineSteps: ۳ تا ۴ مرحله کوتاه
   - faqs: ۵ پرسش و پاسخ کوتاه و کاربردی (هر پاسخ ۱۲ تا ۲۰ کلمه)
   - closingSummary: ۲ تا ۳ جمله کاملاً یکتا و خلاصه‌کننده همین صفحه همراه نام برند (${storeName}) و حوزه کاری (${brandNiche}) بدون تکرار متن کلیشه‌ای فروشگاه.
7. کلمات کلیدی فرعی (secondaryKeywords — دقیقاً ۵ عبارت و هر کدام دقیقاً ۲ بار در کل محتوا):
   - دقیقاً ۵ عبارت کلیدی فرعی واقعی و مرتبط با «${exactH1Keyword}» انتخاب کن (۲ تا ۴ کلمه‌ای، بدون پیشوند «خرید» یا «قیمت»، بدون تکرار دقیق عنوان H1).
   - از **هر کدام از این ۵ کلمه کلیدی فرعی دقیقاً ۲ بار** استفاده کن: یک‌بار به‌صورت طبیعی داخل یکی از تیترهای H2 یا H3 (بدون تگ <strong>) و یک‌بار به‌صورت طبیعی داخل بدنه متن یا بولت‌ها با تگ <strong>...</strong>.
8. قوانین فنی و نگارشی:
   - فرمت JSON خالص: هیچ تگ <div>، <h2>، <h3>، <p>، <ul>، <li>، <svg> یا style داخل فیلدها ننویس.
   - داخل هیچ تیتر H2/H3 یا سوال FAQ از <strong>، <b>، ** یا HTML استفاده نکن.
   - قبل و بعد از <strong>...</strong> حتماً فاصله بگذار تا کلمات به هم نچسبند (مثلاً «برای <strong>...</strong> مناسب است»).
   - قانون مطلق نیم‌فاصله: هرگز از نیم‌فاصله (\\u200c) استفاده نکن! همیشه با فاصله معمولی بنویس («می شود»، «ویژگی ها»، «دسته بندی»، «پوست های»). بدون کاراکتر چینی/غیراستاندارد، بدون ایموجی و بدون لینک.
   - متادیسکریپشن (metaDescription): حداکثر ۱۵۵ کاراکتر (ترجیحاً ۱۴۰ تا ۱۵۵ کاراکتر) و کاملاً بدون جمله توضیحی؛ فقط عبارت‌های کلیدی جداشده با « | » شامل ۲ بار کلمه کلیدی اصلی + ترکیب نزدیک‌ترین کلمات کلیدی فرعی.`;

  const userPrompt = `اطلاعات هدف برای ${isCreate ? 'تولید و نگارش محتوای جدید' : 'حفظ متن قبلی و پیوست محتوای تکمیلی جدید'} با رعایت دقیق هر ۸ قانون سئو تیروژ:
- بخش هدف: ${domainLabel}
- حالت عملیات: ${isCreate ? 'تولید جدید از صفر' : isSmartMerge ? 'ادغام هوشمند' : 'حفظ ۱۰۰٪ محتوای فعلی روی سایت + پیوست قالب جدید و پاراگراف‌های تکمیلی غیرتکراری'}
- نام برند / فروشگاه: ${storeName}
- حوزه کاری برند: ${brandNiche}
- کلمه کلیدی اصلی (ثابت — دقیقاً عنوان H1): ${exactH1Keyword}
- کلمات کلیدی فرعی پیشنهادی: ${secondaryHintKeywords.length > 0 ? secondaryHintKeywords.join('، ') : 'استخراج هوشمند ۵ عبارت کلیدی فرعی مرتبط'}
${sampleProducts.length > 0 ? `- نمونه محصولات موجود در این دسته‌بندی (برای دقت موضوعی): ${sampleProducts.join(' | ')}` : ''}
- دستور اختصاصی کاربر: ${instruction || 'با لحن تخصصی، شفاف و غیرکلیشه‌ای مطابق قوانین کامل سئو تیروژ بنویس. باکس پایانی حتماً خلاصه یکتای همین صفحه همراه نام برند و حوزه کاری باشد.'}
- تعداد پاراگراف تکمیلی: دقیقاً ${paragraphCount} پاراگراف ۳ خطی (هر کدام ۶۵ تا ۸۵ کلمه — پاراگراف اول دقیقاً با «${exactH1Keyword}» شروع شود و بار دوم وسط پاراگراف دوم بیاید)
${
  !isCreate && existingContent
    ? `\nمتن فعلی موجود در صفحه (${isSmartMerge ? 'دقیق بخوان، نکات مفید آن را حفظ و بروزرسانی کن و بدون تکرار ادغام نما' : 'این متن عیناً روی سایت باقی می‌ماند؛ آن را دقیق بخوان تا هیچ نکته‌ای از آن را تکرار نکنی و صرفاً محتوای تکمیلی جدید بنویسی'}):\n"""\n${existingContent.slice(0, 6500)}\n"""`
    : ''
}

اکنون خروجی کامل JSON ساختاریافته را دقیقاً مطابق قوانین (کلمه کلیدی اصلی = «${exactH1Keyword}» دقیقاً ۵ بار و ۰ بار در H2/H3، دقیقاً ${paragraphCount} پاراگراف ۳ خطی جدید و غیرتکراری، ۵ کلمه کلیدی فرعی هر کدام ۲ بار، فیلد closingSummary کاملاً یکتا و خلاصه همین صفحه همراه نام برند و حوزه کاری، بدون «اگر به دنبال» و بدون نیم‌فاصله) تولید کن.`;

  const structuredSchema = {
    type: 'object',
    properties: {
      englishName: { type: 'string', description: 'نام یا عبارت انگلیسی دقیق برای متای نام انگلیسی' },
      suggestedSlug: { type: 'string', description: 'نامک (slug) کوتاه و سئو شده انگلیسی با خط تیره' },
      metaDescription: {
        type: 'string',
        description: 'متادیسکریپشن ۱۴۰ تا ۱۵۵ کاراکتر صرفاً عبارت‌های کلیدی جداشده با | شامل ۲ بار کلمه کلیدی اصلی',
      },
      mainKeywords: { type: 'array', items: { type: 'string' } },
      secondaryKeywords: { type: 'array', items: { type: 'string' } },
      seoAngleSummary: { type: 'string' },
      paragraphs: { type: 'array', items: { type: 'string' } },
      shortFeatures: { type: 'array', items: { type: 'string' } },
      shortDetails: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            label: { type: 'string' },
            value: { type: 'string' },
          },
          required: ['label', 'value'],
        },
      },
      quickSpecsHeading: { type: 'string' },
      quickSpecs: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            label: { type: 'string' },
            value: { type: 'string' },
            icon: { type: 'string' },
          },
          required: ['label', 'value'],
        },
      },
      compatibilityHeading: { type: 'string' },
      compatibilityList: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            target: { type: 'string' },
            status: { type: 'string' },
            advice: { type: 'string' },
          },
          required: ['target', 'status', 'advice'],
        },
      },
      visualMetersHeading: { type: 'string' },
      visualMeters: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            icon: { type: 'string' },
            options: { type: 'array', items: { type: 'string' } },
            activeIndex: { type: 'integer' },
            description: { type: 'string' },
          },
          required: ['title', 'options', 'activeIndex', 'description'],
        },
      },
      propertiesHeading: { type: 'string' },
      propertiesList: { type: 'array', items: { type: 'string' } },
      resultsHeading: { type: 'string' },
      resultsList: { type: 'array', items: { type: 'string' } },
      reviewsHeading: { type: 'string' },
      reviewsList: { type: 'array', items: { type: 'string' } },
      ingredientsHeading: { type: 'string' },
      ingredientsSummary: { type: 'string' },
      ingredientsList: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            description: { type: 'string' },
          },
          required: ['name', 'description'],
        },
      },
      ingredientsCaution: { type: 'string' },
      ingredientsShelfLife: { type: 'string' },
      usageHeading: { type: 'string' },
      usageParagraph: { type: 'string' },
      usageSteps: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            description: { type: 'string' },
            icon: { type: 'string' },
          },
          required: ['title', 'description'],
        },
      },
      routineHeading: { type: 'string' },
      routineSteps: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            stage: { type: 'string' },
            title: { type: 'string' },
            description: { type: 'string' },
            tag: { type: 'string' },
            isCurrent: { type: 'boolean' },
          },
          required: ['title', 'description', 'isCurrent'],
        },
      },
      usageTime: { type: 'string' },
      usageArea: { type: 'string' },
      faqHeading: { type: 'string' },
      faqs: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            question: { type: 'string' },
            answer: { type: 'string' },
          },
          required: ['question', 'answer'],
        },
      },
      closingHeading: { type: 'string' },
      closingParagraph: { type: 'string' },
      closingSummary: {
        type: 'string',
        description:
          'خلاصه یکتا و غیرتکراری همین دسته‌بندی یا مقاله در ۲ تا ۳ جمله به همراه نام برند و حوزه کاری (بدون متن کلیشه‌ای و عمومی فروشگاه)',
      },
    },
    required: [
      'englishName',
      'suggestedSlug',
      'metaDescription',
      'mainKeywords',
      'secondaryKeywords',
      'seoAngleSummary',
      'paragraphs',
      'shortFeatures',
      'shortDetails',
      'quickSpecsHeading',
      'quickSpecs',
      'compatibilityHeading',
      'compatibilityList',
      'visualMetersHeading',
      'visualMeters',
      'propertiesHeading',
      'propertiesList',
      'resultsHeading',
      'resultsList',
      'reviewsHeading',
      'reviewsList',
      'ingredientsHeading',
      'ingredientsSummary',
      'ingredientsList',
      'ingredientsCaution',
      'ingredientsShelfLife',
      'usageHeading',
      'usageParagraph',
      'usageSteps',
      'routineHeading',
      'routineSteps',
      'usageTime',
      'usageArea',
      'faqHeading',
      'faqs',
      'closingHeading',
      'closingParagraph',
      'closingSummary',
    ],
  };

  const rawJson = await generateJsonWithInteractions(ai, userPrompt, systemInstruction, structuredSchema);
  const parsed = stripBannedPhrasesDeep(
    sanitizeHalfSpacesDeep(JSON.parse(rawJson) as TiroojhStructuredPayload)
  );

  const primaryKw = exactH1Keyword;
  const rawSecKws = (Array.isArray(parsed.secondaryKeywords) ? parsed.secondaryKeywords : [])
    .map((k) => stripTagsPlain(k).replace(/^(?:خرید|قیمت)\s+/i, '').trim())
    .filter((k) => k && k !== primaryKw && !k.includes(primaryKw));
  const secondaryKws = Array.from(new Set(rawSecKws)).slice(0, 5);

  const { html: mergedHtml, cleanParagraphs, sectionCount } = buildMergedAppendHtml(parsed, {
    domain,
    paragraphCount,
    storeName,
    brandNiche,
    sections,
    primaryKeyword: primaryKw,
    displayTheme,
  });

  if (!mergedHtml || cleanParagraphs.length === 0) {
    throw new Error('مدل خروجی معتبری تولید نکرد. لطفاً دوباره تلاش کنید.');
  }

  const shortDescriptionHtml = buildShortDescriptionHtml(parsed, domain, displayTheme);
  const metaDescription = enforceMetaDescription(
    parsed.metaDescription || '',
    primaryKw,
    secondaryKws,
    storeName,
    domain
  );
  const englishName = stripTagsPlain(parsed.englishName || '');
  const suggestedSlug = sanitizeSlug(parsed.suggestedSlug || englishName, primaryKw);
  const zwnjCount = countZwnj(mergedHtml);
  const plainAllNewText = stripTagsPlain(mergedHtml);
  const wordCount = countWords(plainAllNewText);
  const noveltyScore = isCreate ? 100 : computeNoveltyScore(existingContent, cleanParagraphs.join(' '));
  const seoAngleSummary = stripHalfSpacesAndExtraCode(parsed.seoAngleSummary || '');

  const logSource = input.source || (input.siteUrl ? 'wordpress_plugin' : 'web_studio');
  generationLogs.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    source: logSource,
    siteUrl: input.siteUrl || syncConfig.siteUrl || 'استودیو وب',
    targetUrl: input.url || (isCreate ? 'محتوای جدید' : 'ورودی دستی'),
    title: primaryKw,
    domain,
    operationMode,
    paragraphCount: cleanParagraphs.length,
    wordCount,
    noveltyScore,
    zwnjCount,
  });
  if (generationLogs.length > 60) generationLogs.length = 60;

  return {
    domain,
    operationMode,
    html: mergedHtml,
    paragraphs: cleanParagraphs,
    paragraphCount: cleanParagraphs.length,
    wordCount,
    zwnjCount,
    extraCodeCount: 0,
    noveltyScore,
    keywordsUsed: [primaryKw, ...secondaryKws].filter(Boolean),
    seoAngleSummary,
    outputMode: 'tiroojh_merged' as OutputMode,
    displayTheme,
    metaDescription,
    englishName,
    suggestedSlug,
    shortDescriptionHtml,
    mainKeywords: [primaryKw],
    secondaryKeywords: secondaryKws,
    seoAudit: {
      mainKeyword: primaryKw,
      mainKeywordCount: countPhraseOccurrences(plainAllNewText, primaryKw),
      secondaryKeywordCount: secondaryKws.length,
      metaLength: metaDescription.length,
      sectionCount,
      headingsClean: !/<h([23])\b[^>]*>(?:(?!<\/h\1>)[\s\S])*?<strong/i.test(mergedHtml),
      bannedClicheCount: countPhraseOccurrences(plainAllNewText, 'اگر به دنبال'),
      zwnjCount,
      startsWithPrimary: (cleanParagraphs[0] || '').trim().startsWith(primaryKw),
    },
  };
}

interface WpRestResponse {
  ok: boolean;
  status: number;
  data: any;
  error?: string;
}

/**
 * Calls a WordPress plugin REST endpoint (/wp-json/scacb/v1/... or ?rest_route=/scacb/v1/...)
 * authenticated strictly with the single Unified API Key (X-SCACB-Sync-Key).
 */
async function fetchWpRest(
  siteUrl: string,
  unifiedKey: string,
  endpointPath: string,
  opts: { method?: 'GET' | 'POST'; body?: unknown; timeoutMs?: number } = {}
): Promise<WpRestResponse> {
  const cleanSite = normalizeSiteUrl(siteUrl);
  if (!cleanSite) {
    return { ok: false, status: 400, data: null, error: 'آدرس سایت وردپرسی معتبر نیست.' };
  }
  const cleanEndpoint = endpointPath.startsWith('/') ? endpointPath : `/${endpointPath}`;
  const method = opts.method || 'GET';
  const timeoutMs = opts.timeoutMs || 25000;

  const candidates = [
    `${cleanSite}/wp-json/scacb/v1${cleanEndpoint}`,
    `${cleanSite}/?rest_route=/scacb/v1${cleanEndpoint}`,
  ];

  let lastError = 'ارتباط با افزونه وردپرس برقرار نشد.';
  let lastStatus = 502;

  for (const target of candidates) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const headers: Record<string, string> = {
        Accept: 'application/json',
        'X-SCACB-Sync-Key': unifiedKey,
      };
      let bodyStr: string | undefined;
      if (method === 'POST') {
        headers['Content-Type'] = 'application/json; charset=utf-8';
        bodyStr = JSON.stringify(opts.body ?? {});
      }

      const res = await fetch(target, {
        method,
        headers,
        body: bodyStr,
        signal: controller.signal,
      });
      clearTimeout(timer);

      const rawText = await res.text();
      let json: any = null;
      try {
        json = JSON.parse(rawText);
      } catch {
        json = null;
      }

      if (res.ok && json) {
        return { ok: true, status: res.status, data: json };
      }

      lastStatus = res.status;
      if (res.status === 401 || res.status === 403) {
        return {
          ok: false,
          status: res.status,
          data: json,
          error:
            json?.message ||
            'کلید اتصال واحد (Unified API Key) با کلید ثبت‌شده در افزونه وردپرس مطابقت ندارد.',
        };
      }
      if (res.status === 404 && target.includes('/wp-json/')) {
        // Retry with ?rest_route fallback
        lastError =
          json?.message || 'افزونه سئو دسته‌بندی و وبلاگ روی سایت نصب یا فعال نشده است (404).';
        continue;
      }

      lastError = json?.message || json?.error || `خطای سرور وردپرس (HTTP ${res.status})`;
      return { ok: false, status: res.status, data: json, error: lastError };
    } catch (err) {
      clearTimeout(timer);
      lastError =
        err instanceof Error && err.name === 'AbortError'
          ? 'زمان پاسخگویی سایت وردپرسی به پایان رسید (Timeout).'
          : 'امکان اتصال به سایت وردپرسی وجود ندارد. آدرس سایت و فعال بودن افزونه را بررسی کنید.';
    }
  }

  return { ok: false, status: lastStatus, data: null, error: lastError };
}

async function pollWordPressJobsOnce() {
  if (pollingInFlight || !syncConfig.connected || !syncConfig.siteUrl || !syncConfig.unifiedKey) {
    return;
  }
  pollingInFlight = true;
  try {
    const res = await fetchWpRest(syncConfig.siteUrl, syncConfig.unifiedKey, '/jobs/pending', {
      method: 'GET',
      timeoutMs: 8000,
    });
    if (!res.ok) return;

    syncConfig.lastHeartbeat = new Date().toISOString();
    const jobs = Array.isArray(res.data?.jobs) ? res.data.jobs : [];
    for (const job of jobs) {
      const jobId = String(job.job_id || '');
      const payload = job.payload || {};
      if (!jobId) continue;
      try {
        const generated = await runSeoGeneration({
          domain: payload.domain === 'blog_post' ? 'blog_post' : 'product_cat',
          operationMode: payload.operationMode === 'create' ? 'create' : 'update',
          url: payload.url,
          title: payload.title,
          keywords: payload.keywords,
          existingContent: payload.existingContent,
          instruction: payload.instruction,
          paragraphCount: payload.paragraphCount,
          outputMode: payload.outputMode,
          displayTheme: payload.displayTheme,
          mergeMode: payload.mergeMode,
          storeName: payload.storeName,
          brandNiche: payload.brandNiche,
          siteUrl: syncConfig.siteUrl,
          source: 'wordpress_plugin',
        });
        await fetchWpRest(syncConfig.siteUrl, syncConfig.unifiedKey, '/jobs/complete', {
          method: 'POST',
          body: { job_id: jobId, result: generated },
        });
        syncConfig.processedJobsCount += 1;
        saveSyncConfig(syncConfig);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'خطا در اجرای درخواست صف همگام‌سازی.';
        await fetchWpRest(syncConfig.siteUrl, syncConfig.unifiedKey, '/jobs/complete', {
          method: 'POST',
          body: { job_id: jobId, error: message },
        });
      }
    }
  } finally {
    pollingInFlight = false;
  }
}

function verifyExternalUnifiedKey(req: express.Request): boolean {
  const headerKey = String(req.headers['x-scacb-sync-key'] || '').trim();
  if (!headerKey) return false;
  return headerKey === syncConfig.unifiedKey;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '5mb' }));

  // 1. Sync Config & Unified API Key Management
  app.get('/api/sync/config', (_req, res) => {
    res.json(syncConfig);
  });

  app.post('/api/sync/key', (req, res) => {
    const mode = String(req.body?.mode || 'regenerate');
    const customKey = String(req.body?.unifiedKey || '').trim();
    const nextKey =
      mode === 'custom' && customKey.length >= 8 ? customKey : generateUnifiedKey();
    syncConfig = {
      ...syncConfig,
      unifiedKey: nextKey,
      connected: false,
      lastError: null,
    };
    saveSyncConfig(syncConfig);
    res.json(syncConfig);
  });

  app.post('/api/sync/connect', async (req, res) => {
    const rawSite = String(req.body?.siteUrl || syncConfig.siteUrl || '').trim();
    const rawKey = String(req.body?.unifiedKey || syncConfig.unifiedKey || '').trim();
    const cleanSite = normalizeSiteUrl(rawSite);
    if (!cleanSite) {
      return res.status(400).json({ error: 'آدرس سایت وردپرسی معتبر نیست.' });
    }
    if (rawKey.length < 8) {
      return res.status(400).json({ error: 'کلید اتصال واحد باید حداقل ۸ کاراکتر باشد.' });
    }

    const statusRes = await fetchWpRest(cleanSite, rawKey, '/status', {
      method: 'GET',
      timeoutMs: 14000,
    });

    if (!statusRes.ok || !statusRes.data?.ok) {
      syncConfig = {
        ...syncConfig,
        siteUrl: cleanSite,
        unifiedKey: rawKey,
        connected: false,
        lastError: statusRes.error || 'اتصال به سایت وردپرسی ناموفق بود.',
      };
      saveSyncConfig(syncConfig);
      return res.status(statusRes.status || 422).json({
        error: syncConfig.lastError,
        config: syncConfig,
      });
    }

    const d = statusRes.data;
    syncConfig = {
      ...syncConfig,
      siteUrl: cleanSite,
      unifiedKey: rawKey,
      connected: true,
      siteName: String(d.site_name || cleanSite),
      pluginVersion: String(d.version || CURRENT_PLUGIN_VERSION),
      wooActive: Boolean(d.woo_active),
      productCatCount: Number(d.product_cat_count || 0),
      blogPostCount: Number(d.blog_post_count || 0),
      lastHeartbeat: new Date().toISOString(),
      lastError: null,
    };
    saveSyncConfig(syncConfig);
    res.json({ ok: true, config: syncConfig });
  });

  app.post('/api/sync/disconnect', (_req, res) => {
    syncConfig = {
      ...syncConfig,
      connected: false,
      lastError: null,
    };
    saveSyncConfig(syncConfig);
    res.json(syncConfig);
  });

  // 2. WordPress Site Readers (WooCommerce Product Categories + Blog Categories + Blog Posts)
  app.get('/api/wp-site/product-categories', async (req, res) => {
    if (!syncConfig.connected || !syncConfig.siteUrl) {
      return res.status(400).json({ error: 'ابتدا در نوار بالا به سایت وردپرسی متصل شوید.' });
    }
    const search = String(req.query.search || '').trim();
    const qs = search ? `?search=${encodeURIComponent(search)}` : '';
    const wpRes = await fetchWpRest(
      syncConfig.siteUrl,
      syncConfig.unifiedKey,
      `/product-categories${qs}`,
      { method: 'GET' }
    );
    if (!wpRes.ok) {
      return res.status(wpRes.status || 502).json({ error: wpRes.error || 'خطا در خواندن دسته‌بندی‌های ووکامرس.' });
    }
    res.json(wpRes.data);
  });

  app.get('/api/wp-site/blog-categories', async (_req, res) => {
    if (!syncConfig.connected || !syncConfig.siteUrl) {
      return res.status(400).json({ error: 'ابتدا در نوار بالا به سایت وردپرسی متصل شوید.' });
    }
    const wpRes = await fetchWpRest(syncConfig.siteUrl, syncConfig.unifiedKey, '/blog-categories', {
      method: 'GET',
    });
    if (!wpRes.ok) {
      return res.status(wpRes.status || 502).json({ error: wpRes.error || 'خطا در خواندن دسته‌بندی‌های وبلاگ.' });
    }
    res.json(wpRes.data);
  });

  app.post('/api/wp-site/blog-posts', async (req, res) => {
    if (!syncConfig.connected || !syncConfig.siteUrl) {
      return res.status(400).json({ error: 'ابتدا در نوار بالا به سایت وردپرسی متصل شوید.' });
    }
    const wpRes = await fetchWpRest(syncConfig.siteUrl, syncConfig.unifiedKey, '/blog-posts', {
      method: 'POST',
      body: {
        category_id: Number(req.body?.categoryId || 0),
        search: String(req.body?.search || ''),
        status: String(req.body?.status || 'any'),
        per_page: Number(req.body?.perPage || 80),
      },
    });
    if (!wpRes.ok) {
      return res.status(wpRes.status || 502).json({ error: wpRes.error || 'خطا در خواندن مقالات وبلاگ.' });
    }
    res.json(wpRes.data);
  });

  // 3. Extract existing Product Category or Blog Post (via WP DB if connected, else external HTML fallback)
  app.post('/api/wp-site/extract', async (req, res) => {
    try {
      const domain: ContentDomain | undefined =
        req.body?.domain === 'product_cat' || req.body?.domain === 'blog_post'
          ? req.body.domain
          : undefined;
      const id = Number(req.body?.id || 0);
      const url = String(req.body?.url || '').trim();

      if (syncConfig.connected && syncConfig.siteUrl && (id > 0 || url)) {
        const wpRes = await fetchWpRest(syncConfig.siteUrl, syncConfig.unifiedKey, '/extract', {
          method: 'POST',
          body: { domain: domain || '', id, url },
        });
        if (wpRes.ok && wpRes.data?.title) {
          return res.json(wpRes.data);
        }
        if (id > 0) {
          return res.status(wpRes.status || 404).json({ error: wpRes.error || 'محتوا از وردپرس خوانده نشد.' });
        }
      }

      if (!url) {
        return res.status(400).json({ error: 'شناسه یا لینک معتبر برای خواندن محتوا وارد نشده است.' });
      }
      const scraped = await scrapeExternalUrlFallback(url, domain);
      return res.json(scraped);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'خطا در استخراج محتوای صفحه.';
      res.status(422).json({ error: message });
    }
  });

  // 4. Generate SEO Content (Update or Create, Product Category or Blog Post)
  app.post('/api/wp-plugin/generate', async (req, res) => {
    try {
      const isExternalCall = Boolean(req.headers['x-scacb-sync-key']);
      if (isExternalCall && !verifyExternalUnifiedKey(req)) {
        return res.status(401).json({ error: 'کلید اتصال واحد (Unified API Key) نامعتبر است.' });
      }

      const result = await runSeoGeneration({
        domain: req.body?.domain === 'blog_post' ? 'blog_post' : 'product_cat',
        operationMode: req.body?.operationMode === 'create' ? 'create' : 'update',
        url: req.body?.url,
        title: String(req.body?.title || ''),
        keywords: Array.isArray(req.body?.keywords) ? req.body.keywords : [],
        existingContent: String(req.body?.existingContent || ''),
        sampleProducts: Array.isArray(req.body?.sampleProducts) ? req.body.sampleProducts : [],
        instruction: String(req.body?.instruction || ''),
        paragraphCount: Number(req.body?.paragraphCount || 3),
        outputMode: req.body?.outputMode === 'pure_paragraphs' ? 'pure_paragraphs' : 'tiroojh_merged',
        displayTheme: req.body?.displayTheme,
        mergeMode: req.body?.mergeMode,
        storeName: String(req.body?.storeName || 'فروشگاه لوازم آرایشی تیروژ'),
        brandNiche: String(
          req.body?.brandNiche || 'فروشگاه تخصصی لوازم آرایشی، مراقبت پوست و مو'
        ),
        sections: req.body?.sections,
        siteUrl: String(req.body?.siteUrl || ''),
        source: isExternalCall ? 'wordpress_plugin' : 'web_studio',
      });

      res.json(result);
    } catch (error) {
      const formatted = formatGeminiError(error);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 5. Push WooCommerce Product Category (Update existing OR Create brand new)
  app.post('/api/wp-site/sync-category', async (req, res) => {
    try {
      const siteUrl = String(req.body?.siteUrl || syncConfig.siteUrl || '').trim();
      const syncKey = String(req.body?.syncKey || syncConfig.unifiedKey || '').trim();
      if (!siteUrl || !syncKey) {
        return res.status(400).json({ error: 'ابتدا سایت وردپرسی را با کلید واحد متصل کنید.' });
      }

      const action: 'update' | 'create' = req.body?.action === 'create' ? 'create' : 'update';
      const wpRes = await fetchWpRest(siteUrl, syncKey, '/sync-category', {
        method: 'POST',
        body: {
          action,
          term_id: Number(req.body?.termId || 0),
          url: String(req.body?.url || ''),
          name: String(req.body?.name || ''),
          slug: String(req.body?.slug || ''),
          parent_id: Number(req.body?.parentId || 0),
          html: String(req.body?.html || ''),
          output_mode: req.body?.outputMode === 'pure_paragraphs' ? 'pure_paragraphs' : 'tiroojh_merged',
          merge_mode: String(req.body?.mergeMode || 'append_only'),
          meta_description: String(req.body?.metaDescription || ''),
          english_name: String(req.body?.englishName || ''),
          focus_keyword: String(req.body?.focusKeyword || ''),
          short_description: String(req.body?.shortDescriptionHtml || ''),
          update_seo_meta: Boolean(req.body?.updateSeoMeta),
          update_short_desc: Boolean(req.body?.updateShortDesc),
        },
      });

      if (!wpRes.ok || !wpRes.data?.ok) {
        return res
          .status(wpRes.status || 422)
          .json({ error: wpRes.error || 'ارسال دسته‌بندی به ووکامرس ناموفق بود.' });
      }

      const d = wpRes.data;
      generationLogs.unshift({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toISOString(),
        source: 'wordpress_plugin',
        siteUrl,
        targetUrl: d.permalink || req.body?.url || req.body?.name || '',
        title: d.title || req.body?.name || 'دسته‌بندی محصول',
        domain: 'product_cat',
        operationMode: action,
        paragraphCount: (String(req.body?.html || '').match(/<p\b/gi) || []).length,
        wordCount: countWords(String(req.body?.html || '')),
        noveltyScore: Number(req.body?.noveltyScore ?? 100),
        zwnjCount: countZwnj(String(req.body?.html || '')),
        pushedAction: d.action === 'created' ? 'created' : 'updated',
        pushedStatus: 'product_cat',
      });
      if (generationLogs.length > 60) generationLogs.length = 60;

      res.json({
        ok: true,
        action: d.action,
        termId: d.term_id,
        title: d.title,
        permalink: d.permalink || '',
        editLink: d.edit_link || '',
      });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'خطا در همگام‌سازی دسته‌بندی.' });
    }
  });

  // 6. Push WordPress Blog Post (Update existing OR Create brand new)
  app.post('/api/wp-site/sync-blog', async (req, res) => {
    try {
      const siteUrl = String(req.body?.siteUrl || syncConfig.siteUrl || '').trim();
      const syncKey = String(req.body?.syncKey || syncConfig.unifiedKey || '').trim();
      if (!siteUrl || !syncKey) {
        return res.status(400).json({ error: 'ابتدا سایت وردپرسی را با کلید واحد متصل کنید.' });
      }

      const action: 'update' | 'create' = req.body?.action === 'create' ? 'create' : 'update';
      const wpRes = await fetchWpRest(siteUrl, syncKey, '/sync-blog', {
        method: 'POST',
        body: {
          action,
          post_id: Number(req.body?.postId || 0),
          url: String(req.body?.url || ''),
          title: String(req.body?.title || ''),
          slug: String(req.body?.slug || ''),
          post_status: String(req.body?.postStatus || 'draft'),
          category_ids: Array.isArray(req.body?.categoryIds) ? req.body.categoryIds : [],
          tags: Array.isArray(req.body?.tags) ? req.body.tags : [],
          html: String(req.body?.html || ''),
          output_mode: req.body?.outputMode === 'pure_paragraphs' ? 'pure_paragraphs' : 'tiroojh_merged',
          merge_mode: String(req.body?.mergeMode || 'append_only'),
          meta_description: String(req.body?.metaDescription || ''),
          english_name: String(req.body?.englishName || ''),
          focus_keyword: String(req.body?.focusKeyword || ''),
          short_description: String(req.body?.shortDescriptionHtml || ''),
          update_seo_meta: Boolean(req.body?.updateSeoMeta),
          update_short_desc: Boolean(req.body?.updateShortDesc),
        },
      });

      if (!wpRes.ok || !wpRes.data?.ok) {
        return res
          .status(wpRes.status || 422)
          .json({ error: wpRes.error || 'ارسال مقاله وبلاگ به وردپرس ناموفق بود.' });
      }

      const d = wpRes.data;
      generationLogs.unshift({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toISOString(),
        source: 'wordpress_plugin',
        siteUrl,
        targetUrl: d.permalink || req.body?.url || req.body?.title || '',
        title: d.title || req.body?.title || 'مقاله وبلاگ',
        domain: 'blog_post',
        operationMode: action,
        paragraphCount: (String(req.body?.html || '').match(/<p\b/gi) || []).length,
        wordCount: countWords(String(req.body?.html || '')),
        noveltyScore: Number(req.body?.noveltyScore ?? 100),
        zwnjCount: countZwnj(String(req.body?.html || '')),
        pushedAction: d.action === 'created' ? 'created' : 'updated',
        pushedStatus: d.post_status || req.body?.postStatus || 'draft',
      });
      if (generationLogs.length > 60) generationLogs.length = 60;

      res.json({
        ok: true,
        action: d.action,
        postId: d.post_id,
        postStatus: d.post_status,
        title: d.title,
        permalink: d.permalink || '',
        editLink: d.edit_link || '',
      });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'خطا در همگام‌سازی مقاله.' });
    }
  });

  // 7. Restore 1-click backup on WordPress
  app.post('/api/wp-site/restore-backup', async (req, res) => {
    if (!syncConfig.connected || !syncConfig.siteUrl) {
      return res.status(400).json({ error: 'ابتدا به سایت وردپرسی متصل شوید.' });
    }
    const domain: ContentDomain = req.body?.domain === 'blog_post' ? 'blog_post' : 'product_cat';
    const id = Number(req.body?.id || 0);
    const wpRes = await fetchWpRest(syncConfig.siteUrl, syncConfig.unifiedKey, '/restore-backup', {
      method: 'POST',
      body: { domain, id },
    });
    if (!wpRes.ok || !wpRes.data?.ok) {
      return res.status(wpRes.status || 422).json({ error: wpRes.error || 'بازگردانی بکاپ ناموفق بود.' });
    }
    res.json({ ok: true });
  });

  // 8. Logs, Plugin Source Files & Pre-paired Installable WordPress ZIP Download
  app.get('/api/wp-plugin/logs', (_req, res) => {
    res.json({ logs: generationLogs });
  });

  app.get('/api/plugin/files', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const files = buildWpPluginFiles(baseUrl, syncConfig.unifiedKey);
    res.json({
      apiEndpoint: `${baseUrl}/api/wp-plugin/generate`,
      unifiedKey: syncConfig.unifiedKey,
      pluginVersion: CURRENT_PLUGIN_VERSION,
      files,
    });
  });

  app.get('/api/plugin/download', async (req, res) => {
    try {
      const baseUrl = getBaseUrl(req);
      const files = buildWpPluginFiles(baseUrl, syncConfig.unifiedKey);
      const zip = new JSZip();
      zip.file('seo-cat-blog-studio/', null, { dir: true, unixPermissions: '755' });
      zip.file('seo-cat-blog-studio/includes/', null, { dir: true, unixPermissions: '755' });
      for (const file of files) {
        zip.file(file.path, file.content, { unixPermissions: '644' });
      }
      const buffer = await zip.generateAsync({
        type: 'nodebuffer',
        platform: 'UNIX',
        compression: 'DEFLATE',
        compressionOptions: { level: 9 },
      });
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename="seo-cat-blog-studio.zip"');
      res.setHeader('Content-Length', String(buffer.length));
      res.send(buffer);
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : 'خطا در ساخت فایل ZIP افزونه.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  setInterval(() => {
    pollWordPressJobsOnce().catch(() => null);
  }, 3000);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
