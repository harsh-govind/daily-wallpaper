import type { SavedWallpaper, WallpaperFetch } from "../../../prisma/generated/client";
import { FETCH_LOG_SHOWN } from "@/constants/wallpapers/saved";
import { prisma } from "@/lib/db/prisma";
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

export async function findWallpaperById(id: string) {
  const wallpaper = await prisma.savedWallpaper.findUnique({ where: { id } });
  return wallpaper ? toSavedRecord(wallpaper) : null;
}

export async function createSavedWallpaper(userId: string, input: SavedWallpaperInput) {
  const wallpaper = await prisma.savedWallpaper.create({ data: { ...input, userId } });
  return toSavedRecord(wallpaper);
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
