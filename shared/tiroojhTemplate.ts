export type ContentDomain = 'product_cat' | 'blog_post';
export type OutputMode = 'tiroojh_merged' | 'pure_paragraphs';
export type DisplayThemeId =
  | 'editorial_magazine'
  | 'minimal_swiss'
  | 'soft_bento'
  | 'classic_tiroojh';
export type MergeMode = 'smart_merge' | 'merge_styled' | 'append_only';

export interface DisplayThemeMeta {
  id: DisplayThemeId;
  name: string;
  tagline: string;
  summary: string;
  highlights: string[];
  accentHex: string;
  surfaceHex: string;
}

export const DISPLAY_THEMES: DisplayThemeMeta[] = [
  {
    id: 'editorial_magazine',
    name: 'مجله‌ای لوکس (Editorial)',
    tagline: 'الهام‌گرفته از مجلات زیبایی و پوست — خطوط ظریف و ساختار ستونی نامتقارن',
    summary:
      'کادرهای ضخیم قرمز حذف شده و به‌جای آن از پس‌زمینه کرم-عاجی بسیار ملایم، خط‌کش‌های تفکیک ظریف، جدول مشخصات دو ستونی، میله‌های پیشرفت پیوسته، خط زمانی مراحل و باکس جمع‌بندی تیره لوکس استفاده می‌شود.',
    highlights: [
      'جدول مشخصات خطی و تمیز به‌جای کارت‌های قرمز تکراری',
      'نوار سنجش پیوسته (Progress Bar) برای معیارهای مقایسه',
      'خط زمانی شماره‌گذاری‌شده افقی برای روتین و مراحل انتخاب',
      'باکس پایانی ذغالی لوکس با کنتراست بالا برای تبدیل خرید',
    ],
    accentHex: '#9f1239',
    surfaceHex: '#fcfaf8',
  },
  {
    id: 'minimal_swiss',
    name: 'مینیمال کلینیکال (Swiss Grid)',
    tagline: 'ساختار جدولی منظم و علمی — مناسب برندهای تخصصی مراقبت پوست و وبلاگ آموزشی',
    summary:
      'چیدمان تماماً سفید و منظم با نوار مشخصات ۴ ستونی یکپارچه، جدول تصمیم‌گیری رسمی برای «مناسب چه کسانی است»، چیدمان دو ستونی هم‌تراز برای ویژگی‌ها در کنار نتایج و لیست پرسش‌وپاسخ خطی بدون شلوغی.',
    highlights: [
      'نوار مشخصات یکپارچه ۴ ستونی با جداکننده‌های عمودی ظریف',
      'جدول استاندارد ۳ ستونی برای بررسی سازگاری و مخاطبان',
      'نمایش دو ستونی کنار هم (مزایا در راست، نتایج در چپ)',
      'ساختار تمیز و کم‌حجم با بالاترین خوانایی در موبایل و دسکتاپ',
    ],
    accentHex: '#be123c',
    surfaceHex: '#f8fafc',
  },
  {
    id: 'soft_bento',
    name: 'بنتو مدرن و نرم (Soft Bento)',
    tagline: 'کارت‌های مدرن با لبه‌های نرم، تضاد رنگی لطیف و نقل‌قول‌های ستونی',
    summary:
      'بخش‌های مختلف داخل سینی‌های مدرن با کنتراست رنگی لطیف (سفید روی رز بسیار کمرنگ) چیده می‌شوند؛ نظرات کاربران به‌صورت ۳ کارت نقل‌قول ستونی نمایش داده می‌شود و مرحله فعال روتین با رنگ زرشکی عمیق برجسته می‌گردد.',
    highlights: [
      'باکس مقدمه لطیف بدون کادر تند قرمز + آیکون‌های دایره‌ای',
      'کارت‌های ۳ ستونی نقل‌قول برای نمایش تجربه واقعی خریداران',
      'کارت برجسته زرشکی تیره برای جایگاه فعلی در روتین روزانه',
      'گوشه‌های نرم و فضای تنفس بالا مناسب فروشگاه‌های مدرن زیبایی',
    ],
    accentHex: '#881337',
    surfaceHex: '#fdf7f9',
  },
  {
    id: 'classic_tiroojh',
    name: 'کلاسیک تیروژ (نسخه مرجع)',
    tagline: 'قالب استاندارد قبلی با کادرهای قرمز #dc143c برای مقایسه یا استفاده کلاسیک',
    summary:
      'همان ساختار کلاسیک پروژه مرجع با کادرهای ۱.۵ پیکسل قرمز، بج‌های شماره‌دار قرمز، کارت‌های Grid استاندارد و نوار عمودی رنگی در کنار کارت‌های سازگاری و سوالات متداول.',
    highlights: [
      'هماهنگی کامل با صفحات محصول قبلی سایت در صورت نیاز',
      'کادر ۱.۵ پیکسلی قرمز #dc143c دور هر بلوک مجزا',
      'کارت‌های استاندارد Grid و نوار نشانگر رنگی کنار سوالات',
      'قابل مقایسه مستقیم با ۳ ساختار جدید در همین صفحه',
    ],
    accentHex: '#dc143c',
    surfaceHex: '#fff8f9',
  },
];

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

