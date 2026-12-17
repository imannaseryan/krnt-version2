import { getPage, pageLangs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { ContentPageView } from "@/components/views";

export function generateMetadata() {
  const page = getPage("en", "risk");
  return pageMetadata({
    lang: "en",
    path: "/risk",
    title: page?.title ?? "risk",
    description: page?.description ?? "",
    ogImage: "/og/risk.png",
    langs: pageLangs("risk"),
  });
}

export default function Page() {
  return <ContentPageView lang="en" name="risk" />;
}
