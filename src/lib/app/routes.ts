import { API_ROUTES, ROUTES } from "@/constants/app/routes";
import { SHARE_IMAGE_SEGMENT } from "@/constants/share/copy";
import { TEMPLATE_QUERY_KEYS, THUMBNAIL_QUERY } from "@/constants/templates/shared/api";
import { savedOptionsToParams } from "@/lib/wallpapers/options";
import type { SavedWallpaperRecord, WallpaperAction } from "@/types/wallpapers/saved";

export function templatePath(slug: string) {
  return `${ROUTES.templates}/${slug}`;
}

export function guidePath(slug: string) {
  return `${ROUTES.guide}/${slug}`;
}

export function templateImagePath(slug: string, params?: URLSearchParams) {
  const path = `${API_ROUTES.templatesBase}/${slug}/${API_ROUTES.templateVersion}`;
  return params && params.size ? `${path}?${params}` : path;
}

export function dailyThumbnailPath(slug: string, todayKey: string) {
  return templateImagePath(
    slug,
    new URLSearchParams({ ...THUMBNAIL_QUERY, [TEMPLATE_QUERY_KEYS.date]: todayKey }),
  );
}

export function sampleImagePath(slug: string, dateKey: string, extra: Record<string, string> = {}) {
  return templateImagePath(
    slug,
    new URLSearchParams({
      ...extra,
      [TEMPLATE_QUERY_KEYS.sample]: "1",
      [TEMPLATE_QUERY_KEYS.date]: dateKey,
    }),
  );
}

export function sharePath(token: string) {
  return `${ROUTES.share}/${token}`;
}

export function shareImagePath(token: string) {
  return `${sharePath(token)}/${SHARE_IMAGE_SEGMENT}`;
}

export function wallpaperPath(id: string) {
  return `${ROUTES.wallpapers}/${id}`;
}

export function wallpaperApiPath(id?: string) {
  return id ? `${API_ROUTES.wallpapers}/${id}` : API_ROUTES.wallpapers;
}

export function savedThumbnailPath({ templateSlug, options, timeZone }: Pick<SavedWallpaperRecord, "templateSlug" | "options" | "timeZone">) {
  const params = savedOptionsToParams(options, timeZone);
  params.set(TEMPLATE_QUERY_KEYS.size, "thumb");
  return templateImagePath(templateSlug, params);
}

export function savedImagePath(id: string) {
  return `${API_ROUTES.savedImage}/${id}`;
}

export function deviceImagePath(key: string) {
  return `${API_ROUTES.deviceImage}/${key}`;
}

export function desktopImagePath(key: string) {
  return `${deviceImagePath(key)}/${API_ROUTES.desktopSegment}`;
}

export function desktopInstallPath(key: string, platform: string) {
  return `${desktopImagePath(key)}/${API_ROUTES.desktopInstallSegment}/${platform}`;
}

export function iphoneLinkPath(key: string) {
  return `${ROUTES.iphoneLink}/${key}`;
}

export function wallpaperActionPath(id: string, action: WallpaperAction) {
  return `${wallpaperApiPath(id)}/${action}`;
}
