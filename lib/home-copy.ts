/**
 * KARNET homepage copy — all six languages.
 *
 * Drop-in target: lib/home-copy.ts (see PATCH-SPEC.md §6).
 * `en` and `fa` are moved verbatim from the `copy` object in
 * components/site.tsx; `ru`, `ar`, `es`, `zh` are new and mirror every
 * key of the EN object. Numbers, addresses and dates are unchanged in
 * every language (poolText keeps ≈40 KRNT + 1 GRAM ≈ $1,
 * 2026-12-16, zero trades). Voice: confident, transparent, no hype.
 */
import type { Lang } from "./site";

export type HomeCopy = {
  nav: string[];
  cta: string;
  kicker: string;
  hero: string;
  sub: string;
  idea: string;
  invest: string;
  scroll: string;
  thesis: string;
  thesisText: string;
  pillars: [string, string, string][];
  ownership: string;
  ownershipText: string;
  example: string;
  exampleText: string;
  process: string[];
  processTitle: string;
  flyTitle: string;
  fly: string[];
  token: string;
  tokenText: string;
  supply: string;
  circulation: string;
  network: string;
  treasury: string;
  treasuryText: string;
  roadmap: string;
  roadmapItems: [string, string, string][];
  final: string;
  finalSub: string;
  footer: string;
  risk: string;
  address: string;
  decimals: string;
  created: string;
  contract: string;
  treasuryWallet: string;
  notPublished: string;
  notPublishedText: string;
  copy: string;
  copied: string;
  factSheet: string;
  verify: string;
  tonKicker: string;
  tonText: string;
  jetton: string;
  pool: string;
  poolText: string;
  tonPage: string;
  insightsKicker: string;
  insightsTitle: string;
  insightsText: string;
  allInsights: string;
  readMore: string;
};

const CONTRACT = "0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B";

