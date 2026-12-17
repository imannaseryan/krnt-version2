export const SITE_URL = "https://krnt.in";
export const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";

export const LANGS = ["en", "fa", "ru", "ar", "es", "zh"] as const;
export type Lang = (typeof LANGS)[number];
export const RTL_LANGS: Lang[] = ["fa", "ar"];

/** Localized (non-default) languages: every Lang except "en". */
export const LOCALIZED_LANGS: Lang[] = LANGS.filter((l) => l !== "en");

/** BCP-47 tag for <html lang>, hreflang keys and JSON-LD inLanguage. */
export const HTML_LANG: Record<Lang, string> = {
  en: "en",
  fa: "fa",
  ru: "ru",
  ar: "ar",
  es: "es",
  zh: "zh-CN",
};

/** Open Graph locale (og:locale / og:locale:alternate). */
export const OG_LOCALE: Record<Lang, string> = {
  en: "en_US",
  fa: "fa_IR",
  ru: "ru_RU",
  ar: "ar_AR",
  es: "es_ES",
  zh: "zh_CN",
};

/** Native language names for switchers (never show raw codes). */
export const LANG_LABELS: Record<Lang, string> = {
  en: "English",
  fa: "فارسی",
  ru: "Русский",
  ar: "العربية",
  es: "Español",
  zh: "中文",
};

export const ADDR = {
  bnbContract: "0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B",
  bnbContractLower: "0xa0dcd9f952842e2e2e5e5441cc50007d169ace5b",
  jettonMaster: "EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-",
  treasury: "0x2BA47Cd2218A10CF3feD35C69b975E82fA72F42E",
  stonfiPool: "EQDjr9Mw58WBe8-aiSvNzvpgLWvUt92xW2gF_512YQZS-6JI",
};

export const LINKS = {
  pancakeswap: `https://pancakeswap.finance/swap?outputCurrency=${ADDR.bnbContractLower}`,
  bscscan: `https://bscscan.com/token/${ADDR.bnbContractLower}`,
  dexscan: `https://dex.coinmarketcap.com/token/bsc/${ADDR.bnbContractLower}/`,
  tonviewerJetton: `https://tonviewer.com/${ADDR.jettonMaster}`,
  tonviewerPool: `https://tonviewer.com/${ADDR.stonfiPool}`,
  dexscreener:
    "https://dexscreener.com/ton/eqdjr9mw58wbe8-aisvnzvpglwvut92xw2gf_512yqzs-6ji",
  telegramChannel: "https://t.me/krntcoin",
  telegramBot: "https://t.me/krntcoin_bot",
  blockbazarBot: "https://t.me/blockbazarbot",
  instagram: "https://instagram.com/krntcoin",
  x: "https://x.com/krntcoin",
  sarraff: "https://sarraff.in",
  blockbazar: "https://blockbazar.com",
  support: "support@krnt.in",
};

export function langPrefix(lang: Lang): string {
  return lang === "en" ? "" : `/${lang}`;
}

/** Absolute site path for a language, e.g. pathFor("fa", "/insights/x") -> "/fa/insights/x" */
export function pathFor(lang: Lang, path: string): string {
  if (path === "/") return lang === "en" ? "/" : `/${lang}`;
  return `${langPrefix(lang)}${path}`;
}

export type UiStrings = {
  nav: { label: string; href: string }[];
  cta: string;
  home: string;
  insights: string;
  readMore: string;
  allInsights: string;
  faqTitle: string;
  latestInsights: string;
  publishedOn: string;
  copy: string;
  copied: string;
  risk: string;
  footerTagline: string;
  notFoundTitle: string;
  notFoundText: string;
  backHome: string;
};

const NAV_PATHS = [
  "/#build",
  "/#ecosystem",
  "/#projects",
  "/#ownership",
  "/#krnt",
  "/insights",
  "/ton",
  "/#documentation",
];

function nav(labels: string[]): { label: string; href: string }[] {
  return labels.map((label, i) => ({ label, href: NAV_PATHS[i] }));
}

