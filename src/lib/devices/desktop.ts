import { DESKTOP_THUMBNAIL_WIDTH } from "@/constants/wallpaper/desktop";
import { DESKTOP_MODELS } from "@/constants/devices/desktop";
import { normalizeModelId } from "@/lib/devices/iphone";
import type { DesktopGroup, DesktopModel } from "@/types/devices/desktop";

const DESKTOPS_BY_ID = new Map(DESKTOP_MODELS.map((device) => [device.id, device]));

export function findDesktopModel(value: string | null | undefined): DesktopModel | null {
  if (!value) {
    return null;
  }

  return DESKTOPS_BY_ID.get(normalizeModelId(value)) ?? null;
}

export function groupDesktopModels(models: DesktopModel[] = DESKTOP_MODELS) {
  return models.reduce<Map<DesktopGroup, DesktopModel[]>>((groups, device) => {
    groups.set(device.group, [...(groups.get(device.group) ?? []), device]);
    return groups;
  }, new Map());
}

export function closestDesktopModel(pxWidth: number, pxHeight: number, models: DesktopModel[] = DESKTOP_MODELS) {
  const exact = models.find((device) => device.pxWidth === pxWidth && device.pxHeight === pxHeight);

  if (exact) {
    return exact;
  }

  const aspect = pxWidth / pxHeight;
  const distance = (device: DesktopModel) =>
    Math.abs(Math.log(device.pxWidth / device.pxHeight / aspect)) * 4 + Math.abs(Math.log(device.pxWidth / pxWidth));

  return models.reduce((best, device) => (distance(device) < distance(best) ? device : best));
}

export function detectDesktopModel(): DesktopModel | null {
  if (/iPhone|iPad|Android/.test(navigator.userAgent) || navigator.maxTouchPoints > 1) {
    return null;
  }

  const ratio = window.devicePixelRatio || 1;
  return closestDesktopModel(Math.round(screen.width * ratio), Math.round(screen.height * ratio));
}

export function desktopThumbnail(device: DesktopModel): DesktopModel {
  const factor = DESKTOP_THUMBNAIL_WIDTH / device.pxWidth;

  return {
    ...device,
    pxWidth: DESKTOP_THUMBNAIL_WIDTH,
    pxHeight: Math.round(device.pxHeight * factor),
  };
}
