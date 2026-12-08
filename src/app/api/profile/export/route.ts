import { EXPORT_FILE_NAME } from "@/constants/profile/profile";
import { getSessionUserId } from "@/services/auth/session";
import { exportUserData } from "@/services/profile/profile";
import { notFound, unauthorized } from "@/services/wallpapers/api";

export async function GET() {
  const userId = await getSessionUserId();

  if (!userId) {
    return unauthorized();
  }

  const data = await exportUserData(userId);

  if (!data) {
    return notFound();
  }

  return new Response(JSON.stringify({ exportedAt: new Date().toISOString(), ...data }, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="${EXPORT_FILE_NAME}"`,
      "Cache-Control": "no-store",
    },
  });
}
