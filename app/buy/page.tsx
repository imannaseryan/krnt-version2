import { getPage, pageLangs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { ContentPageView } from "@/components/views";

export function generateMetadata() {
  const page = getPage("en", "buy");
  return pageMetadata({
    lang: "en",
    path: "/buy",
    title: page?.title ?? "buy",
    description: page?.description ?? "",
    ogImage: "/og/buy.png",
    langs: pageLangs("buy"),
  });
}

export default function Page() {
  return <ContentPageView lang="en" name="buy" />;
}
