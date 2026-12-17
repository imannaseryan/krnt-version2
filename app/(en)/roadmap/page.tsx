import { getPage, pageLangs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { ContentPageView } from "@/components/views";

export function generateMetadata() {
  const page = getPage("en", "roadmap");
  return pageMetadata({
    lang: "en",
    path: "/roadmap",
    title: page?.title ?? "roadmap",
    description: page?.description ?? "",
    ogImage: "/og/roadmap.png",
    langs: pageLangs("roadmap"),
  });
}

export default function Page() {
  return <ContentPageView lang="en" name="roadmap" />;
}
