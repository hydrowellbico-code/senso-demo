import type { NextConfig } from "next";

// Static export for GitHub Pages (served under /senso-demo/).
// WordPress permalinks end with a slash (/products/xila-i-ebony-heel/); keep the same URLs.
const basePath = "/senso-demo";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
