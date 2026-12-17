import { ArrowUpRight } from "lucide-react";
import { HTML_LANG, LANGS, LANG_LABELS, UI, pathFor } from "../lib/site";
import { SiteFooter, SiteHeader } from "./chrome";

export function NotFoundView() {
  const t = UI.en;
  return (
    <div className="ltr lang-en">
      <SiteHeader
        lang="en"
        langLinks={LANGS.map((l) => ({ lang: l, href: pathFor(l, "/") }))}
      />
      <main className="grid-bg flex min-h-[80vh] items-center px-5 pb-24 pt-32 md:px-10">
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="text-[10px] uppercase tracking-[.25em] text-[var(--accent)]">
            404 — KARNET
          </p>
          <h1 className="mt-6 text-6xl font-medium tracking-[-.05em] md:text-9xl">
            {t.notFoundTitle}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            {t.notFoundText}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="/"
              className="rounded-full bg-[var(--fg)] px-6 py-4 text-xs font-semibold uppercase tracking-widest text-[var(--bg)]"
            >
              {t.backHome}
            </a>
            <a
              href="/token"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-6 py-4 text-xs uppercase tracking-widest"
            >
              KRNT <ArrowUpRight size={14} />
            </a>
            <a
              href="/insights"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-6 py-4 text-xs uppercase tracking-widest"
            >
              {t.insights} <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-2" aria-label="Language">
            {LANGS.map((l) => (
              <a
                key={l}
                href={pathFor(l, "/")}
                hrefLang={HTML_LANG[l]}
                lang={HTML_LANG[l]}
                className="rounded-full border border-[var(--line)] px-3 py-2 text-[11px] text-[var(--muted)] transition hover:text-[var(--fg)]"
              >
                {LANG_LABELS[l]}
              </a>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}
