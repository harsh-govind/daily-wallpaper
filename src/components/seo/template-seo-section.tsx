import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "@/components/layout/site-footer";
import { JsonLd } from "@/components/seo/json-ld";
import { SeoBullets, SeoFaq, SeoLinks, SeoRow, SeoSteps } from "@/components/seo/seo-blocks";
import { ROUTES } from "@/constants/app/routes";
import { LABEL_CLASS, PAGE_CONTAINER_CLASS } from "@/constants/app/shell";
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
  let row = 0;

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
      <article aria-labelledby={headingId} className={cn(PAGE_CONTAINER_CLASS, "mt-16 md:mt-0")}>
        <header className="grid grid-cols-1 gap-8 border-t-2 border-foreground pt-6 pb-16 md:grid-cols-12 md:gap-5 md:pt-10 md:pb-24">
          <div className="md:col-span-8">
            <p className={cn(LABEL_CLASS, "text-muted-foreground")}>{TEMPLATE_SEO_COPY.label}</p>
            <h2
              id={headingId}
              className="mt-6 text-[clamp(36px,4.6vw,64px)] leading-[0.95] font-extrabold tracking-[-0.05em] text-balance"
            >
              {seo.heading}
            </h2>
            <div className="mt-8 flex max-w-[44em] flex-col gap-4 text-[17px] leading-relaxed text-muted-foreground">
              {seo.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="w-40 md:col-span-3 md:col-start-10 md:w-full md:max-w-[220px] md:self-end md:justify-self-end">
            <div className="relative aspect-[9/19.5] w-full overflow-hidden border border-border bg-foreground">
              <Image
                src={image}
                alt={TEMPLATE_SEO_COPY.sampleAlt(definition.name)}
                fill
                unoptimized
                sizes="220px"
                loading="lazy"
                className="object-cover"
              />
            </div>
          </div>
        </header>

        {seo.uses.length ? (
          <SeoRow index={++row} title={TEMPLATE_SEO_COPY.usesTitle}>
            <SeoBullets items={seo.uses} />
          </SeoRow>
        ) : null}

        <SeoRow index={++row} title={TEMPLATE_SEO_COPY.setupTitle}>
          <SeoSteps items={[...TEMPLATE_SEO_COPY.setupSteps]} />
          <Link href={ROUTES.guide} className="self-start font-semibold underline decoration-1 underline-offset-[3px] hover:text-signal">
            {TEMPLATE_SEO_COPY.setupLink}
          </Link>
        </SeoRow>

        <SeoRow index={++row} title={TEMPLATE_SEO_COPY.faqTitle}>
          <SeoFaq items={faq} />
        </SeoRow>

        <SeoRow index={++row} title={TEMPLATE_SEO_COPY.relatedTitle}>
          <SeoLinks
            items={related.map((template) => ({
              href: templatePath(template.slug),
              title: templateSeo(template).heading,
              detail: template.tagline,
            }))}
          />
          {guides.length ? (
            <>
              <h3 className={cn(LABEL_CLASS, "mt-6 text-muted-foreground")}>{TEMPLATE_SEO_COPY.guidesTitle}</h3>
              <SeoLinks items={guides.map((guide) => ({ href: guidePath(guide.slug), title: guide.title }))} />
            </>
          ) : null}
        </SeoRow>
      </article>
      <SiteFooter />
    </>
  );
}
