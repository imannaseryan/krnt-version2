import type { MetadataRoute } from "next";
import { articleLangs, getArticle, listArticleSlugs, listArticles, pageLangs } from "../lib/content";

export const dynamic = "force-static";
import { HTML_LANG, LANGS, Lang, PAGES_BY_LANG, SITE_URL, langPrefix } from "../lib/site";

const UPDATED = "2026-12-16";

function entry(
  path: string,
  langs: Lang[],
  opts: { priority?: number; lastModified?: string } = {}
): MetadataRoute.Sitemap {
  const languages: Record<string, string> = {};
  for (const l of langs) languages[HTML_LANG[l]] = `${SITE_URL}${langPrefix(l)}${path}`;
  languages["x-default"] = `${SITE_URL}${path}`;
  return langs.map((l) => ({
    url: `${SITE_URL}${langPrefix(l)}${path}`,
    lastModified: opts.lastModified ?? UPDATED,
    changeFrequency: "weekly" as const,
    priority: opts.priority ?? 0.7,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = [];
  out.push(...entry("", [...LANGS], { priority: 1 }));
  out.push(
    ...entry("/insights", LANGS.filter((l) => listArticles(l).length > 0), { priority: 0.9 })
  );

  const slugs = new Set<string>();
  for (const l of LANGS) listArticleSlugs(l).forEach((s) => slugs.add(s));
  for (const slug of slugs) {
    const langs = articleLangs(slug);
    const date = getArticle(langs[0], slug)?.date ?? UPDATED;
    out.push(...entry(`/insights/${slug}`, langs, { priority: 0.8, lastModified: date }));
  }

  const pagePath = (name: string) => (name === "token-verify" ? "/token/verify" : `/${name}`);
  const allPages = new Set<string>();
  for (const l of LANGS) PAGES_BY_LANG[l].forEach((p) => allPages.add(p));
  for (const name of allPages) {
    const langs = pageLangs(name);
    const priority = name === "token" || name === "ton" || name === "whitepaper" ? 0.9 : 0.7;
    out.push(...entry(pagePath(name), langs, { priority }));
  }
  return out;
}
