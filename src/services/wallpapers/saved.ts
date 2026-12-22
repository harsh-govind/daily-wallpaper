import type { SavedWallpaper, WallpaperFetch } from "../../../prisma/generated/client";
import { randomUUID } from "node:crypto";

import {
  ACTIVE_WALLPAPER_FIELD,
  COPY_SUFFIX,
  FETCH_LOG_SHOWN,
  MAX_SAVED_WALLPAPERS,
  SAVED_NAME_MAX_LENGTH,
  UUID_PATTERN,
} from "@/constants/wallpapers/saved";
import { prisma } from "@/lib/db/prisma";
import { savedDeviceKind } from "@/lib/wallpapers/options";
import { isSavedOptions, sanitizeOptions } from "@/lib/wallpapers/validate";
import type {
  FetchLogEntry,
  SavedWallpaperInput,
  SavedWallpaperRecord,
  SavedWallpaperSummary,
  SavedWallpaperUpdate,
} from "@/types/wallpapers/saved";

export function toSavedRecord(wallpaper: SavedWallpaper): SavedWallpaperRecord {
  return {
    id: wallpaper.id,
    publicId: wallpaper.publicId,
    version: wallpaper.updatedAt.toISOString(),
    name: wallpaper.name,
    templateSlug: wallpaper.templateSlug,
    options: isSavedOptions(wallpaper.options) ? wallpaper.options : {},
    timeZone: wallpaper.timeZone,
  };
}

function toFetchEntry(fetch: WallpaperFetch): FetchLogEntry {
  return {
    id: fetch.id,
    fetchedAt: fetch.fetchedAt.toISOString(),
    status: fetch.status,
    durationMs: fetch.durationMs,
    userAgent: fetch.userAgent,
    error: fetch.error,
  };
}

function toSummary(wallpaper: SavedWallpaper & { fetches: WallpaperFetch[] }): SavedWallpaperSummary {
  return {
    ...toSavedRecord(wallpaper),
    fetchCount: wallpaper.fetchCount,
    lastFetchedAt: wallpaper.lastFetchedAt?.toISOString() ?? null,
    lastStatus: wallpaper.lastStatus,
    lastError: wallpaper.lastError,
    createdAt: wallpaper.createdAt.toISOString(),
    updatedAt: wallpaper.updatedAt.toISOString(),
    fetches: wallpaper.fetches.map(toFetchEntry),
  };
}

export async function listSavedWallpapers(userId: string) {
  const wallpapers = await prisma.savedWallpaper.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    include: { fetches: { orderBy: { fetchedAt: "desc" }, take: FETCH_LOG_SHOWN } },
  });

  return wallpapers.map(toSummary);
}

export async function findOwnedWallpaper(id: string, userId: string) {
  const wallpaper = await prisma.savedWallpaper.findFirst({ where: { id, userId } });
  return wallpaper ? toSavedRecord(wallpaper) : null;
}

export async function findWallpaperByPublicId(publicId: string) {
  if (!UUID_PATTERN.test(publicId)) {
    return null;
  }

  const wallpaper = await prisma.savedWallpaper.findUnique({ where: { publicId } });
  return wallpaper ? { wallpaper: toSavedRecord(wallpaper), ownerId: wallpaper.userId } : null;
}

async function hasRoomForAnother(userId: string) {
  return (await prisma.savedWallpaper.count({ where: { userId } })) < MAX_SAVED_WALLPAPERS;
}

export async function createSavedWallpaper(userId: string, input: SavedWallpaperInput) {
  if (!(await hasRoomForAnother(userId))) {
    return null;
  }

  const wallpaper = await prisma.savedWallpaper.create({ data: { ...input, userId } });
  const activeField = ACTIVE_WALLPAPER_FIELD[savedDeviceKind(wallpaper.options)];
  await prisma.user.updateMany({
    where: { id: userId, [activeField]: null },
    data: { [activeField]: wallpaper.id },
  });

  return toSavedRecord(wallpaper);
}

export async function duplicateSavedWallpaper(id: string, userId: string) {
  const source = await prisma.savedWallpaper.findFirst({ where: { id, userId } });

  if (!source || !(await hasRoomForAnother(userId))) {
    return null;
  }

  const wallpaper = await prisma.savedWallpaper.create({
    data: {
      userId,
      name: `${source.name.slice(0, SAVED_NAME_MAX_LENGTH - COPY_SUFFIX.length)}${COPY_SUFFIX}`,
      templateSlug: source.templateSlug,
      options: source.options ?? {},
      timeZone: source.timeZone,
    },
  });

  return toSavedRecord(wallpaper);
}

export async function regenerateWallpaperLink(id: string, userId: string) {
  const { count } = await prisma.savedWallpaper.updateMany({
    where: { id, userId },
    data: { publicId: randomUUID(), updatedAt: new Date() },
  });

  return count > 0 ? findOwnedWallpaper(id, userId) : null;
}

export async function updateSavedWallpaper(id: string, userId: string, update: SavedWallpaperUpdate) {
  const existing = await prisma.savedWallpaper.findFirst({ where: { id, userId } });

  if (!existing) {
    return null;
  }

  const wallpaper = await prisma.savedWallpaper.update({
    where: { id },
    data: {
      ...update,
      updatedAt: new Date(),
      ...(update.options ? { options: sanitizeOptions(existing.templateSlug, update.options) } : {}),
    },
  });

  return toSavedRecord(wallpaper);
}

export async function deleteSavedWallpaper(id: string, userId: string) {
  const { count } = await prisma.savedWallpaper.deleteMany({ where: { id, userId } });
  return count > 0;
}
