import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TemplateSeoSection } from "@/components/seo/template-seo-section";
import { TemplateStudioLoader } from "@/components/templates/studio/template-studio-loader";
import { templateMetadata } from "@/lib/seo/templates";
import { findTemplateDefinition } from "@/lib/templates/registry";
import { getSessionUserId } from "@/services/auth/session";
import { shortcutSetupConfig } from "@/lib/shortcuts/config";
import { getUserPreferences } from "@/services/profile/profile";
import { findDeviceLink } from "@/services/shortcuts/device";
import type { TemplatePageProps } from "@/types/components/templates";

export async function generateMetadata({ params }: TemplatePageProps): Promise<Metadata> {
  const definition = findTemplateDefinition((await params).slug);

  return definition ? templateMetadata(definition) : {};
}

export default async function TemplatePage({ params }: TemplatePageProps) {
  const { slug } = await params;
  const definition = findTemplateDefinition(slug);

  if (!definition) {
    notFound();
  }

  const userId = await getSessionUserId();
  const [preferences, device] = userId
    ? await Promise.all([getUserPreferences(userId), findDeviceLink(userId)])
    : [null, null];

  return (
    <>
      <TemplateStudioLoader slug={slug} preferences={preferences} setup={await shortcutSetupConfig(device)} />
      <TemplateSeoSection definition={definition} />
    </>
  );
}
