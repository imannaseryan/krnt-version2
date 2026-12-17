import type { Metadata } from "next";
import { Inter, Vazirmatn } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";
import { JsonLd } from "../components/bits";
import { organizationJsonLd, websiteJsonLd } from "../lib/seo";
import { PREVIEW, SITE_URL } from "../lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const vazir = Vazirmatn({ subsets: ["arabic"], variable: "--font-vazirmatn" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "KARNET — Build. Invest. Grow. | Venture Studio & KRNT",
    template: "%s | KARNET",
  },
  description:
    "KARNET is a venture studio and investment ecosystem on BNB Smart Chain. It builds software, AI systems, blockchain products and games — with KRNT as its tradable token layer.",
  alternates: { canonical: SITE_URL },
  robots: PREVIEW ? { index: false, follow: false } : undefined,
  openGraph: {
    title: "KARNET — Build. Invest. Grow.",
    description:
      "Venture studio & investment ecosystem on BNB Smart Chain. Studio, portfolio, treasury — and KRNT, the ecosystem's tradable layer.",
    url: SITE_URL,
    siteName: "KARNET",
    type: "website",
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "KARNET — Build. Invest. Grow." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "KARNET — Build. Invest. Grow.",
    description:
      "Venture studio & investment ecosystem on BNB Smart Chain. Studio, portfolio, treasury — and KRNT, the ecosystem's tradable layer.",
    images: ["/og/home.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${vazir.variable}`}>
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
