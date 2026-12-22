import type { Metadata } from "next";
import { headers } from "next/headers";

import { JsonLd } from "@/components/seo/json-ld";
import { TemplateGallery } from "@/components/templates/gallery/template-gallery";
import { ROUTES } from "@/constants/app/routes";
import { PAGE_TITLES, TEMPLATES_DESCRIPTION } from "@/constants/app/site";
import { GALLERY_PARAMS } from "@/constants/templates/gallery";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import { templatePath } from "@/lib/app/routes";
import { detectEnvironment, deviceKindForVisitor } from "@/lib/landing/environment";
import { itemListJsonLd } from "@/lib/seo/structured-data";
import { parseDeviceKind, parseGalleryCategory } from "@/lib/templates/gallery";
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
  const [params, requestHeaders] = await Promise.all([searchParams, headers()]);
  const defaultKind = deviceKindForVisitor(detectEnvironment(requestHeaders.get("user-agent")));

  return (
    <>
      <JsonLd
        data={itemListJsonLd(TEMPLATE_DEFINITIONS.map((template) => ({ name: template.name, path: templatePath(template.slug) })))}
      />
      <TemplateGallery
        initialQuery={firstValue(params[GALLERY_PARAMS.query]) ?? ""}
        initialCategory={parseGalleryCategory(firstValue(params[GALLERY_PARAMS.category]))}
        initialKind={parseDeviceKind(firstValue(params[COMMON_FIELD_KEYS.screen]), defaultKind)}
        defaultKind={defaultKind}
      />
    </>
  );
}
