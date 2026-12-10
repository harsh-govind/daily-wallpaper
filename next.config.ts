import type { NextConfig } from "next";

import { DEV_ALLOWED_ORIGINS, SECURITY_HEADERS } from "./src/constants/app/security";

const nextConfig: NextConfig = {
  allowedDevOrigins: DEV_ALLOWED_ORIGINS,
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  outputFileTracingIncludes: {
    "/api/templates/[template]/v1": ["./src/assets/fonts/*.ttf"],
    "/api/w/[id]": ["./src/assets/fonts/*.ttf"],
    "/api/shortcut": ["./src/assets/shortcuts/*.shortcut"],
  },
};

export default nextConfig;
