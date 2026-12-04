import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/api/templates/github/v1": ["./src/assets/fonts/*.ttf"],
  },
};

export default nextConfig;
