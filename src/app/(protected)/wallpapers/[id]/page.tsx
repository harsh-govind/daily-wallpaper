import { notFound, redirect } from "next/navigation";

import { TemplateStudioLoader } from "@/components/templates/studio/template-studio-loader";
import { AUTH_REDIRECTS } from "@/constants/app/routes";
import { findTemplateDefinition } from "@/lib/templates/registry";
import { getSessionUserId } from "@/services/auth/session";
import { findOwnedWallpaper } from "@/services/wallpapers/saved";
import type { WallpaperPageProps } from "@/types/components/wallpapers";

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

  return <TemplateStudioLoader key={wallpaper.id} slug={wallpaper.templateSlug} saved={wallpaper} />;
}
