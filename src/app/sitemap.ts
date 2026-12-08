import type { MetadataRoute } from "next";

import { ROUTES } from "@/constants/app/routes";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { templatePath } from "@/lib/app/routes";
import { siteUrl } from "@/lib/app/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const paths = [ROUTES.landing, ROUTES.templates, ROUTES.guide, ROUTES.privacy, ROUTES.terms, ...TEMPLATE_DEFINITIONS.map((template) => templatePath(template.slug))];

  return paths.map((path) => ({ url: new URL(path, base).toString() }));
}
