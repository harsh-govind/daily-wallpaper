import type { MetadataRoute } from "next";

import { ROUTES } from "@/constants/app/routes";
import { GUIDE_ARTICLES } from "@/constants/seo/guides";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { guidePath, templatePath } from "@/lib/app/routes";
import { siteUrl } from "@/lib/app/site-url";

type SitemapEntry = MetadataRoute.Sitemap[number];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const entry = (path: string, priority: number, changeFrequency: SitemapEntry["changeFrequency"]): SitemapEntry => ({
    url: new URL(path, base).toString(),
    changeFrequency,
    priority,
  });

  return [
    entry(ROUTES.landing, 1, "weekly"),
    entry(ROUTES.templates, 0.9, "weekly"),
    ...TEMPLATE_DEFINITIONS.map((template) => entry(templatePath(template.slug), 0.8, "monthly")),
    entry(ROUTES.guide, 0.7, "monthly"),
    ...GUIDE_ARTICLES.map((guide) => entry(guidePath(guide.slug), 0.6, "monthly")),
    entry(ROUTES.privacy, 0.2, "yearly"),
    entry(ROUTES.terms, 0.2, "yearly"),
  ];
}
