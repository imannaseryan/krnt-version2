import Site, { LatestArticle } from "../components/site";
import { listArticles } from "../lib/content";

function latest(lang: "en" | "fa"): LatestArticle[] {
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
  return <Site latest={{ en: latest("en"), fa: latest("fa") }} />;
}
