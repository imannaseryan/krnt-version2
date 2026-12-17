import { getPage, pageLangs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { ContentPageView } from "@/components/views";

export function generateMetadata() {
  const page = getPage("en", "token-verify");
  return pageMetadata({
    lang: "en",
    path: "/token/verify",
    title: page?.title ?? "token-verify",
    description: page?.description ?? "",
    ogImage: "/og/verify.png",
    langs: pageLangs("token-verify"),
  });
}

export default function Page() {
  return <ContentPageView lang="en" name="token-verify" />;
}
