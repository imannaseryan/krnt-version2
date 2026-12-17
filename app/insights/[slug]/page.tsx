import { articleLangs, getArticle, listArticleSlugs } from "@/lib/content";
import { ogImageFor, pageMetadata } from "@/lib/seo";
import { ArticleView } from "@/components/views";

export function generateStaticParams() {
  return listArticleSlugs("en").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle("en", slug);
  return pageMetadata({
    lang: "en",
    path: `/insights/${slug}`,
    title: article?.title ?? slug,
    description: article?.description ?? "",
    ogImage: ogImageFor("article", slug),
    type: "article",
    publishedTime: article?.date,
    langs: articleLangs(slug),
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ArticleView lang="en" slug={slug} />;
}
