import { getPage, pageLangs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { ContentPageView } from "@/components/views";

export function generateMetadata() {
  const page = getPage("en", "token");
  return pageMetadata({
    lang: "en",
    path: "/token",
    title: page?.title ?? "token",
    description: page?.description ?? "",
    ogImage: "/og/token.png",
    langs: pageLangs("token"),
  });
}

export default function Page() {
  return <ContentPageView lang="en" name="token" />;
}
