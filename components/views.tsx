import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import {
  Article,
  articleLangs,
  getArticle,
  getInsightsHub,
  getPage,
  listArticles,
  mdToText,
  pageLangs,
} from "../lib/content";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, ogImageFor } from "../lib/seo";
import { ADDR, LANGS, LINKS, Lang, RTL_LANGS, UI, langPrefix, pathFor } from "../lib/site";
import { AddressCard, Breadcrumb, JsonLd } from "./bits";
import { LangLink, SiteFooter, SiteHeader } from "./chrome";

function langLinksFor(path: string, langs: Lang[]): LangLink[] {
  return langs.map((l) => ({ lang: l, href: pathFor(l, path) }));
}

export function SubpageShell({
  lang,
  path,
  langs,
  children,
}: {
  lang: Lang;
  path: string;
  langs: Lang[];
  children: React.ReactNode;
}) {
  const rtl = RTL_LANGS.includes(lang);
  return (
    <div dir={rtl ? "rtl" : "ltr"} className={`${rtl ? "rtl" : "ltr"} lang-${lang}`}>
      <SiteHeader lang={lang} langLinks={langLinksFor(path, langs)} />
      <main className="pt-16 md:pt-20">{children}</main>
      <SiteFooter lang={lang} />
    </div>
  );
}

function ArticleCard({ article }: { article: Article }) {
  const t = UI[article.lang];
  return (
    <a
      href={pathFor(article.lang, `/insights/${article.slug}`)}
      className="group flex flex-col border border-[var(--line)] bg-[var(--panel)] p-6 transition hover:border-[var(--accent)] md:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[10px] uppercase tracking-[.18em] text-[var(--muted)]">
        <span className="text-[var(--accent)]">{article.category}</span>
        <span>{article.date}</span>
      </div>
      <h3 className="mt-6 text-xl font-medium leading-snug tracking-[-.02em] md:text-2xl">
        {article.title}
      </h3>
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-[var(--muted)]">
        {article.description}
      </p>
      <span className="mt-6 inline-flex items-center gap-1 text-[10px] uppercase tracking-[.18em] text-[var(--accent)]">
        {t.readMore}
        <ArrowUpRight size={13} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
      </span>
    </a>
  );
}

export function InsightsHubView({ lang }: { lang: Lang }) {
  const hub = getInsightsHub(lang);
  const articles = listArticles(lang);
  const t = UI[lang];
  const langs = LANGS.filter((l) => listArticles(l).length > 0);
  return (
    <SubpageShell lang={lang} path="/insights" langs={langs}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.home, path: pathFor(lang, "/") },
          { name: t.insights, path: pathFor(lang, "/insights") },
        ])}
      />
      <section className="mx-auto max-w-[1100px] px-5 pb-8 pt-12 md:px-10 md:pt-20">
        <Breadcrumb
          items={[{ name: t.home, href: pathFor(lang, "/") }, { name: t.insights }]}
        />
        {hub && (
          <div
            className="article-body mt-8"
            dangerouslySetInnerHTML={{ __html: hub.html }}
          />
        )}
      </section>
      <section className="mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-36">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>
    </SubpageShell>
  );
}

