import { notFound, requireMutationUser } from "@/services/wallpapers/api";
import { setActiveWallpaper } from "@/services/shortcuts/device";
import type { WallpaperRouteContext } from "@/types/wallpapers/saved";

export async function PUT(_request: Request, { params }: WallpaperRouteContext) {
  const userId = await requireMutationUser();

  if (userId instanceof Response) {
    return userId;
  }

  const { id } = await params;
  const wallpaper = await setActiveWallpaper(id, userId);

  return wallpaper ? Response.json({ wallpaper }) : notFound();
}
