import { after } from "next/server";

import { RATE_LIMITS } from "@/constants/app/rate-limits";
import { PHOTO_CONTENT_TYPE, PHOTO_LIMITS } from "@/constants/photos/photo";
import { PhotoError } from "@/lib/photos/errors";
import { readLimitedBody } from "@/lib/photos/read-body";
import { getSessionUserId } from "@/services/auth/session";
import { photoErrorResponse } from "@/services/photos/image";
import { cleanUpPhotos, createPhoto, listPhotos } from "@/services/photos/photos";
import { consumeRateLimit, rateLimitedResponse } from "@/services/security/rate-limit";
import { requireMutationUser, unauthorized } from "@/services/wallpapers/api";

export const runtime = "nodejs";

export const dynamic = "force-dynamic";

export async function GET() {
  const userId = await getSessionUserId();

  return userId
    ? Response.json({ photos: await listPhotos(userId) }, { headers: { "Cache-Control": "private, no-store" } })
    : unauthorized();
}

export async function POST(request: Request) {
  const userId = await requireMutationUser();

  if (userId instanceof Response) {
    return userId;
  }

  const limit = await consumeRateLimit("photo-upload", userId, RATE_LIMITS.photoUpload);

  if (!limit.allowed) {
    return rateLimitedResponse(limit);
  }

  try {
    if (request.headers.get("content-type") !== PHOTO_CONTENT_TYPE) {
      throw new PhotoError("invalid", 415);
    }

    const photo = await createPhoto(userId, await readLimitedBody(request, PHOTO_LIMITS.uploadBytes));
    return Response.json({ photo }, { status: 201 });
  } catch (error) {
    return photoErrorResponse(error);
  } finally {
    after(() => cleanUpPhotos().catch(() => undefined));
  }
}
