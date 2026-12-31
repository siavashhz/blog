export type ContentDomain = 'product_cat' | 'blog_post';
export type OperationMode = 'update' | 'create';
export type OutputMode = 'tiroojh_merged' | 'pure_paragraphs';
export type DisplayThemeId =
  | 'editorial_magazine'
  | 'minimal_swiss'
  | 'soft_bento'
  | 'classic_tiroojh';
export type MergeMode = 'smart_merge' | 'merge_styled' | 'append_only';
export type BlogPostStatus = 'publish' | 'draft' | 'keep';

export interface TiroojhSectionToggles {
  specs: boolean;
  compatibility: boolean;
  meters: boolean;
  properties: boolean;
  reviews: boolean;
  ingredients: boolean;
  usage: boolean;
  routine: boolean;
  faqs: boolean;
  closing: boolean;
}

export interface SeoAuditSummary {
  mainKeyword: string;
  mainKeywordCount: number;
  secondaryKeywordCount: number;
  metaLength: number;
  sectionCount: number;
  headingsClean: boolean;
  bannedClicheCount: number;
  zwnjCount: number;
  startsWithPrimary: boolean;
}

export interface ExtractedTarget {
  domain: ContentDomain;
  url: string;
  id: number;
  title: string;
  slug?: string;
  parentId?: number;
  categoryIds?: number[];
  keywords: string[];
  existingContent: string;
  wordCount: number;
  metaDescription?: string;
  englishName?: string;
  sampleProducts?: string[];
  sourceMethod?: string;
  hasBackup?: boolean;
}

export interface GeneratedResult {
  domain: ContentDomain;
  operationMode: OperationMode;
  html: string;
  paragraphs: string[];
  paragraphCount: number;
  wordCount: number;
  zwnjCount: number;
  extraCodeCount: number;
  noveltyScore: number;
  keywordsUsed: string[];
  seoAngleSummary: string;
  outputMode: OutputMode;
  displayTheme?: DisplayThemeId;
  metaDescription: string;
  englishName: string;
  suggestedSlug: string;
  shortDescriptionHtml: string;
  mainKeywords: string[];
  secondaryKeywords: string[];
  seoAudit: SeoAuditSummary;
}

export interface WpProductCategory {
  id: number;
  name: string;
  slug: string;
  parentId: number;
  parentName: string;
  count: number;
  url: string;
  editUrl: string;
  wordCount: number;
  descriptionPreview: string;
  hasBackup: boolean;
  metaDescription?: string;
  focusKeyword?: string;
  englishName?: string;
}

export interface WpBlogCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
  url: string;
}

export interface WpBlogPostItem {
  id: number;
  title: string;
  slug: string;
  url: string;
  editUrl: string;
  status: string;
  wordCount: number;
  date: string;
  categories: { id: number; name: string }[];
  hasBackup: boolean;
  metaDescription?: string;
  focusKeyword?: string;
  thumb?: string;
}

export interface SyncConfigState {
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

export interface PluginFileItem {
  path: string;
  title: string;
  description: string;
  language: 'php' | 'txt';
  content: string;
}

export interface ApiLogItem {
  id: string;
  timestamp: string;
  source: 'wordpress_plugin' | 'web_studio';
  siteUrl: string;
  targetUrl: string;
  title: string;
  domain: ContentDomain;
  operationMode: OperationMode;
  paragraphCount: number;
  wordCount: number;
  noveltyScore: number;
  zwnjCount: number;
  pushedAction?: 'updated' | 'created' | 'restored';
  pushedStatus?: string;
}

export interface WorkspaceBatchItem {
  key: string;
  id: number;
  domain: ContentDomain;
  title: string;
  slug: string;
  url: string;
  editUrl: string;
  statusLabel: string;
  wordCount: number;
  parentOrCategoryLabel: string;
  productCount?: number;
  hasBackup: boolean;
}

export interface BatchCardState {
  status: 'idle' | 'extracting' | 'generating' | 'ready' | 'uploading' | 'done' | 'error';
  message?: string;
  generated?: GeneratedResult;
  extracted?: ExtractedTarget;
  pushedEditLink?: string;
  pushedPermalink?: string;
}

export type ActiveTab = 'templates' | 'studio' | 'install' | 'code' | 'logs';
