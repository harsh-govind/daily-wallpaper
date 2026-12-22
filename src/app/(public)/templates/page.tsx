import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { TemplateGallery } from "@/components/templates/gallery/template-gallery";
import { ROUTES } from "@/constants/app/routes";
import { PAGE_TITLES, TEMPLATES_DESCRIPTION } from "@/constants/app/site";
import { GALLERY_PARAMS } from "@/constants/templates/gallery";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { templatePath } from "@/lib/app/routes";
import { itemListJsonLd } from "@/lib/seo/structured-data";
import { parseGalleryCategory } from "@/lib/templates/gallery";
import type { TemplatesPageProps } from "@/types/components/templates";

export const metadata: Metadata = {
  title: PAGE_TITLES.templates,
  description: TEMPLATES_DESCRIPTION,
  alternates: { canonical: ROUTES.templates },
};

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function TemplatesPage({ searchParams }: TemplatesPageProps) {
  const params = await searchParams;

  return (
    <>
      <JsonLd
        data={itemListJsonLd(TEMPLATE_DEFINITIONS.map((template) => ({ name: template.name, path: templatePath(template.slug) })))}
      />
      <TemplateGallery
        initialQuery={firstValue(params[GALLERY_PARAMS.query]) ?? ""}
        initialCategory={parseGalleryCategory(firstValue(params[GALLERY_PARAMS.category]))}
      />
    </>
  );
}
