import { getInsightsHub, listArticles } from "@/lib/content";
import { LANGS } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { InsightsHubView } from "@/components/views";

export function generateMetadata() {
  const hub = getInsightsHub("en");
  return pageMetadata({
    lang: "en",
    path: "/insights",
    title: hub?.title ?? "KARNET Insights",
    description: hub?.description ?? "",
    ogImage: "/og/insights.png",
    langs: LANGS.filter((l) => listArticles(l).length > 0),
  });
}

export default function Page() {
  return <InsightsHubView lang="en" />;
}
