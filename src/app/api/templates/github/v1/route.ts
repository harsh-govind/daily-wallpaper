import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

import {
  DEFAULT_GITHUB_WALLPAPER_MODEL,
  GITHUB_USERNAME_PATTERN,
  GITHUB_USERNAME_QUERY_PARAMS,
  GITHUB_WALLPAPER_CACHE_CONTROL,
  IPHONE_MODELS,
  createIphoneSpec,
} from "@/constants/templates/github";
import { createGithubWallpaper } from "@/services/templates/github/v1";
import type { DeviceSpec } from "@/types/templates/github";
import { parsePositiveInteger } from "@/utils/numbers";
import { readSearchParam } from "@/utils/search-params";

export const runtime = "nodejs";
export const revalidate = 3600;

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const username = readSearchParam(searchParams, GITHUB_USERNAME_QUERY_PARAMS);
  const device = resolveDevice(searchParams);

  if (!username) {
    return jsonError("Missing required query param: username.", 400);
  }

  if (!GITHUB_USERNAME_PATTERN.test(username)) {
    return jsonError("Invalid GitHub username.", 400);
  }

  if (!device) {
    return jsonError(
      `Unsupported iPhone model. Supported examples: ${Object.keys(IPHONE_MODELS)
        .slice(0, 12)
        .join(", ")}. You can also pass width and height.`,
      400,
    );
  }

  const wallpaper = await createGithubWallpaper({ username, device });

  if (!wallpaper) {
    return jsonError("Could not load GitHub contributions for this username.", 404);
  }

  return new ImageResponse(wallpaper.element, {
    height: wallpaper.height,
    headers: {
      "Cache-Control": GITHUB_WALLPAPER_CACHE_CONTROL,
      "Content-Disposition": `inline; filename="${wallpaper.fileName}"`,
    },
    width: wallpaper.width,
  });
}

function resolveDevice(searchParams: URLSearchParams): DeviceSpec | null {
  const width = parsePositiveInteger(searchParams.get("width"));
  const height = parsePositiveInteger(searchParams.get("height"));

  if (width && height) {
    return createIphoneSpec(`${width}x${height}`, width, height);
  }

  const model = normalizeModelName(
    searchParams.get("model") ?? DEFAULT_GITHUB_WALLPAPER_MODEL,
  );

  return IPHONE_MODELS[model] ?? null;
}

function normalizeModelName(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}
