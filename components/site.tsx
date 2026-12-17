"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import { CopyButton } from "./bits";
import { SiteFooter } from "./chrome";
import { HTML_LANG, LANGS, LANG_LABELS, Lang, RTL_LANGS, pathFor } from "../lib/site";
import { HOME_COPY } from "../lib/home-copy";

export type LatestArticle = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
};

const JETTON = "EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-";
const TREASURY = "0x2BA47Cd2218A10CF3feD35C69b975E82fA72F42E";
const POOL = "EQDjr9Mw58WBe8-aiSvNzvpgLWvUt92xW2gF_512YQZS-6JI";

function navHrefs(lang: Lang): string[] {
  const home = pathFor(lang, "/");
  return [
    `${home}#build`,
    `${home}#ecosystem`,
    `${home}#projects`,
    `${home}#ownership`,
    `${home}#krnt`,
    pathFor(lang, "/insights"),
    pathFor(lang, "/ton"),
    `${home}#documentation`,
  ];
}


export default function Site({
  latest,
  lang,
}: {
  latest: LatestArticle[];
  lang: Lang;
}) {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const t = HOME_COPY[lang];
  const rtl = RTL_LANGS.includes(lang);
  const hrefs = navHrefs(lang);
  const articles = latest;
  const p = (path: string) => pathFor(lang, path);

  return (
    <main className={`${rtl ? "rtl" : "ltr"} lang-${lang}`}>
      <header className="fixed top-0 z-50 w-full border-b border-[var(--line)] bg-[color:var(--bg)]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-10">
          <a
            href={pathFor(lang, "/")}
            className="flex items-center gap-3 font-semibold tracking-[-.04em]"
          >
            <div className="flex h-9 items-center">
              <Image
                src="/images/logo.jpg"
                alt="KARNET."
                width={36}
                height={36}
                priority
                className="h-9 w-9 object-contain"
              />
            </div>
            <span>
              KARNET<span className="text-[var(--accent)]">.</span>
            </span>
          </a>
          <nav className="hidden items-center gap-5 text-[10px] uppercase tracking-[.14em] text-[var(--muted)] xl:flex xl:gap-7 xl:text-[11px] xl:tracking-[.16em]">
            {t.nav.map((item, i) => (
              <a
                key={item}
                href={hrefs[i]}
                className="transition hover:text-[var(--fg)]"
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1 sm:flex" aria-label="Language">
              {LANGS.map((l) => (
                <a
                  key={l}
                  href={pathFor(l, "/")}
                  hrefLang={HTML_LANG[l]}
                  lang={HTML_LANG[l]}
                  aria-current={l === lang ? "true" : undefined}
                  className={`rounded-full border px-2.5 py-2 text-[10px] tracking-[.04em] ${
                    l === lang
                      ? "border-[var(--accent)] text-[var(--accent)]"
                      : "border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {LANG_LABELS[l]}
                </a>
              ))}
            </div>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="toggle theme"
              className="rounded-full border border-[var(--line)] p-2.5"
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <a
              href="#contact"
              className="hidden rounded-full bg-[var(--fg)] px-5 py-3 text-[10px] font-semibold uppercase tracking-[.14em] text-[var(--bg)] sm:block"
            >
              {t.cta}
            </a>
            <button className="xl:hidden p-2" onClick={() => setOpen(!open)}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[var(--line)] px-5 pb-5 xl:hidden"
            >
              {t.nav.map((item, i) => (
                <a
                  onClick={() => setOpen(false)}
                  key={item}
                  href={hrefs[i]}
                  className="block border-b border-[var(--line)] py-4 text-xs uppercase tracking-widest"
                >
                  {item}
                </a>
              ))}
              <div className="flex flex-wrap gap-2 pt-4" aria-label="Language">
                {LANGS.map((l) => (
                  <a
                    key={l}
                    href={pathFor(l, "/")}
                    hrefLang={HTML_LANG[l]}
                    lang={HTML_LANG[l]}
                    className={`rounded-full border px-3 py-2 text-[10px] tracking-[.04em] ${
                      l === lang
                        ? "border-[var(--accent)] text-[var(--accent)]"
                        : "border-[var(--line)] text-[var(--muted)]"
                    }`}
                  >
                    {LANG_LABELS[l]}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <section
        id="top"
        className="grid-bg relative flex min-h-screen items-end overflow-hidden px-5 pb-14 pt-28 md:px-10 md:pb-20"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="hero-fade mb-7 flex items-center gap-3 text-[10px] uppercase tracking-[.25em] text-[var(--accent)]">
            <span className="h-px w-10 bg-[var(--accent)]" /> {t.kicker}
          </div>
          <h1 className="hero-fade hero-fade-1 hero-word max-w-[1300px] uppercase">
            <span
              className={`text-gradient ${
                lang === "fa" || lang === "ar" ? "vazirmatn-bold" : ""
              } ${lang === "fa" ? "hero-persian" : lang !== "en" ? "hero-intl" : ""}`}
            >
              {t.hero}
            </span>
          </h1>
          <div className="mt-12 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-2xl text-xl leading-relaxed text-[var(--muted)] md:text-2xl">
              {t.sub}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="group rounded-full border border-[var(--accent)] px-6 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-[var(--accent)] hover:text-[#07100d]"
              >
                {t.idea}{" "}
                <ArrowDownRight
                  className="inline transition group-hover:rotate-[-45deg]"
                  size={15}
                />
              </a>
              <a
                href="#krnt"
                className="rounded-full border border-[var(--line)] px-6 py-4 text-xs uppercase tracking-widest"
              >
                {t.invest}
              </a>
            </div>
          </div>
          <div className="mt-20 flex items-center justify-between text-[10px] uppercase tracking-[.22em] text-[var(--muted)]">
            <span>BNB SMART CHAIN</span>
            <span>{t.scroll} ↓</span>
          </div>
        </div>
      </section>

      <section
        id="build"
        className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40"
      >
        <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[.25em] text-[var(--accent)]">
              {t.thesis}
            </p>
          </div>
          <div>
            <h2 className="max-w-5xl text-4xl font-medium tracking-[-.045em] md:text-6xl">
              {t.thesisText}
            </h2>
            <div className="mt-16 grid gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
              {t.pillars.map(([num, title, body]) => (
                <motion.article
                  whileHover={{ y: -5 }}
                  key={num}
                  className="bg-[var(--bg)] p-7 md:p-9"
                >
                  <div className="mb-16 flex justify-between text-[10px] tracking-widest text-[var(--muted)]">
                    <span>{num}</span>
                    <ArrowUpRight size={15} />
                  </div>
                  <h3 className="text-2xl font-semibold uppercase">{title}</h3>
                  <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                    {body}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="ecosystem" className="border-y border-[var(--line)]">
        <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36">
          <div className="mb-16 flex items-end justify-between gap-8">
            <div>
              <p className="text-[10px] uppercase tracking-[.25em] text-[var(--accent)]">
                KARNET SYSTEM
              </p>
              <h2 className="mt-4 text-5xl font-medium tracking-[-.05em] sm:text-7xl lg:text-8xl">
                BUILD / INVEST / GROW
              </h2>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {["STUDIO", "PORTFOLIO", "TREASURY"].map((x, i) => (
              <div key={x} className="glass min-h-72 p-7 md:p-10">
                <span className="text-[10px] tracking-widest text-[var(--muted)]">
                  0{i + 1}
                </span>
                <h3 className="mt-20 text-3xl">{x}</h3>
                <div className="mt-4 h-px w-24 bg-[var(--accent)]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="ownership"
        className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40"
      >
        <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[.25em] text-[var(--accent)]">
              {t.ownership}
            </p>
            <h2 className="mt-5 text-5xl font-medium tracking-[-.05em] md:text-7xl">
              {t.ownership}
            </h2>
          </div>
          <div>
            <p className="max-w-3xl text-xl leading-8 text-[var(--muted)] md:text-2xl">
              {t.ownershipText}
            </p>
            <div className="mt-12 overflow-hidden border border-[var(--line)]">
              <div className="border-b border-[var(--line)] p-5 text-[10px] uppercase tracking-[.2em] text-[var(--muted)]">
                {t.example} — 5 × 15% + 25% KARNET
              </div>
              <div className="grid grid-cols-5">
                {[15, 15, 15, 15, 25].map((v, i) => (
                  <div
                    key={i}
                    className="group border-r border-[var(--line)] p-2 last:border-r-0 sm:p-4 md:p-7"
                  >
                    <div className="flex h-52 items-end">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${v * 5.8}px` }}
                        viewport={{ once: true }}
                        className="w-full bg-[var(--accent)]/70"
                      />
                    </div>
                    <div className="mt-5 text-lg font-semibold sm:text-2xl">{v}%</div>
                    <div className="mt-1 text-[7px] uppercase tracking-[.05em] text-[var(--muted)] sm:text-[9px] sm:tracking-widest">
                      {i === 4 ? "KARNET" : "CONTRIBUTOR"}
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-[var(--line)] p-5 text-xs text-[var(--muted)]">
                {t.exampleText}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="border-y border-[var(--line)]">
        <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36">
          <p className="text-[10px] uppercase tracking-[.25em] text-[var(--accent)]">
            PRODUCT ENGINE
          </p>
          <h2 className="mt-4 max-w-4xl text-5xl font-medium tracking-[-.055em] sm:text-7xl lg:text-8xl">
            {t.processTitle}
          </h2>
          <div className="mt-16 grid grid-cols-2 border-l border-t border-[var(--line)] md:grid-cols-6">
            {t.process.map((p, i) => (
              <div
                key={p}
                className="border-b border-r border-[var(--line)] p-6 md:p-7"
              >
                <span className="text-[10px] text-[var(--muted)]">
                  0{i + 1}
                </span>
                <div className="mt-14 text-lg uppercase [overflow-wrap:anywhere]">{p}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36">
        <p className="text-[10px] uppercase tracking-[.25em] text-[var(--accent)]">
          {t.flyTitle}
        </p>
        <div className="mt-14 flex flex-wrap items-center gap-3 md:gap-0">
          {t.fly.map((x, i) => (
            <div key={x} className="flex items-center">
              <div
                className={`rounded-full border px-5 py-4 text-xs uppercase tracking-widest ${i === 4 ? "border-[var(--accent)] text-[var(--accent)]" : "border-[var(--line)]"}`}
              >
                {x}
              </div>
              {i < t.fly.length - 1 && (
                <div className="mx-2 hidden h-px w-12 bg-[var(--line)] md:block" />
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="krnt" className="border-y border-[var(--line)]">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-28 md:px-10 md:py-36 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[.25em] text-[var(--accent)]">
              THE TRADABLE LAYER
            </p>
            <h2 className="mt-5 text-7xl font-semibold tracking-[-.07em] md:text-[11rem]">
              {t.token}
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[var(--muted)]">
              {t.tokenText}
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <a
                href="https://dex.coinmarketcap.com/token/bsc/0xa0dcd9f952842e2e2e5e5441cc50007d169ace5b/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border-b border-[var(--accent)] pb-2 text-xs uppercase tracking-widest"
              >
                Market access <ExternalLink size={14} />
              </a>
              <a
                href={p("/token")}
                className="inline-flex items-center gap-2 border-b border-[var(--accent)] pb-2 text-xs uppercase tracking-widest"
              >
                {t.factSheet} <ArrowUpRight size={14} />
              </a>
              <a
                href={p("/token/verify")}
                className="inline-flex items-center gap-2 border-b border-[var(--accent)] pb-2 text-xs uppercase tracking-widest"
              >
                {t.verify} <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Stat label={t.supply} value="333,333,333,333" />

              <Stat label={t.circulation} value="≈ 33%" />

              <Stat label={t.network} value="BNB Smart Chain · BEP-20" />

              <Stat label={t.decimals} value="18" />

              <Stat label={t.created} value="2023-12-11" />

              <div className="glass flex min-h-44 flex-col justify-between p-6">
                <span className="text-[9px] uppercase tracking-[.2em] text-[var(--muted)]">
                  {t.notPublished}
                </span>
                <div>
                  <p className="text-sm leading-6 text-[var(--muted)]">{t.notPublishedText}</p>
                  <a href={p("/faq")} className="mt-3 inline-flex items-center gap-1 text-[10px] uppercase tracking-[.15em] text-[var(--accent)]">
                    FAQ <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>

              <div className="glass flex min-h-44 flex-col justify-between gap-4 p-6 sm:col-span-2">
                <span className="text-[9px] uppercase tracking-[.2em] text-[var(--muted)]">
                  {t.contract}
                </span>
                <div>
                  <div className="break-all font-mono text-sm leading-7">{t.address}</div>
                  <div className="mt-3 flex flex-wrap items-center gap-5">
                    <CopyButton value={t.address} copyLabel={t.copy} copiedLabel={t.copied} />
                    <a
                      href="https://bscscan.com/token/0xa0dcd9f952842e2e2e5e5441cc50007d169ace5b"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[.15em] text-[var(--muted)] transition hover:text-[var(--fg)]"
                    >
                      BscScan <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass flex min-h-44 flex-col justify-between gap-4 p-6 sm:col-span-2">
                <span className="text-[9px] uppercase tracking-[.2em] text-[var(--muted)]">
                  {t.treasuryWallet}
                </span>
                <div>
                  <div className="break-all font-mono text-sm leading-7">{TREASURY}</div>
                  <div className="mt-3">
                    <CopyButton value={TREASURY} copyLabel={t.copy} copiedLabel={t.copied} />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 border border-[var(--line)] bg-[var(--panel)] p-6 md:p-8">
              <p className="text-[10px] uppercase tracking-[.25em] text-[var(--accent)]">
                {t.tonKicker}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">{t.tonText}</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <div className="text-[9px] uppercase tracking-[.2em] text-[var(--muted)]">{t.jetton}</div>
                  <div className="mt-2 break-all font-mono text-[13px] leading-6">{JETTON}</div>
                  <div className="mt-3 flex flex-wrap items-center gap-5">
                    <CopyButton value={JETTON} copyLabel={t.copy} copiedLabel={t.copied} />
                    <a
                      href={`https://tonviewer.com/${JETTON}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[.15em] text-[var(--muted)] transition hover:text-[var(--fg)]"
                    >
                      Tonviewer <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
                <div>
                  <div className="text-[9px] uppercase tracking-[.2em] text-[var(--muted)]">{t.pool}</div>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{t.poolText}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-5">
                    <a
                      href={`https://tonviewer.com/${POOL}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[.15em] text-[var(--muted)] transition hover:text-[var(--fg)]"
                    >
                      Tonviewer <ExternalLink size={12} />
                    </a>
                    <a
                      href="https://dexscreener.com/ton/eqdjr9mw58wbe8-aisvnzvpglwvut92xw2gf_512yqzs-6ji"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[.15em] text-[var(--muted)] transition hover:text-[var(--fg)]"
                    >
                      DexScreener <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>
              <a
                href={p("/ton")}
                className="mt-6 inline-flex items-center gap-2 border-b border-[var(--accent)] pb-2 text-xs uppercase tracking-widest"
              >
                {t.tonPage} <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="documentation"
        className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36"
      >
        <div className="grid gap-14 lg:grid-cols-[.6fr_1.4fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[.25em] text-[var(--accent)]">
              {t.roadmap}
            </p>
            <h2 className="mt-4 text-5xl tracking-[-.05em] md:text-7xl">
              EXECUTION
              <br />
              FIRST.
            </h2>
            <a
              href={p("/whitepaper")}
              className="mt-8 inline-flex items-center gap-2 border-b border-[var(--accent)] pb-2 text-xs uppercase tracking-widest"
            >
              white paper 3.0 <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="border-t border-[var(--line)]">
            {t.roadmapItems.map(([year, title, body]) => (
              <div
                key={year}
                className="grid gap-4 border-b border-[var(--line)] py-8 md:grid-cols-[120px_220px_1fr]"
              >
                <span className="text-[var(--accent)]">{year}</span>
                <strong className="font-medium">{title}</strong>
                <p className="text-sm leading-7 text-[var(--muted)]">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="insights" className="border-t border-[var(--line)]">
        <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="text-[10px] uppercase tracking-[.25em] text-[var(--accent)]">
                {t.insightsKicker}
              </p>
              <h2 className="mt-4 text-5xl font-medium tracking-[-.05em] sm:text-7xl lg:text-8xl">
                {t.insightsTitle}
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                {t.insightsText}
              </p>
            </div>
            <a
              href={p("/insights")}
              className="inline-flex items-center gap-2 border-b border-[var(--accent)] pb-2 text-xs uppercase tracking-widest"
            >
              {t.allInsights} <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <a
                key={a.slug}
                href={p(`/insights/${a.slug}`)}
                className="group flex flex-col border border-[var(--line)] bg-[var(--panel)] p-6 transition hover:border-[var(--accent)] md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[10px] uppercase tracking-[.18em] text-[var(--muted)]">
                  <span className="text-[var(--accent)]">{a.category}</span>
                  <span>{a.date}</span>
                </div>
                <h3 className="mt-6 text-xl font-medium leading-snug tracking-[-.02em] md:text-2xl">
                  {a.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-[var(--muted)]">
                  {a.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-1 text-[10px] uppercase tracking-[.18em] text-[var(--accent)]">
                  {t.readMore}
                  <ArrowUpRight size={13} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="grid-bg border-t border-[var(--line)] px-5 py-32 md:px-10 md:py-48"
      >
        <div className="mx-auto max-w-[1440px]">
          <p className="text-[10px] uppercase tracking-[.25em] text-[var(--accent)]">
            KARNET
          </p>
          <h2 className="final-h2 mt-6 max-w-6xl text-6xl font-medium tracking-[-.065em] md:text-8xl lg:text-[9rem]">
            {t.final}
          </h2>
          <p className="mt-8 text-xl text-[var(--muted)]">{t.finalSub}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="mailto:support@krnt.in"
              className="inline-flex rounded-full bg-[var(--fg)] px-7 py-4 text-xs font-semibold uppercase tracking-widest text-[var(--bg)]"
            >
              {t.cta}
            </a>
            <a
              href="mailto:support@krnt.in"
              className="text-sm text-[var(--muted)] underline-offset-4 transition hover:text-[var(--fg)] hover:underline"
            >
              support@krnt.in
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[11px] uppercase tracking-widest text-[var(--muted)]">
            <a href="https://t.me/krntcoin" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 transition hover:text-[var(--fg)]">
              Telegram <ExternalLink size={12} />
            </a>
            <a href="https://instagram.com/krntcoin" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 transition hover:text-[var(--fg)]">
              Instagram <ExternalLink size={12} />
            </a>
            <a href="https://x.com/krntcoin" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 transition hover:text-[var(--fg)]">
              X <ExternalLink size={12} />
            </a>
            <a href={p("/risk")} className="inline-flex items-center gap-1 transition hover:text-[var(--fg)]">
              {t.risk} <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </section>

      <SiteFooter lang={lang} />
    </main>
  );
}

function Stat({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="glass flex min-h-44 flex-col justify-between p-6">
      <span className="text-[9px] uppercase tracking-[.2em] text-[var(--muted)]">
        {label}
      </span>
      <strong
        className={`text-xl font-medium ${mono ? "break-all font-mono text-sm" : ""}`}
      >
        {value}
      </strong>
    </div>
  );
}
