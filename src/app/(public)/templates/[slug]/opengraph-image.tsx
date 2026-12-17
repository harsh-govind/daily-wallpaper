import { notFound } from "next/navigation";

import { renderOgCard } from "@/components/brand/og-card";
import { APP_TAGLINE, OG_IMAGE_SIZE } from "@/constants/app/site";
import { templateSeo } from "@/lib/seo/templates";
import { findTemplateDefinition } from "@/lib/templates/registry";
import type { TemplatePageProps } from "@/types/components/templates";

export const size = OG_IMAGE_SIZE;

export const contentType = "image/png";

export const alt = APP_TAGLINE;

export default async function TemplateOpenGraphImage({ params }: TemplatePageProps) {
  const definition = findTemplateDefinition((await params).slug);
  if (!definition) notFound();

  return renderOgCard({
    title: templateSeo(definition).heading,
    subtitle: `${definition.tagline}. Free, updates daily.`,
  });
}
