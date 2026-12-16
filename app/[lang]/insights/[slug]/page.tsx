import { notFound } from "next/navigation";
import { articleLangs, getArticle, listArticleSlugs } from "@/lib/content";
import { ogImageFor, pageMetadata } from "@/lib/seo";
import { Lang } from "@/lib/site";
import { ArticleView } from "@/components/views";

const LOCALIZED: Lang[] = ["fa", "ru", "ar", "es"];

export function generateStaticParams() {
  return LOCALIZED.flatMap((lang) =>
    listArticleSlugs(lang).map((slug) => ({ lang, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!LOCALIZED.includes(lang as Lang)) return {};
  const article = getArticle(lang as Lang, slug);
  return pageMetadata({
    lang: lang as Lang,
    path: `/insights/${slug}`,
    title: article?.title ?? slug,
    description: article?.description ?? "",
    ogImage: ogImageFor("article", slug, lang as Lang),
    type: "article",
    publishedTime: article?.date,
    langs: articleLangs(slug),
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!LOCALIZED.includes(lang as Lang)) notFound();
  return <ArticleView lang={lang as Lang} slug={slug} />;
}
