import { getInsightsHub } from "@/lib/content";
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
    langs: ["en", "fa", "ru", "ar", "es"],
  });
}

export default function Page() {
  return <InsightsHubView lang="en" />;
}
