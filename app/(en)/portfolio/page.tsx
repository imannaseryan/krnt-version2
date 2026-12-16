import { getPage, pageLangs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { ContentPageView } from "@/components/views";

export function generateMetadata() {
  const page = getPage("en", "portfolio");
  return pageMetadata({
    lang: "en",
    path: "/portfolio",
    title: page?.title ?? "portfolio",
    description: page?.description ?? "",
    ogImage: "/og/portfolio.png",
    langs: pageLangs("portfolio"),
  });
}

export default function Page() {
  return <ContentPageView lang="en" name="portfolio" />;
}
