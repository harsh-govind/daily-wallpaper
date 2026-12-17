import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { WallpaperLibrary } from "@/components/wallpapers/library/wallpaper-library";
import { AUTH_REDIRECTS } from "@/constants/app/routes";
import { PAGE_TITLES } from "@/constants/app/site";
import { getSessionUserId } from "@/services/auth/session";
import { shortcutSetupConfig } from "@/lib/shortcuts/config";
import { findDeviceLink } from "@/services/shortcuts/device";
import { listSavedWallpapers } from "@/services/wallpapers/saved";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: PAGE_TITLES.wallpapers };

export default async function WallpapersPage() {
  const userId = await getSessionUserId();

  if (!userId) {
    redirect(AUTH_REDIRECTS.unauthenticated);
  }

  const [wallpapers, device] = await Promise.all([listSavedWallpapers(userId), findDeviceLink(userId)]);

  return <WallpaperLibrary wallpapers={wallpapers} setup={await shortcutSetupConfig(device)} />;
}
