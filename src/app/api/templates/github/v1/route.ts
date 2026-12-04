import type { NextRequest } from "next/server";

import { createGithubWallpaperResponse } from "@/services/templates/github/v1/handler";

export const runtime = "nodejs";

export function GET(request: NextRequest) {
  return createGithubWallpaperResponse(request.nextUrl.searchParams);
}
