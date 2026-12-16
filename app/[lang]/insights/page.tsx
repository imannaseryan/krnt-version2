import { notFound } from "next/navigation";
import { getInsightsHub, listArticles } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Lang } from "@/lib/site";
import { InsightsHubView } from "@/components/views";

const LOCALIZED: Lang[] = ["fa", "ru", "ar", "es"];

export function generateStaticParams() {
  return LOCALIZED.filter((l) => listArticles(l).length > 0).map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LOCALIZED.includes(lang as Lang)) return {};
  const hub = getInsightsHub(lang as Lang);
  return pageMetadata({
    lang: lang as Lang,
    path: "/insights",
    title: hub?.title ?? "KARNET Insights",
    description: hub?.description ?? "",
    ogImage: "/og/insights.png",
    langs: ["en", "fa", "ru", "ar", "es"],
  });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LOCALIZED.includes(lang as Lang)) notFound();
  return <InsightsHubView lang={lang as Lang} />;
}
