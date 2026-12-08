import type { NextRequest } from "next/server";

import { createSavedWallpaperResponse } from "@/services/wallpapers/render";
import type { WallpaperRouteContext } from "@/types/wallpapers/saved";

export const runtime = "nodejs";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest, { params }: WallpaperRouteContext) {
  const { id } = await params;
  return createSavedWallpaperResponse(id, request);
}