export const UI: Record<Lang, UiStrings> = {
  en: {
    nav: nav(["Build", "Ecosystem", "Projects", "Ownership", "KRNT", "Insights", "TON", "Documentation"]),
    cta: "Work with us",
    home: "Home",
    insights: "Insights",
    readMore: "Read article",
    allInsights: "All insights",
    faqTitle: "Frequently asked questions",
    latestInsights: "Latest insights",
    publishedOn: "Published",
    copy: "Copy",
    copied: "Copied",
    risk: "Risk & transparency",
    footerTagline: "BUILD. INVEST. GROW.",
    notFoundTitle: "Page not found",
    notFoundText: "The page you are looking for does not exist or has moved. Start from the homepage, the token fact sheet, or Insights.",
    backHome: "Back to homepage",
  },
  fa: {
    nav: nav(["ساخت", "اکوسیستم", "پروژه‌ها", "مالکیت", "KRNT", "مقاله‌ها", "TON", "مستندات"]),
    cta: "همکاری با ما",
    home: "خانه",
    insights: "مقاله‌ها",
    readMore: "خواندن مقاله",
    allInsights: "همه مقاله‌ها",
    faqTitle: "پرسش‌های متداول",
    latestInsights: "آخرین مقاله‌ها",
    publishedOn: "منتشر شده در",
    copy: "کپی",
    copied: "کپی شد",
    risk: "ریسک و شفافیت",
    footerTagline: "بساز. سرمایه‌گذاری کن. رشد کن.",
    notFoundTitle: "صفحه پیدا نشد",
    notFoundText: "صفحه‌ای که دنبالش هستید وجود ندارد یا جابه‌جا شده است. از صفحه اصلی، برگه فکت توکن یا مقاله‌ها شروع کنید.",
    backHome: "بازگشت به صفحه اصلی",
  },
  ru: {
    nav: nav(["Строительство", "Экосистема", "Проекты", "Участие", "KRNT", "Статьи", "TON", "Документация"]),
    cta: "Работать с нами",
    home: "Главная",
    insights: "Статьи",
    readMore: "Читать статью",
    allInsights: "Все статьи",
    faqTitle: "Частые вопросы",
    latestInsights: "Последние статьи",
    publishedOn: "Опубликовано",
    copy: "Копировать",
    copied: "Скопировано",
    risk: "Риски и прозрачность",
    footerTagline: "BUILD. INVEST. GROW.",
    notFoundTitle: "Страница не найдена",
    notFoundText: "Страница, которую вы ищете, не существует или была перемещена.",
    backHome: "На главную",
  },
  ar: {
    nav: nav(["البناء", "النظام البيئي", "المشاريع", "المشاركة", "KRNT", "المقالات", "TON", "الوثائق"]),
    cta: "اعمل معنا",
    home: "الرئيسية",
    insights: "المقالات",
    readMore: "اقرأ المقال",
    allInsights: "كل المقالات",
    faqTitle: "الأسئلة الشائعة",
    latestInsights: "أحدث المقالات",
    publishedOn: "نُشر في",
    copy: "نسخ",
    copied: "تم النسخ",
    risk: "المخاطر والشفافية",
    footerTagline: "BUILD. INVEST. GROW.",
    notFoundTitle: "الصفحة غير موجودة",
    notFoundText: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
    backHome: "العودة إلى الرئيسية",
  },
  es: {
    nav: nav(["Construir", "Ecosistema", "Proyectos", "Participación", "KRNT", "Artículos", "TON", "Documentación"]),
    cta: "Trabaja con nosotros",
    home: "Inicio",
    insights: "Artículos",
    readMore: "Leer artículo",
    allInsights: "Todos los artículos",
    faqTitle: "Preguntas frecuentes",
    latestInsights: "Artículos recientes",
    publishedOn: "Publicado el",
    copy: "Copiar",
    copied: "Copiado",
    risk: "Riesgos y transparencia",
    footerTagline: "BUILD. INVEST. GROW.",
    notFoundTitle: "Página no encontrada",
    notFoundText: "La página que buscas no existe o se ha movido.",
    backHome: "Volver al inicio",
  },
  zh: {
    nav: nav(["构建", "生态系统", "项目", "参与", "KRNT", "洞察", "TON", "文档"]),
    cta: "与我们合作",
    home: "首页",
    insights: "洞察",
    readMore: "阅读文章",
    allInsights: "全部洞察",
    faqTitle: "常见问题",
    latestInsights: "最新洞察",
    publishedOn: "发布于",
    copy: "复制",
    copied: "已复制",
    risk: "风险与透明度",
    footerTagline: "构建。投资。成长。",
    notFoundTitle: "页面未找到",
    notFoundText: "您要查找的页面不存在或已移动。请从首页、代币事实表或洞察开始。",
    backHome: "返回首页",
  },
};

/** Content pages that exist per language (route name -> content file name). */
export const PAGES_BY_LANG: Record<Lang, string[]> = {
  en: ["token", "token-verify", "buy", "faq", "whitepaper", "about", "studio", "portfolio", "roadmap", "support", "ton", "risk"],
  fa: ["token", "token-verify", "buy", "faq", "whitepaper", "about", "studio", "portfolio", "roadmap", "support", "ton", "risk"],
  ru: ["token", "token-verify", "buy", "faq", "whitepaper", "about", "studio", "portfolio", "roadmap", "support", "ton", "risk"],
  ar: ["token", "token-verify", "buy", "faq", "whitepaper", "about", "studio", "portfolio", "roadmap", "support", "ton", "risk"],
  es: ["token", "token-verify", "buy", "faq", "whitepaper", "about", "studio", "portfolio", "roadmap", "support", "ton", "risk"],
  zh: ["token", "token-verify", "buy", "faq", "whitepaper", "about", "studio", "portfolio", "roadmap", "support", "ton", "risk"],
};
