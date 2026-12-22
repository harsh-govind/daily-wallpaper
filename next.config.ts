import type { NextConfig } from "next";

import { CANONICAL_REDIRECTS } from "./src/constants/app/site";
import { DEV_ALLOWED_ORIGINS, SECURITY_HEADERS } from "./src/constants/app/security";

const nextConfig: NextConfig = {
  allowedDevOrigins: DEV_ALLOWED_ORIGINS,
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  async redirects() {
    return CANONICAL_REDIRECTS;
  },
  outputFileTracingIncludes: {
    "/api/templates/[template]/v1": ["./src/assets/fonts/*.ttf"],
    "/api/w/[id]": ["./src/assets/fonts/*.ttf"],
    "/share/**": ["./src/assets/fonts/*.ttf"],
    "/api/shortcut": ["./src/assets/shortcuts/*.shortcut"],
    "/api/shortcut/v2": ["./src/assets/shortcuts/*.shortcut"],
  },
};

export default nextConfig;
