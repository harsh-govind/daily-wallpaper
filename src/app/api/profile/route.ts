import { after } from "next/server";

import { parseProfileUpdate } from "@/lib/profile/validate";
import { cleanUpPhotos } from "@/services/photos/photos";
import { deleteUser, updateUserProfile } from "@/services/profile/profile";
import { jsonError, readJson, requireMutationUser } from "@/services/wallpapers/api";

export async function PATCH(request: Request) {
  const userId = await requireMutationUser();

  if (userId instanceof Response) {
    return userId;
  }

  const parsed = parseProfileUpdate(await readJson(request));

  if (!parsed.ok) {
    return jsonError(parsed.error, 400);
  }

  return Response.json({ profile: await updateUserProfile(userId, parsed.value) });
}

export async function DELETE() {
  const userId = await requireMutationUser();

  if (userId instanceof Response) {
    return userId;
  }

  await deleteUser(userId);
  after(() => cleanUpPhotos().catch(() => undefined));
  return new Response(null, { status: 204 });
}
