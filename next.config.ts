import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // Dezactivează serverul Node.js și generează fișiere statice (HTML/CSS/JS)
  images: {
    unoptimized: true, // Obligatoriu în Next.js pentru export static (dezactivează optimizarea pe server)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'unsplash.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
