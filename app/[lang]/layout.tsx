import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { JsonLd } from "@/components/bits";
import { organizationJsonLd, rootMetadata, websiteJsonLd } from "@/lib/seo";
import { HTML_LANG, LOCALIZED_LANGS, Lang, RTL_LANGS } from "@/lib/site";
import { inter, vazir } from "@/lib/fonts";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return LOCALIZED_LANGS.includes(lang as Lang) ? rootMetadata(lang as Lang) : {};
}

export default async function LocalizedRootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;
  const l: Lang = LOCALIZED_LANGS.includes(lang as Lang) ? (lang as Lang) : "en";
  const rtl = RTL_LANGS.includes(l);
  return (
    <html lang={HTML_LANG[l]} dir={rtl ? "rtl" : "ltr"} suppressHydrationWarning>
      <body className={`${inter.variable} ${vazir.variable} lang-${l}`}>
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
