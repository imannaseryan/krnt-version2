import type { Metadata } from "next";
import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { JsonLd } from "@/components/bits";
import { organizationJsonLd, rootMetadata, websiteJsonLd } from "@/lib/seo";
import { inter, vazir } from "@/lib/fonts";

export const metadata: Metadata = rootMetadata("en");

export default function EnRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className={`${inter.variable} ${vazir.variable} lang-en`}>
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