export const DEFAULT_TIROOJH_SECTIONS: TiroojhSectionToggles = {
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

export interface TiroojhStructuredPayload {
  englishName?: string;
  suggestedSlug?: string;
  metaDescription?: string;
  mainKeywords?: string[];
  secondaryKeywords?: string[];
  seoAngleSummary?: string;
  paragraphs?: string[];
  shortFeatures?: string[];
  shortDetails?: { label: string; value: string }[];
  quickSpecsHeading?: string;
  quickSpecs?: { label: string; value: string; icon?: string }[];
  compatibilityHeading?: string;
  compatibilityList?: { target: string; status: string; advice: string }[];
  visualMetersHeading?: string;
  visualMeters?: {
    title: string;
    icon?: string;
    options: string[];
    activeIndex: number;
    description: string;
  }[];
  propertiesHeading?: string;
  propertiesList?: string[];
  resultsHeading?: string;
  resultsList?: string[];
  reviewsHeading?: string;
  reviewsList?: string[];
  ingredientsHeading?: string;
  ingredientsSummary?: string;
  ingredientsList?: { name: string; description: string }[];
  ingredientsCaution?: string;
  ingredientsShelfLife?: string;
  usageHeading?: string;
  usageParagraph?: string;
  usageSteps?: { title: string; description: string; icon?: string }[];
  routineHeading?: string;
  routineSteps?: {
    stage?: string;
    title: string;
    description: string;
    tag?: string;
    isCurrent?: boolean;
  }[];
  usageTime?: string;
  usageArea?: string;
  faqHeading?: string;
  faqs?: { question: string; answer: string }[];
  closingHeading?: string;
  closingParagraph?: string;
  closingSummary?: string;
}

export const SAMPLE_CATEGORY_PAYLOAD: TiroojhStructuredPayload = {
  englishName: 'Oily Skin Sunscreen',
  suggestedSlug: 'oily-skin-sunscreen',
  mainKeywords: ['کرم ضد آفتاب پوست چرب'],
  secondaryKeywords: [
    'ضد آفتاب فاقد چربی',
    'بافت فلوئیدی و مات',
    'کنترل ترشح سبوم',
    'محافظت در برابر UVA و UVB',
    'جلوگیری از جوش و منافذ باز',
  ],
  paragraphs: [
    '<strong>کرم ضد آفتاب پوست چرب</strong> با فرمولاسیون سبک و پایه آب طراحی می شود تا بدون ایجاد سنگینی یا برق افتادگی روی صورت، از سلول های پوستی در برابر اشعه های مخرب آفتاب محافظت کند. وجود فیلترهای مدرن و ترکیبات تنظیم کننده چربی در این دسته محصولات باعث می شود در طول روز ظاهر صورت مات و یکدست باقی بماند و استفاده از <strong>ضد آفتاب فاقد چربی</strong> به عنوان مرحله پایانی مراقبت روزانه هیچ گونه چسبندگی ایجاد نکند.',
    'تفاوت اصلی محصولات این دسته با مدل های معمولی در غیرکومدون زا بودن و جذب سریع آنهاست؛ به همین دلیل انتخاب درست <strong>کرم ضد آفتاب پوست چرب</strong> مانع مسدود شدن منافذ و بروز آکنه های زیرپوستی می شود. بسیاری از برندهای معتبر در این مجموعه از نیاسینامید و سیلیکا برای <strong>کنترل ترشح سبوم</strong> بهره می برند تا همزمان با محافظت کامل، لطافت و تعادل رطوبتی پوست نیز حفظ شود.',
    'هنگام بررسی مدل های متنوع این مجموعه توجه به طیف کامل <strong>محافظت در برابر UVA و UVB</strong> و سازگاری بافت محصول با آرایش روزانه اهمیت زیادی دارد. مدل های ژل کرم و فلوئیدی با جذب فوری و بدون رد سفیدی کمک می کنند پوست های مختلط و مستعد جوش حتی در هوای گرم نیز تنفس آزاد داشته باشند و دچار التهاب یا برق اضافی نشوند.',
  ],
  shortFeatures: [
    'فرمولاسیون سبک، فاقد چربی و غیرکومدون زا با جذب فوری',
    'ایجاد جلوه مات طبیعی و کنترل برق افتادگی ناحیه T صورت',
    'محافظت طیف گسترده SPF50 در برابر اشعه های UVA و UVB',
    'مناسب استفاده روزانه و زیرساز ایده آل برای آرایش',
  ],
  shortDetails: [
    { label: 'نوع بافت رایج', value: 'فلوئیدی، ژل کرم و امولسیون سبک' },
    { label: 'جلوه نهایی', value: 'مات طبیعی تا نیمه مات بدون رد سفیدی' },
    { label: 'شاخص محافظت', value: 'SPF30 تا SPF50+ همراه PA+++' },
  ],
  quickSpecsHeading: 'مشخصات کلیدی این دسته با بافت فلوئیدی و مات',
  quickSpecs: [
    { label: 'بافت غالب', value: 'فلوئید و ژل کرم سبک', icon: 'droplet' },
    { label: 'جلوه نهایی', value: 'مات و بدون برق چربی', icon: 'sparkles' },
    { label: 'طیف محافظت', value: 'SPF50+ / UVA & UVB', icon: 'shield' },
    { label: 'مناسب برای', value: 'پوست چرب، مختلط و جوشدار', icon: 'users' },
  ],
  compatibilityHeading: 'مناسب چه نوع پوست و نیازی است؟',
  compatibilityList: [
    {
      target: 'پوست چرب و مستعد آکنه',
      status: 'suitable',
      advice: 'به دلیل پایه غیرکومدون زا به <strong>جلوگیری از جوش و منافذ باز</strong> کمک مستقیم می کند.',
    },
    {
      target: 'پوست مختلط با ناحیه T چرب',
      status: 'suitable',
      advice: 'برق افتادگی پیشانی و بینی را مهار کرده و گونه ها را خشک نمی کند.',
    },
    {
      target: 'پوست خیلی خشک و پوسته پوسته',
      status: 'caution',
      advice: 'فقط در صورتی مناسب است که پیش از آن از سرم یا کرم آبرسان غنی استفاده شود.',
    },
  ],
  visualMetersHeading: 'معیارهای مقایسه در ضد آفتاب فاقد چربی',
  visualMeters: [
    {
      title: 'سبکی و سرعت جذب',
      icon: 'feather',
      options: ['متوسط', 'سبک', 'فوق العاده سبک'],
      activeIndex: 2,
      description: 'مدل های فلوئیدی و ژلی در کمتر از سی ثانیه جذب شده و حس چسبندگی باقی نمی گذارند.',
    },
    {
      title: 'قدرت مات کنندگی',
      icon: 'palette',
      options: ['طبیعی', 'نیمه مات', 'کاملاً مات'],
      activeIndex: 2,
      description: 'با جذب چربی اضافه، تا چند ساعت ظاهر مخملی و بدون برق ایجاد می کنند.',
    },
    {
      title: 'محافظت در برابر UVA و UVB',
      icon: 'sun',
      options: ['پایه', 'استاندارد', 'طیف گسترده'],
      activeIndex: 2,
      description: 'پوشش همزمان در برابر آفتاب سوختگی و پیری زودرس ناشی از نور خورشید.',
    },
  ],
  propertiesHeading: 'مزایا و ویژگی های اصلی جلوگیری از جوش و منافذ باز',
  propertiesList: [
    'بهره گیری از <strong>بافت فلوئیدی و مات</strong> بدون ایجاد حس خفگی روی پوست در هوای گرم',
    'تضمین <strong>محافظت در برابر UVA و UVB</strong> با فیلترهای پایدار شیمیایی و مینرال',
    'عدم ایجاد رد سفیدی روی پوست های گندمی و تیره حتی در تمدیدهای متوالی',
    'کاهش التهاب و قرمزی ناشی از جوش های فعال به کمک ترکیبات تسکین دهنده',
  ],
  resultsHeading: 'نتایج قابل انتظار در مصرف منظم',
  resultsList: [
    'کاهش محسوس برق افتادگی صورت در طول روز و ماندگاری بهتر آرایش',
    'پیشگیری از تیره شدن جای جوش و لک های پس از التهاب',
    'حفظ شفافیت پوست و کاهش بسته شدن منافذ باز',
  ],
  reviewsHeading: 'تجربه واقعی خریداران این دسته',
  reviewsList: [
    'روی پوست چرب و جوشدار اصلاً سنگینی ندارد و بعد از چند ساعت هم برق نمی افتد.',
    'زیر کرم پودر لوله نمی شود و رد سفیدی روی پوست باقی نمی گذارد.',
    'مدل های فلوئیدی این دسته سریع جذب می شوند و باعث جوش زیرپوستی نشدند.',
  ],
  ingredientsHeading: 'ترکیبات موثر برای کنترل ترشح سبوم',
  ingredientsSummary:
    'در فرمولاسیون استاندارد <strong>کرم ضد آفتاب پوست چرب</strong> از مواد فعال تنظیم کننده چربی و آنتی اکسیدان ها برای افزایش پایداری و سازگاری با پوست استفاده می شود.',
  ingredientsList: [
    { name: 'نیاسینامید', description: 'تنظیم تولید چربی، کوچک تر نشان دادن منافذ و تقویت سد دفاعی پوست.' },
    { name: 'زینک اکساید و سیلیکا', description: 'جذب برق اضافه سطح پوست و ایجاد جلوه مات و مخملی پایدار.' },
    { name: 'سالیسیلیک اسید ملایم', description: 'کمک به پاکسازی دهانه منافذ و پیشگیری از بروز جوش های سرسیاه.' },
    { name: 'سنتلا آسیاتیکا', description: 'آرامش بخشی سریع به پوست های ملتهب و حساس در برابر گرما.' },
  ],
  ingredientsCaution:
    'در صورت داشتن پوست حساس به عطر، مدل های بدون اسانس (Fragrance-Free) و بدون الکل دناتوره را انتخاب کنید.',
  ingredientsShelfLife:
    'بهترین کارایی فیلترهای ضد آفتاب تا ۱۲ ماه پس از باز شدن درب محصول و نگهداری دور از گرمای مستقیم است.',
  usageHeading: 'راهنمای انتخاب و مصرف صحیح',
  usageParagraph:
    'برای دریافت حداکثر محافظت از <strong>کرم ضد آفتاب پوست چرب</strong> مقدار دو بند انگشت کامل را پانزده دقیقه پیش از خروج از منزل روی پوست تمیز پخش کرده و هر دو تا سه ساعت تمدید کنید.',
  usageSteps: [
    { title: 'شستشوی ملایم', description: 'چربی اضافه سطح پوست را با شوینده فومی مناسب پاک کنید.', icon: 'droplet' },
    { title: 'آبرسان سبک', description: 'در صورت نیاز یک لایه نازک ژل آبرسان فاقد چربی بزنید.', icon: 'layers' },
    { title: 'مقدار استاندارد', description: 'دو بند انگشت کامل را به صورت یکنواخت روی صورت و گردن پخش کنید.', icon: 'hand' },
    { title: 'تمدید منظم', description: 'در فضای باز هر دو ساعت یک بار تمدید را تکرار نمایید.', icon: 'sun' },
  ],
  routineHeading: 'جایگاه این دسته در روتین روزانه',
  routineSteps: [
    { stage: 'گام اول', title: 'ژل شستشو', description: 'پاکسازی ملایم چربی و آلودگی صبحگاهی', tag: 'شوینده صورت', isCurrent: false },
    { stage: 'گام دوم', title: 'سرم کنترل چربی', description: 'متعادل سازی منافذ با نیاسینامید', tag: 'سرم درمانی', isCurrent: false },
    { stage: 'گام سوم', title: 'آبرسان ژلی', description: 'تامین رطوبت بدون سنگینی و چربی', tag: 'آبرسان سبک', isCurrent: false },
    { stage: 'گام چهارم', title: 'محافظت خورشیدی', description: 'تکمیل روتین با ضد آفتاب مات کننده', tag: 'همین دسته بندی', isCurrent: true },
  ],
  usageTime: 'هر روز صبح ۱۵ دقیقه پیش از قرار گرفتن در معرض نور و تمدید هر ۲ تا ۳ ساعت',
  usageArea: 'کل پوست صورت، دور چشم (در مدل های تست شده)، گردن و روی گوش ها',
  faqHeading: 'سوالات پرتکرار قبل از خرید',
  faqs: [
    {
      question: 'مدل بی رنگ بهتر است یا رنگی؟',
      answer: 'مدل های بی رنگ تمدید راحت تری دارند و رد سفیدی نمی گذارند؛ مدل های رنگی برای پوشانندگی ملایم جای جوش مناسب ترند.',
    },
    {
      question: 'آیا با وجود پوست چرب باید زیر آن مرطوب کننده زد؟',
      answer: 'بله، استفاده از یک ژل آبرسان سبک فاقد چربی جلوی دهیدراته شدن و ترشح جبرانی چربی را می گیرد.',
    },
    {
      question: 'چرا برخی ضد آفتاب ها روی صورت پیل یا لوله می شوند؟',
      answer: 'معمولاً به دلیل جذب نشدن کامل لایه آبرسان قبلی یا ماساژ بیش از حد محصول هنگام پخش کردن رخ می دهد.',
    },
    {
      question: 'برای پاک کردن آن در شب شوینده معمولی کافی است؟',
      answer: 'برای مدل های مقاوم به آب و رنگی، پاکسازی دو مرحله ای با میسلارواتر و سپس ژل شستشو بهترین نتیجه را می دهد.',
    },
    {
      question: 'عدد SPF50 چه تفاوتی با SPF30 دارد؟',
      answer: 'SPF30 حدود ۹۷ درصد و SPF50 حدود ۹۸ درصد از اشعه UVB را مسدود می کند؛ برای پوست های مستعد لک SPF50 انتخاب مطمئن تری است.',
    },
  ],
  closingParagraph:
    'برای انتخاب مطمئن و مقایسه قیمت روز برندهای معتبر، همین حالا انواع <strong>کرم ضد آفتاب پوست چرب</strong> را بررسی و سفارش دهید.',
  closingSummary:
    'در این دسته‌بندی تمام معیارهای کلیدی انتخاب ضد آفتاب مناسب پوست چرب و مختلط شامل بافت فلوئیدی و مات، فیلترهای ایمن بدون رد سفیدی و ترکیبات کنترل کننده سبوم گردآوری شده است تا خریدی دقیق داشته باشید. فروشگاه لوازم آرایشی تیروژ در حوزه عرضه محصولات تخصصی مراقبت پوست، مو و آرایشی اورجینال، این مجموعه را با ضمانت اصالت و مشاوره تخصصی در اختیار شما قرار می دهد.',
};

export const SAMPLE_BLOG_PAYLOAD: TiroojhStructuredPayload = {
  englishName: 'Oily Acne-Prone Skincare Routine Guide',
  suggestedSlug: 'oily-acne-prone-skincare-routine',
  mainKeywords: ['روتین پوست چرب و مستعد جوش'],
  secondaryKeywords: [
    'پاکسازی دو مرحله ای',
    'سرم نیاسینامید و زینک',
    'آبرسان فاقد چربی',
    'کنترل منافذ باز صورت',
    'ترکیبات غیرکومدون زا',
  ],
  paragraphs: [
    '<strong>روتین پوست چرب و مستعد جوش</strong> زمانی بهترین نتیجه را نشان می دهد که به جای خشک کردن افراطی سطح پوست، روی تنظیم ترشح سبوم و حفظ سد دفاعی تمرکز کند. شستشوی مداوم با شوینده های قوی باعث تحریک غدد چربی و تولید چربی دوچندان می شود؛ بنابراین شروع اصولی با <strong>پاکسازی دو مرحله ای</strong> ملایم در شب و انتخاب محصولات سبک پایه اصلی کنترل جوش های فعال است.',
    'ساختار علمی یک <strong>روتین پوست چرب و مستعد جوش</strong> تنها به چهار گام کلیدی نیاز دارد: شوینده متعادل، سرم هدفمند، مرطوب کننده سبک و ضد آفتاب مات. افزودن <strong>سرم نیاسینامید و زینک</strong> در کنار رعایت تداوم مصرف به مدت شش تا هشت هفته، التهاب جوش ها را کاهش داده و بافت پوست را به شکل محسوسی صاف تر و شفاف تر می کند.',
    'یکی از نکات کلیدی که اغلب نادیده گرفته می شود حفظ رطوبت لایه سطحی با <strong>آبرسان فاقد چربی</strong> پس از هر بار شستشو است تا پوست برای جبران خشکی مجبور به ترشح چربی اضافه نشود. ترکیب این گام با لایه برداری ملایم هفتگی و پرهیز از لمس جوش ها، مانع باقی ماندن لک و تیرگی پس از بهبود التهاب ها خواهد شد.',
  ],
  shortFeatures: [
    'ساختار علمی ۴ مرحله ای صبح و شب بدون شلوغی اضافه',
    'معرفی ترکیبات کلیدی غیرکومدون زا برای کاهش جوش فعال',
    'اشتباهات رایج که باعث تشدید چربی و جوش زیرپوستی می شود',
  ],
  shortDetails: [
    { label: 'زمان مشاهده نتیجه', value: '۴ تا ۸ هفته مصرف منظم' },
    { label: 'تعداد گام اصلی', value: '۴ مرحله صبح و ۴ مرحله شب' },
  ],
  quickSpecsHeading: 'خلاصه سریع گام های کنترل منافذ باز صورت',
  quickSpecs: [
    { label: 'دفعات شستشو', value: 'روزی ۲ بار (صبح و شب)', icon: 'droplet' },
    { label: 'ترکیب طلایی', value: 'نیاسینامید + سالیسیلیک', icon: 'leaf' },
    { label: 'بافت پیشنهادی', value: 'ژلی، فلوئیدی و سبک', icon: 'feather' },
    { label: 'مدت اثرگذاری', value: '۴ تا ۸ هفته منظم', icon: 'clock' },
  ],
  compatibilityHeading: 'این برنامه برای چه کاربرانی مناسب است؟',
  compatibilityList: [
    {
      target: 'افراد با جوش سرسیاه و برق چربی',
      status: 'suitable',
      advice: 'استفاده از <strong>ترکیبات غیرکومدون زا</strong> به سرعت ظاهر منافذ را تمیز و متعادل می کند.',
    },
    {
      target: 'پوست مختلط با جوش فصلی',
      status: 'suitable',
      advice: 'می توان سرم های کنترل چربی را فقط روی ناحیه پیشانی، بینی و چانه به کار برد.',
    },
    {
      target: 'آکنه های کیستیک و هورمونی شدید',
      status: 'caution',
      advice: 'این برنامه مکمل مراقبتی عالی است اما درمان اصلی باید زیر نظر متخصص پوست انجام شود.',
    },
  ],
  visualMetersHeading: 'شاخص های کلیدی ارزیابی برنامه مراقبتی',
  visualMeters: [
    {
      title: 'نیاز به تداوم روزانه',
      icon: 'clock',
      options: ['کم', 'متوسط', 'بسیار بالا'],
      activeIndex: 2,
      description: 'قطع ناگهانی مراقبت پس از فروکش کردن جوش ها باعث بازگشت سریع چربی اضافه می شود.',
    },
    {
      title: 'اهمیت آبرسان فاقد چربی',
      icon: 'droplet',
      options: ['اختیاری', 'مفید', 'ضروری'],
      activeIndex: 2,
      description: 'پوست دهیدراته برای جبران کم آبی، چربی بیشتری ترشح می کند و مستعد جوش می شود.',
    },
  ],
  propertiesHeading: 'مزایای رعایت پاکسازی دو مرحله ای و روتین اصولی',
  propertiesList: [
    'استفاده منظم از <strong>آبرسان فاقد چربی</strong> بدون بستن منافذ و ایجاد جوش زیرپوستی',
    'کاهش تدریجی قرمزی و کمک به <strong>کنترل منافذ باز صورت</strong> در طول شش هفته',
    'جلوگیری از ایجاد لک های تیره پس از بهبود جوش با مصرف روزانه ضد آفتاب',
    'حذف هزینه های اضافه برای محصولات ناسازگار و چندمرحله ای غیرضروری',
  ],
  resultsHeading: 'نتایج ملموس پس از یک ماه',
  resultsList: [
    'کاهش قابل توجه براقیت غیرطبیعی پوست در میانه روز',
    'کاهش تعداد جوش های فعال و بهبود یکدستی بافت گونه و پیشانی',
    'خوابیدن بهتر محصولات آرایشی روی پوست بدون ماسیدگی',
  ],
  reviewsHeading: 'تجربه واقعی مخاطبان از اجرای این راهنما',
  reviewsList: [
    'وقتی شستشوی سه بار در روز را به دو بار کاهش دادم چربی صورتم خیلی متعادل تر شد.',
    'اضافه کردن سرم نیاسینامید و آبرسان ژلی باعث شد جوش های زیرپوستی ظرف یک ماه کم شوند.',
    'پاکسازی دو مرحله ای شبانه بیشترین تاثیر را روی پاک شدن جوش های سرسیاه بینی داشت.',
  ],
  ingredientsHeading: 'عوامل کلیدی و ترکیبات غیرکومدون زا',
  ingredientsSummary:
    'موفقیت در <strong>روتین پوست چرب و مستعد جوش</strong> به انتخاب هوشمندانه ترکیبات فعال با غلظت استاندارد و پرهیز از لایه برداری خشن بستگی دارد.',
  ingredientsList: [
    { name: 'سالیسیلیک اسید (BHA)', description: 'محلول در چربی است و به عمق منافذ نفوذ کرده و چربی های انباشته را پاک می کند.' },
    { name: 'نیاسینامید ۵ تا ۱۰ درصد', description: 'تنظیم کننده سبوم، کاهنده التهاب و تقویت کننده سد لیپیدی پوست.' },
    { name: 'هیالورونیک اسید', description: 'تامین رطوبت عمقی با بافت کاملاً سبک و بدون ایجاد حس چربی.' },
  ],
  ingredientsCaution:
    'همزمانی چند لایه بردار اسیدی قوی در یک شب باعث تخریب سد دفاعی، سوزش و تشدید جوش های التهابی می شود.',
  ingredientsShelfLife:
    'هر محصول جدید را با فاصله ۷ تا ۱۰ روز وارد برنامه کنید تا واکنش پوست به دقت مشخص شود.',
  usageHeading: 'مراحل پیاده سازی سرم نیاسینامید و زینک در برنامه روزانه',
  usageParagraph:
    'برای اجرای درست <strong>روتین پوست چرب و مستعد جوش</strong> محصولات را همیشه از رقیق ترین بافت به غلیظ ترین بافت روی پوست کمی مرطوب استفاده کنید.',
  usageSteps: [
    { title: 'شوینده متعادل', description: 'پوست را ۳۰ ثانیه با ژل شستشوی ملایم و آب ولرم بشویید.', icon: 'droplet' },
    { title: 'سرم هدفمند', description: '۳ تا ۴ قطره سرم نیاسینامید را روی پوست نیمه مرطوب پخش کنید.', icon: 'sparkles' },
    { title: 'ژل آبرسان', description: 'لایه نازک مرطوب کننده فاقد چربی برای قفل کردن رطوبت بزنید.', icon: 'layers' },
    { title: 'ضد آفتاب مات', description: 'در روتین صبح با دو بند انگشت ضد آفتاب فلوئیدی کار را کامل کنید.', icon: 'sun' },
  ],
  routineHeading: 'جایگاه هر گام در برنامه شبانه',
  routineSteps: [
    { stage: 'گام ۱', title: 'پاک کننده اولیه', description: 'حذف کامل ضد آفتاب و آرایش', tag: 'میسلارواتر', isCurrent: false },
    { stage: 'گام ۲', title: 'شوینده فومی', description: 'پاکسازی عمیق بدون خشکی', tag: 'ژل شستشو', isCurrent: false },
    { stage: 'گام ۳', title: 'سرم درمانی', description: 'کنترل چربی و لایه برداری ملایم', tag: 'همین مرحله', isCurrent: true },
    { stage: 'گام ۴', title: 'مرطوب کننده ژلی', description: 'ترمیم و آبرسانی در طول شب', tag: 'آبرسان سبک', isCurrent: false },
  ],
  usageTime: 'اجرای نسخه سبک در صبح و نسخه پاکسازی کامل همراه سرم درمانی در شب',
  usageArea: 'پوست صورت و گردن با پرهیز از تماس اسیدهای لایه بردار با دور چشم',
  faqHeading: 'سوالات پرتکرار کاربران',
  faqs: [
    {
      question: 'آیا اسکراب های دانه دار برای پوست چرب مناسب هستند؟',
      answer: 'خیر، دانه های زبر باعث خراش میکروسکوپی و پخش شدن باکتری جوش می شوند؛ لایه بردار شیمیایی ملایم مثل BHA بسیار ایمن تر است.',
    },
    {
      question: 'چند بار در هفته از سرم سالیسیلیک اسید استفاده کنیم؟',
      answer: 'شروع با ۲ شب در هفته کافی است و در صورت سازگاری می توان آن را به ۳ شب در هفته افزایش داد.',
    },
    {
      question: 'چرا با وجود استفاده از محصولات گران هنوز جوش می زنم؟',
      answer: 'تغییر مداوم محصولات، پاک نکردن کامل ضد آفتاب در شب یا استفاده از کرم های سنگین عامل اصلی این مشکل است.',
    },
  ],
  closingHeading: 'جمع بندی نهایی از تیم تحریریه فروشگاه لوازم آرایشی تیروژ',
  closingParagraph:
    'با رعایت سادگی، تداوم و انتخاب محصولات اصل در <strong>روتین پوست چرب و مستعد جوش</strong> می توانید در کمتر از دو ماه به پوستی شفاف، مات و متعادل دست پیدا کنید.',
  closingSummary:
    'این راهنما چهار گام کلیدی پاکسازی ملایم، تنظیم چربی با نیاسینامید، آبرسانی فاقد چربی و محافظت روزانه در برابر آفتاب را برای کاهش جوش و کنترل منافذ باز مرور کرد. تیم تحریریه فروشگاه لوازم آرایشی تیروژ به عنوان مرجع تخصصی لوازم آرایشی و مراقبت پوست و مو، این مسیر علمی را برای انتخاب آگاهانه محصولات سازگار با پوست شما آماده کرده است.',
};

const CLASSIC_BOX_STYLE =
  'border: 1.5px solid #dc143c; border-radius: 14px; padding: 16px 14px; margin: 14px 0; background-color: #ffffff; box-sizing: border-box;';
const CLASSIC_SUBTLE_BOX_STYLE =
  'border: 1px solid #ececec; border-radius: 12px; padding: 12px; background-color: #fafafa; box-sizing: border-box;';
const CLASSIC_H2_STYLE =
  'color: #dc143c; font-size: 18px; font-weight: normal; margin: 0 0 10px 0; padding-bottom: 6px; border-bottom: 1px solid #f5c2cc; line-height: 1.55;';
const CLASSIC_H2_CLOSING_STYLE =
  'color: #dc143c; font-size: 17px; font-weight: normal; margin: 0 0 10px 0; line-height: 1.55;';
const CLASSIC_H3_STYLE =
  'color: #dc143c; font-size: 15px; font-weight: normal; margin: 0 0 6px 0; line-height: 1.5;';
const CLASSIC_SUBTITLE_STYLE =
  'color: #dc143c; font-size: 15px; font-weight: normal; margin: 0 0 8px 0;';
const CLASSIC_BADGE_STYLE =
  'display: inline-block; background-color: #fff0f3; color: #dc143c; border: 1px solid #f5c2cc; border-radius: 8px; padding: 3px 10px; font-size: 11px; font-weight: normal; margin-bottom: 6px; letter-spacing: 0;';

export function toPersianDigits(num: number | string): string {
  return String(num).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

/**
 * Removes all half-spaces (U+200C), zero-width characters, CJK noise, non-breaking spaces, and soft hyphens.
 */
export function removeHalfSpaces(input: string): string {
  return String(input || '')
    .replace(/&zwnj;|&#8204;|&#x200c;|&#x200C;|&zwj;|&#8205;|&#x200d;|&#x200D;|&shy;/gi, ' ')
    .replace(/[\u200B-\u200D\uFEFF\u00AD]/g, ' ')
    .replace(/[\u3000-\u303F\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uFF00-\uFFEF]+/g, ' ')
    .replace(/&nbsp;|&#160;|\u00A0/gi, ' ')
    .replace(/[ \t]{2,}/g, ' ');
}

export function sanitizeHalfSpacesDeep<T>(value: T): T {
  if (typeof value === 'string') {
    return removeHalfSpaces(value) as unknown as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeHalfSpacesDeep(item)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = sanitizeHalfSpacesDeep(v);
    }
    return out as T;
  }
  return value;
}

/**
 * Deterministically removes banned robotic Persian AI clichés per Tiroojh SEO rules.
 */
export function stripBannedPhrasesDeep<T>(value: T): T {
  if (typeof value === 'string') {
    return value
      .replace(/اگر\s+به\s+دنبال[^،,.!?؟]{0,80}(?:هستید|می\s*گردید)\s*[،,]?\s*/g, '')
      .replace(/اگر\s+به\s+دنبال/g, 'برای')
      .replace(/کسانی\s+که\s+به\s+دنبال/g, 'افرادی که خواهان')
      .replace(/در\s+دنیای\s+امروز\s*[،,]?\s*/g, '')
      .replace(/امروزه\s*[،,]?\s*/g, '')
      .replace(/بدون\s+شک\s*[،,]?\s*/g, '')
      .replace(/تحولی\s+شگرف/g, 'تغییر محسوسی')
      .replace(/به\s+ارمغان\s+می\s*آورد/g, 'فراهم می کند')
      .replace(/جایگاه\s+ویژه\s*ای\s+پیدا\s+کرده\s+است/g, 'محبوبیت بالایی دارد')
      .replace(/انتخاب\s+یک\s+محصول\s+استاندارد/g, 'انتخاب هوشمندانه')
      .replace(/[ \t]{2,}/g, ' ')
      .trim() as unknown as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => stripBannedPhrasesDeep(item)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = stripBannedPhrasesDeep(v);
    }
    return out as T;
  }
  return value;
}

export function escapeHtml(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function stripTagsPlain(text: string): string {
  return removeHalfSpaces(String(text || ''))
    .replace(/<[^>]*>/g, '')
    .replace(/<[^>]*$/g, '')
    .replace(/```[a-zA-Z]*\s*/g, '')
    .replace(/```/g, '')
    .replace(/\*\*|__/g, '')
    .replace(/^#+\s*/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function cleanHeadingText(text: string): string {
  return escapeHtml(stripTagsPlain(text));
}

export function sanitizeInlineStrong(text: string): string {
  const raw = removeHalfSpaces(String(text || ''))
    .replace(/\*\*|__/g, '')
    .replace(/_{0,2}STRONG_TOKEN_\d+_{0,2}/gi, '');

  const placeholders: string[] = [];
  const withTokens = raw.replace(/<(?:strong|b)\b[^>]*>([\s\S]*?)<\/(?:strong|b)>/gi, (_, inner) => {
    const cleanInner = escapeHtml(stripTagsPlain(inner));
    if (!cleanInner) return '';
    const idx = placeholders.length;
    placeholders.push(`<strong>${cleanInner}</strong>`);
    return `@@SCACBSTRONG${idx}@@`;
  });

  const stripped = withTokens
    .replace(/<[^>]*>/g, '')
    .replace(/<[^>]*$/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  let safe = escapeHtml(stripped);
  placeholders.forEach((html, idx) => {
    safe = safe.replace(`@@SCACBSTRONG${idx}@@`, html);
  });

  safe = safe
    .replace(/([^\s(\[«>])<strong>/g, '$1 <strong>')
    .replace(/<\/strong>([^\s.,،؛:!?؟)\]»<])/g, '</strong> $1')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();

  return safe;
}

function compactHtmlBlock(html: string): string {
  return removeHalfSpaces(html)
    .replace(/>\s+</g, '><')
    .replace(/\r?\n+/g, ' ')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

function cleanReviewText(text: string): string {
  const cleaned = removeHalfSpaces(String(text || ''))
    .replace(/^\s*(?:<strong>)?[^:«"]{2,35}\s+گفت\s*:?\s*(?:<\/strong>)?\s*/i, '')
    .trim();
  return sanitizeInlineStrong(cleaned);
}

export function renderSvgIcon(name: string, color = '#9f1239', size = 18): string {
  const paths: Record<string, string> = {
    layers:
      '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    palette:
      '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    sparkles:
      '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
    users:
      '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',
    alert:
      '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    calendar:
      '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    droplet: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
    hand: '<path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    brush:
      '<path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    target:
      '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    feather:
      '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  };
  const inner = paths[name] || paths.sparkles;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display: inline-block; vertical-align: middle; flex-shrink: 0;">${inner}</svg>`;
}

function cleanHeadingNoPrimary(text: string, primaryKw: string, fallback: string): string {
  let clean = stripTagsPlain(text);
  const pk = stripTagsPlain(primaryKw);
  if (pk && pk.length >= 3) {
    const escaped = pk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    clean = clean
      .replace(new RegExp(escaped, 'gi'), '')
      .replace(/\s{2,}/g, ' ')
      .replace(/^[\s:|،,-]+|[\s:|،,-]+$/g, '')
      .trim();
  }
  if (clean.length < 4) {
    clean = stripTagsPlain(fallback);
  }
  return escapeHtml(clean);
}

function getCompatibilityMeta(rawStatus: string) {
  const s = String(rawStatus || '').toLowerCase();
  if (s.includes('not') || s.includes('نامناسب') || s.includes('توصیه نمی')) {
    return {
      label: 'مناسب نیست',
      color: '#b91c1c',
      bg: '#fef2f2',
      border: '#fecaca',
      accent: '#dc2626',
      icon: 'alert',
    };
  }
  if (s.includes('caution') || s.includes('احتیاط') || s.includes('محدود')) {
    return {
      label: 'با احتیاط',
      color: '#a16207',
      bg: '#fefce8',
      border: '#fde68a',
      accent: '#d97706',
      icon: 'alert',
    };
  }
  return {
    label: 'مناسب',
    color: '#15803d',
    bg: '#f0fdf4',
    border: '#bbf7d0',
    accent: '#16a34a',
    icon: 'check',
  };
}

export function buildShortDescriptionHtml(
  d: TiroojhStructuredPayload,
  domain: ContentDomain,
  displayTheme: DisplayThemeId = 'editorial_magazine'
): string {
  const features = (Array.isArray(d.shortFeatures) ? d.shortFeatures : [])
    .map((item) => sanitizeInlineStrong(item))
    .filter(Boolean);
  const details = (Array.isArray(d.shortDetails) ? d.shortDetails : [])
    .filter((item) => item && item.label && item.value)
    .map(
      (item) =>
        `<li><strong>${cleanHeadingText(String(item.label).replace(/:$/, ''))}:</strong> ${sanitizeInlineStrong(item.value)}</li>`
    );

  if (features.length === 0 && details.length === 0) return '';

  const featuresTitle = domain === 'product_cat' ? 'نکات کلیدی این دسته بندی' : 'خلاصه نکات کلیدی مقاله';
  const detailsTitle = domain === 'product_cat' ? 'مشخصات کلی مجموعه' : 'اطلاعات سریع راهنما';

  if (displayTheme === 'editorial_magazine') {
    return compactHtmlBlock(`<div class="scacb-tiroojh-short" dir="rtl" style="background-color: #fcfaf8; border: 1px solid #e7e2dc; border-top: 3px solid #9f1239; border-radius: 10px; padding: 16px; margin: 14px 0; box-sizing: border-box;">
      ${features.length > 0 ? `<p style="color: #18181b; font-size: 14.5px; font-weight: bold; margin: 0 0 8px 0;">${featuresTitle}</p><ol style="margin: 0 0 14px 0; padding-right: 20px; line-height: 1.9; color: #3f3f46; font-size: 13.5px;">${features.map((f) => `<li>${f}</li>`).join('')}</ol>` : ''}
      ${details.length > 0 ? `<p style="color: #9f1239; font-size: 13.5px; font-weight: bold; margin: 0 0 6px 0; padding-top: 10px; border-top: 1px solid #ece7e1;">${detailsTitle}</p><ul style="margin: 0; padding-right: 20px; line-height: 1.9; color: #3f3f46; font-size: 13.5px;">${details.join('')}</ul>` : ''}
    </div>`);
  }

  if (displayTheme === 'minimal_swiss') {
    return compactHtmlBlock(`<div class="scacb-tiroojh-short" dir="rtl" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 14px 0; box-sizing: border-box;">
      ${features.length > 0 ? `<p style="color: #0f172a; font-size: 14px; font-weight: bold; margin: 0 0 8px 0;">${featuresTitle}</p><ol style="margin: 0 0 12px 0; padding-right: 20px; line-height: 1.85; color: #334155; font-size: 13.5px;">${features.map((f) => `<li>${f}</li>`).join('')}</ol>` : ''}
      ${details.length > 0 ? `<p style="color: #0f172a; font-size: 13.5px; font-weight: bold; margin: 0 0 6px 0; padding-top: 10px; border-top: 1px solid #e2e8f0;">${detailsTitle}</p><ul style="margin: 0; padding-right: 20px; line-height: 1.85; color: #334155; font-size: 13.5px;">${details.join('')}</ul>` : ''}
    </div>`);
  }

  if (displayTheme === 'soft_bento') {
    return compactHtmlBlock(`<div class="scacb-tiroojh-short" dir="rtl" style="background-color: #fdf7f9; border: 1px solid #f1dfe5; border-radius: 18px; padding: 16px; margin: 14px 0; box-sizing: border-box;">
      ${features.length > 0 ? `<p style="color: #881337; font-size: 14.5px; font-weight: bold; margin: 0 0 8px 0;">${featuresTitle}</p><ol style="margin: 0 0 14px 0; padding-right: 20px; line-height: 1.9; color: #374151; font-size: 13.5px;">${features.map((f) => `<li>${f}</li>`).join('')}</ol>` : ''}
      ${details.length > 0 ? `<p style="color: #881337; font-size: 13.5px; font-weight: bold; margin: 0 0 6px 0;">${detailsTitle}</p><ul style="margin: 0; padding-right: 20px; line-height: 1.9; color: #374151; font-size: 13.5px;">${details.join('')}</ul>` : ''}
    </div>`);
  }

  return compactHtmlBlock(`<div class="scacb-tiroojh-short" dir="rtl" style="border: 1.5px solid #dc143c; border-radius: 14px; padding: 12px 12px; margin: 12px 0; background-color: #ffffff; box-sizing: border-box;">
    ${features.length > 0 ? `<p style="${CLASSIC_SUBTITLE_STYLE}">${featuresTitle}</p><ol style="margin: 0 0 14px 0; padding-right: 20px; line-height: 1.9;">${features.map((f) => `<li>${f}</li>`).join('')}</ol>` : ''}
    ${details.length > 0 ? `<p style="${CLASSIC_SUBTITLE_STYLE}">${detailsTitle}</p><ul style="margin: 0; padding-right: 20px; line-height: 1.9;">${details.join('')}</ul>` : ''}
  </div>`);
}

/**
 * Deterministic SEO meta description enforcer (Rule #8).
 */
export function enforceMetaDescription(
  rawMeta: string,
  mainKw: string,
  secondaryKeywords: string[],
  _storeName: string,
  domain: ContentDomain
): string {
  const MAX_LEN = 155;
  const isCategory = domain === 'product_cat';

  const normalizePipe = (str: string) =>
    stripTagsPlain(str)
      .replace(/[،,.؛:!؟?]+/g, ' ')
      .replace(/\s*\|\s*/g, ' | ')
      .replace(/\s{2,}/g, ' ')
      .replace(/^[\s|]+|[\s|]+$/g, '')
      .trim();

  const countOcc = (haystack: string, needle: string): number => {
    if (!haystack || !needle) return 0;
    const esc = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return (haystack.match(new RegExp(esc, 'gi')) || []).length;
  };

  const pk = stripTagsPlain(mainKw);
  const cleanedRaw = normalizePipe(rawMeta);
  if (!pk) {
    return cleanedRaw.slice(0, MAX_LEN).trim();
  }

  const looksLikeProse =
    /(?:می\s*باشد|می\s*کند|می\s*شود|تهیه\s*کنید|تجربه\s*کنید|بهره\s*مند|مناسب\s*برای\s*انواع)/.test(
      cleanedRaw
    );
  const rawSegments = cleanedRaw ? cleanedRaw.split(' | ').filter(Boolean) : [];
  const hasCommercialTerms =
    !isCategory || (cleanedRaw.includes('خرید') && cleanedRaw.includes('قیمت'));

  if (
    cleanedRaw &&
    !looksLikeProse &&
    rawSegments.length >= 3 &&
    (cleanedRaw.startsWith(pk) || cleanedRaw.startsWith(`خرید ${pk}`)) &&
    countOcc(cleanedRaw, pk) === 2 &&
    cleanedRaw.length >= 142 &&
    cleanedRaw.length <= MAX_LEN &&
    hasCommercialTerms
  ) {
    return cleanedRaw;
  }

  const pkTokens = new Set(
    pk
      .split(/\s+/)
      .map((w) => w.trim())
      .filter((w) => w.length > 1)
  );

  const uniqueSecondaries = Array.from(
    new Set(
      secondaryKeywords
        .map((sk) => stripTagsPlain(sk).replace(/^(?:خرید|قیمت)\s+/i, '').trim())
        .filter((sk) => sk && sk !== pk && !sk.includes(pk))
    )
  ).sort((a, b) => {
    const score = (phrase: string) =>
      phrase.split(/\s+/).reduce((acc, w) => acc + (pkTokens.has(w) ? 2 : 0), 0);
    return score(b) - score(a);
  });

  const firstSegment = pk;
  const secondMainCandidates = isCategory
    ? [`خرید ${pk} با بهترین قیمت`, `خرید و قیمت ${pk} اصل`, `قیمت ${pk} اصل`, `خرید ${pk}`]
    : [`راهنمای کامل ${pk}`, `بررسی تخصصی ${pk}`, `نکات کلیدی ${pk}`, pk];

  const secondMainSegment =
    secondMainCandidates.find((seg) => `${firstSegment} | ${seg}`.length <= MAX_LEN) || '';

  const parts: string[] = [firstSegment];

  const canFitWithReserved = (extraSegment: string, reserveSecondMain: boolean): boolean => {
    const testParts =
      reserveSecondMain && secondMainSegment
        ? [...parts, extraSegment, secondMainSegment]
        : [...parts, extraSegment];
    return testParts.join(' | ').length <= MAX_LEN;
  };

  if (isCategory) {
    const sk0 = uniqueSecondaries[0];
    if (sk0) {
      const midCandidates = [`قیمت ${sk0} اصل`, `قیمت ${sk0}`, sk0];
      const chosenMid = midCandidates.find((c) => canFitWithReserved(c, true));
      if (chosenMid) {
        parts.push(chosenMid);
      }
    }

    if (secondMainSegment && [...parts, secondMainSegment].join(' | ').length <= MAX_LEN) {
      parts.push(secondMainSegment);
    }

    const remainingSecs = uniqueSecondaries.slice(sk0 ? 1 : 0);
    const templates = [
      (s: string) => `خرید ${s} اصل`,
      (s: string) => `قیمت ${s}`,
      (s: string) => `${s} اورجینال`,
      (s: string) => s,
    ];

    remainingSecs.forEach((sk, idx) => {
      const ordered = [templates[idx % templates.length](sk), sk];
      for (const cand of ordered) {
        const cleanCand = normalizePipe(cand);
        if (!cleanCand || countOcc(cleanCand, pk) > 0) continue;
        if ([...parts, cleanCand].join(' | ').length <= MAX_LEN) {
          parts.push(cleanCand);
          break;
        }
      }
    });

    const keywordFillers = [
      'خرید با بهترین قیمت',
      'قیمت و خرید اصل',
      'اورجینال با ضمانت اصالت',
      'خرید آنلاین اصل',
      'قیمت اصل',
      'خرید اصل',
      'اورجینال',
    ];
    for (const filler of keywordFillers) {
      if (parts.join(' | ').length >= 150) break;
      const joined = parts.join(' | ');
      if (joined.includes(filler)) continue;
      if ([...parts, filler].join(' | ').length <= MAX_LEN) {
        parts.push(filler);
      }
    }
  } else {
    const sk0 = uniqueSecondaries[0];
    if (sk0 && canFitWithReserved(sk0, true)) {
      parts.push(sk0);
    }
    if (secondMainSegment && [...parts, secondMainSegment].join(' | ').length <= MAX_LEN) {
      parts.push(secondMainSegment);
    }
    for (const sk of uniqueSecondaries.slice(sk0 ? 1 : 0)) {
      if (countOcc(sk, pk) > 0) continue;
      if ([...parts, sk].join(' | ').length <= MAX_LEN) {
        parts.push(sk);
      }
    }
    const blogFillers = [
      'آموزش تخصصی و کاربردی',
      'نکات مهم و تجربه کاربران',
      'مقاله تخصصی مجله تیروژ',
      'راهنمای کامل',
      'بررسی تخصصی',
    ];
    for (const filler of blogFillers) {
      if (parts.join(' | ').length >= 150) break;
      const joined = parts.join(' | ');
      if (joined.includes(filler)) continue;
      if ([...parts, filler].join(' | ').length <= MAX_LEN) {
        parts.push(filler);
      }
    }
  }

  let finalMeta = normalizePipe(parts.join(' | '));
  if (finalMeta.length > MAX_LEN) {
    const cut = finalMeta.slice(0, MAX_LEN);
    const lastSep = Math.max(cut.lastIndexOf(' | '), cut.lastIndexOf(' '));
    finalMeta = (lastSep > pk.length ? cut.slice(0, lastSep) : cut).replace(/[\s|]+$/g, '').trim();
  }

  return finalMeta;
}

export interface MergedBuildOptions {
  domain: ContentDomain;
  paragraphCount: 2 | 3;
  storeName: string;
  sections: TiroojhSectionToggles;
  primaryKeyword: string;
  displayTheme?: DisplayThemeId;
  brandNiche?: string;
}

function buildDynamicClosingSummary(
  d: TiroojhStructuredPayload,
  opts: MergedBuildOptions,
  pk: string
): string {
  const aiSummary = sanitizeInlineStrong(d.closingSummary || '');
  if (stripTagsPlain(aiSummary).length >= 25) {
    return aiSummary;
  }
  const cleanStore = stripTagsPlain(opts.storeName) || 'فروشگاه لوازم آرایشی تیروژ';
  const cleanNiche =
    stripTagsPlain(opts.brandNiche || '') || 'عرضه تخصصی لوازم آرایشی، مراقبت پوست و مو';
  const topic = pk || (opts.domain === 'product_cat' ? 'این دسته‌بندی' : 'این مقاله');
  const secSample = (d.secondaryKeywords || [])
    .map((k) => stripTagsPlain(k))
    .filter(Boolean)
    .slice(0, 3)
    .join('، ');
  if (opts.domain === 'product_cat') {
    const focusPart = secSample ? ` با تمرکز بر ${secSample}` : '';
    return escapeHtml(
      removeHalfSpaces(
        `در این صفحه خلاصه معیارهای انتخاب، مقایسه و بررسی ${topic}${focusPart} گردآوری شده است تا انتخابی دقیق و مطمئن داشته باشید. ${cleanStore} در حوزه ${cleanNiche} این مجموعه را با تضمین اصالت و پشتیبانی تخصصی عرضه می کند.`
      )
    );
  }
  const focusPart = secSample ? ` از جمله ${secSample}` : '';
  return escapeHtml(
    removeHalfSpaces(
      `این مطلب نکات کلیدی، مراحل اجرایی و اشتباهات رایج مرتبط با ${topic}${focusPart} را به صورت کاربردی جمع بندی کرد. تیم تخصصی ${cleanStore} در حوزه ${cleanNiche} همواره همراه شما برای انتخاب آگاهانه و اصولی است.`
    )
  );
}

function prepareOpeningParagraphs(
  d: TiroojhStructuredPayload,
  opts: MergedBuildOptions
): { formattedParas: string[]; cleanPlainParagraphs: string[]; pk: string } {
  const isCategory = opts.domain === 'product_cat';
  const rawParas = Array.isArray(d.paragraphs) ? d.paragraphs : [];
  const formattedParas = rawParas
    .map((p) => sanitizeInlineStrong(p))
    .filter((p) => stripTagsPlain(p).length > 0)
    .slice(0, opts.paragraphCount);

  const pk = stripTagsPlain(opts.primaryKeyword);
  if (pk && formattedParas.length > 0) {
    const p1Plain = stripTagsPlain(formattedParas[0]);
    const escapedPk = pk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (p1Plain.startsWith(pk)) {
      if (!formattedParas[0].trim().startsWith('<strong>')) {
        formattedParas[0] = formattedParas[0].replace(
          new RegExp(`^\\s*${escapedPk}`),
          `<strong>${escapeHtml(pk)}</strong>`
        );
      }
    } else if (new RegExp(escapedPk, 'i').test(p1Plain)) {
      const fallbackRef = isCategory ? 'این دسته بندی' : 'این راهنما';
      const strippedFirst = formattedParas[0]
        .replace(new RegExp(`(?:<strong>)?${escapedPk}(?:<\\/strong>)?`, 'i'), fallbackRef)
        .trim();
      formattedParas[0] = `<strong>${escapeHtml(pk)}</strong> ${strippedFirst}`;
    } else {
      formattedParas[0] = `<strong>${escapeHtml(pk)}</strong> ${formattedParas[0]}`;
    }
    formattedParas[0] = sanitizeInlineStrong(formattedParas[0]);
  }

  return {
    formattedParas,
    cleanPlainParagraphs: formattedParas.map((p) => stripTagsPlain(p)),
    pk,
  };
}

// ============================================================================
// THEME 1: EDITORIAL MAGAZINE (مجله ای لوکس — خطوط ظریف، جدول خطی، نوار پیوسته، باکس تیره)
// ============================================================================
function buildEditorialMagazineBlocks(
  d: TiroojhStructuredPayload,
  opts: MergedBuildOptions,
  formattedParas: string[],
  pk: string
): string[] {
  const isCategory = opts.domain === 'product_cat';
  const toggles = opts.sections;
  const blocks: string[] = [];
  let idxNum = 1;

  const edHeader = (kicker: string, titleText: string, icon: string, fallback: string, allowPk = false) => {
    const safeTitle = allowPk
      ? cleanHeadingText(titleText)
      : cleanHeadingNoPrimary(titleText, pk, fallback);
    const numStr = toPersianDigits(idxNum++).padStart(2, '۰');
    return `<div style="margin-bottom: 14px; padding-bottom: 10px; border-bottom: 1px solid #e7e2dc;">
      <div style="display: flex; align-items: center; gap: 6px; color: #9f1239; font-size: 11.5px; margin-bottom: 4px;">
        <span>${numStr}</span><span style="color: #d6cfc7;">/</span><span>${cleanHeadingText(kicker)}</span>
      </div>
      <h2 style="color: #18181b; font-size: 18px; font-weight: bold; margin: 0; line-height: 1.55; display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">${renderSvgIcon(icon, '#9f1239', 19)}<span>${safeTitle}</span></h2>
    </div>`;
  };

  const sectionWrap = (inner: string) =>
    `<div style="background-color: #fcfaf8; border: 1px solid #eae4dd; border-radius: 12px; padding: 20px 18px; margin: 16px 0; box-sizing: border-box;">${inner}</div>`;

  // Opening editorial lead with fine top burgundy accent rule
  if (formattedParas.length > 0) {
    const paraHtml = formattedParas
      .map((p, i) => `<p style="line-height: 2; margin: 0 0 ${i === formattedParas.length - 1 ? '0' : '14px'} 0; color: #27272a; font-size: 14.5px;">${p}</p>`)
      .join('');
    blocks.push(
      `<div style="background-color: #ffffff; border: 1px solid #e7e2dc; border-top: 3px solid #9f1239; border-radius: 12px; padding: 20px 18px; margin: 14px 0; box-sizing: border-box;">${paraHtml}</div>`
    );
  }

  // 01. Quick Specs as sleek 2-column horizontal ledger table
  if (toggles.specs) {
    const specs = (Array.isArray(d.quickSpecs) ? d.quickSpecs : []).filter((s) => s && s.label && s.value).slice(0, 4);
    if (specs.length > 0) {
      const rows = specs
        .map((s, i) => {
          const bg = i % 2 === 0 ? '#ffffff' : '#f7f3ef';
          const icon = String(s.icon || ['layers', 'palette', 'sparkles', 'users'][i] || 'sparkles');
          return `<tr style="background-color: ${bg}; border-bottom: 1px solid #ece7e1;">
            <td style="padding: 11px 14px; width: 38%; color: #71717a; font-size: 13px; font-weight: bold; vertical-align: middle;">
              <span style="display: inline-flex; align-items: center; gap: 7px;">${renderSvgIcon(icon, '#9f1239', 15)}<span>${cleanHeadingText(s.label)}</span></span>
            </td>
            <td style="padding: 11px 14px; color: #18181b; font-size: 13.5px; font-weight: bold; line-height: 1.65; vertical-align: middle;">${sanitizeInlineStrong(s.value)}</td>
          </tr>`;
        })
        .join('');
      blocks.push(
        sectionWrap(`
          ${edHeader(isCategory ? 'شناسنامه دسته بندی' : 'خلاصه سریع مقاله', d.quickSpecsHeading || (isCategory ? 'مشخصات کلیدی در یک نگاه' : 'نکات کلیدی در یک نگاه'), isCategory ? 'layers' : 'book', 'مشخصات کلیدی در یک نگاه')}
          <div style="overflow-x: auto; border: 1px solid #ece7e1; border-radius: 10px;">
            <table style="width: 100%; border-collapse: collapse; margin: 0;"><tbody>${rows}</tbody></table>
          </div>
        `)
      );
    }
  }

  // 02. Compatibility as editorial 3-column comparison grid (no harsh black pills)
  if (toggles.compatibility) {
    const items = (Array.isArray(d.compatibilityList) ? d.compatibilityList : []).filter((x) => x && x.target && x.advice).slice(0, 4);
    if (items.length > 0) {
      const cards = items
        .map((item) => {
          const m = getCompatibilityMeta(item.status);
          return `<div style="background-color: #ffffff; border: 1px solid #e7e2dc; border-top: 3px solid ${m.accent}; border-radius: 10px; padding: 14px; display: flex; flex-direction: column; gap: 8px; box-sizing: border-box;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap;">
              <span style="color: #18181b; font-size: 13.5px; font-weight: bold;">${cleanHeadingText(item.target)}</span>
              <span style="display: inline-flex; align-items: center; gap: 4px; color: ${m.color}; font-size: 11.5px; font-weight: bold;">${renderSvgIcon(m.icon, m.color, 13)}<span>${m.label}</span></span>
            </div>
            <p style="margin: 0; color: #52525b; font-size: 13px; line-height: 1.85;">${sanitizeInlineStrong(item.advice)}</p>
          </div>`;
        })
        .join('');
      blocks.push(
        sectionWrap(`
          ${edHeader('تطابق و انتخاب', d.compatibilityHeading || (isCategory ? 'مناسب چه کسانی است؟' : 'مناسب چه کاربرانی است؟'), 'users', 'مناسب چه کسانی است؟')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); gap: 12px;">${cards}</div>
        `)
      );
    }
  }

  // 03. Visual Meters as sleek proportional progress bars
  if (toggles.meters) {
    const meters = (Array.isArray(d.visualMeters) ? d.visualMeters : []).filter((m) => m && m.title && Array.isArray(m.options) && m.options.length >= 2 && m.description).slice(0, 3);
    if (meters.length > 0) {
      const rows = meters
        .map((m, idx) => {
          const optsList = m.options.slice(0, 3).map((o) => String(o || '').trim());
          const rawIdx = Number(m.activeIndex);
          const activeIdx = Number.isFinite(rawIdx) ? Math.min(Math.max(Math.round(rawIdx), 0), optsList.length - 1) : 0;
          const pct = Math.round(((activeIdx + 1) / optsList.length) * 100);
          const icon = String(m.icon || ['palette', 'sparkles', 'clock'][idx] || 'sparkles');
          const labelsRow = optsList
            .map((lbl, sIdx) => `<span style="font-size: 11px; color: ${sIdx === activeIdx ? '#9f1239' : '#a1a1aa'}; font-weight: ${sIdx === activeIdx ? 'bold' : 'normal'};">${cleanHeadingText(lbl)}</span>`)
            .join('');
          return `<div style="background-color: #ffffff; border: 1px solid #ece7e1; border-radius: 10px; padding: 14px; display: flex; flex-direction: column; gap: 8px; box-sizing: border-box;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
              <h3 style="margin: 0; font-size: 14px; font-weight: bold; color: #18181b; display: inline-flex; align-items: center; gap: 6px;">${renderSvgIcon(icon, '#9f1239', 15)}<span>${cleanHeadingNoPrimary(m.title, pk, 'معیار ارزیابی')}</span></h3>
              <span style="font-size: 12px; font-weight: bold; color: #9f1239;">${cleanHeadingText(optsList[activeIdx] || optsList[0])}</span>
            </div>
            <div style="height: 7px; width: 100%; background-color: #f3ede8; border-radius: 999px; overflow: hidden;">
              <div style="height: 7px; width: ${pct}%; background-color: #9f1239; border-radius: 999px;"></div>
            </div>
            <div style="display: flex; justify-content: space-between; gap: 4px;">${labelsRow}</div>
            <p style="margin: 2px 0 0 0; color: #52525b; font-size: 12.5px; line-height: 1.8;">${sanitizeInlineStrong(m.description)}</p>
          </div>`;
        })
        .join('');
      blocks.push(
        sectionWrap(`
          ${edHeader(isCategory ? 'ارزیابی تخصصی' : 'شاخص های کلیدی', d.visualMetersHeading || 'معیارهای کلیدی مقایسه', 'sparkles', 'معیارهای کلیدی مقایسه')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 12px;">${rows}</div>
        `)
      );
    }
  }

  // 04. Properties & Results side-by-side editorial split
  if (toggles.properties) {
    const props = (Array.isArray(d.propertiesList) ? d.propertiesList : []).map(sanitizeInlineStrong).filter(Boolean).slice(0, 4);
    const resList = (Array.isArray(d.resultsList) ? d.resultsList : []).map(sanitizeInlineStrong).filter(Boolean).slice(0, 3);
    if (props.length > 0 || resList.length > 0) {
      blocks.push(
        sectionWrap(`
          ${edHeader('مزایا و نتایج', d.propertiesHeading || 'مزایا و ویژگی های اصلی', 'sparkles', 'مزایا و ویژگی های اصلی')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 14px;">
            ${props.length > 0 ? `<div style="background-color: #ffffff; border: 1px solid #ece7e1; border-radius: 10px; padding: 14px;"><ul style="margin: 0; padding-right: 18px; line-height: 1.95; color: #27272a; font-size: 13.5px;">${props.map((p) => `<li style="margin-bottom: 6px;">${p}</li>`).join('')}</ul></div>` : ''}
            ${resList.length > 0 ? `<div style="background-color: #f7f3ef; border: 1px solid #e7e2dc; border-radius: 10px; padding: 14px;"><h3 style="margin: 0 0 8px 0; font-size: 14.5px; font-weight: bold; color: #9f1239;">${cleanHeadingNoPrimary(d.resultsHeading || 'نتایج مورد انتظار', pk, 'نتایج مورد انتظار')}</h3><ul style="margin: 0; padding-right: 18px; line-height: 1.95; color: #3f3f46; font-size: 13.5px;">${resList.map((r) => `<li style="margin-bottom: 6px;">${r}</li>`).join('')}</ul></div>` : ''}
          </div>
        `)
      );
    }
  }

  // 05. Reviews as subtle quote columns
  if (toggles.reviews) {
    const reviews = (Array.isArray(d.reviewsList) ? d.reviewsList : []).map(cleanReviewText).filter(Boolean).slice(0, 3);
    if (reviews.length > 0) {
      const cards = reviews
        .map((rev, i) => `<div style="background-color: #ffffff; border: 1px solid #ece7e1; border-radius: 10px; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; gap: 8px;"><p style="margin: 0; color: #27272a; font-size: 13px; line-height: 1.9;">«${rev}»</p><div style="font-size: 11px; color: #a1a1aa;">تجربه ثبت شده شماره ${toPersianDigits(i + 1)}</div></div>`)
        .join('');
      blocks.push(
        sectionWrap(`
          ${edHeader(isCategory ? 'تجربه خریداران' : 'دیدگاه مخاطبان', d.reviewsHeading || 'تجربه واقعی کاربران', 'users', 'تجربه واقعی کاربران')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); gap: 10px;">${cards}</div>
        `)
      );
    }
  }

  // 06. Ingredients / Factors as clean numbered editorial ledger
  if (toggles.ingredients) {
    const ings = (Array.isArray(d.ingredientsList) ? d.ingredientsList : []).filter((x) => x && x.name && x.description).slice(0, 4);
    if (ings.length > 0) {
      const cards = ings
        .map((item, idx) => `<div style="background-color: #ffffff; border-top: 2px solid #18181b; border-right: 1px solid #ece7e1; border-left: 1px solid #ece7e1; border-bottom: 1px solid #ece7e1; border-radius: 8px; padding: 13px; box-sizing: border-box;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 5px;">
            <h3 style="margin: 0; font-size: 14px; font-weight: bold; color: #18181b;">${cleanHeadingNoPrimary(String(item.name).replace(/:$/, ''), pk, 'ترکیب کلیدی')}</h3>
            <span style="font-size: 11px; color: #9f1239; font-weight: bold;">${toPersianDigits(idx + 1).padStart(2, '۰')}</span>
          </div>
          <p style="margin: 0; color: #52525b; font-size: 13px; line-height: 1.8;">${sanitizeInlineStrong(item.description)}</p>
        </div>`)
        .join('');
      blocks.push(
        sectionWrap(`
          ${edHeader(isCategory ? 'ترکیبات و فرمولاسیون' : 'عوامل کلیدی', d.ingredientsHeading || 'ترکیبات موثر و نکات مهم', 'leaf', 'ترکیبات موثر و نکات مهم')}
          ${d.ingredientsSummary ? `<p style="margin: 0 0 12px 0; color: #3f3f46; font-size: 13.5px; line-height: 1.9;">${sanitizeInlineStrong(d.ingredientsSummary)}</p>` : ''}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 10px;">${cards}</div>
          ${d.ingredientsCaution ? `<div style="margin-top: 12px; padding: 11px 14px; background-color: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; display: flex; align-items: flex-start; gap: 8px;"><span style="margin-top: 2px;">${renderSvgIcon('alert', '#b45309', 16)}</span><p style="margin: 0; font-size: 12.5px; color: #78350f; line-height: 1.8;">${sanitizeInlineStrong(d.ingredientsCaution)}</p></div>` : ''}
          ${d.ingredientsShelfLife ? `<div style="margin-top: 8px; padding: 10px 14px; background-color: #ffffff; border: 1px solid #ece7e1; border-radius: 8px; display: flex; align-items: center; gap: 8px;">${renderSvgIcon('calendar', '#71717a', 15)}<p style="margin: 0; font-size: 12.5px; color: #52525b; line-height: 1.75;">${sanitizeInlineStrong(d.ingredientsShelfLife)}</p></div>` : ''}
        `)
      );
    }
  }

  // 07. Usage / Selection Guide as sleek numbered timeline
  if (toggles.usage) {
    const steps = (Array.isArray(d.usageSteps) ? d.usageSteps : []).filter((s) => s && s.title && s.description).slice(0, 4);
    if (steps.length > 0 || d.usageParagraph) {
      const stepsHtml = steps.length > 0
        ? `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); gap: 10px; margin-top: 14px;">${steps
            .map((s, idx) => `<div style="background-color: #ffffff; border: 1px solid #ece7e1; border-radius: 10px; padding: 13px; box-sizing: border-box;">
              <div style="font-size: 19px; font-weight: bold; color: #9f1239; line-height: 1; margin-bottom: 8px;">${toPersianDigits(idx + 1).padStart(2, '۰')}</div>
              <h3 style="margin: 0 0 5px 0; font-size: 13.5px; font-weight: bold; color: #18181b;">${cleanHeadingNoPrimary(s.title, pk, `گام ${toPersianDigits(idx + 1)}`)}</h3>
              <p style="margin: 0; font-size: 12.5px; color: #52525b; line-height: 1.8;">${sanitizeInlineStrong(s.description)}</p>
            </div>`)
            .join('')}</div>`
        : '';
      blocks.push(
        sectionWrap(`
          ${edHeader(isCategory ? 'راهنمای انتخاب' : 'مراحل اجرایی', d.usageHeading || 'مراحل انتخاب و استفاده صحیح', 'hand', 'مراحل انتخاب و استفاده صحیح')}
          ${d.usageParagraph ? `<p style="margin: 0; font-size: 13.5px; color: #3f3f46; line-height: 1.9;">${sanitizeInlineStrong(d.usageParagraph)}</p>` : ''}
          ${stepsHtml}
        `)
      );
    }
  }

  // 08. Routine Stepped Rail + Time/Area strip
  if (toggles.routine) {
    const steps = (Array.isArray(d.routineSteps) ? d.routineSteps : []).filter((s) => s && s.title && s.description).slice(0, 4);
    if (steps.length > 0) {
      const hasCurrent = steps.some((s) => Boolean(s.isCurrent));
      const cards = steps
        .map((step, idx) => {
          const isCurrent = hasCurrent ? Boolean(step.isCurrent) : idx === Math.min(2, steps.length - 1);
          return `<div style="background-color: ${isCurrent ? '#18181b' : '#ffffff'}; color: ${isCurrent ? '#fafaf9' : '#18181b'}; border: 1px solid ${isCurrent ? '#18181b' : '#e7e2dc'}; border-radius: 10px; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; gap: 8px; box-sizing: border-box;">
            <div>
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
                <span style="font-size: 11px; color: ${isCurrent ? '#fda4af' : '#9f1239'}; font-weight: bold;">${cleanHeadingText(step.stage || `مرحله ${toPersianDigits(idx + 1)}`)}</span>
                ${isCurrent ? renderSvgIcon('star', '#fda4af', 15) : renderSvgIcon('check', '#a1a1aa', 14)}
              </div>
              <h3 style="margin: 0 0 5px 0; font-size: 14px; font-weight: bold; color: ${isCurrent ? '#ffffff' : '#18181b'};">${cleanHeadingNoPrimary(step.title, pk, 'مرحله روتین')}</h3>
              <p style="margin: 0; font-size: 12.5px; line-height: 1.75; color: ${isCurrent ? '#d4d4d8' : '#52525b'};">${sanitizeInlineStrong(step.description)}</p>
            </div>
            <div style="font-size: 11px; padding-top: 8px; border-top: 1px solid ${isCurrent ? '#27272a' : '#f4f0eb'}; color: ${isCurrent ? '#fda4af' : '#71717a'}; font-weight: bold;">${escapeHtml(isCurrent ? (isCategory ? 'جایگاه همین دسته بندی' : 'جایگاه همین مرحله') : stripTagsPlain(step.tag || step.title))}</div>
          </div>`;
        })
        .join('');
      const timeAreaHtml =
        d.usageTime || d.usageArea
          ? `<div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid #e7e2dc; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 10px; font-size: 12.5px; color: #3f3f46;">
              ${d.usageTime ? `<div><strong style="color: #18181b;">زمان مناسب:</strong> ${sanitizeInlineStrong(d.usageTime)}</div>` : ''}
              ${d.usageArea ? `<div><strong style="color: #18181b;">ناحیه و دامنه کاربرد:</strong> ${sanitizeInlineStrong(d.usageArea)}</div>` : ''}
            </div>`
          : '';
      blocks.push(
        sectionWrap(`
          ${edHeader(isCategory ? 'جایگاه در روتین' : 'جایگاه در برنامه', d.routineHeading || 'جایگاه در روتین روزانه', 'target', 'جایگاه در روتین روزانه')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 155px), 1fr)); gap: 10px;">${cards}</div>
          ${timeAreaHtml}
        `)
      );
    }
  }

  // 09. FAQs as clean editorial hairline Q&A list
  if (toggles.faqs) {
    const faqs = (Array.isArray(d.faqs) ? d.faqs : []).filter((f) => f && stripTagsPlain(f.question) && String(f.answer || '').trim()).slice(0, 5);
    if (faqs.length > 0) {
      const faqRows = faqs
        .map((faq, i) => `<div style="padding: 12px 0; ${i < faqs.length - 1 ? 'border-bottom: 1px solid #e7e2dc;' : ''}">
          <h3 style="margin: 0 0 6px 0; font-size: 14.5px; font-weight: bold; color: #18181b; display: flex; align-items: flex-start; gap: 8px; line-height: 1.6;">
            <span style="color: #9f1239; font-size: 13px; flex-shrink: 0;">${toPersianDigits(i + 1).padStart(2, '۰')}.</span>
            <span>${cleanHeadingNoPrimary(faq.question, pk, 'سوال متداول')}</span>
          </h3>
          <p style="margin: 0; padding-right: 26px; color: #52525b; font-size: 13.5px; line-height: 1.85;">${sanitizeInlineStrong(faq.answer)}</p>
        </div>`)
        .join('');
      blocks.push(
        sectionWrap(`
          ${edHeader('پرسش و پاسخ', d.faqHeading || 'سوالات پرتکرار کاربران', 'help', 'سوالات پرتکرار کاربران')}
          <div>${faqRows}</div>
        `)
      );
    }
  }

  // 10. Luxury Dark Editorial Closing Banner
  if (toggles.closing && d.closingParagraph) {
    const cleanStore = stripTagsPlain(opts.storeName);
    const closingTitle = isCategory
      ? `خرید ${pk || 'محصولات این دسته'} با بهترین قیمت از ${cleanStore || 'فروشگاه اینترنتی لوازم آرایشی اصل تیروژ'}`
      : cleanHeadingNoPrimary(d.closingHeading || (cleanStore ? `جمع بندی نهایی از تیم تحریریه ${cleanStore}` : 'جمع بندی نهایی'), pk, 'جمع بندی نهایی');
    blocks.push(`<div style="background-color: #18181b; color: #fafaf9; border-radius: 14px; padding: 22px 20px; margin: 18px 0; border-top: 3px solid #e11d48; box-sizing: border-box;">
      <div style="font-size: 11px; color: #fda4af; margin-bottom: 6px;">${isCategory ? 'ضمانت اصالت و خرید مطمئن' : 'جمع بندی تحریریه'}</div>
      <h2 style="margin: 0 0 10px 0; font-size: 17.5px; font-weight: bold; color: #ffffff; line-height: 1.6; display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">${renderSvgIcon('shield', '#fda4af', 19)}<span>${cleanHeadingText(closingTitle)}</span></h2>
      <p style="margin: 0 0 12px 0; font-size: 14px; line-height: 1.95; color: #e4e4e7;">${sanitizeInlineStrong(d.closingParagraph)}</p>
      <p style="margin: 0; padding-top: 12px; border-top: 1px solid #27272a; font-size: 12.5px; line-height: 1.9; color: #a1a1aa;">${buildDynamicClosingSummary(d, opts, pk)}</p>
    </div>`);
  }

  return blocks;
}

// ============================================================================
// THEME 2: MINIMAL SWISS (مینیمال کلینیکال — جدول ۴ ستونی یکپارچه، جدول تصمیم گیری، ۲ ستون هم تراز)
// ============================================================================
function buildMinimalSwissBlocks(
  d: TiroojhStructuredPayload,
  opts: MergedBuildOptions,
  formattedParas: string[],
  pk: string
): string[] {
  const isCategory = opts.domain === 'product_cat';
  const toggles = opts.sections;
  const blocks: string[] = [];
  let idxNum = 1;

  const swissHeader = (titleText: string, icon: string, fallback: string) => {
    const safeTitle = cleanHeadingNoPrimary(titleText, pk, fallback);
    const numStr = toPersianDigits(idxNum++).padStart(2, '۰');
    return `<div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-bottom: 10px; margin-bottom: 14px; border-bottom: 1px solid #e2e8f0;">
      <h2 style="margin: 0; font-size: 17px; font-weight: bold; color: #0f172a; line-height: 1.5; display: flex; align-items: center; gap: 8px;">${renderSvgIcon(icon, '#be123c', 18)}<span>${safeTitle}</span></h2>
      <span style="font-size: 12px; font-weight: bold; color: #94a3b8;">${numStr}</span>
    </div>`;
  };

  const wrap = (inner: string) =>
    `<div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin: 14px 0; box-sizing: border-box;">${inner}</div>`;

  // Opening paragraphs with crisp charcoal top border
  if (formattedParas.length > 0) {
    const paraHtml = formattedParas
      .map((p, i) => `<p style="margin: 0 0 ${i === formattedParas.length - 1 ? '0' : '12px'} 0; line-height: 1.95; color: #1e293b; font-size: 14.5px;">${p}</p>`)
      .join('');
    blocks.push(
      `<div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-top: 3px solid #0f172a; border-radius: 8px; padding: 18px; margin: 14px 0; box-sizing: border-box;">${paraHtml}</div>`
    );
  }

  // 01. Quick Specs as a single unified 4-column KPI strip
  if (toggles.specs) {
    const specs = (Array.isArray(d.quickSpecs) ? d.quickSpecs : []).filter((s) => s && s.label && s.value).slice(0, 4);
    if (specs.length > 0) {
      const cells = specs
        .map((s) => `<div style="background-color: #f8fafc; padding: 12px 14px; border: 1px solid #e2e8f0; border-radius: 6px; box-sizing: border-box;">
          <div style="font-size: 11.5px; color: #64748b; margin-bottom: 4px;">${cleanHeadingText(s.label)}</div>
          <div style="font-size: 13.5px; font-weight: bold; color: #0f172a; line-height: 1.55;">${sanitizeInlineStrong(s.value)}</div>
        </div>`)
        .join('');
      blocks.push(
        wrap(`
          ${swissHeader(d.quickSpecsHeading || (isCategory ? 'مشخصات کلیدی در یک نگاه' : 'خلاصه فنی مقاله'), isCategory ? 'layers' : 'book', 'مشخصات کلیدی در یک نگاه')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); gap: 8px;">${cells}</div>
        `)
      );
    }
  }

  // 02. Compatibility as a crisp structured 3-column HTML decision table
  if (toggles.compatibility) {
    const items = (Array.isArray(d.compatibilityList) ? d.compatibilityList : []).filter((x) => x && x.target && x.advice).slice(0, 4);
    if (items.length > 0) {
      const rows = items
        .map((item) => {
          const m = getCompatibilityMeta(item.status);
          return `<tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="padding: 10px 12px; font-weight: bold; color: #0f172a; font-size: 13px; white-space: nowrap;">${cleanHeadingText(item.target)}</td>
            <td style="padding: 10px 12px; white-space: nowrap;"><span style="display: inline-flex; align-items: center; gap: 4px; color: ${m.color}; font-size: 12px; font-weight: bold;">${renderSvgIcon(m.icon, m.color, 13)}<span>${m.label}</span></span></td>
            <td style="padding: 10px 12px; color: #475569; font-size: 13px; line-height: 1.8;">${sanitizeInlineStrong(item.advice)}</td>
          </tr>`;
        })
        .join('');
      blocks.push(
        wrap(`
          ${swissHeader(d.compatibilityHeading || (isCategory ? 'مناسب چه کسانی است؟' : 'مناسب چه کاربرانی است؟'), 'users', 'مناسب چه کسانی است؟')}
          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; margin: 0;">
              <thead>
                <tr style="background-color: #f8fafc; border-bottom: 1px solid #cbd5e1; text-align: right;">
                  <th style="padding: 9px 12px; font-size: 12px; color: #475569; font-weight: bold;">گروه مخاطب</th>
                  <th style="padding: 9px 12px; font-size: 12px; color: #475569; font-weight: bold;">وضعیت</th>
                  <th style="padding: 9px 12px; font-size: 12px; color: #475569; font-weight: bold;">توضیح تخصصی</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        `)
      );
    }
  }

  // 03. Visual Meters as clean clinical 3-bar stepped indicators
  if (toggles.meters) {
    const meters = (Array.isArray(d.visualMeters) ? d.visualMeters : []).filter((m) => m && m.title && Array.isArray(m.options) && m.options.length >= 2 && m.description).slice(0, 3);
    if (meters.length > 0) {
      const cards = meters
        .map((m) => {
          const optsList = m.options.slice(0, 3).map((o) => String(o || '').trim());
          const rawIdx = Number(m.activeIndex);
          const activeIdx = Number.isFinite(rawIdx) ? Math.min(Math.max(Math.round(rawIdx), 0), optsList.length - 1) : 0;
          const bars = optsList
            .map((lbl, sIdx) => `<div style="flex: 1 1 0; min-width: 0;">
              <div style="height: 5px; border-radius: 3px; background-color: ${sIdx <= activeIdx ? '#be123c' : '#e2e8f0'}; margin-bottom: 5px;"></div>
              <div style="font-size: 11px; color: ${sIdx === activeIdx ? '#0f172a' : '#94a3b8'}; font-weight: ${sIdx === activeIdx ? 'bold' : 'normal'}; text-align: center;">${cleanHeadingText(lbl)}</div>
            </div>`)
            .join('');
          return `<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; display: flex; flex-direction: column; gap: 8px; box-sizing: border-box;">
            <h3 style="margin: 0; font-size: 13.5px; font-weight: bold; color: #0f172a;">${cleanHeadingNoPrimary(m.title, pk, 'شاخص ارزیابی')}</h3>
            <div style="display: flex; gap: 6px;">${bars}</div>
            <p style="margin: 0; font-size: 12.5px; color: #475569; line-height: 1.8;">${sanitizeInlineStrong(m.description)}</p>
          </div>`;
        })
        .join('');
      blocks.push(
        wrap(`
          ${swissHeader(d.visualMetersHeading || 'معیارهای مقایسه و ارزیابی', 'sparkles', 'معیارهای مقایسه و ارزیابی')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 10px;">${cards}</div>
        `)
      );
    }
  }

  // 04. Properties + Results as clean 2-column split with vertical divider look
  if (toggles.properties) {
    const props = (Array.isArray(d.propertiesList) ? d.propertiesList : []).map(sanitizeInlineStrong).filter(Boolean).slice(0, 4);
    const resList = (Array.isArray(d.resultsList) ? d.resultsList : []).map(sanitizeInlineStrong).filter(Boolean).slice(0, 3);
    if (props.length > 0 || resList.length > 0) {
      blocks.push(
        wrap(`
          ${swissHeader(d.propertiesHeading || 'مزایا و نتایج کلیدی', 'checkCircle', 'مزایا و نتایج کلیدی')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 16px;">
            ${props.length > 0 ? `<div><div style="font-size: 12px; font-weight: bold; color: #64748b; margin-bottom: 8px;">ویژگی های شاخص</div><ul style="margin: 0; padding-right: 18px; line-height: 1.9; color: #1e293b; font-size: 13.5px;">${props.map((p) => `<li style="margin-bottom: 6px;">${p}</li>`).join('')}</ul></div>` : ''}
            ${resList.length > 0 ? `<div style="background-color: #f8fafc; border-radius: 6px; padding: 12px 14px; border: 1px solid #e2e8f0;"><h3 style="margin: 0 0 8px 0; font-size: 13.5px; font-weight: bold; color: #be123c;">${cleanHeadingNoPrimary(d.resultsHeading || 'نتایج مورد انتظار', pk, 'نتایج مورد انتظار')}</h3><ul style="margin: 0; padding-right: 18px; line-height: 1.9; color: #334155; font-size: 13px;">${resList.map((r) => `<li style="margin-bottom: 5px;">${r}</li>`).join('')}</ul></div>` : ''}
          </div>
        `)
      );
    }
  }

  // 05. Reviews as compact verified rows
  if (toggles.reviews) {
    const reviews = (Array.isArray(d.reviewsList) ? d.reviewsList : []).map(cleanReviewText).filter(Boolean).slice(0, 3);
    if (reviews.length > 0) {
      blocks.push(
        wrap(`
          ${swissHeader(d.reviewsHeading || (isCategory ? 'تجربه خریداران' : 'دیدگاه مخاطبان'), 'users', 'تجربه کاربران')}
          <div style="display: flex; flex-direction: column; gap: 8px;">
            ${reviews.map((rev) => `<div style="padding: 10px 12px; background-color: #f8fafc; border-radius: 6px; font-size: 13px; color: #334155; line-height: 1.85; display: flex; align-items: flex-start; gap: 8px;"><span style="margin-top: 3px;">${renderSvgIcon('check', '#15803d', 14)}</span><span>${rev}</span></div>`).join('')}
          </div>
        `)
      );
    }
  }

  // 06. Ingredients as structured 2-column grid
  if (toggles.ingredients) {
    const ings = (Array.isArray(d.ingredientsList) ? d.ingredientsList : []).filter((x) => x && x.name && x.description).slice(0, 4);
    if (ings.length > 0) {
      blocks.push(
        wrap(`
          ${swissHeader(d.ingredientsHeading || 'ترکیبات و عوامل کلیدی', 'leaf', 'ترکیبات و عوامل کلیدی')}
          ${d.ingredientsSummary ? `<p style="margin: 0 0 12px 0; font-size: 13.5px; color: #334155; line-height: 1.85;">${sanitizeInlineStrong(d.ingredientsSummary)}</p>` : ''}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 10px;">
            ${ings.map((it) => `<div style="border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px;"><h3 style="margin: 0 0 4px 0; font-size: 13.5px; font-weight: bold; color: #0f172a;">${cleanHeadingNoPrimary(String(it.name).replace(/:$/, ''), pk, 'عامل کلیدی')}</h3><p style="margin: 0; font-size: 12.5px; color: #475569; line-height: 1.8;">${sanitizeInlineStrong(it.description)}</p></div>`).join('')}
          </div>
          ${d.ingredientsCaution ? `<p style="margin: 12px 0 0 0; padding: 10px 12px; background-color: #fffbeb; border: 1px solid #fde68a; border-radius: 6px; font-size: 12.5px; color: #92400e; line-height: 1.8;"><strong>نکته احتیاطی:</strong> ${sanitizeInlineStrong(d.ingredientsCaution)}</p>` : ''}
          ${d.ingredientsShelfLife ? `<p style="margin: 8px 0 0 0; font-size: 12.5px; color: #64748b; line-height: 1.75;"><strong>ماندگاری و نگهداری:</strong> ${sanitizeInlineStrong(d.ingredientsShelfLife)}</p>` : ''}
        `)
      );
    }
  }

  // 07 & 08. Usage + Routine compact grid
  if (toggles.usage) {
    const steps = (Array.isArray(d.usageSteps) ? d.usageSteps : []).filter((s) => s && s.title && s.description).slice(0, 4);
    if (steps.length > 0 || d.usageParagraph) {
      blocks.push(
        wrap(`
          ${swissHeader(d.usageHeading || 'مراحل انتخاب و استفاده', 'hand', 'مراحل انتخاب و استفاده')}
          ${d.usageParagraph ? `<p style="margin: 0 0 12px 0; font-size: 13.5px; color: #334155; line-height: 1.85;">${sanitizeInlineStrong(d.usageParagraph)}</p>` : ''}
          ${steps.length > 0 ? `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); gap: 8px;">${steps.map((s, i) => `<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 11px;"><div style="display: inline-block; padding: 2px 7px; background-color: #0f172a; color: #ffffff; border-radius: 4px; font-size: 11px; margin-bottom: 6px;">${toPersianDigits(i + 1).padStart(2, '۰')}</div><h3 style="margin: 0 0 4px 0; font-size: 13px; font-weight: bold; color: #0f172a;">${cleanHeadingNoPrimary(s.title, pk, 'مرحله')}</h3><p style="margin: 0; font-size: 12px; color: #475569; line-height: 1.75;">${sanitizeInlineStrong(s.description)}</p></div>`).join('')}</div>` : ''}
        `)
      );
    }
  }

  if (toggles.routine) {
    const steps = (Array.isArray(d.routineSteps) ? d.routineSteps : []).filter((s) => s && s.title && s.description).slice(0, 4);
    if (steps.length > 0) {
      const hasCurrent = steps.some((s) => Boolean(s.isCurrent));
      blocks.push(
        wrap(`
          ${swissHeader(d.routineHeading || 'جایگاه در روتین روزانه', 'target', 'جایگاه در روتین روزانه')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); gap: 8px;">
            ${steps.map((step, idx) => {
              const isCurrent = hasCurrent ? Boolean(step.isCurrent) : idx === Math.min(2, steps.length - 1);
              return `<div style="background-color: ${isCurrent ? '#fff1f2' : '#ffffff'}; border: ${isCurrent ? '1.5px solid #be123c' : '1px solid #e2e8f0'}; border-radius: 6px; padding: 12px; display: flex; flex-direction: column; justify-content: space-between; gap: 6px;">
                <div>
                  <div style="font-size: 11px; color: ${isCurrent ? '#be123c' : '#64748b'}; font-weight: bold; margin-bottom: 4px;">${cleanHeadingText(step.stage || `گام ${toPersianDigits(idx + 1)}`)}</div>
                  <h3 style="margin: 0 0 4px 0; font-size: 13.5px; font-weight: bold; color: #0f172a;">${cleanHeadingNoPrimary(step.title, pk, 'مرحله روتین')}</h3>
                  <p style="margin: 0; font-size: 12px; color: #475569; line-height: 1.75;">${sanitizeInlineStrong(step.description)}</p>
                </div>
                <div style="font-size: 11px; font-weight: bold; color: ${isCurrent ? '#be123c' : '#64748b'};">${escapeHtml(isCurrent ? (isCategory ? 'همین دسته بندی' : 'همین مرحله') : stripTagsPlain(step.tag || step.title))}</div>
              </div>`;
            }).join('')}
          </div>
          ${d.usageTime || d.usageArea ? `<div style="margin-top: 12px; padding-top: 10px; border-top: 1px solid #e2e8f0; font-size: 12.5px; color: #475569; line-height: 1.9;">${d.usageTime ? `<div><strong>زمان مناسب:</strong> ${sanitizeInlineStrong(d.usageTime)}</div>` : ''}${d.usageArea ? `<div><strong>دامنه کاربرد:</strong> ${sanitizeInlineStrong(d.usageArea)}</div>` : ''}</div>` : ''}
        `)
      );
    }
  }

  // 09. FAQs clean table-like stacked list
  if (toggles.faqs) {
    const faqs = (Array.isArray(d.faqs) ? d.faqs : []).filter((f) => f && stripTagsPlain(f.question) && String(f.answer || '').trim()).slice(0, 5);
    if (faqs.length > 0) {
      blocks.push(
        wrap(`
          ${swissHeader(d.faqHeading || 'پرسش های پرتکرار', 'help', 'پرسش های پرتکرار')}
          <div style="display: grid; grid-template-columns: 1fr; gap: 10px;">
            ${faqs.map((f, i) => `<div style="padding: 10px 12px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;">
              <h3 style="margin: 0 0 5px 0; font-size: 13.5px; font-weight: bold; color: #0f172a;">${toPersianDigits(i + 1)}. ${cleanHeadingNoPrimary(f.question, pk, 'سوال متداول')}</h3>
              <p style="margin: 0; font-size: 13px; color: #475569; line-height: 1.85;">${sanitizeInlineStrong(f.answer)}</p>
            </div>`).join('')}
          </div>
        `)
      );
    }
  }

  // 10. Closing clinical trust strip
  if (toggles.closing && d.closingParagraph) {
    const cleanStore = stripTagsPlain(opts.storeName);
    const closingTitle = isCategory
      ? `خرید ${pk || 'محصولات این دسته'} با بهترین قیمت از ${cleanStore || 'فروشگاه اینترنتی لوازم آرایشی اصل تیروژ'}`
      : cleanHeadingNoPrimary(d.closingHeading || (cleanStore ? `جمع بندی نهایی از تیم تحریریه ${cleanStore}` : 'جمع بندی نهایی'), pk, 'جمع بندی نهایی');
    blocks.push(`<div style="background-color: #f8fafc; border: 1px solid #cbd5e1; border-top: 3px solid #be123c; border-radius: 8px; padding: 18px; margin: 16px 0; box-sizing: border-box;">
      <h2 style="margin: 0 0 8px 0; font-size: 16.5px; font-weight: bold; color: #0f172a; line-height: 1.55; display: flex; align-items: center; gap: 8px;">${renderSvgIcon('shield', '#be123c', 18)}<span>${cleanHeadingText(closingTitle)}</span></h2>
      <p style="margin: 0 0 10px 0; font-size: 13.5px; color: #1e293b; line-height: 1.9;">${sanitizeInlineStrong(d.closingParagraph)}</p>
      <p style="margin: 0; padding-top: 10px; border-top: 1px solid #e2e8f0; font-size: 12.5px; color: #475569; line-height: 1.85;">${buildDynamicClosingSummary(d, opts, pk)}</p>
    </div>`);
  }

  return blocks;
}

// ============================================================================
// THEME 3: SOFT BENTO (بنتو مدرن و نرم — سینی های رنگی لطیف، کارت های نقل قول، کارت فعال زرشکی تیره)
// ============================================================================
function buildSoftBentoBlocks(
  d: TiroojhStructuredPayload,
  opts: MergedBuildOptions,
  formattedParas: string[],
  pk: string
): string[] {
  const isCategory = opts.domain === 'product_cat';
  const toggles = opts.sections;
  const blocks: string[] = [];

  const bentoHeader = (titleText: string, icon: string, fallback: string) => {
    const safeTitle = cleanHeadingNoPrimary(titleText, pk, fallback);
    return `<div style="display: flex; align-items: center; gap: 10px; margin-bottom: 14px;">
      <span style="display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 10px; background-color: #ffffff; border: 1px solid #f1dfe5; flex-shrink: 0;">${renderSvgIcon(icon, '#881337', 17)}</span>
      <h2 style="margin: 0; font-size: 17.5px; font-weight: bold; color: #1f2937; line-height: 1.5;">${safeTitle}</h2>
    </div>`;
  };

  const tray = (inner: string) =>
    `<div style="background-color: #fdf7f9; border: 1px solid #f1e3e8; border-radius: 20px; padding: 18px; margin: 16px 0; box-sizing: border-box;">${inner}</div>`;

  // Opening Bento Hero-Lead
  if (formattedParas.length > 0) {
    const paraHtml = formattedParas
      .map((p, i) => `<p style="margin: 0 0 ${i === formattedParas.length - 1 ? '0' : '12px'} 0; line-height: 1.95; color: #1f2937; font-size: 14.5px;">${p}</p>`)
      .join('');
    blocks.push(
      `<div style="background-color: #ffffff; border: 1px solid #f1e3e8; border-radius: 20px; padding: 20px 18px; margin: 14px 0; box-sizing: border-box;">${paraHtml}</div>`
    );
  }

  // 01. Quick Specs Bento tiles
  if (toggles.specs) {
    const specs = (Array.isArray(d.quickSpecs) ? d.quickSpecs : []).filter((s) => s && s.label && s.value).slice(0, 4);
    if (specs.length > 0) {
      const tiles = specs
        .map((s, idx) => {
          const icon = String(s.icon || ['layers', 'palette', 'sparkles', 'users'][idx] || 'sparkles');
          return `<div style="background-color: #ffffff; border: 1px solid #f2e5ea; border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 6px; box-sizing: border-box;">
            <div style="display: flex; align-items: center; gap: 6px; color: #9d174d; font-size: 12px; font-weight: bold;">${renderSvgIcon(icon, '#881337', 15)}<span>${cleanHeadingText(s.label)}</span></div>
            <div style="color: #111827; font-size: 14px; font-weight: bold; line-height: 1.6;">${sanitizeInlineStrong(s.value)}</div>
          </div>`;
        })
        .join('');
      blocks.push(
        tray(`
          ${bentoHeader(d.quickSpecsHeading || 'مشخصات کلیدی در یک نگاه', isCategory ? 'layers' : 'book', 'مشخصات کلیدی در یک نگاه')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 155px), 1fr)); gap: 10px;">${tiles}</div>
        `)
      );
    }
  }

  // 02. Compatibility Bento cards
  if (toggles.compatibility) {
    const items = (Array.isArray(d.compatibilityList) ? d.compatibilityList : []).filter((x) => x && x.target && x.advice).slice(0, 4);
    if (items.length > 0) {
      const cards = items
        .map((it) => {
          const m = getCompatibilityMeta(it.status);
          return `<div style="background-color: #ffffff; border: 1px solid #f2e5ea; border-radius: 14px; padding: 14px; box-sizing: border-box;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; flex-wrap: wrap;">
              <span style="font-size: 13.5px; font-weight: bold; color: #111827;">${cleanHeadingText(it.target)}</span>
              <span style="display: inline-flex; align-items: center; gap: 4px; background-color: ${m.bg}; color: ${m.color}; border-radius: 8px; padding: 3px 9px; font-size: 11px; font-weight: bold;">${renderSvgIcon(m.icon, m.color, 12)}<span>${m.label}</span></span>
            </div>
            <p style="margin: 0; color: #4b5563; font-size: 13px; line-height: 1.85;">${sanitizeInlineStrong(it.advice)}</p>
          </div>`;
        })
        .join('');
      blocks.push(
        tray(`
          ${bentoHeader(d.compatibilityHeading || 'مناسب چه کسانی است؟', 'users', 'مناسب چه کسانی است؟')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 10px;">${cards}</div>
        `)
      );
    }
  }

  // 03. Visual Meters with plum-rose pill gauge
  if (toggles.meters) {
    const meters = (Array.isArray(d.visualMeters) ? d.visualMeters : []).filter((m) => m && m.title && Array.isArray(m.options) && m.options.length >= 2 && m.description).slice(0, 3);
    if (meters.length > 0) {
      const cards = meters
        .map((m) => {
          const optsList = m.options.slice(0, 3).map((o) => String(o || '').trim());
          const rawIdx = Number(m.activeIndex);
          const activeIdx = Number.isFinite(rawIdx) ? Math.min(Math.max(Math.round(rawIdx), 0), optsList.length - 1) : 0;
          const segs = optsList
            .map((lbl, sIdx) => `<div style="flex: 1 1 0; text-align: center; padding: 6px 4px; border-radius: 999px; font-size: 11.5px; font-weight: bold; background-color: ${sIdx === activeIdx ? '#881337' : 'transparent'}; color: ${sIdx === activeIdx ? '#ffffff' : '#6b7280'};">${cleanHeadingText(lbl)}</div>`)
            .join('');
          return `<div style="background-color: #ffffff; border: 1px solid #f2e5ea; border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 10px; box-sizing: border-box;">
            <h3 style="margin: 0; font-size: 14px; font-weight: bold; color: #111827;">${cleanHeadingNoPrimary(m.title, pk, 'معیار مقایسه')}</h3>
            <div style="display: flex; gap: 4px; background-color: #f9f3f5; border-radius: 999px; padding: 4px;">${segs}</div>
            <p style="margin: 0; font-size: 12.5px; color: #4b5563; line-height: 1.8;">${sanitizeInlineStrong(m.description)}</p>
          </div>`;
        })
        .join('');
      blocks.push(
        tray(`
          ${bentoHeader(d.visualMetersHeading || 'معیارهای انتخاب و مقایسه', 'sparkles', 'معیارهای انتخاب و مقایسه')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 10px;">${cards}</div>
        `)
      );
    }
  }

  // 04. Properties & Results Bento Pair
  if (toggles.properties) {
    const props = (Array.isArray(d.propertiesList) ? d.propertiesList : []).map(sanitizeInlineStrong).filter(Boolean).slice(0, 4);
    const resList = (Array.isArray(d.resultsList) ? d.resultsList : []).map(sanitizeInlineStrong).filter(Boolean).slice(0, 3);
    if (props.length > 0 || resList.length > 0) {
      blocks.push(
        tray(`
          ${bentoHeader(d.propertiesHeading || 'مزایا و نتایج', 'sparkles', 'مزایا و نتایج')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 12px;">
            ${props.length > 0 ? `<div style="background-color: #ffffff; border: 1px solid #f2e5ea; border-radius: 14px; padding: 14px;"><ul style="margin: 0; padding-right: 18px; line-height: 1.9; color: #1f2937; font-size: 13.5px;">${props.map((p) => `<li style="margin-bottom: 6px;">${p}</li>`).join('')}</ul></div>` : ''}
            ${resList.length > 0 ? `<div style="background-color: #ffffff; border: 1px solid #f2e5ea; border-radius: 14px; padding: 14px;"><h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: bold; color: #881337;">${cleanHeadingNoPrimary(d.resultsHeading || 'نتایج مورد انتظار', pk, 'نتایج مورد انتظار')}</h3><ul style="margin: 0; padding-right: 18px; line-height: 1.9; color: #374151; font-size: 13px;">${resList.map((r) => `<li style="margin-bottom: 6px;">${r}</li>`).join('')}</ul></div>` : ''}
          </div>
        `)
      );
    }
  }

  // 05. Reviews as 3-column Bento Quote Tiles
  if (toggles.reviews) {
    const reviews = (Array.isArray(d.reviewsList) ? d.reviewsList : []).map(cleanReviewText).filter(Boolean).slice(0, 3);
    if (reviews.length > 0) {
      blocks.push(
        tray(`
          ${bentoHeader(d.reviewsHeading || 'تجربه واقعی خریداران', 'users', 'تجربه واقعی خریداران')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); gap: 10px;">
            ${reviews.map((rev) => `<div style="background-color: #ffffff; border: 1px solid #f2e5ea; border-radius: 14px; padding: 14px;"><div style="color: #be185d; font-size: 18px; line-height: 1; margin-bottom: 6px;">«</div><p style="margin: 0; font-size: 13px; color: #374151; line-height: 1.85;">${rev}</p></div>`).join('')}
          </div>
        `)
      );
    }
  }

  // 06. Ingredients Bento Cards
  if (toggles.ingredients) {
    const ings = (Array.isArray(d.ingredientsList) ? d.ingredientsList : []).filter((x) => x && x.name && x.description).slice(0, 4);
    if (ings.length > 0) {
      blocks.push(
        tray(`
          ${bentoHeader(d.ingredientsHeading || 'ترکیبات موثر و استانداردها', 'leaf', 'ترکیبات موثر و استانداردها')}
          ${d.ingredientsSummary ? `<p style="margin: 0 0 12px 0; font-size: 13.5px; color: #374151; line-height: 1.85;">${sanitizeInlineStrong(d.ingredientsSummary)}</p>` : ''}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 10px;">
            ${ings.map((it) => `<div style="background-color: #ffffff; border: 1px solid #f2e5ea; border-radius: 14px; padding: 13px;"><div style="display: flex; align-items: center; gap: 6px; margin-bottom: 5px;">${renderSvgIcon('checkCircle', '#15803d', 16)}<h3 style="margin: 0; font-size: 13.5px; font-weight: bold; color: #111827;">${cleanHeadingNoPrimary(String(it.name).replace(/:$/, ''), pk, 'ترکیب کلیدی')}</h3></div><p style="margin: 0; font-size: 12.5px; color: #4b5563; line-height: 1.8;">${sanitizeInlineStrong(it.description)}</p></div>`).join('')}
          </div>
          ${d.ingredientsCaution ? `<div style="margin-top: 10px; background-color: #ffffff; border: 1px solid #fde68a; border-radius: 12px; padding: 11px 14px; display: flex; align-items: flex-start; gap: 8px;"><span style="margin-top: 2px;">${renderSvgIcon('alert', '#d97706', 16)}</span><p style="margin: 0; font-size: 12.5px; color: #78350f; line-height: 1.8;">${sanitizeInlineStrong(d.ingredientsCaution)}</p></div>` : ''}
          ${d.ingredientsShelfLife ? `<div style="margin-top: 8px; background-color: #ffffff; border: 1px solid #f2e5ea; border-radius: 12px; padding: 10px 14px; display: flex; align-items: center; gap: 8px;">${renderSvgIcon('calendar', '#6b7280', 15)}<p style="margin: 0; font-size: 12.5px; color: #4b5563; line-height: 1.75;">${sanitizeInlineStrong(d.ingredientsShelfLife)}</p></div>` : ''}
        `)
      );
    }
  }

  // 07. Usage Bento Cards
  if (toggles.usage) {
    const steps = (Array.isArray(d.usageSteps) ? d.usageSteps : []).filter((s) => s && s.title && s.description).slice(0, 4);
    if (steps.length > 0 || d.usageParagraph) {
      blocks.push(
        tray(`
          ${bentoHeader(d.usageHeading || 'راهنمای انتخاب و مصرف', 'hand', 'راهنمای انتخاب و مصرف')}
          ${d.usageParagraph ? `<p style="margin: 0 0 12px 0; font-size: 13.5px; color: #374151; line-height: 1.85;">${sanitizeInlineStrong(d.usageParagraph)}</p>` : ''}
          ${steps.length > 0 ? `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); gap: 10px;">${steps.map((s, i) => `<div style="background-color: #ffffff; border: 1px solid #f2e5ea; border-radius: 14px; padding: 13px;"><span style="display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: 8px; background-color: #fdf2f8; color: #881337; font-size: 12px; font-weight: bold; margin-bottom: 8px;">${toPersianDigits(i + 1)}</span><h3 style="margin: 0 0 5px 0; font-size: 13.5px; font-weight: bold; color: #111827;">${cleanHeadingNoPrimary(s.title, pk, 'مرحله')}</h3><p style="margin: 0; font-size: 12.5px; color: #4b5563; line-height: 1.8;">${sanitizeInlineStrong(s.description)}</p></div>`).join('')}</div>` : ''}
        `)
      );
    }
  }

  // 08. Routine Bento Cards with Deep Plum Active Highlight
  if (toggles.routine) {
    const steps = (Array.isArray(d.routineSteps) ? d.routineSteps : []).filter((s) => s && s.title && s.description).slice(0, 4);
    if (steps.length > 0) {
      const hasCurrent = steps.some((s) => Boolean(s.isCurrent));
      blocks.push(
        tray(`
          ${bentoHeader(d.routineHeading || 'جایگاه در روتین روزانه', 'target', 'جایگاه در روتین روزانه')}
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 155px), 1fr)); gap: 10px;">
            ${steps.map((step, idx) => {
              const isCurrent = hasCurrent ? Boolean(step.isCurrent) : idx === Math.min(2, steps.length - 1);
              return `<div style="background-color: ${isCurrent ? '#881337' : '#ffffff'}; border: 1px solid ${isCurrent ? '#881337' : '#f2e5ea'}; border-radius: 14px; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; gap: 8px; box-sizing: border-box;">
                <div>
                  <div style="font-size: 11px; color: ${isCurrent ? '#fecdd3' : '#9d174d'}; font-weight: bold; margin-bottom: 4px;">${cleanHeadingText(step.stage || `گام ${toPersianDigits(idx + 1)}`)}</div>
                  <h3 style="margin: 0 0 5px 0; font-size: 14px; font-weight: bold; color: ${isCurrent ? '#ffffff' : '#111827'};">${cleanHeadingNoPrimary(step.title, pk, 'مرحله روتین')}</h3>
                  <p style="margin: 0; font-size: 12.5px; line-height: 1.75; color: ${isCurrent ? '#ffe4e6' : '#4b5563'};">${sanitizeInlineStrong(step.description)}</p>
                </div>
                <span style="display: inline-block; align-self: flex-start; padding: 3px 10px; border-radius: 999px; font-size: 11px; background-color: ${isCurrent ? '#ffffff' : '#fdf2f8'}; color: #881337; font-weight: bold;">${escapeHtml(isCurrent ? (isCategory ? 'همین دسته بندی' : 'همین مرحله') : stripTagsPlain(step.tag || step.title))}</span>
              </div>`;
            }).join('')}
          </div>
          ${d.usageTime || d.usageArea ? `<div style="margin-top: 10px; background-color: #ffffff; border: 1px solid #f2e5ea; border-radius: 12px; padding: 12px 14px; font-size: 12.5px; color: #374151; line-height: 1.85;">${d.usageTime ? `<div><strong>زمان مناسب:</strong> ${sanitizeInlineStrong(d.usageTime)}</div>` : ''}${d.usageArea ? `<div><strong>دامنه کاربرد:</strong> ${sanitizeInlineStrong(d.usageArea)}</div>` : ''}</div>` : ''}
        `)
      );
    }
  }

  // 09. FAQs Soft Bento Tiles
  if (toggles.faqs) {
    const faqs = (Array.isArray(d.faqs) ? d.faqs : []).filter((f) => f && stripTagsPlain(f.question) && String(f.answer || '').trim()).slice(0, 5);
    if (faqs.length > 0) {
      blocks.push(
        tray(`
          ${bentoHeader(d.faqHeading || 'پرسش های پرتکرار', 'help', 'پرسش های پرتکرار')}
          <div style="display: flex; flex-direction: column; gap: 10px;">
            ${faqs.map((f, i) => `<div style="background-color: #ffffff; border: 1px solid #f2e5ea; border-radius: 14px; padding: 13px 15px;">
              <h3 style="margin: 0 0 5px 0; font-size: 14px; font-weight: bold; color: #111827; display: flex; align-items: flex-start; gap: 8px;">
                <span style="color: #881337; flex-shrink: 0;">${toPersianDigits(i + 1)}.</span>
                <span>${cleanHeadingNoPrimary(f.question, pk, 'سوال متداول')}</span>
              </h3>
              <p style="margin: 0; padding-right: 22px; font-size: 13px; color: #4b5563; line-height: 1.85;">${sanitizeInlineStrong(f.answer)}</p>
            </div>`).join('')}
          </div>
        `)
      );
    }
  }

  // 10. Closing Bento Plum Banner
  if (toggles.closing && d.closingParagraph) {
    const cleanStore = stripTagsPlain(opts.storeName);
    const closingTitle = isCategory
      ? `خرید ${pk || 'محصولات این دسته'} با بهترین قیمت از ${cleanStore || 'فروشگاه اینترنتی لوازم آرایشی اصل تیروژ'}`
      : cleanHeadingNoPrimary(d.closingHeading || (cleanStore ? `جمع بندی نهایی از تیم تحریریه ${cleanStore}` : 'جمع بندی نهایی'), pk, 'جمع بندی نهایی');
    blocks.push(`<div style="background-color: #881337; color: #ffffff; border-radius: 20px; padding: 20px 18px; margin: 16px 0; box-sizing: border-box;">
      <h2 style="margin: 0 0 8px 0; font-size: 17px; font-weight: bold; color: #ffffff; line-height: 1.6; display: flex; align-items: center; gap: 8px;">${renderSvgIcon('shield', '#fecdd3', 19)}<span>${cleanHeadingText(closingTitle)}</span></h2>
      <p style="margin: 0 0 12px 0; font-size: 14px; line-height: 1.9; color: #ffe4e6;">${sanitizeInlineStrong(d.closingParagraph)}</p>
      <p style="margin: 0; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.2); font-size: 12.5px; line-height: 1.9; color: #fecdd3;">${buildDynamicClosingSummary(d, opts, pk)}</p>
    </div>`);
  }

  return blocks;
}

// ============================================================================
// THEME 4: CLASSIC TIROOJH (کلاسیک تیروژ — نسخه مرجع pass-SEO)
// ============================================================================
function buildClassicTiroojhBlocks(
  d: TiroojhStructuredPayload,
  opts: MergedBuildOptions,
  formattedParas: string[],
  pk: string
): string[] {
  const isCategory = opts.domain === 'product_cat';
  const toggles = opts.sections;
  const blocks: string[] = [];

  const renderClassicHeader = (
    badge: string,
    headingText: string,
    iconName: string,
    isClosing = false,
    primaryKw = '',
    fallbackHeading = ''
  ) => {
    const safeHeading = primaryKw
      ? cleanHeadingNoPrimary(headingText, primaryKw, fallbackHeading || headingText)
      : cleanHeadingText(headingText);
    return `<div style="margin-bottom: 12px;">
      <span style="${CLASSIC_BADGE_STYLE}">${cleanHeadingText(badge)}</span>
      <h2 style="${isClosing ? CLASSIC_H2_CLOSING_STYLE : CLASSIC_H2_STYLE} display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">${renderSvgIcon(iconName, '#dc143c', 20)}<span>${safeHeading}</span></h2>
    </div>`;
  };

  if (formattedParas.length > 0) {
    const paraHtml = formattedParas
      .map((p, idx) => `  <p style="line-height: 1.9; margin: 0 0 ${idx === formattedParas.length - 1 ? '0' : '12px'} 0; color: #262626;">${p}</p>`)
      .join('\n');
    blocks.push(`<div style="${CLASSIC_BOX_STYLE}">\n${paraHtml}\n</div>`);
  }

  let badgeCounter = 1;
  const nextBadge = (label: string) => `${toPersianDigits(badgeCounter++).padStart(2, '۰')} . ${label}`;

  if (toggles.specs) {
    const specs = (Array.isArray(d.quickSpecs) ? d.quickSpecs : []).filter((item) => item && item.label && item.value).slice(0, 4);
    if (specs.length > 0) {
      const cards = specs
        .map((s, idx) => {
          const icon = String(s.icon || ['layers', 'palette', 'sparkles', 'users'][idx] || 'sparkles');
          return `<div style="${CLASSIC_SUBTLE_BOX_STYLE} display: flex; flex-direction: column; gap: 6px; min-width: 0; background-color: #fffbfc; border-color: #f2dfe4;">
            <div style="display: flex; align-items: center; gap: 6px; color: #737373; font-size: 12px; font-weight: bold;">${renderSvgIcon(icon, '#dc143c', 16)}<span>${cleanHeadingText(s.label)}</span></div>
            <div style="color: #171717; font-size: 14px; font-weight: bold; line-height: 1.65;">${sanitizeInlineStrong(s.value)}</div>
          </div>`;
        })
        .join('');
      blocks.push(`<div style="${CLASSIC_BOX_STYLE}">${renderClassicHeader(nextBadge(isCategory ? 'شناسنامه دسته بندی' : 'خلاصه سریع مقاله'), d.quickSpecsHeading || 'مشخصات کلیدی در یک نگاه', isCategory ? 'layers' : 'book', false, pk, 'مشخصات کلیدی در یک نگاه')}<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 155px), 1fr)); gap: 10px;">${cards}</div></div>`);
    }
  }

  if (toggles.compatibility) {
    const items = (Array.isArray(d.compatibilityList) ? d.compatibilityList : []).filter((item) => item && item.target && item.advice).slice(0, 4);
    if (items.length > 0) {
      const cards = items
        .map((item) => {
          const meta = getCompatibilityMeta(item.status);
          return `<div style="background-color: #ffffff; border: 1px solid #ececec; border-right: 4px solid ${meta.accent}; border-radius: 12px; padding: 12px 14px; margin-bottom: 8px; box-sizing: border-box;">
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-bottom: 6px;">
              <span style="display: inline-block; background-color: #171717; color: #ffffff; border-radius: 999px; padding: 4px 12px; font-size: 12px; font-weight: bold;">${cleanHeadingText(item.target)}</span>
              <span style="display: inline-flex; align-items: center; gap: 4px; background-color: ${meta.bg}; color: ${meta.color}; border: 1px solid ${meta.border}; border-radius: 999px; padding: 3px 10px; font-size: 11px; font-weight: bold;">${renderSvgIcon(meta.icon, meta.color, 13)}<span>${meta.label}</span></span>
            </div>
            <p style="margin: 0; color: #333333; font-size: 13px; line-height: 1.85;">${sanitizeInlineStrong(item.advice)}</p>
          </div>`;
        })
        .join('');
      blocks.push(`<div style="${CLASSIC_BOX_STYLE}">${renderClassicHeader(nextBadge('مناسب شما؟'), d.compatibilityHeading || 'مناسب چه کسانی است؟', 'users', false, pk, 'مناسب چه کسانی است؟')}<div style="background-color: #fafafa; border: 1px solid #efefef; border-radius: 12px; padding: 10px 10px 2px 10px; box-sizing: border-box;">${cards}</div></div>`);
    }
  }

  if (toggles.meters) {
    const meters = (Array.isArray(d.visualMeters) ? d.visualMeters : []).filter((m) => m && m.title && Array.isArray(m.options) && m.options.length >= 2 && m.description).slice(0, 3);
    if (meters.length > 0) {
      const cards = meters
        .map((m, idx) => {
          const optsList = m.options.slice(0, 3).map((o) => String(o || '').trim());
          const rawIdx = Number(m.activeIndex);
          const activeIndex = Number.isFinite(rawIdx) ? Math.min(Math.max(Math.round(rawIdx), 0), optsList.length - 1) : 0;
          const activeLabel = optsList[activeIndex] || optsList[0];
          const icon = String(m.icon || ['palette', 'sparkles', 'clock'][idx] || 'sparkles');
          const segments = optsList
            .map((optLabel, sIdx) => `<div style="flex: 1 1 0; min-width: 0; text-align: center; padding: 7px 4px; border-radius: 8px; font-size: 12px; font-weight: bold; background-color: ${sIdx === activeIndex ? '#171717' : '#f3f4f6'}; color: ${sIdx === activeIndex ? '#ffffff' : '#525252'}; line-height: 1.4;">${cleanHeadingText(optLabel)}</div>`)
            .join('');
          return `<div style="${CLASSIC_SUBTLE_BOX_STYLE} display: flex; flex-direction: column; gap: 10px; min-width: 0;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;">
              <h3 style="${CLASSIC_H3_STYLE} margin: 0; display: inline-flex; align-items: center; gap: 6px; color: #171717; font-size: 14px;">${renderSvgIcon(icon, '#dc143c', 16)}<span>${cleanHeadingNoPrimary(m.title, pk, 'معیار ارزیابی')}</span></h3>
              <span style="color: #8c6d53; font-size: 12px; background-color: #faf5f0; border: 1px solid #ece3da; border-radius: 999px; padding: 2px 10px;">${cleanHeadingText(activeLabel)}</span>
            </div>
            <div style="display: flex; gap: 5px; background-color: #f9fafb; border: 1px solid #ececec; border-radius: 10px; padding: 4px; box-sizing: border-box;">${segments}</div>
            <p style="margin: 0; color: #404040; font-size: 13px; line-height: 1.8;">${sanitizeInlineStrong(m.description)}</p>
          </div>`;
        })
        .join('');
      blocks.push(`<div style="${CLASSIC_BOX_STYLE}">${renderClassicHeader(nextBadge(isCategory ? 'معیارهای انتخاب' : 'شاخص های ارزیابی'), d.visualMetersHeading || 'معیارهای کلیدی مقایسه', 'sparkles', false, pk, 'معیارهای کلیدی مقایسه')}<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 10px;">${cards}</div></div>`);
    }
  }

  if (toggles.properties) {
    const properties = (Array.isArray(d.propertiesList) ? d.propertiesList : []).map(sanitizeInlineStrong).filter(Boolean).slice(0, 4);
    const results = (Array.isArray(d.resultsList) ? d.resultsList : []).map(sanitizeInlineStrong).filter(Boolean).slice(0, 3);
    if (properties.length > 0 || results.length > 0) {
      blocks.push(`<div style="${CLASSIC_BOX_STYLE}">${renderClassicHeader(nextBadge('ویژگی ها و نتایج'), d.propertiesHeading || 'مزایا و ویژگی های اصلی', 'sparkles', false, pk, 'مزایا و ویژگی های اصلی')}${properties.length > 0 ? `<ul style="margin: 0 0 16px 0; padding-right: 20px; line-height: 1.9;">${properties.map((p) => `<li>${p}</li>`).join('')}</ul>` : ''}${results.length > 0 ? `<h3 style="${CLASSIC_H3_STYLE} color: #dc143c; margin: 12px 0 8px 0; font-size: 16px; border-top: 1px dashed #f5c2cc; padding-top: 10px;">${cleanHeadingNoPrimary(d.resultsHeading || 'نتایج مورد انتظار', pk, 'نتایج مورد انتظار')}</h3><ul style="margin: 0; padding-right: 20px; line-height: 1.9;">${results.map((r) => `<li>${r}</li>`).join('')}</ul>` : ''}</div>`);
    }
  }

  if (toggles.reviews) {
    const reviews = (Array.isArray(d.reviewsList) ? d.reviewsList : []).map(cleanReviewText).filter(Boolean).slice(0, 3);
    if (reviews.length > 0) {
      blocks.push(`<div style="${CLASSIC_BOX_STYLE}">${renderClassicHeader(isCategory ? 'تجربه خریداران' : 'دیدگاه کاربران', d.reviewsHeading || 'تجربه واقعی کاربران', 'users', false, pk, 'تجربه واقعی کاربران')}<ul style="margin: 0; padding-right: 20px; line-height: 1.9;">${reviews.map((rev) => `<li>${rev}</li>`).join('')}</ul></div>`);
    }
  }

  if (toggles.ingredients) {
    const ingredients = (Array.isArray(d.ingredientsList) ? d.ingredientsList : []).filter((item) => item && item.name && item.description).slice(0, 4);
    if (ingredients.length > 0) {
      const cards = ingredients
        .map((item) => `<div style="${CLASSIC_SUBTLE_BOX_STYLE} min-width: 0; background-color: #ffffff; border-color: #e9ecea;"><div style="display: flex; align-items: flex-start; gap: 8px;"><span style="margin-top: 2px; flex-shrink: 0;">${renderSvgIcon('checkCircle', '#15803d', 17)}</span><div style="min-width: 0;"><h3 style="${CLASSIC_H3_STYLE} color: #171717; font-size: 14px; margin: 0 0 4px 0;">${cleanHeadingNoPrimary(String(item.name).replace(/:$/, ''), pk, 'عامل کلیدی')}</h3><p style="margin: 0; color: #404040; font-size: 13px; line-height: 1.8;">${sanitizeInlineStrong(item.description)}</p></div></div></div>`)
        .join('');
      blocks.push(`<div style="${CLASSIC_BOX_STYLE}">${renderClassicHeader(nextBadge(isCategory ? 'ترکیبات و استانداردها' : 'عوامل کلیدی'), d.ingredientsHeading || 'ترکیبات موثر و استانداردها', 'leaf', false, pk, 'ترکیبات موثر و استانداردها')}${d.ingredientsSummary ? `<p style="margin: 0 0 12px 0; color: #404040; font-size: 13px; line-height: 1.85;">${sanitizeInlineStrong(d.ingredientsSummary)}</p>` : ''}<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 10px;">${cards}</div>${d.ingredientsCaution ? `<div style="display: flex; align-items: flex-start; gap: 8px; background-color: #f9fafb; border: 1px solid #e5e7eb; border-right: 4px solid #d97706; border-radius: 10px; padding: 10px 12px; margin-top: 10px; box-sizing: border-box;"><span style="margin-top: 2px; flex-shrink: 0;">${renderSvgIcon('alert', '#d97706', 17)}</span><p style="margin: 0; color: #374151; font-size: 13px; line-height: 1.8;">${sanitizeInlineStrong(d.ingredientsCaution)}</p></div>` : ''}${d.ingredientsShelfLife ? `<div style="display: flex; align-items: center; gap: 8px; background-color: #ffffff; border: 1px solid #ececec; border-radius: 10px; padding: 9px 12px; margin-top: 8px; box-sizing: border-box;"><span style="flex-shrink: 0;">${renderSvgIcon('calendar', '#737373', 16)}</span><p style="margin: 0; color: #374151; font-size: 13px; line-height: 1.7;">${sanitizeInlineStrong(d.ingredientsShelfLife)}</p></div>` : ''}</div>`);
    }
  }

  if (toggles.usage) {
    const steps = (Array.isArray(d.usageSteps) ? d.usageSteps : []).filter((s) => s && s.title && s.description).slice(0, 4);
    if (steps.length > 0 || d.usageParagraph) {
      const stepsHtml = steps.length > 0
        ? `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 145px), 1fr)); gap: 10px; margin-top: 12px;">${steps.map((step, idx) => `<div style="${CLASSIC_SUBTLE_BOX_STYLE} display: flex; flex-direction: column; gap: 8px; min-width: 0; background-color: #fffbfc; border-color: #f0e3e6;"><div style="display: flex; align-items: center; justify-content: space-between; gap: 6px;"><span style="display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 999px; background-color: #dc143c; color: #ffffff; font-size: 11px;">${toPersianDigits(idx + 1)}</span>${renderSvgIcon(String(step.icon || 'sparkles'), '#dc143c', 16)}</div><h3 style="${CLASSIC_H3_STYLE} color: #171717; font-size: 13.5px; margin: 0;">${cleanHeadingNoPrimary(step.title, pk, 'مرحله')}</h3><p style="margin: 0; color: #404040; font-size: 12.5px; line-height: 1.8;">${sanitizeInlineStrong(step.description)}</p></div>`).join('')}</div>`
        : '';
      blocks.push(`<div style="${CLASSIC_BOX_STYLE}">${renderClassicHeader(nextBadge(isCategory ? 'راهنمای انتخاب' : 'مراحل اجرایی'), d.usageHeading || 'نکات و مراحل انتخاب', 'hand', false, pk, 'نکات و مراحل انتخاب')}${d.usageParagraph ? `<p style="margin: 0; line-height: 1.9; font-size: 14px; color: #333333;">${sanitizeInlineStrong(d.usageParagraph)}</p>` : ''}${stepsHtml}</div>`);
    }
  }

  if (toggles.routine) {
    const steps = (Array.isArray(d.routineSteps) ? d.routineSteps : []).filter((s) => s && s.title && s.description).slice(0, 4);
    if (steps.length > 0) {
      const hasCurrent = steps.some((s) => Boolean(s.isCurrent));
      const cards = steps
        .map((step, idx) => {
          const isCurrent = hasCurrent ? Boolean(step.isCurrent) : idx === Math.min(2, steps.length - 1);
          return `<div style="border: ${isCurrent ? '2px solid #dc143c' : '1px solid #ececec'}; border-radius: 12px; padding: 12px; background-color: ${isCurrent ? '#fff8f9' : '#ffffff'}; display: flex; flex-direction: column; justify-content: space-between; gap: 8px; box-sizing: border-box;"><div><div style="display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 8px;"><span style="display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: 999px; background-color: ${isCurrent ? '#171717' : '#a3a3a3'}; color: #ffffff; font-size: 12px;">${toPersianDigits(idx + 1)}</span>${isCurrent ? renderSvgIcon('star', '#dc143c', 16) : renderSvgIcon('check', '#a3a3a3', 14)}</div>${step.stage ? `<div style="color: #737373; font-size: 11px; margin-bottom: 2px;">${cleanHeadingText(step.stage)}</div>` : ''}<h3 style="${CLASSIC_H3_STYLE} color: #171717; font-size: 14px; margin: 0 0 6px 0;">${cleanHeadingNoPrimary(step.title, pk, 'مرحله روتین')}</h3><p style="margin: 0; color: #404040; font-size: 12.5px; line-height: 1.75;">${sanitizeInlineStrong(step.description)}</p></div><div style="margin-top: 4px;"><span style="display: inline-block; background-color: ${isCurrent ? '#171717' : '#f3f4f6'}; color: ${isCurrent ? '#ffffff' : '#525252'}; border-radius: 999px; padding: 4px 12px; font-size: 11px;">${escapeHtml(isCurrent ? (isCategory ? 'همین دسته بندی' : 'همین مرحله') : stripTagsPlain(step.tag || step.title))}</span></div></div>`;
        })
        .join('');
      blocks.push(`<div style="${CLASSIC_BOX_STYLE}">${renderClassicHeader(nextBadge('جایگاه در روتین'), d.routineHeading || 'جایگاه در روتین روزانه', 'target', false, pk, 'جایگاه در روتین روزانه')}<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 145px), 1fr)); gap: 10px;">${cards}</div></div>`);
    }
    if (d.usageTime || d.usageArea) {
      blocks.push(`<div style="${CLASSIC_BOX_STYLE}"><h2 style="${CLASSIC_H2_STYLE} display: flex; align-items: center; gap: 8px;">${renderSvgIcon('clock', '#dc143c', 19)}<span>زمان استفاده و دامنه کاربرد</span></h2><ul style="margin: 0; padding-right: 20px; line-height: 1.9;">${d.usageTime ? `<li><strong>زمان مناسب:</strong> ${sanitizeInlineStrong(d.usageTime)}</li>` : ''}${d.usageArea ? `<li><strong>ناحیه و دامنه کاربرد:</strong> ${sanitizeInlineStrong(d.usageArea)}</li>` : ''}</ul></div>`);
    }
  }

  if (toggles.faqs) {
    const faqs = (Array.isArray(d.faqs) ? d.faqs : []).filter((item) => item && stripTagsPlain(item.question) && String(item.answer || '').trim()).slice(0, 5);
    if (faqs.length > 0) {
      const faqCardsHtml = faqs
        .map((faq, i) => `<div style="background-color: #fff8f9; border: 1px solid #f5c2cc; border-right: 4px solid #dc143c; border-radius: 10px; padding: 12px 14px; margin-bottom: ${i === faqs.length - 1 ? '0' : '10px'}; box-sizing: border-box;"><h3 style="${CLASSIC_H3_STYLE} font-size: 14.5px; display: flex; align-items: flex-start; gap: 6px; line-height: 1.6;"><span style="display: inline-flex; align-items: center; justify-content: center; min-width: 22px; height: 22px; border-radius: 999px; background-color: #dc143c; color: #ffffff; font-size: 11px; margin-top: 1px;">${toPersianDigits(i + 1)}</span><span>${cleanHeadingNoPrimary(faq.question, pk, 'سوال متداول')}</span></h3><p style="margin: 0; color: #333333; font-size: 13.5px; line-height: 1.85; padding-right: 28px;">${sanitizeInlineStrong(faq.answer)}</p></div>`)
        .join('');
      blocks.push(`<div style="${CLASSIC_BOX_STYLE}">${renderClassicHeader(nextBadge('پرسش های پرتکرار'), d.faqHeading || 'سوالات پرتکرار کاربران', 'help', false, pk, 'سوالات پرتکرار کاربران')}${faqCardsHtml}</div>`);
    }
  }

  if (toggles.closing && d.closingParagraph) {
    const cleanStore = stripTagsPlain(opts.storeName);
    const closingTitle = isCategory
      ? `خرید ${pk || 'محصولات این دسته'} با بهترین قیمت از ${cleanStore || 'فروشگاه اینترنتی لوازم آرایشی اصل تیروژ'}`
      : cleanHeadingNoPrimary(d.closingHeading || (cleanStore ? `جمع بندی نهایی از تیم تحریریه ${cleanStore}` : 'جمع بندی نهایی'), pk, 'جمع بندی نهایی');
    blocks.push(`<div style="${CLASSIC_BOX_STYLE}">${renderClassicHeader(isCategory ? 'خرید اورجینال' : 'جمع بندی تخصصی', closingTitle, 'shield', true)}<p style="margin: 0 0 10px 0; line-height: 1.9; color: #262626; font-size: 14px;">${sanitizeInlineStrong(d.closingParagraph)}</p><p style="margin: 0; padding-top: 10px; border-top: 1px dashed #f5c2cc; line-height: 1.9; color: #404040; font-size: 13px;">${buildDynamicClosingSummary(d, opts, pk)}</p></div>`);
  }

  return blocks;
}

/**
 * Builds the complete SEO HTML using the selected DisplayThemeId while strictly obeying all 8 Tiroojh SEO rules.
 */
export function buildMergedAppendHtml(
  d: TiroojhStructuredPayload,
  opts: MergedBuildOptions
): { html: string; cleanParagraphs: string[]; sectionCount: number } {
  const { formattedParas, cleanPlainParagraphs, pk } = prepareOpeningParagraphs(d, opts);
  const theme: DisplayThemeId = opts.displayTheme || 'editorial_magazine';

  let blocks: string[];
  switch (theme) {
    case 'minimal_swiss':
      blocks = buildMinimalSwissBlocks(d, opts, formattedParas, pk);
      break;
    case 'soft_bento':
      blocks = buildSoftBentoBlocks(d, opts, formattedParas, pk);
      break;
    case 'classic_tiroojh':
      blocks = buildClassicTiroojhBlocks(d, opts, formattedParas, pk);
      break;
    case 'editorial_magazine':
    default:
      blocks = buildEditorialMagazineBlocks(d, opts, formattedParas, pk);
      break;
  }

  const compactedBlocks = blocks.map((block) => compactHtmlBlock(block));
  const wrappedHtml =
    compactedBlocks.length > 0
      ? `<div class="scacb-tiroojh-wrap scacb-theme-${theme}" dir="rtl">${compactedBlocks.join('')}</div>`
      : '';

  return {
    html: removeHalfSpaces(wrappedHtml),
    cleanParagraphs: cleanPlainParagraphs,
    sectionCount: blocks.length,
  };
}
