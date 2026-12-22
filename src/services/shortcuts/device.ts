import { randomUUID } from "node:crypto";

import { ACTIVE_WALLPAPER_FIELD, DEVICE_FALLBACK_SCAN, UUID_PATTERN } from "@/constants/wallpapers/saved";
import { prisma } from "@/lib/db/prisma";
import { savedDeviceKind } from "@/lib/wallpapers/options";
import { toSavedRecord } from "@/services/wallpapers/saved";
import type { DeviceKind } from "@/types/devices/device";
import type { DeviceLink } from "@/types/shortcuts/setup";

export async function findDeviceLink(userId: string): Promise<DeviceLink | null> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { deviceKey: true, activeWallpaperId: true, activeDesktopWallpaperId: true },
  });

  return user
    ? {
        key: user.deviceKey,
        activeWallpaperId: user.activeWallpaperId,
        activeDesktopWallpaperId: user.activeDesktopWallpaperId,
      }
    : null;
}

export async function deviceKeyExists(key: string) {
  if (!UUID_PATTERN.test(key)) {
    return false;
  }

  return (await prisma.user.count({ where: { deviceKey: key } })) > 0;
}

export async function findDeviceWallpaper(key: string, kind: DeviceKind = "iphone") {
  if (!UUID_PATTERN.test(key)) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { deviceKey: key },
    select: { id: true, activeWallpaper: true, activeDesktopWallpaper: true },
  });

  if (!user) {
    return null;
  }

  const active = kind === "desktop" ? user.activeDesktopWallpaper : user.activeWallpaper;

  if (active) {
    return { wallpaper: toSavedRecord(active), ownerId: user.id };
  }

  const recent = await prisma.savedWallpaper.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
    take: DEVICE_FALLBACK_SCAN,
  });
  const fallback = recent.find((wallpaper) => savedDeviceKind(wallpaper.options) === kind);

  return fallback ? { wallpaper: toSavedRecord(fallback), ownerId: user.id } : null;
}

export async function setActiveWallpaper(id: string, userId: string) {
  const wallpaper = await prisma.savedWallpaper.findFirst({ where: { id, userId } });

  if (!wallpaper) {
    return null;
  }

  await prisma.user.update({
    where: { id: userId },
    data: { [ACTIVE_WALLPAPER_FIELD[savedDeviceKind(wallpaper.options)]]: id },
  });
  return toSavedRecord(wallpaper);
}

export async function regenerateDeviceKey(userId: string) {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { deviceKey: randomUUID() },
    select: { deviceKey: true },
  });

  return user.deviceKey;
}
