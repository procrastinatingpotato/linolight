import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds plain HTML files into `out/` (used for Cloudflare).
// Leave it unset for `npm start` or Vercel.
const staticExport = Boolean(process.env.STATIC_EXPORT);

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(staticExport ? { output: "export", trailingSlash: true } : {}),
};

export default nextConfig;
