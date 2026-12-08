import { SAVED_ERRORS } from "@/constants/wallpapers/saved";
import { parseSavedInput } from "@/lib/wallpapers/validate";
import { jsonError, readJson, requireMutationUser } from "@/services/wallpapers/api";
import { createSavedWallpaper } from "@/services/wallpapers/saved";

export async function POST(request: Request) {
  const userId = await requireMutationUser();

  if (userId instanceof Response) {
    return userId;
  }

  const parsed = parseSavedInput(await readJson(request));

  if (!parsed.ok) {
    return jsonError(parsed.error, 400);
  }

  const wallpaper = await createSavedWallpaper(userId, parsed.value);

  return wallpaper ? Response.json({ wallpaper }, { status: 201 }) : jsonError(SAVED_ERRORS.tooMany, 409);
}
