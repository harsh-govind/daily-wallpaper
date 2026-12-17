import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { TemplateGallery } from "@/components/templates/gallery/template-gallery";
import { ROUTES } from "@/constants/app/routes";
import { PAGE_TITLES, TEMPLATES_DESCRIPTION } from "@/constants/app/site";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { templatePath } from "@/lib/app/routes";
import { itemListJsonLd } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: PAGE_TITLES.templates,
  description: TEMPLATES_DESCRIPTION,
  alternates: { canonical: ROUTES.templates },
};

export default function TemplatesPage() {
  return (
    <>
      <JsonLd
        data={itemListJsonLd(TEMPLATE_DEFINITIONS.map((template) => ({ name: template.name, path: templatePath(template.slug) })))}
      />
      <TemplateGallery />
    </>
  );
}
