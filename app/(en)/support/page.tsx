import { getPage, pageLangs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { ContentPageView } from "@/components/views";

export function generateMetadata() {
  const page = getPage("en", "support");
  return pageMetadata({
    lang: "en",
    path: "/support",
    title: page?.title ?? "support",
    description: page?.description ?? "",
    ogImage: "/og/support.png",
    langs: pageLangs("support"),
  });
}

export default function Page() {
  return <ContentPageView lang="en" name="support" />;
}