export function ArticleView({ lang, slug }: { lang: Lang; slug: string }) {
  const article = getArticle(lang, slug);
  if (!article) notFound();
  const t = UI[lang];
  const langs = articleLangs(slug);
  const path = `/insights/${slug}`;
  const og = ogImageFor("article", slug, lang);
  const more = listArticles(lang).filter((a) => a.slug !== slug).slice(0, 3);
  return (
    <SubpageShell lang={lang} path={path} langs={langs}>
      <JsonLd
        data={articleJsonLd({
          lang,
          path,
          title: article.title,
          description: article.description,
          date: article.date,
          ogImage: og,
          keywords: article.keywords,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.home, path: pathFor(lang, "/") },
          { name: t.insights, path: pathFor(lang, "/insights") },
          { name: article.title, path: pathFor(lang, path) },
        ])}
      />
      {article.faq.length > 0 && <JsonLd data={faqJsonLd(article.faq)} />}
      <article className="mx-auto max-w-[860px] px-5 pb-20 pt-12 md:px-10 md:pt-20">
        <Breadcrumb
          items={[
            { name: t.home, href: pathFor(lang, "/") },
            { name: t.insights, href: pathFor(lang, "/insights") },
            { name: article.category },
          ]}
        />
        <p className="mt-10 text-[10px] uppercase tracking-[.25em] text-[var(--accent)]">
          {article.category}
        </p>
        <h1 className="mt-4 text-4xl font-medium leading-[1.05] tracking-[-.04em] md:text-6xl">
          {article.title}
        </h1>
        <p className="mt-5 text-[11px] uppercase tracking-[.18em] text-[var(--muted)]">
          {t.publishedOn} · {article.date} · KARNET
        </p>
        <div
          className="article-body mt-10"
          dangerouslySetInnerHTML={{ __html: article.html }}
        />
        {article.faq.length > 0 && (
          <section className="mt-16 border-t border-[var(--line)] pt-10">
            <h2 className="text-2xl font-medium tracking-[-.03em]">{t.faqTitle}</h2>
            <div className="mt-6 grid gap-3">
              {article.faq.map((f, i) => (
                <div key={i} className="min-w-0 border border-[var(--line)] bg-[var(--panel)] p-5 md:p-6">
                  <h3 className="break-words text-base font-medium">{mdToText(f.q)}</h3>
                  <p className="mt-2 break-words text-sm leading-7 text-[var(--muted)] [overflow-wrap:anywhere]">{mdToText(f.a)}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        <nav
          aria-label={t.allInsights}
          className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[var(--line)] pt-8"
        >
          <a
            href={pathFor(lang, "/insights")}
            className="inline-flex items-center gap-2 border-b border-[var(--accent)] pb-2 text-xs uppercase tracking-widest"
          >
            {t.allInsights} <ArrowUpRight size={14} className="rtl:-scale-x-100" />
          </a>
          <a
            href={pathFor(lang, "/")}
            className="inline-flex items-center gap-2 border-b border-[var(--accent)] pb-2 text-xs uppercase tracking-widest"
          >
            {t.backHome} <ArrowUpRight size={14} className="rtl:-scale-x-100" />
          </a>
        </nav>
      </article>
      {more.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-36">
          <p className="text-[10px] uppercase tracking-[.25em] text-[var(--accent)]">
            {t.latestInsights}
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}
    </SubpageShell>
  );
}

function pagePath(name: string): string {
  return name === "token-verify" ? "/token/verify" : `/${name}`;
}

export function ContentPageView({ lang, name }: { lang: Lang; name: string }) {
  const page = getPage(lang, name);
  if (!page) notFound();
  const t = UI[lang];
  const path = pagePath(name);
  const langs = pageLangs(name);
  const crumbName = page.title.split("—")[0].trim();
  return (
    <SubpageShell lang={lang} path={path} langs={langs}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.home, path: pathFor(lang, "/") },
          { name: crumbName, path: pathFor(lang, path) },
        ])}
      />
      {page.faqs.length > 0 && <JsonLd data={faqJsonLd(page.faqs)} />}
      <section className="mx-auto max-w-[860px] px-5 pb-28 pt-12 md:px-10 md:pt-20">
        <Breadcrumb items={[{ name: t.home, href: pathFor(lang, "/") }, { name: crumbName }]} />
        {name === "ton" && (
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            <AddressCard
              label="TON JETTON MASTER"
              value={ADDR.jettonMaster}
              copyLabel={t.copy}
              copiedLabel={t.copied}
              href={LINKS.tonviewerJetton}
              hrefLabel="Tonviewer"
            />
            <AddressCard
              label="STON.FI POOL (LP)"
              value={ADDR.stonfiPool}
              copyLabel={t.copy}
              copiedLabel={t.copied}
              href={LINKS.tonviewerPool}
              hrefLabel="Tonviewer"
            />
          </div>
        )}
        {name === "token" && (
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            <AddressCard
              label="BNB CONTRACT · BEP-20"
              value={ADDR.bnbContract}
              copyLabel={t.copy}
              copiedLabel={t.copied}
              href={LINKS.bscscan}
              hrefLabel="BscScan"
            />
            <AddressCard
              label="TON JETTON MASTER"
              value={ADDR.jettonMaster}
              copyLabel={t.copy}
              copiedLabel={t.copied}
              href={LINKS.tonviewerJetton}
              hrefLabel="Tonviewer"
            />
            <AddressCard
              label="TREASURY WALLET"
              value={ADDR.treasury}
              copyLabel={t.copy}
              copiedLabel={t.copied}
            />
            <AddressCard
              label="STON.FI POOL (LP)"
              value={ADDR.stonfiPool}
              copyLabel={t.copy}
              copiedLabel={t.copied}
              href={LINKS.dexscreener}
              hrefLabel="DexScreener"
            />
          </div>
        )}
        <div
          className="article-body mt-10"
          dangerouslySetInnerHTML={{ __html: page.html }}
        />
      </section>
    </SubpageShell>
  );
}
