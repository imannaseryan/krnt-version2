import { notFound } from "next/navigation";
import { getPage, pageLangs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Lang, PAGES_BY_LANG } from "@/lib/site";
import { ContentPageView } from "@/components/views";

const LOCALIZED: Lang[] = ["fa", "ru", "ar", "es"];
const OG: Record<string, string> = {
  token: "token", buy: "buy", faq: "faq", ton: "ton", risk: "risk",
  whitepaper: "whitepaper", about: "about", studio: "studio",
  portfolio: "portfolio", roadmap: "roadmap", support: "support",
};

export function generateStaticParams() {
  return LOCALIZED.flatMap((lang) =>
    PAGES_BY_LANG[lang]
      .filter((p) => p !== "token-verify")
      .map((page) => ({ lang, page }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; page: string }>;
}) {
  const { lang, page } = await params;
  if (!LOCALIZED.includes(lang as Lang)) return {};
  const data = getPage(lang as Lang, page);
  return pageMetadata({
    lang: lang as Lang,
    path: `/${page}`,
    title: data?.title ?? page,
    description: data?.description ?? "",
    ogImage: `/og/${OG[page] ?? "home"}.png`,
    langs: pageLangs(page),
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; page: string }>;
}) {
  const { lang, page } = await params;
  if (!LOCALIZED.includes(lang as Lang)) notFound();
  if (!PAGES_BY_LANG[lang as Lang].includes(page)) notFound();
  return <ContentPageView lang={lang as Lang} name={page} />;
}
