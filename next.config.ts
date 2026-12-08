import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Add the wildcard entry to allow all ngrok subdomains
  allowedDevOrigins: ['**.ngrok-free.app'],
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;