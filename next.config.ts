import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep Turbopack scoped to this application instead of a parent directory.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
