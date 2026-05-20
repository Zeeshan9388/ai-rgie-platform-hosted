import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Disable static optimization for dynamic routes
  trailingSlash: true,
};

export default nextConfig;
