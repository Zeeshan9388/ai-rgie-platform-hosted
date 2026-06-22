import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    '8f9f-39-63-91-227.ngrok-free.app'
  ]
};

export default nextConfig;