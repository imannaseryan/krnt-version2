import { ArrowUpRight } from "lucide-react";
import { UI } from "../lib/site";
import { SiteFooter, SiteHeader } from "../components/chrome";

export default function NotFound() {
  const t = UI.en;
  return (
    <div className="ltr">
      <SiteHeader lang="en" langLinks={[{ lang: "en", href: "/" }, { lang: "fa", href: "/" }]} />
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
        </div>
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}
