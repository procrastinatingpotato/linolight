import type { NextConfig } from "next";

// Set PAGES_BASE_PATH (e.g. "/linolight") to build a static copy for GitHub Pages.
// Leave it unset for Vercel or `npm start`.
const pagesBase = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(pagesBase !== undefined ? { output: "export", basePath: pagesBase, trailingSlash: true } : {}),
};

export default nextConfig;
