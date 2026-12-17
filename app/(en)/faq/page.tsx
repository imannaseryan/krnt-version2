import { getPage, pageLangs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { ContentPageView } from "@/components/views";

export function generateMetadata() {
  const page = getPage("en", "faq");
  return pageMetadata({
    lang: "en",
    path: "/faq",
    title: page?.title ?? "faq",
    description: page?.description ?? "",
    ogImage: "/og/faq.png",
    langs: pageLangs("faq"),
  });
}

export default function Page() {
  return <ContentPageView lang="en" name="faq" />;
}
