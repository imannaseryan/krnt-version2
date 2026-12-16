import { getPage, pageLangs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { ContentPageView } from "@/components/views";

export function generateMetadata() {
  const page = getPage("en", "about");
  return pageMetadata({
    lang: "en",
    path: "/about",
    title: page?.title ?? "about",
    description: page?.description ?? "",
    ogImage: "/og/about.png",
    langs: pageLangs("about"),
  });
}

export default function Page() {
  return <ContentPageView lang="en" name="about" />;
}
