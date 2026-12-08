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

  return Response.json({ wallpaper: await createSavedWallpaper(userId, parsed.value) }, { status: 201 });
}
