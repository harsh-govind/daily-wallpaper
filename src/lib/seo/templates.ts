import type { Metadata } from "next";

import { APP_NAME } from "@/constants/app/site";
import { GUIDE_ARTICLES } from "@/constants/seo/guides";
import { RELATED_TEMPLATE_COUNT, SHARED_TEMPLATE_FAQ, TEMPLATE_SEO } from "@/constants/seo/templates";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { templatePath } from "@/lib/app/routes";
import type { FaqItem, GuideArticle, TemplateSeo } from "@/types/seo/content";
import type { TemplateDefinition } from "@/types/templates/definition";

export function templateSeo(definition: TemplateDefinition): TemplateSeo {
  return (
    TEMPLATE_SEO[definition.slug] ?? {
      heading: `${definition.name} wallpaper for iPhone`,
      title: `${definition.name} Wallpaper for iPhone`,
      description: definition.description,
      intro: [definition.description],
      uses: [],
      faq: [],
    }
  );
}

export function templateFaq(seo: TemplateSeo): FaqItem[] {
  return [...seo.faq, ...SHARED_TEMPLATE_FAQ];
}

export function templateMetadata(definition: TemplateDefinition): Metadata {
  const seo = templateSeo(definition);
  const path = templatePath(definition.slug);

  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: APP_NAME, url: path, title: seo.title, description: seo.description },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  };
}

/** Same-category templates first, then the rest in gallery order. */
export function relatedTemplates(definition: TemplateDefinition, count = RELATED_TEMPLATE_COUNT) {
  const others = TEMPLATE_DEFINITIONS.filter((template) => template.slug !== definition.slug);
  const sameCategory = others.filter((template) => template.category === definition.category);
  const rest = others.filter((template) => template.category !== definition.category);
  return [...sameCategory, ...rest].slice(0, count);
}

export function guidesForTemplate(slug: string): GuideArticle[] {
  return GUIDE_ARTICLES.filter((guide) => guide.templates?.includes(slug));
}
