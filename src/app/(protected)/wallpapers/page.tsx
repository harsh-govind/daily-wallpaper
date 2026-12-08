import { redirect } from "next/navigation";

import { WallpaperLibrary } from "@/components/wallpapers/library/wallpaper-library";
import { AUTH_REDIRECTS } from "@/constants/app/routes";
import { getSessionUserId } from "@/services/auth/session";
import { listSavedWallpapers } from "@/services/wallpapers/saved";

export const dynamic = "force-dynamic";

export default async function WallpapersPage() {
  const userId = await getSessionUserId();

  if (!userId) {
    redirect(AUTH_REDIRECTS.unauthenticated);
  }

  return <WallpaperLibrary wallpapers={await listSavedWallpapers(userId)} />;
}
