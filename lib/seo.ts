import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import { HTML_LANG, Lang, LANGS, LINKS, OG_LOCALE, PREVIEW, SITE_URL, langPrefix } from "./site";
import { mdToText, FaqItem } from "./content";
import { HOME_META } from "./home-copy";

export function ogImageFor(kind: string, slug?: string, lang?: Lang): string {
  if (kind === "article" && slug) {
    if (lang && lang !== "en") {
      const localized = `/og/insights-${slug}-${lang}.png`;
      // Fall back to the EN card until the localized PNG is generated.
      // Never emit a URL that 404s: a missing og:image is worse than an EN one.
      return fs.existsSync(path.join(process.cwd(), "public", localized))
        ? localized
        : `/og/insights-${slug}.png`;
    }
    return `/og/insights-${slug}.png`;
  }
  return `/og/${kind}.png`;
}

export function pageMetadata(opts: {
  lang: Lang;
  path: string; // e.g. "/insights/krnt-on-ton" (unprefixed)
  title: string;
  description: string;
  ogImage: string;
  type?: "website" | "article";
  publishedTime?: string;
  langs?: Lang[]; // languages this page exists in (for hreflang)
}): Metadata {
  const canonical = `${SITE_URL}${langPrefix(opts.lang)}${opts.path === "/" ? "" : opts.path}`;
  const languages: Record<string, string> = {};
  for (const l of opts.langs ?? [opts.lang]) {
    // hreflang keys are BCP-47 tags (zh-CN), not URL segments (zh).
    languages[HTML_LANG[l]] = `${SITE_URL}${langPrefix(l)}${opts.path === "/" ? "" : opts.path}`;
  }
  languages["x-default"] = `${SITE_URL}${opts.path === "/" ? "" : opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical, languages },
    robots: PREVIEW ? { index: false, follow: false } : undefined,
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: canonical,
      siteName: "KARNET",
      locale: OG_LOCALE[opts.lang],
      alternateLocale: (opts.langs ?? [opts.lang])
        .filter((l) => l !== opts.lang)
        .map((l) => OG_LOCALE[l]),
      type: opts.type ?? "website",
      ...(opts.type === "article" && opts.publishedTime
        ? { publishedTime: opts.publishedTime, authors: ["KARNET"] }
        : {}),
      images: [{ url: opts.ogImage, width: 1200, height: 630, alt: opts.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [opts.ogImage],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "KARNET",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.jpg`,
    slogan: "Build. Invest. Grow.",
    description:
      "KARNET is a venture studio and investment ecosystem on BNB Smart Chain connecting capital, talent and technology. KRNT is its tradable token layer.",
    email: LINKS.support,
    sameAs: [
      LINKS.instagram,
      LINKS.x,
      LINKS.telegramChannel,
      LINKS.telegramBot,
      LINKS.sarraff,
      LINKS.blockbazar,
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "KARNET",
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: LANGS.map((l) => HTML_LANG[l]),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

export function articleJsonLd(opts: {
  lang: Lang;
  path: string;
  title: string;
  description: string;
  date: string;
  ogImage: string;
  keywords?: string[];
}) {
  const url = `${SITE_URL}${langPrefix(opts.lang)}${opts.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    url,
    mainEntityOfPage: url,
    datePublished: opts.date,
    dateModified: opts.date,
    inLanguage: HTML_LANG[opts.lang],
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(", ") } : {}),
    image: `${SITE_URL}${opts.ogImage}`,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function faqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: mdToText(f.q),
      acceptedAnswer: { "@type": "Answer", text: mdToText(f.a) },
    })),
  };
}

/** Root-layout metadata per language. Page-level pageMetadata() overrides
 *  title/description/OG; this supplies metadataBase, the title template,
 *  defaults and the PREVIEW noindex switch. */
export function rootMetadata(lang: Lang): Metadata {
  const meta = HOME_META[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.title, template: "%s | KARNET" },
    description: meta.description,
    alternates: { canonical: `${SITE_URL}${langPrefix(lang)}` },
    verification: { google: "Cln5Z0dxpqm3sbRjP9OGF1EwXpmk1cQVEr1w8zF-EeE" },
    robots: PREVIEW ? { index: false, follow: false } : undefined,
    openGraph: {
      title: "KARNET — Build. Invest. Grow.",
      description: meta.description,
      url: `${SITE_URL}${langPrefix(lang)}`,
      siteName: "KARNET",
      locale: OG_LOCALE[lang],
      type: "website",
      images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "KARNET — Build. Invest. Grow." }],
    },
    twitter: {
      card: "summary_large_image",
      title: "KARNET — Build. Invest. Grow.",
      description: meta.description,
      images: ["/og/home.png"],
    },
  };
}
