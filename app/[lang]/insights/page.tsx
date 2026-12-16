import { notFound } from "next/navigation";
import { getInsightsHub, listArticles } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { LANGS, LOCALIZED_LANGS, Lang } from "@/lib/site";
import { InsightsHubView } from "@/components/views";

export function generateStaticParams() {
  return LOCALIZED_LANGS.filter((l) => listArticles(l).length > 0).map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LOCALIZED_LANGS.includes(lang as Lang)) return {};
  const hub = getInsightsHub(lang as Lang);
  return pageMetadata({
    lang: lang as Lang,
    path: "/insights",
    title: hub?.title ?? "KARNET Insights",
    description: hub?.description ?? "",
    ogImage: "/og/insights.png",
    langs: LANGS.filter((l) => listArticles(l).length > 0),
  });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LOCALIZED_LANGS.includes(lang as Lang)) notFound();
  return <InsightsHubView lang={lang as Lang} />;
}
