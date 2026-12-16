"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import { ADDR, HTML_LANG, LANG_LABELS, LINKS, Lang, UI, pathFor } from "../lib/site";

export type LangLink = { lang: Lang; href: string };

function navItems(lang: Lang) {
  const home = pathFor(lang, "/");
  return UI[lang].nav.map((item) => {
    // Home-section anchors stay inside the current language's homepage.
    if (item.href.startsWith("/#")) return { ...item, href: `${home}${item.href.slice(1)}` };
    // /insights and /ton exist in every language.
    return { ...item, href: pathFor(lang, item.href) };
  });
}

export function SiteHeader({
  lang,
  langLinks,
}: {
  lang: Lang;
  langLinks: LangLink[];
}) {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const t = UI[lang];
  const items = navItems(lang);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[var(--line)] bg-[color:var(--bg)]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-10">
        <a href={pathFor(lang, "/")} className="flex items-center gap-3 font-semibold tracking-[-.04em]">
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
          {items.map((item) => (
            <a key={item.label} href={item.href} className="transition hover:text-[var(--fg)]">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 sm:flex" aria-label="Language">
            {langLinks.map((l) => (
              <a
                key={l.lang}
                href={l.href}
                hrefLang={HTML_LANG[l.lang]}
                lang={HTML_LANG[l.lang]}
                aria-current={l.lang === lang ? "true" : undefined}
                className={`rounded-full border px-2.5 py-2 text-[10px] tracking-[.04em] ${
                  l.lang === lang
                    ? "border-[var(--accent)] text-[var(--accent)]"
                    : "border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)]"
                }`}
              >
                {LANG_LABELS[l.lang]}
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
            href={`${pathFor(lang, "/")}#contact`}
            className="hidden rounded-full bg-[var(--fg)] px-5 py-3 text-[10px] font-semibold uppercase tracking-[.14em] text-[var(--bg)] sm:block"
          >
            {t.cta}
          </a>
          <button className="p-2 xl:hidden" onClick={() => setOpen(!open)} aria-label="menu">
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
            className="overflow-hidden border-t border-[var(--line)] bg-[color:var(--bg)]/95 px-5 pb-5 xl:hidden"
          >
            {items.map((item) => (
              <a
                onClick={() => setOpen(false)}
                key={item.label}
                href={item.href}
                className="block border-b border-[var(--line)] py-4 text-xs uppercase tracking-widest"
              >
                {item.label}
              </a>
            ))}
            <div className="flex flex-wrap gap-2 pt-4" aria-label="Language">
              {langLinks.map((l) => (
                <a
                  key={l.lang}
                  href={l.href}
                  hrefLang={HTML_LANG[l.lang]}
                  lang={HTML_LANG[l.lang]}
                  className={`rounded-full border px-3 py-2 text-[10px] tracking-[.04em] ${
                    l.lang === lang
                      ? "border-[var(--accent)] text-[var(--accent)]"
                      : "border-[var(--line)] text-[var(--muted)]"
                  }`}
                >
                  {LANG_LABELS[l.lang]}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const p = (path: string) => pathFor(lang, path);
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <div className="font-semibold">{t.footerTagline}</div>
            <div className="mt-2 text-xs text-[var(--muted)]">© 2026 KARNET</div>
            <div className="mt-6">
              <div className="text-[9px] uppercase tracking-[.2em] text-[var(--muted)]">
                KRNT CONTRACT · BNB SMART CHAIN
              </div>
              <div className="mt-2 break-all font-mono text-xs leading-6 text-[var(--fg)]">
                {ADDR.bnbContract}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-[11px] uppercase tracking-widest text-[var(--muted)]">
            <a className="hover:text-[var(--fg)]" href={p("/insights")}>{t.insights}</a>
            <a className="hover:text-[var(--fg)]" href={p("/ton")}>TON</a>
            <a className="hover:text-[var(--fg)]" href={p("/token")}>KRNT</a>
            <a className="hover:text-[var(--fg)]" href={p("/whitepaper")}>White Paper</a>
            <a className="hover:text-[var(--fg)]" href={p("/faq")}>FAQ</a>
            <a className="hover:text-[var(--fg)]" href={p("/risk")}>{t.risk}</a>
            <a className="hover:text-[var(--fg)]" href={LINKS.telegramChannel} target="_blank" rel="noreferrer">Telegram</a>
            <a className="hover:text-[var(--fg)]" href={LINKS.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a className="hover:text-[var(--fg)]" href={LINKS.x} target="_blank" rel="noreferrer">X</a>
            <a className="hover:text-[var(--fg)]" href={`mailto:${LINKS.support}`}>{LINKS.support}</a>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-5 border-t border-[var(--line)] pt-6 text-[10px] uppercase tracking-widest text-[var(--muted)]">
          <span>Mashhad · PERSIA</span>
          <span>BNB SMART CHAIN · TON</span>
        </div>
      </div>
    </footer>
  );
}
