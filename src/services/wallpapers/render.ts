import { after } from "next/server";

import { SERVER_TIMING, TEMPLATE_QUERY_KEYS } from "@/constants/templates/shared/api";
import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import { DEVICE_ERRORS, SAVED_ERRORS, SAVED_IMAGE_CACHE_CONTROL } from "@/constants/wallpapers/saved";
import { formatServerTiming } from "@/lib/app/server-timing";
import { savedOptionsToParams } from "@/lib/wallpapers/options";
import { todayInTimeZone } from "@/lib/utils/date";
import { describeClient } from "@/lib/wallpapers/format";
import { findDeviceWallpaper } from "@/services/shortcuts/device";
import { createTemplateResponse } from "@/services/templates/handler";
import { cacheRender, readCachedRender } from "@/services/wallpapers/render-cache";
import { recordFetch } from "@/services/wallpapers/fetch-log";
import { findWallpaperByPublicId } from "@/services/wallpapers/saved";
import type { DeviceKind } from "@/types/devices/device";
import type { TemplateApiError } from "@/types/templates/studio";
import type { OwnedWallpaper } from "@/types/wallpapers/saved";

async function readError(response: Response) {
  if (response.ok) {
    return null;
  }

  const body: TemplateApiError | null = await response.clone().json().catch(() => null);
  return body?.error ?? response.statusText;
}

async function renderSavedWallpaper({ wallpaper, ownerId }: OwnedWallpaper, request: Request, startedAt: number) {
  const params = savedOptionsToParams(wallpaper.options, wallpaper.timeZone);
  const download = new URL(request.url).searchParams.get(TEMPLATE_QUERY_KEYS.download);

  if (download) {
    params.set(TEMPLATE_QUERY_KEYS.download, download);
  }

  const usesPhoto = wallpaper.options[COMMON_FIELD_KEYS.backdrop] === "photo";
  const cacheKey = [wallpaper.id, wallpaper.version, todayInTimeZone(wallpaper.timeZone), download ?? ""].join(":");
  const render = () =>
    createTemplateResponse(wallpaper.templateSlug, params, { photoOwnerId: ownerId }).catch((error: unknown) =>
      Response.json({ error: error instanceof Error ? error.message : String(error) }, { status: 500 }),
    );
  const response = usesPhoto ? await render() : (readCachedRender(cacheKey) ?? (await cacheRender(cacheKey, await render())));
  const error = await readError(response);
  const durationMs = Date.now() - startedAt;
  const userAgent = describeClient(request.headers.get("user-agent"));

  after(() =>
    recordFetch({ wallpaperId: wallpaper.id, status: response.status, durationMs, userAgent, error }).catch(
      () => undefined,
    ),
  );

  const headers = new Headers(response.headers);
  headers.set("Cache-Control", SAVED_IMAGE_CACHE_CONTROL);
  headers.set(SERVER_TIMING.header, formatServerTiming(durationMs));

  return new Response(response.body, { status: response.status, headers });
}

export async function createSavedWallpaperResponse(publicId: string, request: Request) {
  const startedAt = Date.now();
  const owned = await findWallpaperByPublicId(publicId);

  if (!owned) {
    return Response.json({ error: SAVED_ERRORS.notFound }, { status: 404 });
  }

  return renderSavedWallpaper(owned, request, startedAt);
}

export async function createDeviceWallpaperResponse(key: string, request: Request, kind: DeviceKind = "iphone") {
  const startedAt = Date.now();
  const owned = await findDeviceWallpaper(key, kind);

  if (!owned) {
    return Response.json({ error: DEVICE_ERRORS.notFound }, { status: 404 });
  }

  return renderSavedWallpaper(owned, request, startedAt);
}
