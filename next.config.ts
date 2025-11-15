import type { NextConfig } from "next";
 //@type {import('postcss-load-config').Config}

const nextConfig: NextConfig = {
  /* config options here */
   //plugins: {
   // '@tailwindcss/postcss': {},},
   images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.all-free-download.com',
        
      },
    ],
  },
};

export default nextConfig;
