import { notFound, requireMutationUser } from "@/services/wallpapers/api";
import { regenerateWallpaperLink } from "@/services/wallpapers/saved";
import type { WallpaperRouteContext } from "@/types/wallpapers/saved";

export async function POST(_request: Request, { params }: WallpaperRouteContext) {
  const userId = await requireMutationUser();

  if (userId instanceof Response) {
    return userId;
  }

  const { id } = await params;
  const wallpaper = await regenerateWallpaperLink(id, userId);

  return wallpaper ? Response.json({ wallpaper }) : notFound();
}
