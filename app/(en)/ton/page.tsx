import { getPage, pageLangs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { ContentPageView } from "@/components/views";

export function generateMetadata() {
  const page = getPage("en", "ton");
  return pageMetadata({
    lang: "en",
    path: "/ton",
    title: page?.title ?? "ton",
    description: page?.description ?? "",
    ogImage: "/og/ton.png",
    langs: pageLangs("ton"),
  });
}

export default function Page() {
  return <ContentPageView lang="en" name="ton" />;
}
