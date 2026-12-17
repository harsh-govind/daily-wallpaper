import { requireMutationUser } from "@/services/wallpapers/api";
import { regenerateDeviceKey } from "@/services/shortcuts/device";

export async function POST() {
  const userId = await requireMutationUser();

  if (userId instanceof Response) {
    return userId;
  }

  return Response.json({ deviceKey: await regenerateDeviceKey(userId) });
}
