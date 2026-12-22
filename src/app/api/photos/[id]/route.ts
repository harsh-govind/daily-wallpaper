import { after } from "next/server";

import { RATE_LIMITS } from "@/constants/app/rate-limits";
import { PHOTO_CONTENT_TYPE, PHOTO_ERRORS } from "@/constants/photos/photo";
import { getSessionUserId } from "@/services/auth/session";
import { photoErrorResponse } from "@/services/photos/image";
import { cleanUpPhotos, deletePhoto, readPhoto } from "@/services/photos/photos";
import { consumeRateLimit, rateLimitedResponse } from "@/services/security/rate-limit";
import { jsonError, requireMutationUser, unauthorized } from "@/services/wallpapers/api";
import type { PhotoRouteContext } from "@/types/photos/photo";

export const runtime = "nodejs";

export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: PhotoRouteContext) {
  const userId = await getSessionUserId();

  if (!userId) {
    return unauthorized();
  }

  const limit = await consumeRateLimit("photo-read", userId, RATE_LIMITS.photoRead);

  if (!limit.allowed) {
    return rateLimitedResponse(limit);
  }

  const { id } = await params;
  const full = new URL(request.url).searchParams.get("size") === "full";

  try {
    const photo = await readPhoto(id, userId, full ? "full" : "preview");

    return photo
      ? new Response(new Uint8Array(photo), {
          headers: {
            "Content-Type": PHOTO_CONTENT_TYPE,
            "Cache-Control": "private, no-store",
            "Cross-Origin-Resource-Policy": "same-origin",
          },
        })
      : jsonError(PHOTO_ERRORS.notFound, 404);
  } catch (error) {
    return photoErrorResponse(error);
  }
}

export async function DELETE(_request: Request, { params }: PhotoRouteContext) {
  const userId = await requireMutationUser();

  if (userId instanceof Response) {
    return userId;
  }

  const { id } = await params;
  const deleted = await deletePhoto(id, userId);
  after(() => cleanUpPhotos().catch(() => undefined));

  return deleted ? new Response(null, { status: 204 }) : jsonError(PHOTO_ERRORS.notFound, 404);
}
