import type { NextConfig } from "next";

import { SECURITY_HEADERS } from "./src/constants/app/security";

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  outputFileTracingIncludes: {
    "/api/templates/[template]/v1": ["./src/assets/fonts/*.ttf"],
    "/api/w/[id]": ["./src/assets/fonts/*.ttf"],
  },
};

export default nextConfig;
