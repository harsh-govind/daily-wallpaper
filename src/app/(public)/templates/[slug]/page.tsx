import { notFound } from "next/navigation";

import { TemplateStudioLoader } from "@/components/templates/studio/template-studio-loader";
import { findTemplateDefinition } from "@/lib/templates/registry";
import type { TemplatePageProps } from "@/types/components/templates";

export default async function TemplatePage({ params }: TemplatePageProps) {
  const { slug } = await params;

  if (!findTemplateDefinition(slug)) {
    notFound();
  }

  return <TemplateStudioLoader slug={slug} />;
}
