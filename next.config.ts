import type { NextConfig } from "next";

// Static export: the whole prototype is plain files, with no server and no backend.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: __dirname },
  devIndicators: false,
};

export default nextConfig;
