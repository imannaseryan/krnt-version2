/** @type {import('next').NextConfig} */
// STATIC_EXPORT=1 produces a fully static build (used for the noindex
// preview deploy). Production builds keep the default Next.js output.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig = {
  reactStrictMode: true,
  ...(staticExport
    ? {
        output: "export",
        // Cloudflare Pages serves extensionless clean URLs from .html files.
        trailingSlash: false,
        images: { unoptimized: true },
      }
    : {}),
};
export default nextConfig;
