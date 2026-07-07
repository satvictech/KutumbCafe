import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a fully static site into `out/` so any static host (Netlify,
  // Vercel, GitHub Pages, S3) can serve it with zero server runtime.
  output: "export",
  turbopack: {
    root: __dirname,
  },
  images: {
    // Static export can't run Next's image optimizer, so serve images as-is.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
