import Site, { LatestArticle } from "@/components/site";
import { listArticles } from "@/lib/content";
import { HOME_META } from "@/lib/home-copy";
import { pageMetadata } from "@/lib/seo";
import { LANGS, Lang } from "@/lib/site";

export function generateMetadata() {
  const meta = pageMetadata({
    lang: "en",
    path: "/",
    title: HOME_META.en.title,
    description: HOME_META.en.description,
    ogImage: "/og/home.png",
    langs: [...LANGS],
  });
  return { ...meta, title: { absolute: HOME_META.en.title } };
}

function latest(lang: Lang): LatestArticle[] {
  return listArticles(lang)
    .slice(0, 3)
    .map((a) => ({
      slug: a.slug,
      title: a.title,
      description: a.description,
      date: a.date,
      category: a.category,
    }));
}

export default function Home() {
  return <Site lang="en" latest={latest("en")} />;
}
