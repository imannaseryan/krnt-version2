import { getPage, pageLangs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { ContentPageView } from "@/components/views";

export function generateMetadata() {
  const page = getPage("en", "whitepaper");
  return pageMetadata({
    lang: "en",
    path: "/whitepaper",
    title: page?.title ?? "whitepaper",
    description: page?.description ?? "",
    ogImage: "/og/whitepaper.png",
    langs: pageLangs("whitepaper"),
  });
}

export default function Page() {
  return <ContentPageView lang="en" name="whitepaper" />;
}
