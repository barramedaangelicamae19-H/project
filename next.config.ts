import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Explicit turbopack root to avoid workspace root inference warnings
  // Points to this project directory
  turbopack: {
    root: __dirname,
  } as unknown as Record<string, unknown>,
};

export default nextConfig;
