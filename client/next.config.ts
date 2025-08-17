import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3001',
        pathname: 'api/uploads/**',
      },
      {
        protocol: 'http',
        hostname: 'api',
        port: '3001',
        pathname: 'api/uploads/**',
      },
    ],
  },
};

export default nextConfig;
