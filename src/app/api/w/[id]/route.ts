import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/app/rate-limits";
import { clientIp } from "@/lib/security/client-ip";
import { consumeRateLimit, rateLimitedResponse } from "@/services/security/rate-limit";
import { createSavedWallpaperResponse } from "@/services/wallpapers/render";
import type { WallpaperRouteContext } from "@/types/wallpapers/saved";

export const runtime = "nodejs";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest, { params }: WallpaperRouteContext) {
  const { id } = await params;
  const limit = await consumeRateLimit("saved", `${clientIp(request)}:${id}`, RATE_LIMITS.savedImage);

  if (!limit.allowed) {
    return rateLimitedResponse(limit);
  }

  return createSavedWallpaperResponse(id, request);
}
