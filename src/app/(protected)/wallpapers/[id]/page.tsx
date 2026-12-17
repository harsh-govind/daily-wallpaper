import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { TemplateStudioLoader } from "@/components/templates/studio/template-studio-loader";
import { AUTH_REDIRECTS } from "@/constants/app/routes";
import { PAGE_TITLES } from "@/constants/app/site";
import { findTemplateDefinition } from "@/lib/templates/registry";
import { shortcutSetupConfig } from "@/lib/shortcuts/config";
import { getSessionUserId } from "@/services/auth/session";
import { findDeviceLink } from "@/services/shortcuts/device";
import { findOwnedWallpaper } from "@/services/wallpapers/saved";
import type { WallpaperPageProps } from "@/types/components/wallpapers";

export const metadata: Metadata = { title: PAGE_TITLES.editWallpaper };

export default async function WallpaperPage({ params }: WallpaperPageProps) {
  const userId = await getSessionUserId();

  if (!userId) {
    redirect(AUTH_REDIRECTS.unauthenticated);
  }

  const { id } = await params;
  const wallpaper = await findOwnedWallpaper(id, userId);

  if (!wallpaper || !findTemplateDefinition(wallpaper.templateSlug)) {
    notFound();
  }

  return <TemplateStudioLoader key={wallpaper.id} slug={wallpaper.templateSlug} saved={wallpaper} setup={await shortcutSetupConfig(await findDeviceLink(userId))} />;
}
