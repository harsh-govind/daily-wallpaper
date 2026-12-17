import { randomUUID } from "node:crypto";

import { UUID_PATTERN } from "@/constants/wallpapers/saved";
import { prisma } from "@/lib/db/prisma";
import { toSavedRecord } from "@/services/wallpapers/saved";
import type { DeviceLink } from "@/types/shortcuts/setup";

export async function findDeviceLink(userId: string): Promise<DeviceLink | null> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { deviceKey: true, activeWallpaperId: true },
  });

  return user ? { key: user.deviceKey, activeWallpaperId: user.activeWallpaperId } : null;
}

export async function deviceKeyExists(key: string) {
  if (!UUID_PATTERN.test(key)) {
    return false;
  }

  return (await prisma.user.count({ where: { deviceKey: key } })) > 0;
}

export async function findDeviceWallpaper(key: string) {
  if (!UUID_PATTERN.test(key)) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { deviceKey: key },
    select: { id: true, activeWallpaper: true },
  });

  if (!user) {
    return null;
  }

  const wallpaper =
    user.activeWallpaper ??
    (await prisma.savedWallpaper.findFirst({ where: { userId: user.id }, orderBy: { updatedAt: "desc" } }));

  return wallpaper ? toSavedRecord(wallpaper) : null;
}

export async function setActiveWallpaper(id: string, userId: string) {
  const wallpaper = await prisma.savedWallpaper.findFirst({ where: { id, userId } });

  if (!wallpaper) {
    return null;
  }

  await prisma.user.update({ where: { id: userId }, data: { activeWallpaperId: id } });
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
