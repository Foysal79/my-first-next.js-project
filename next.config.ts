import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      new URL("https://media.iceportal.com/113891/photos/63612886_XL.jpg"),
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
