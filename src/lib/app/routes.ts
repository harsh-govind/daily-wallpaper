import { API_ROUTES, ROUTES } from "@/constants/app/routes";
import { SHARE_IMAGE_SEGMENT } from "@/constants/share/copy";
import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import { DESKTOP_THUMBNAIL_QUERY, TEMPLATE_QUERY_KEYS, THUMBNAIL_QUERY } from "@/constants/templates/shared/api";
import { desktopLookQuery } from "@/lib/templates/desktop-look";
import { savedOptionsToParams } from "@/lib/wallpapers/options";
import type { DeviceKind } from "@/types/devices/device";
import type { GalleryDevice } from "@/types/templates/gallery";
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

/** Opens the editor on the chosen device, unless it's the one this visitor gets anyway on a phone. */
export function templateDevicePath(slug: string, { kind, defaultKind }: GalleryDevice) {
  return kind === "iphone" && defaultKind === "iphone"
    ? templatePath(slug)
    : `${templatePath(slug)}?${COMMON_FIELD_KEYS.screen}=${kind}`;
}

export function templateThumbnailPath(slug: string, kind: DeviceKind = "iphone", dateKey?: string, extra: Record<string, string> = {}) {
  return templateImagePath(
    slug,
    new URLSearchParams({
      ...THUMBNAIL_QUERY,
      ...extra,
      ...(kind === "desktop" ? { ...DESKTOP_THUMBNAIL_QUERY, ...desktopLookQuery(slug) } : {}),
      ...(dateKey ? { [TEMPLATE_QUERY_KEYS.date]: dateKey } : {}),
    }),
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
