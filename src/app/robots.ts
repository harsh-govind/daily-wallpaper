import type { MetadataRoute } from "next";

import { API_ROUTES, ROUTES } from "@/constants/app/routes";
import { siteUrl } from "@/lib/app/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [ROUTES.landing, ROUTES.templates],
      disallow: [ROUTES.wallpapers, ROUTES.settings, API_ROUTES.wallpapers, API_ROUTES.profile, API_ROUTES.savedImage],
    },
    sitemap: new URL("/sitemap.xml", siteUrl()).toString(),
  };
}
