import { Inter, Vazirmatn } from "next/font/google";

export const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-inter",
});
export const vazir = Vazirmatn({ subsets: ["arabic"], variable: "--font-vazirmatn" });
