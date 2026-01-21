import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    // Telefonlar üçün (640, 750) balaca versiyaları yaradırıq
    deviceSizes: [640, 750, 828, 1080, 1200, 1920], 
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;