export const HOME_COPY: Record<Lang, HomeCopy> = {
  en: {
    nav: [
      "Build",
      "Ecosystem",
      "Projects",
      "Ownership",
      "KRNT",
      "Insights",
      "TON",
      "Documentation",
    ],
    cta: "Work with us",
    kicker: "VENTURE STUDIO & INVESTMENT ECOSYSTEM",
    hero: "BUILD. INVEST. GROW.",
    sub: "We connect capital, talent and technology to build products, projects and sustainable value.",
    idea: "Bring an idea",
    invest: "Explore KRNT",
    scroll: "Scroll to explore",
    thesis: "FROM IDEAS TO VALUE",
    thesisText:
      "Karnet is built around one operating thesis: connect capital + talent + technology, then repeatedly turn that combination into products and operating projects.",
    pillars: [
      [
        "01",
        "BUILD",
        "A compact, AI-augmented production engine for software, AI systems, blockchain products, websites and digital content.",
      ],
      [
        "02",
        "INVEST",
        "A selective capital layer for long-term participants and structured project opportunities.",
      ],
      [
        "03",
        "GROW",
        "Launch products, create revenue, support selected projects and reinvest value into the portfolio.",
      ],
    ],
    ownership: "CONTRIBUTION BECOMES PARTICIPATION",
    ownershipText:
      "Instead of separating contribution from upside, project structures can give contributors project-level economic participation based on the value and role of their contribution.",
    example: "EXAMPLE STRUCTURE",
    exampleText:
      "Illustrative only — allocation varies by project, specialty and agreement.",
    process: ["DISCOVER", "ARCHITECT", "BUILD", "LAUNCH", "ITERATE", "SCALE"],
    processTitle: "BUILD ONCE. PRODUCTIZE. SELL. IMPROVE.",
    flyTitle: "THE KARNET FLYWHEEL",
    fly: ["CAPITAL", "PRODUCTS", "REVENUE", "REINVESTMENT", "PORTFOLIO GROWTH"],
    token: "KRNT",
    tokenText:
      "The tradable layer of the Karnet ecosystem. KRNT is not equity in Karnet and does not automatically grant project ownership or revenue rights.",
    supply: "TOTAL SUPPLY",
    circulation: "INTENDED EXTERNAL CIRCULATION",
    network: "NETWORK",
    treasury: "TREASURY",
    treasuryText:
      "Assets are separated across primary treasury, cold reserves, liquidity and investment structures for security, control and risk management.",
    roadmap: "2026 — 2029",
    roadmapItems: [
      [
        "2026",
        "CONSOLIDATE",
        "Strengthen the ecosystem, Studio execution, product commercialization preparation and treasury discipline.",
      ],
      [
        "2027",
        "PRODUCTIZE",
        "Launch and sell digital products, build the portfolio and structure selected founder partnerships.",
      ],
      [
        "2028",
        "CAPITALIZE",
        "Develop a strategic investor network, stronger due diligence and selected project investments.",
      ],
      [
        "2029",
        "SCALE",
        "Scale successful products, strategic partnerships, selective exits and reinvestment.",
      ],
    ],
    final: "HAVE SOMETHING WORTH BUILDING?",
    finalSub: "Let’s turn the idea into an operating project.",
    footer: "BUILD. INVEST. GROW.",
    risk: "Risk & transparency",
    address: CONTRACT,
    decimals: "DECIMALS",
    created: "CONTRACT CREATED",
    contract: "CONTRACT · BEP-20",
    treasuryWallet: "TREASURY WALLET",
    notPublished: "NOT PUBLISHED",
    notPublishedText: "Vesting · Audit · Allocation % · Transfer tax — not officially published.",
    copy: "Copy",
    copied: "Copied",
    factSheet: "Read the fact sheet",
    verify: "Verify the contract",
    tonKicker: "KRNT ON TON",
    tonText:
      "For Telegram, KRNT also exists as a TON jetton — the bot, Mini App and BlockBazar Telegram shop read real jetton balances, while the BNB contract stays the canonical record.",
    jetton: "TON JETTON MASTER",
    pool: "STON.FI POOL · KRNT/GRAM",
    poolText:
      "≈40 KRNT + 1 GRAM ≈ $1 liquidity, zero trades (2026-12-16). A presence and price reference — not a deep market. Check price impact before any swap.",
    tonPage: "KRNT on TON — full page",
    insightsKicker: "07 / INSIGHTS",
    insightsTitle: "EDUCATION FIRST.",
    insightsText:
      "The studio model, the token design and the Web3 concepts a reader needs to judge both — every factual claim traces to the fact sheet or White Paper 3.0.",
    allInsights: "All insights",
    readMore: "Read article",
  },
  fa: {
    nav: ["ساخت", "اکوسیستم", "پروژه‌ها", "مالکیت", "KRNT", "مقاله‌ها", "TON", "مستندات"],
    cta: "همکاری با ما",
    kicker: "استودیو سرمایه‌گذاری و تولید",
    hero: "بساز. سرمایه‌گذاری کن. رشد کن.",
    sub: "سرمایه، استعداد و فناوری را به هم متصل می‌کنیم تا محصول، پروژه و ارزش پایدار بسازیم.",
    idea: "ایده‌ات را بیاور",
    invest: "KRNT را ببین",
    scroll: "برای مشاهده اسکرول کنید",
    thesis: "از ایده تا ارزش",
    thesisText:
      "تز عملیاتی Karnet ساده است: سرمایه + استعداد + فناوری را به هم متصل می‌کنیم و این ترکیب را به‌صورت مداوم به محصول و پروژه عملیاتی تبدیل می‌کنیم.",
    pillars: [
      [
        "۰۱",
        "ساخت",
        "یک موتور تولید فشرده و مجهز به AI برای نرم‌افزار، سیستم‌های هوش مصنوعی، بلاکچین، وب و محتوای دیجیتال.",
      ],
      [
        "۰۲",
        "سرمایه‌گذاری",
        "یک لایه سرمایه‌گذاری انتخابی برای مشارکت‌کنندگان بلندمدت و فرصت‌های ساختاریافته پروژه‌ای.",
      ],
      [
        "۰۳",
        "رشد",
        "عرضه محصول، ایجاد درآمد، حمایت از پروژه‌های منتخب و سرمایه‌گذاری مجدد ارزش در پرتفولیو.",
      ],
    ],
    ownership: "مشارکت تبدیل به سهم می‌شود",
    ownershipText:
      "در ساختارهای پروژه‌ای، مشارکت‌کنندگان می‌توانند بر اساس نقش و ارزش مشارکت خود، از مشارکت اقتصادی در سطح پروژه برخوردار شوند.",
    example: "ساختار نمونه",
    exampleText:
      "صرفاً نمونه است؛ درصدها با توجه به پروژه، تخصص و توافق تغییر می‌کنند.",
    process: ["کشف", "معماری", "ساخت", "عرضه", "بهبود", "مقیاس"],
    processTitle: "یک‌بار بساز. محصول کن. بفروش. بهترش کن.",
    flyTitle: "چرخه رشد KARNET",
    fly: ["سرمایه", "محصول", "درآمد", "سرمایه‌گذاری مجدد", "رشد پرتفولیو"],
    token: "KRNT",
    tokenText:
      "لایه قابل معامله اکوسیستم Karnet. KRNT سهام Karnet نیست و به‌صورت خودکار مالکیت یا حق درآمد پروژه ایجاد نمی‌کند.",
    supply: "کل عرضه",
    circulation: "گردش خارجی هدف‌گذاری‌شده",
    network: "شبکه",
    treasury: "خزانه",
    treasuryText:
      "دارایی‌ها میان خزانه اصلی، ذخایر سرد، نقدینگی و ساختارهای سرمایه‌گذاری تفکیک می‌شوند.",
    roadmap: "۲۰۲۶ — ۲۰۲۹",
    roadmapItems: [
      [
        "۲۰۲۶",
        "تثبیت",
        "تقویت اکوسیستم، اجرای Studio، آماده‌سازی تجاری‌سازی محصولات و انضباط خزانه.",
      ],
      [
        "۲۰۲۷",
        "محصول‌سازی",
        "عرضه و فروش محصولات دیجیتال، ساخت پرتفولیو و همکاری‌های منتخب با بنیان‌گذاران.",
      ],
      [
        "۲۰۲۸",
        "تأمین سرمایه",
        "شبکه سرمایه‌گذاران استراتژیک، Due Diligence قوی‌تر و سرمایه‌گذاری انتخابی در پروژه‌ها.",
      ],
      [
        "۲۰۲۹",
        "مقیاس",
        "مقیاس‌دهی محصولات موفق، مشارکت‌های استراتژیک، خروج‌های انتخابی و سرمایه‌گذاری مجدد.",
      ],
    ],
    final: "چیزی برای ساختن داری؟",
    finalSub: "بیایید ایده را به یک پروژه عملیاتی تبدیل کنیم.",
    footer: "بساز. سرمایه‌گذاری کن. رشد کن.",
    risk: "ریسک و شفافیت",
    address: CONTRACT,
    decimals: "اعشار",
    created: "تاریخ ایجاد قرارداد",
    contract: "قرارداد · BEP-20",
    treasuryWallet: "کیف‌پول خزانه",
    notPublished: "منتشر نشده",
    notPublishedText: "وستینگ · ممیزی · درصد تخصیص · مالیات انتقال — به‌صورت رسمی منتشر نشده‌اند.",
    copy: "کپی",
    copied: "کپی شد",
    factSheet: "برگه فکت را بخوانید",
    verify: "راستی‌آزمایی قرارداد",
    tonKicker: "KRNT روی TON",
    tonText:
      "برای تلگرام، KRNT به‌صورت جتون TON نیز وجود دارد — بات، مینی‌اپ و فروشگاه تلگرامی BlockBazar موجودی واقعی جتون را می‌خوانند، در حالی که قرارداد BNB رکورد رسمی باقی می‌ماند.",
    jetton: "مستر جتون TON",
    pool: "استخر STON.fi · KRNT/GRAM",
    poolText:
      "≈40 KRNT + 1 GRAM ≈ یک دلار نقدینگی، صفر معامله (۲۰۲۶-۱۲-۱۶). حضور و مرجع قیمت است — بازار عمیقی نیست. پیش از هر سواپ اثر قیمت را بررسی کنید.",
    tonPage: "KRNT روی TON — صفحه کامل",
    insightsKicker: "۰۷ / مقاله‌ها",
    insightsTitle: "آموزش، اول.",
    insightsText:
      "مدل استودیو، طراحی توکن و مفاهیم Web3 که خواننده برای قضاوت هر دو نیاز دارد — هر ادعای فکتی به برگه فکت یا وایت‌پیپر ۳٫۰ برمی‌گردد.",
    allInsights: "همه مقاله‌ها",
    readMore: "خواندن مقاله",
  },
  ru: {
    nav: ["Строительство", "Экосистема", "Проекты", "Участие", "KRNT", "Статьи", "TON", "Документация"],
    cta: "Работать с нами",
    kicker: "ВЕНЧУРНАЯ СТУДИЯ И ИНВЕСТИЦИОННАЯ ЭКОСИСТЕМА",
    hero: "СОЗДАВАЙ. ИНВЕСТИРУЙ. РАСТИ.",
    sub: "Мы соединяем капитал, таланты и технологии, чтобы создавать продукты, проекты и устойчивую ценность.",
    idea: "Предложить идею",
    invest: "Изучить KRNT",
    scroll: "Листайте, чтобы изучить",
    thesis: "ОТ ИДЕЙ К ЦЕННОСТИ",
    thesisText:
      "KARNET построен вокруг одного операционного тезиса: соединить капитал + таланты + технологии и многократно превращать это сочетание в продукты и действующие проекты.",
    pillars: [
      [
        "01",
        "СОЗДАВАТЬ",
        "Компактный, усиленный ИИ производственный двигатель для программного обеспечения, ИИ-систем, блокчейн-продуктов, сайтов и цифрового контента.",
      ],
      [
        "02",
        "ИНВЕСТИРОВАТЬ",
        "Избирательный слой капитала для долгосрочных участников и структурированных проектных возможностей.",
      ],
      [
        "03",
        "РАСТИ",
        "Запускать продукты, создавать выручку, поддерживать избранные проекты и реинвестировать ценность в портфель.",
      ],
    ],
    ownership: "ВКЛАД СТАНОВИТСЯ УЧАСТИЕМ",
    ownershipText:
      "Вместо того чтобы отделять вклад от результата, проектные структуры могут давать участникам экономическое участие на уровне проекта — в зависимости от ценности и роли их вклада.",
    example: "ПРИМЕР СТРУКТУРЫ",
    exampleText:
      "Только иллюстрация — распределение зависит от проекта, специализации и соглашения.",
    process: ["ИССЛЕДОВАТЬ", "ПРОЕКТИРОВАТЬ", "СОЗДАВАТЬ", "ЗАПУСКАТЬ", "УЛУЧШАТЬ", "МАСШТАБИРОВАТЬ"],
    processTitle: "СОЗДАТЬ ОДИН РАЗ. СДЕЛАТЬ ПРОДУКТОМ. ПРОДАТЬ. УЛУЧШИТЬ.",
    flyTitle: "МАХОВИК KARNET",
    fly: ["КАПИТАЛ", "ПРОДУКТЫ", "ВЫРУЧКА", "РЕИНВЕСТИРОВАНИЕ", "РОСТ ПОРТФЕЛЯ"],
    token: "KRNT",
    tokenText:
      "Торгуемый слой экосистемы KARNET. KRNT не является долей в KARNET и не даёт автоматически прав собственности или права на выручку проектов.",
    supply: "ОБЩАЯ ЭМИССИЯ",
    circulation: "ЦЕЛЕВОЕ ВНЕШНЕЕ ОБРАЩЕНИЕ",
    network: "СЕТЬ",
    treasury: "КАЗНАЧЕЙСТВО",
    treasuryText:
      "Активы разделены между основным казначейством, холодными резервами, ликвидностью и инвестиционными структурами — ради безопасности, контроля и управления рисками.",
    roadmap: "2026 — 2029",
    roadmapItems: [
      [
        "2026",
        "КОНСОЛИДАЦИЯ",
        "Укрепление экосистемы, исполнение Studio, подготовка коммерциализации продуктов и казначейская дисциплина.",
      ],
      [
        "2027",
        "ПРОДУКТИЗАЦИЯ",
        "Запуск и продажа цифровых продуктов, построение портфеля и структурирование избранных партнёрств с основателями.",
      ],
      [
        "2028",
        "КАПИТАЛИЗАЦИЯ",
        "Развитие сети стратегических инвесторов, более строгая проверка проектов и избранные проектные инвестиции.",
      ],
      [
        "2029",
        "МАСШТАБ",
        "Масштабирование успешных продуктов, стратегические партнёрства, избирательные выходы и реинвестирование.",
      ],
    ],
    final: "ЕСТЬ ЧТО-ТО, ЧТО СТОИТ ПОСТРОИТЬ?",
    finalSub: "Превратим идею в действующий проект.",
    footer: "СОЗДАВАЙ. ИНВЕСТИРУЙ. РАСТИ.",
    risk: "Риски и прозрачность",
    address: CONTRACT,
    decimals: "ДЕСЯТИЧНЫЕ ЗНАКИ",
    created: "КОНТРАКТ СОЗДАН",
    contract: "КОНТРАКТ · BEP-20",
    treasuryWallet: "КАЗНАЧЕЙСКИЙ КОШЕЛЁК",
    notPublished: "НЕ ОПУБЛИКОВАНО",
    notPublishedText: "Вестинг · Аудит · Процент распределения · Налог на перевод — официально не опубликовано.",
    copy: "Копировать",
    copied: "Скопировано",
    factSheet: "Читать факт-лист",
    verify: "Проверить контракт",
    tonKicker: "KRNT НА TON",
    tonText:
      "Для Telegram KRNT также существует как жеттон TON — бот, Mini App и магазин BlockBazar в Telegram читают реальные балансы жеттона, а контракт BNB остаётся канонической записью.",
    jetton: "МАСТЕР ЖЕТТОНА TON",
    pool: "ПУЛ STON.FI · KRNT/GRAM",
    poolText:
      "≈40 KRNT + 1 GRAM ≈ $1 ликвидности, ноль сделок (2026-12-16). Это присутствие и ценовой ориентир, а не глубокий рынок. Перед любым обменом проверяйте влияние на цену.",
    tonPage: "KRNT на TON — полная страница",
    insightsKicker: "07 / СТАТЬИ",
    insightsTitle: "СНАЧАЛА ОБРАЗОВАНИЕ.",
    insightsText:
      "Модель студии, дизайн токена и концепции Web3, которые нужны читателю, чтобы судить о том и другом, — каждое фактическое утверждение восходит к факт-листу или White Paper 3.0.",
    allInsights: "Все статьи",
    readMore: "Читать статью",
  },
  ar: {
    nav: ["البناء", "النظام البيئي", "المشاريع", "المشاركة", "KRNT", "المقالات", "TON", "الوثائق"],
    cta: "اعمل معنا",
    kicker: "استوديو مشاريع ونظام بيئي استثماري",
    hero: "ابنِ. استثمر. نمُ.",
    sub: "نربط رأس المال والمواهب والتقنية لبناء منتجات ومشاريع وقيمة مستدامة.",
    idea: "قدّم فكرة",
    invest: "استكشف KRNT",
    scroll: "مرّر للاستكشاف",
    thesis: "من الأفكار إلى القيمة",
    thesisText:
      "يقوم KARNET على أطروحة تشغيلية واحدة: ربط رأس المال + المواهب + التقنية، ثم تحويل هذا المزيج مرارًا إلى منتجات ومشاريع عاملة.",
    pillars: [
      [
        "٠١",
        "البناء",
        "محرك إنتاج مدمج مدعوم بالذكاء الاصطناعي للبرمجيات وأنظمة الذكاء الاصطناعي ومنتجات البلوك تشين والمواقع والمحتوى الرقمي.",
      ],
      [
        "٠٢",
        "الاستثمار",
        "طبقة رأس مال انتقائية للمشاركين على المدى الطويل وفرص المشاريع المنظّمة.",
      ],
      [
        "٠٣",
        "النمو",
        "إطلاق المنتجات وتحقيق الإيرادات ودعم المشاريع المختارة وإعادة استثمار القيمة في المحفظة.",
      ],
    ],
    ownership: "المساهمة تتحول إلى مشاركة",
    ownershipText:
      "بدلًا من فصل المساهمة عن العائد، يمكن لهياكل المشاريع أن تمنح المساهمين مشاركة اقتصادية على مستوى المشروع بحسب قيمة مساهمتهم ودورها.",
    example: "هيكل توضيحي",
    exampleText:
      "للتوضيح فقط — تختلف النسب بحسب المشروع والتخصص والاتفاق.",
    process: ["الاكتشاف", "التصميم المعماري", "البناء", "الإطلاق", "التحسين", "التوسع"],
    processTitle: "ابنِ مرة واحدة. حوّل إلى منتج. بِع. حسّن.",
    flyTitle: "عجلة نمو KARNET",
    fly: ["رأس المال", "المنتجات", "الإيرادات", "إعادة الاستثمار", "نمو المحفظة"],
    token: "KRNT",
    tokenText:
      "الطبقة القابلة للتداول في نظام KARNET البيئي. KRNT ليس سهمًا في KARNET ولا يمنح تلقائيًا ملكية أو حقوق إيرادات في المشاريع.",
    supply: "إجمالي المعروض",
    circulation: "التداول الخارجي المستهدف",
    network: "الشبكة",
    treasury: "الخزانة",
    treasuryText:
      "تُفصل الأصول بين الخزانة الرئيسية والاحتياطيات الباردة والسيولة وهياكل الاستثمار من أجل الأمان والتحكم وإدارة المخاطر.",
    roadmap: "٢٠٢٦ — ٢٠٢٩",
    roadmapItems: [
      [
        "٢٠٢٦",
        "التوطيد",
        "تعزيز النظام البيئي وتنفيذ الاستوديو والتحضير لتسويق المنتجات والانضباط في الخزانة.",
      ],
      [
        "٢٠٢٧",
        "التحويل إلى منتجات",
        "إطلاق المنتجات الرقمية وبيعها وبناء المحفظة وهيكلة شراكات مختارة مع المؤسسين.",
      ],
      [
        "٢٠٢٨",
        "رأس المال",
        "تطوير شبكة مستثمرين استراتيجيين وعناية واجبة أقوى واستثمارات مختارة في المشاريع.",
      ],
      [
        "٢٠٢٩",
        "التوسع",
        "توسيع المنتجات الناجحة والشراكات الاستراتيجية والتخارجات الانتقائية وإعادة الاستثمار.",
      ],
    ],
    final: "هل لديك شيء يستحق البناء؟",
    finalSub: "لنحوّل الفكرة إلى مشروع عامل.",
    footer: "ابنِ. استثمر. نمُ.",
    risk: "المخاطر والشفافية",
    address: CONTRACT,
    decimals: "المنازل العشرية",
    created: "تاريخ إنشاء العقد",
    contract: "العقد · BEP-20",
    treasuryWallet: "محفظة الخزانة",
    notPublished: "غير منشور",
    notPublishedText: "الاستحقاق · التدقيق · نسب التخصيص · ضريبة التحويل — غير منشورة رسميًا.",
    copy: "نسخ",
    copied: "تم النسخ",
    factSheet: "اقرأ ورقة الحقائق",
    verify: "تحقق من العقد",
    tonKicker: "KRNT على TON",
    tonText:
      "في Telegram يوجد KRNT أيضًا كجيتون على TON — يقرأ البوت والتطبيق المصغر ومتجر BlockBazar على Telegram أرصدة الجيتون الحقيقية، بينما يبقى عقد BNB هو السجل الرسمي.",
    jetton: "عقد جيتون TON الرئيسي",
    pool: "مجمع STON.fi · KRNT/GRAM",
    poolText:
      "≈40 KRNT + 1 GRAM ≈ $1 سيولة، صفر صفقات (2026-12-16). حضور ومرجع سعري — وليس سوقًا عميقة. تحقق من تأثير السعر قبل أي مبادلة.",
    tonPage: "KRNT على TON — الصفحة الكاملة",
    insightsKicker: "٠٧ / المقالات",
    insightsTitle: "التعليم أولًا.",
    insightsText:
      "نموذج الاستوديو وتصميم التوكن ومفاهيم Web3 التي يحتاجها القارئ للحكم على كليهما — كل ادعاء واقعي يعود إلى ورقة الحقائق أو الورقة البيضاء 3.0.",
    allInsights: "كل المقالات",
    readMore: "اقرأ المقال",
  },
  es: {
    nav: ["Construir", "Ecosistema", "Proyectos", "Participación", "KRNT", "Artículos", "TON", "Documentación"],
    cta: "Trabaja con nosotros",
    kicker: "ESTUDIO DE EMPRENDIMIENTO Y ECOSISTEMA DE INVERSIÓN",
    hero: "CONSTRUYE. INVIERTE. CRECE.",
    sub: "Conectamos capital, talento y tecnología para construir productos, proyectos y valor sostenible.",
    idea: "Trae una idea",
    invest: "Explora KRNT",
    scroll: "Desliza para explorar",
    thesis: "DE LAS IDEAS AL VALOR",
    thesisText:
      "KARNET se construye sobre una tesis operativa: conectar capital + talento + tecnología y convertir esa combinación, una y otra vez, en productos y proyectos operativos.",
    pillars: [
      [
        "01",
        "CONSTRUIR",
        "Un motor de producción compacto y aumentado con IA para software, sistemas de IA, productos blockchain, sitios web y contenido digital.",
      ],
      [
        "02",
        "INVERTIR",
        "Una capa de capital selectiva para participantes a largo plazo y oportunidades de proyecto estructuradas.",
      ],
      [
        "03",
        "CRECER",
        "Lanzar productos, generar ingresos, apoyar proyectos seleccionados y reinvertir el valor en la cartera.",
      ],
    ],
    ownership: "LA CONTRIBUCIÓN SE CONVIERTE EN PARTICIPACIÓN",
    ownershipText:
      "En lugar de separar la contribución del beneficio, las estructuras de proyecto pueden dar a los contribuyentes participación económica a nivel de proyecto según el valor y el rol de su contribución.",
    example: "ESTRUCTURA DE EJEMPLO",
    exampleText:
      "Solo ilustrativo: la asignación varía según el proyecto, la especialidad y el acuerdo.",
    process: ["DESCUBRIR", "DISEÑAR", "CONSTRUIR", "LANZAR", "ITERAR", "ESCALAR"],
    processTitle: "CONSTRUYE UNA VEZ. CONVIÉRTELO EN PRODUCTO. VENDE. MEJORA.",
    flyTitle: "EL VOLANTE DE KARNET",
    fly: ["CAPITAL", "PRODUCTOS", "INGRESOS", "REINVERSIÓN", "CRECIMIENTO DE LA CARTERA"],
    token: "KRNT",
    tokenText:
      "La capa negociable del ecosistema KARNET. KRNT no es capital social de KARNET y no concede automáticamente propiedad ni derechos sobre ingresos de los proyectos.",
    supply: "SUMINISTRO TOTAL",
    circulation: "CIRCULACIÓN EXTERNA PREVISTA",
    network: "RED",
    treasury: "TESORERÍA",
    treasuryText:
      "Los activos se separan entre tesorería principal, reservas frías, liquidez y estructuras de inversión por seguridad, control y gestión del riesgo.",
    roadmap: "2026 — 2029",
    roadmapItems: [
      [
        "2026",
        "CONSOLIDAR",
        "Fortalecer el ecosistema, la ejecución del Studio, la preparación para comercializar productos y la disciplina de tesorería.",
      ],
      [
        "2027",
        "PRODUCTIZAR",
        "Lanzar y vender productos digitales, construir la cartera y estructurar alianzas seleccionadas con fundadores.",
      ],
      [
        "2028",
        "CAPITALIZAR",
        "Desarrollar una red de inversores estratégicos, una diligencia debida más sólida e inversiones seleccionadas en proyectos.",
      ],
      [
        "2029",
        "ESCALAR",
        "Escalar productos exitosos, alianzas estratégicas, salidas selectivas y reinversión.",
      ],
    ],
    final: "¿TIENES ALGO QUE VALGA LA PENA CONSTRUIR?",
    finalSub: "Convirtamos la idea en un proyecto operativo.",
    footer: "CONSTRUYE. INVIERTE. CRECE.",
    risk: "Riesgos y transparencia",
    address: CONTRACT,
    decimals: "DECIMALES",
    created: "CONTRATO CREADO",
    contract: "CONTRATO · BEP-20",
    treasuryWallet: "CARTERA DE TESORERÍA",
    notPublished: "NO PUBLICADO",
    notPublishedText: "Vesting · Auditoría · % de asignación · Impuesto de transferencia: no publicado oficialmente.",
    copy: "Copiar",
    copied: "Copiado",
    factSheet: "Lee la ficha técnica",
    verify: "Verifica el contrato",
    tonKicker: "KRNT EN TON",
    tonText:
      "Para Telegram, KRNT también existe como jetton de TON: el bot, la Mini App y la tienda de BlockBazar en Telegram leen saldos reales del jetton, mientras el contrato de BNB sigue siendo el registro canónico.",
    jetton: "JETTON MASTER DE TON",
    pool: "POOL DE STON.FI · KRNT/GRAM",
    poolText:
      "≈40 KRNT + 1 GRAM ≈ $1 de liquidez, cero operaciones (2026-12-16). Una presencia y referencia de precio, no un mercado profundo. Revisa el impacto en el precio antes de cualquier intercambio.",
    tonPage: "KRNT en TON: página completa",
    insightsKicker: "07 / ARTÍCULOS",
    insightsTitle: "EDUCACIÓN PRIMERO.",
    insightsText:
      "El modelo del estudio, el diseño del token y los conceptos de Web3 que un lector necesita para juzgar ambos: cada afirmación factual se remonta a la ficha técnica o al White Paper 3.0.",
    allInsights: "Todos los artículos",
    readMore: "Leer artículo",
  },
  zh: {
    nav: ["构建", "生态系统", "项目", "参与", "KRNT", "洞察", "TON", "文档"],
    cta: "与我们合作",
    kicker: "创业工作室与投资生态系统",
    hero: "构建。投资。成长。",
    sub: "我们连接资本、人才与技术，打造产品、项目和可持续的价值。",
    idea: "带来一个想法",
    invest: "了解 KRNT",
    scroll: "向下滚动探索",
    thesis: "从想法到价值",
    thesisText:
      "KARNET 围绕一个运营命题构建：连接资本 + 人才 + 技术，并反复将这一组合转化为产品和运营中的项目。",
    pillars: [
      [
        "01",
        "构建",
        "一个紧凑的、由 AI 增强的生产引擎，用于软件、AI 系统、区块链产品、网站和数字内容。",
      ],
      [
        "02",
        "投资",
        "一个精选的资本层，面向长期参与者和结构化的项目机会。",
      ],
      [
        "03",
        "成长",
        "推出产品、创造收入、支持精选项目，并将价值再投资于投资组合。",
      ],
    ],
    ownership: "贡献转化为参与",
    ownershipText:
      "项目结构不必将贡献与收益分离，而是可以根据贡献者的价值和角色，给予其项目层面的经济参与。",
    example: "示例结构",
    exampleText:
      "仅为示例——分配比例因项目、专业领域和协议而异。",
    process: ["发现", "架构", "构建", "推出", "迭代", "扩张"],
    processTitle: "构建一次。产品化。销售。改进。",
    flyTitle: "KARNET 飞轮",
    fly: ["资本", "产品", "收入", "再投资", "投资组合增长"],
    token: "KRNT",
    tokenText:
      "KARNET 生态系统的可交易层。KRNT 不是 KARNET 的股权，也不会自动赋予项目所有权或收入权利。",
    supply: "总供应量",
    circulation: "目标外部流通量",
    network: "网络",
    treasury: "金库",
    treasuryText:
      "资产被分隔于主金库、冷储备、流动性和投资结构之间，以保障安全、控制与风险管理。",
    roadmap: "2026 — 2029",
    roadmapItems: [
      [
        "2026",
        "巩固",
        "强化生态系统、工作室执行、产品商业化准备和金库纪律。",
      ],
      [
        "2027",
        "产品化",
        "推出并销售数字产品、构建投资组合，并结构化精选的创始人合作。",
      ],
      [
        "2028",
        "资本化",
        "发展战略投资者网络、更强的尽职调查和精选的项目投资。",
      ],
      [
        "2029",
        "扩张",
        "扩张成功的产品、战略合作、选择性退出和再投资。",
      ],
    ],
    final: "有值得构建的东西吗？",
    finalSub: "让我们把想法变成一个运营中的项目。",
    footer: "构建。投资。成长。",
    risk: "风险与透明度",
    address: CONTRACT,
    decimals: "小数位",
    created: "合约创建日期",
    contract: "合约 · BEP-20",
    treasuryWallet: "金库钱包",
    notPublished: "未公布",
    notPublishedText: "归属 · 审计 · 分配百分比 · 转账税——尚未正式公布。",
    copy: "复制",
    copied: "已复制",
    factSheet: "阅读事实表",
    verify: "验证合约",
    tonKicker: "TON 上的 KRNT",
    tonText:
      "在 Telegram 中，KRNT 也以 TON jetton 的形式存在——机器人、Mini App 和 BlockBazar Telegram 商店读取真实的 jetton 余额，而 BNB 合约仍是官方记录。",
    jetton: "TON JETTON 主合约",
    pool: "STON.FI 资金池 · KRNT/GRAM",
    poolText:
      "≈40 KRNT + 1 GRAM ≈ $1 流动性，零交易（2026-12-16）。这是一个存在证明和价格参考，并非深度市场。任何兑换前请检查价格影响。",
    tonPage: "TON 上的 KRNT——完整页面",
    insightsKicker: "07 / 洞察",
    insightsTitle: "教育优先。",
    insightsText:
      "工作室模式、代币设计，以及读者判断这两者所需的 Web3 概念——每一项事实主张都可追溯到事实表或白皮书 3.0。",
    allInsights: "全部洞察",
    readMore: "阅读文章",
  },
};

