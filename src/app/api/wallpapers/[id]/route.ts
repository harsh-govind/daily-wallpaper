import { parseSavedUpdate } from "@/lib/wallpapers/validate";
import { jsonError, notFound, readJson, requireMutationUser } from "@/services/wallpapers/api";
import { deleteSavedWallpaper, updateSavedWallpaper } from "@/services/wallpapers/saved";
import type { WallpaperRouteContext } from "@/types/wallpapers/saved";

export async function PATCH(request: Request, { params }: WallpaperRouteContext) {
  const userId = await requireMutationUser();

  if (userId instanceof Response) {
    return userId;
  }

  const parsed = parseSavedUpdate(await readJson(request));

  if (!parsed.ok) {
    return jsonError(parsed.error, 400);
  }

  const { id } = await params;
  const wallpaper = await updateSavedWallpaper(id, userId, parsed.value);

  return wallpaper ? Response.json({ wallpaper }) : notFound();
}

export async function DELETE(_request: Request, { params }: WallpaperRouteContext) {
  const userId = await requireMutationUser();

  if (userId instanceof Response) {
    return userId;
  }

  const { id } = await params;

  return (await deleteSavedWallpaper(id, userId)) ? new Response(null, { status: 204 }) : notFound();
}
