import { notFound } from "next/navigation";
import Site, { LatestArticle } from "@/components/site";
import { listArticles } from "@/lib/content";
import { HOME_META } from "@/lib/home-copy";
import { pageMetadata } from "@/lib/seo";
import { LANGS, LOCALIZED_LANGS, Lang } from "@/lib/site";

export function generateStaticParams() {
  return LOCALIZED_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LOCALIZED_LANGS.includes(lang as Lang)) return {};
  const l = lang as Lang;
  const meta = pageMetadata({
    lang: l,
    path: "/",
    title: HOME_META[l].title,
    description: HOME_META[l].description,
    ogImage: "/og/home.png",
    langs: [...LANGS],
  });
  // Absolute title: the layout template would otherwise append "| KARNET".
  return { ...meta, title: { absolute: HOME_META[l].title } };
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

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LOCALIZED_LANGS.includes(lang as Lang)) notFound();
  const l = lang as Lang;
  return <Site lang={l} latest={latest(l)} />;
}
