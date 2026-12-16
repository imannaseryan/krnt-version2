import { notFound } from "next/navigation";
import { getPage, pageLangs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Lang } from "@/lib/site";
import { ContentPageView } from "@/components/views";

const LOCALIZED: Lang[] = ["fa", "ru", "ar", "es"];

export function generateStaticParams() {
  return LOCALIZED.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LOCALIZED.includes(lang as Lang)) return {};
  const data = getPage(lang as Lang, "token-verify");
  return pageMetadata({
    lang: lang as Lang,
    path: "/token/verify",
    title: data?.title ?? "Verify",
    description: data?.description ?? "",
    ogImage: "/og/verify.png",
    langs: pageLangs("token-verify"),
  });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LOCALIZED.includes(lang as Lang)) notFound();
  return <ContentPageView lang={lang as Lang} name="token-verify" />;
}
