import type { NextConfig } from "next";

/**
 * Two ways to ship the web app:
 *  - `next build && next start` (Docker, Vercel, any Node host): full app incl. the gasless relayer at /api/relay.
 *  - `STATIC_EXPORT=1` (GitHub Pages, any static host): plain HTML/JS in web/out. No server, so the
 *    relayer is excluded; point NEXT_PUBLIC_RELAY_URL at a relayer you host, or set it to "off".
 *    Use `pnpm export:static` (scripts/export-static.sh), which sets this up.
 */
const staticExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const config: NextConfig = {
  // The shared config package ships TypeScript source.
  transpilePackages: ["@aevum-kit/aevum"],
  ...(staticExport ? { output: "export" as const, basePath, trailingSlash: true, images: { unoptimized: true } } : {}),
};

export default config;
