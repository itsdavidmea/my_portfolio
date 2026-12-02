import type { NextConfig } from "next";

// Deployed to GitHub Pages as a project site: https://itsdavidmea.github.io/my_portfolio/
const basePath = "/my_portfolio";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
