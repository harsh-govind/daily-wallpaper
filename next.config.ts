import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/api/templates/[template]/v1": ["./src/assets/fonts/*.ttf"],
    "/api/w/[id]": ["./src/assets/fonts/*.ttf"],
  },
};

export default nextConfig;
