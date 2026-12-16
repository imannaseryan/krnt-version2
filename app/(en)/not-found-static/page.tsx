import type { Metadata } from "next";
import { NotFoundView } from "@/components/not-found-view";

// Static-export 404 source: with multiple root layouts Next emits its
// default 404.html, so this page is prerendered and copied over
// out/404.html by the postbuild script (see package.json).
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <NotFoundView />;
}
