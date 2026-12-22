import Link from "next/link";

import { SiteFooter } from "@/components/layout/site-footer";
import { JsonLd } from "@/components/seo/json-ld";
import { SeoBullets, SeoFaq, SeoLinks, SeoRow, SeoSteps } from "@/components/seo/seo-blocks";
import { WallpaperThumb } from "@/components/templates/preview/wallpaper-thumb";
import { ROUTES } from "@/constants/app/routes";
import { PAGE_CONTAINER_CLASS, PAGE_TITLE_CLASS, TEXT_LINK_CLASS } from "@/constants/app/shell";
import { TEMPLATE_SEO_COPY } from "@/constants/seo/templates";
import { THUMBNAIL_QUERY } from "@/constants/templates/shared/api";
import { guidePath, templateImagePath, templatePath } from "@/lib/app/routes";
import { applicationJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/structured-data";
import { guidesForTemplate, relatedTemplates, templateFaq, templateSeo } from "@/lib/seo/templates";
import { cn } from "@/lib/utils";
import type { TemplateDefinition } from "@/types/templates/definition";

/**
 * Server-rendered copy under the (client-only) studio, so search engines and people
 * who scroll get a real page: what the wallpaper is, how to set it up, and answers.
 */
export function TemplateSeoSection({ definition }: { definition: TemplateDefinition }) {
  const seo = templateSeo(definition);
  const faq = templateFaq(seo);
  const path = templatePath(definition.slug);
  const image = templateImagePath(definition.slug, new URLSearchParams(THUMBNAIL_QUERY));
  const related = relatedTemplates(definition);
  const guides = guidesForTemplate(definition.slug);
  const headingId = `${definition.slug}-about`;

  return (
    <>
      <JsonLd
        data={[
          applicationJsonLd({ name: `${definition.name} wallpaper`, description: seo.description, path, image }),
          faqJsonLd(faq),
          breadcrumbJsonLd([
            { name: TEMPLATE_SEO_COPY.breadcrumbHome, path: ROUTES.landing },
            { name: TEMPLATE_SEO_COPY.breadcrumbTemplates, path: ROUTES.templates },
            { name: definition.name, path },
          ]),
        ]}
      />
      <article aria-labelledby={headingId} className="border-t border-border">
        <div className={cn(PAGE_CONTAINER_CLASS, "grid grid-cols-1 gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,720px)_minmax(0,1fr)] lg:gap-20")}>
          <div className="flex min-w-0 flex-col gap-12">
            <header>
              <h2 id={headingId} className={PAGE_TITLE_CLASS}>
                {seo.heading}
              </h2>
              <div className="mt-4 flex max-w-[68ch] flex-col gap-4 text-[17px] leading-relaxed text-pretty">
                {seo.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </header>

        {seo.uses.length ? (
          <SeoRow title={TEMPLATE_SEO_COPY.usesTitle}>
            <SeoBullets items={seo.uses} />
          </SeoRow>
        ) : null}

        <SeoRow title={TEMPLATE_SEO_COPY.setupTitle}>
          <SeoSteps items={[...TEMPLATE_SEO_COPY.setupSteps]} />
          <Link href={ROUTES.guide} className={cn(TEXT_LINK_CLASS, "self-start")}>
            {TEMPLATE_SEO_COPY.setupLink}
          </Link>
        </SeoRow>

        <SeoRow title={TEMPLATE_SEO_COPY.faqTitle}>
          <SeoFaq items={faq} />
        </SeoRow>

        <SeoRow title={TEMPLATE_SEO_COPY.relatedTitle}>
          <SeoLinks
            items={related.map((template) => ({
              href: templatePath(template.slug),
              title: templateSeo(template).heading,
              detail: template.tagline,
            }))}
          />
          {guides.length ? (
            <>
              <h3 className="mt-6 text-lg font-semibold tracking-[-0.01em]">{TEMPLATE_SEO_COPY.guidesTitle}</h3>
              <SeoLinks items={guides.map((guide) => ({ href: guidePath(guide.slug), title: guide.title }))} />
            </>
          ) : null}
        </SeoRow>
          </div>
          <div className="hidden lg:block">
            <WallpaperThumb
              src={image}
              alt={TEMPLATE_SEO_COPY.sampleAlt(definition.name)}
              sizes="240px"
              className="sticky top-10 ml-auto max-w-60"
            />
          </div>
        </div>
      </article>
      <SiteFooter />
    </>
  );
}