/** Homepage <title> / meta description per language (SEO). */
export const HOME_META: Record<Lang, { title: string; description: string }> = {
  en: {
    title: "KARNET — Build. Invest. Grow. | Venture Studio & KRNT",
    description:
      "KARNET is a venture studio and investment ecosystem on BNB Smart Chain. It builds software, AI systems, blockchain products and games — with KRNT as its tradable token layer.",
  },
  fa: {
    title: "KARNET — بساز. سرمایه‌گذاری کن. رشد کن. | استودیو سرمایه‌گذاری و KRNT",
    description:
      "KARNET یک استودیوی سرمایه‌گذاری و تولید روی BNB Smart Chain است؛ نرم‌افزار، سیستم‌های هوش مصنوعی، محصولات بلاکچینی و بازی می‌سازد و KRNT لایه قابل معامله آن است.",
  },
  ru: {
    title: "KARNET — Создавай. Инвестируй. Расти. | Венчурная студия и KRNT",
    description:
      "KARNET — венчурная студия и инвестиционная экосистема на BNB Smart Chain. Она создаёт программное обеспечение, ИИ-системы, блокчейн-продукты и игры, а KRNT — её торгуемый токен-слой.",
  },
  ar: {
    title: "KARNET — ابنِ. استثمر. نمُ. | استوديو مشاريع وKRNT",
    description:
      "KARNET استوديو مشاريع ونظام بيئي استثماري على BNB Smart Chain. يبني البرمجيات وأنظمة الذكاء الاصطناعي ومنتجات البلوك تشين والألعاب، وKRNT هو طبقته القابلة للتداول.",
  },
  es: {
    title: "KARNET — Construye. Invierte. Crece. | Estudio de emprendimiento y KRNT",
    description:
      "KARNET es un estudio de emprendimiento y un ecosistema de inversión en BNB Smart Chain. Construye software, sistemas de IA, productos blockchain y juegos, con KRNT como su capa de token negociable.",
  },
  zh: {
    title: "KARNET — 构建。投资。成长。| 创业工作室与 KRNT",
    description:
      "KARNET 是 BNB Smart Chain 上的创业工作室与投资生态系统，构建软件、AI 系统、区块链产品和游戏，KRNT 是其可交易的代币层。",
  },
};
