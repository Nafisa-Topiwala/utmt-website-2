import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first (best detail per byte), WebP fallback.
    formats: ["image/avif", "image/webp"],
    // Qualities used by <Image quality={…}> across the site (90 = hero, 92 = blog).
    qualities: [75, 85, 90, 92],
  },
};

export default nextConfig;
