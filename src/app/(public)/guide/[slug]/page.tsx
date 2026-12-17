import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContentPage } from "@/components/content/content-page";
import { JsonLd } from "@/components/seo/json-ld";
import { SeoFaq, SeoLinks, SeoRow } from "@/components/seo/seo-blocks";
import { APP_NAME } from "@/constants/app/site";
import { ROUTES } from "@/constants/app/routes";
import { SHORTCUT_GUIDE } from "@/constants/content/guide";
import { GUIDE_ARTICLES, GUIDE_INDEX_COPY } from "@/constants/seo/guides";
import { TEMPLATE_SEO_COPY } from "@/constants/seo/templates";
import { guidePath, templatePath } from "@/lib/app/routes";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/structured-data";
import { templateSeo } from "@/lib/seo/templates";
import { findTemplateDefinition } from "@/lib/templates/registry";
import type { GuideRouteProps } from "@/types/seo/routes";
import type { TemplateDefinition } from "@/types/templates/definition";

function findGuide(slug: string) {
  return GUIDE_ARTICLES.find((guide) => guide.slug === slug) ?? null;
}

export function generateStaticParams() {
  return GUIDE_ARTICLES.map((guide) => ({ slug: guide.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: GuideRouteProps): Promise<Metadata> {
  const guide = findGuide((await params).slug);
  if (!guide) return {};

  const path = guidePath(guide.slug);

  return {
    // Guide titles are already long and descriptive, so they skip the brand suffix.
    title: { absolute: guide.title },
    description: guide.description,
    alternates: { canonical: path },
    openGraph: { type: "article", siteName: APP_NAME, url: path, title: guide.title, description: guide.description },
    twitter: { card: "summary_large_image", title: guide.title, description: guide.description },
  };
}

export default async function GuideArticlePage({ params }: GuideRouteProps) {
  const guide = findGuide((await params).slug);
  if (!guide) notFound();

  const path = guidePath(guide.slug);
  const templates = (guide.templates ?? [])
    .map(findTemplateDefinition)
    .filter((template): template is TemplateDefinition => template !== null);
  const otherGuides = GUIDE_ARTICLES.filter((other) => other.slug !== guide.slug);
  let row = guide.sections.length;

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({ title: guide.title, description: guide.description, path }),
          breadcrumbJsonLd([
            { name: TEMPLATE_SEO_COPY.breadcrumbHome, path: ROUTES.landing },
            { name: GUIDE_INDEX_COPY.breadcrumbGuide, path: ROUTES.guide },
            { name: guide.label, path },
          ]),
          ...(guide.faq?.length ? [faqJsonLd(guide.faq)] : []),
        ]}
      />
      <ContentPage document={guide}>
        {guide.faq?.length ? (
          <SeoRow index={++row} title={GUIDE_INDEX_COPY.faqTitle}>
            <SeoFaq items={guide.faq} />
          </SeoRow>
        ) : null}
        {templates.length ? (
          <SeoRow index={++row} title={GUIDE_INDEX_COPY.related}>
            <SeoLinks
              items={templates.map((template) => ({
                href: templatePath(template.slug),
                title: templateSeo(template).heading,
                detail: template.tagline,
              }))}
            />
          </SeoRow>
        ) : null}
        <SeoRow index={++row} title={GUIDE_INDEX_COPY.title}>
          <SeoLinks
            items={[
              { href: ROUTES.guide, title: SHORTCUT_GUIDE.title, detail: SHORTCUT_GUIDE.description },
              ...otherGuides.map((other) => ({ href: guidePath(other.slug), title: other.title })),
            ]}
          />
        </SeoRow>
      </ContentPage>
    </>
  );
}
