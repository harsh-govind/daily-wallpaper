import { IPHONE_MODELS } from "@/constants/devices/iphone";
import type { IphoneModel } from "@/types/devices/iphone";

const MODELS_BY_ID = new Map(IPHONE_MODELS.map((device) => [device.id, device]));

export function normalizeModelId(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function findIphoneModel(value: string | null | undefined): IphoneModel | null {
  if (!value) {
    return null;
  }

  return MODELS_BY_ID.get(normalizeModelId(value)) ?? null;
}

export function groupModelsByYear(models: IphoneModel[] = IPHONE_MODELS) {
  return models.reduce<Map<number, IphoneModel[]>>((groups, device) => {
    groups.set(device.year, [...(groups.get(device.year) ?? []), device]);
    return groups;
  }, new Map());
}

export function detectIphoneModel(): IphoneModel | null {
  if (!/iPhone/.test(navigator.userAgent)) {
    return null;
  }

  const short = Math.min(screen.width, screen.height);
  const long = Math.max(screen.width, screen.height);
  const pixelRatio = Math.round(window.devicePixelRatio);

  return (
    IPHONE_MODELS.find(
      (device) =>
        device.ptWidth === short &&
        device.ptHeight === long &&
        Math.round(device.pxWidth / device.ptWidth) === pixelRatio,
    ) ?? null
  );
}
