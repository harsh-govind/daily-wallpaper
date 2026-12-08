import { SAVED_ERRORS } from "@/constants/wallpapers/saved";
import { jsonError, requireMutationUser } from "@/services/wallpapers/api";
import { duplicateSavedWallpaper } from "@/services/wallpapers/saved";
import type { WallpaperRouteContext } from "@/types/wallpapers/saved";

export async function POST(_request: Request, { params }: WallpaperRouteContext) {
  const userId = await requireMutationUser();

  if (userId instanceof Response) {
    return userId;
  }

  const { id } = await params;
  const wallpaper = await duplicateSavedWallpaper(id, userId);

  return wallpaper ? Response.json({ wallpaper }, { status: 201 }) : jsonError(SAVED_ERRORS.tooMany, 409);
}
