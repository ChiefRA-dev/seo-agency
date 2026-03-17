import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Punem toate variantele: IP simplu, IP cu port și originea completă
    allowedDevOrigins: [
      '192.168.1.241',
      '192.168.1.241:3000',
      'http://192.168.1.241:3000',
      'localhost:3000'
    ],
  },
};

export default nextConfig;