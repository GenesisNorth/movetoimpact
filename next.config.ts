import type { NextConfig } from "next";

// Fully static output: `npm run build` writes a plain site to /out that any host can serve.
const config: NextConfig = { output: "export", trailingSlash: true, images: { unoptimized: true } };
export default config;
