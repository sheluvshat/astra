import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Produce a minimal, self-contained server bundle for Docker images.
  output: "standalone",
};

export default nextConfig;
