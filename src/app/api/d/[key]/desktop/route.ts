import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/app/rate-limits";
import { clientIp } from "@/lib/security/client-ip";
import { consumeRateLimit, rateLimitedResponse } from "@/services/security/rate-limit";
import { createDeviceWallpaperResponse } from "@/services/wallpapers/render";
import type { DeviceRouteContext } from "@/types/wallpapers/saved";

export const runtime = "nodejs";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest, { params }: DeviceRouteContext) {
  const { key } = await params;
  const limit = await consumeRateLimit("device", `${clientIp(request)}:${key}`, RATE_LIMITS.savedImage);

  if (!limit.allowed) {
    return rateLimitedResponse(limit);
  }

  return createDeviceWallpaperResponse(key, request, "desktop");
}
