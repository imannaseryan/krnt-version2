import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
import { Lang, LANGS } from "./site";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type FaqItem = { q: string; a: string };

export type Article = {
  slug: string;
  lang: Lang;
  title: string;
  description: string;
  date: string;
  category: string;
  keywords: string[];
  faq: FaqItem[];
  html: string;
};

export type ContentPage = {
  name: string;
  lang: Lang;
  title: string;
  description: string;
  html: string;
  faqs: FaqItem[];
};

function readMd(file: string) {
  const raw = fs.readFileSync(file, "utf8");
  return matter(raw);
}

/** Rewrite internal links: strip trailing slash, prefix language for localized pages. */
function rewriteLinks(html: string, lang: Lang): string {
  return html.replace(/href="(\/[^"]*)"/g, (_m, href: string) => {
    if (href.startsWith("//")) return `href="${href}"`;
    // files (pdf etc.) and already-prefixed localized links stay untouched
    if (/\.[a-z0-9]{2,5}($|[?#])/i.test(href)) return `href="${href}"`;
    const [p, ...rest] = href.split(/(?=[?#])/);
    let clean = p.length > 1 ? p.replace(/\/$/, "") : p;
    const suffix = rest.join("");
    if (lang !== "en" && clean !== "/") {
      const alreadyPrefixed = LANGS.some(
        (l) => l !== "en" && (clean === `/${l}` || clean.startsWith(`/${l}/`))
      );
      if (!alreadyPrefixed) clean = `/${lang}${clean}`;
    }
    return `href="${clean}${suffix}"`;
  });
}

function renderMarkdown(md: string, lang: Lang): string {
  let html = marked.parse(md, { async: false }) as string;
  // wrap tables for horizontal scroll on mobile
  html = html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");
  html = rewriteLinks(html, lang);
  return html;
}

/** Plain text from markdown (for JSON-LD answers). */
export function mdToText(md: string): string {
  return md
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function listArticleSlugs(lang: Lang): string[] {
  const dir = path.join(CONTENT_DIR, "insights", lang);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""))
    .sort();
}

/** Frontmatter dates may arrive as YAML Date objects; normalize to ISO YYYY-MM-DD. */
function isoDate(v: unknown): string {
  if (v instanceof Date && !Number.isNaN(v.getTime())) return v.toISOString().slice(0, 10);
  const m = String(v ?? "").trim().match(/^\d{4}-\d{2}-\d{2}/);
  return m ? m[0] : "2026-12-16";
}

export function getArticle(lang: Lang, slug: string): Article | null {
  const file = path.join(CONTENT_DIR, "insights", lang, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = readMd(file);
  return {
    slug,
    lang,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: isoDate(data.date),
    category: String(data.category ?? "Insights"),
    keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
    faq: Array.isArray(data.faq) ? (data.faq as FaqItem[]) : [],
    html: renderMarkdown(content, lang),
  };
}

export function listArticles(lang: Lang): Article[] {
  return listArticleSlugs(lang)
    .map((s) => getArticle(lang, s))
    .filter((a): a is Article => a !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** Languages in which an article exists (for hreflang). */
export function articleLangs(slug: string): Lang[] {
  return LANGS.filter((l) =>
    fs.existsSync(path.join(CONTENT_DIR, "insights", l, `${slug}.md`))
  );
}

/** Parse "## Q: ..." sections from a faq page body into Q&A pairs. */
function parseFaqs(md: string): FaqItem[] {
  const parts = md.split(/^## Q: /m).slice(1);
  return parts.map((p) => {
    const lines = p.trim().split("\n");
    return { q: lines[0].trim(), a: lines.slice(1).join("\n").trim() };
  });
}

export function getPage(lang: Lang, name: string): ContentPage | null {
  const file = path.join(CONTENT_DIR, "pages", lang, `${name}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = readMd(file);
  return {
    name,
    lang,
    title: String(data.title ?? name),
    description: String(data.description ?? ""),
    html: renderMarkdown(content, lang),
    faqs: name === "faq" ? parseFaqs(content) : [],
  };
}

export function pageLangs(name: string): Lang[] {
  return LANGS.filter((l) =>
    fs.existsSync(path.join(CONTENT_DIR, "pages", l, `${name}.md`))
  );
}

/** Hub intro content (content/pages/<lang>/insights.md). */
export function getInsightsHub(lang: Lang): ContentPage | null {
  return getPage(lang, "insights");
}
