import { getPage, pageLangs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { ContentPageView } from "@/components/views";

export function generateMetadata() {
  const page = getPage("en", "studio");
  return pageMetadata({
    lang: "en",
    path: "/studio",
    title: page?.title ?? "studio",
    description: page?.description ?? "",
    ogImage: "/og/studio.png",
    langs: pageLangs("studio"),
  });
}

export default function Page() {
  return <ContentPageView lang="en" name="studio" />;
}
