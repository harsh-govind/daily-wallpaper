import { SAVE_MESSAGES } from "@/constants/wallpapers/saved";
import { wallpaperActionPath, wallpaperApiPath } from "@/lib/app/routes";
import type {
  SavedWallpaperInput,
  SavedWallpaperRecord,
  SavedWallpaperResponse,
  SavedWallpaperUpdate,
} from "@/types/wallpapers/saved";

async function send(url: string, method: string, body: object): Promise<SavedWallpaperRecord> {
  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const payload: SavedWallpaperResponse | null = await response.json().catch(() => null);

  if (!response.ok || !payload?.wallpaper) {
    throw new Error(payload?.error ?? SAVE_MESSAGES.failed);
  }

  return payload.wallpaper;
}

export function createWallpaper(input: SavedWallpaperInput) {
  return send(wallpaperApiPath(), "POST", input);
}

export function updateWallpaper(id: string, update: SavedWallpaperUpdate) {
  return send(wallpaperApiPath(id), "PATCH", update);
}

export async function deleteWallpaper(id: string) {
  const response = await fetch(wallpaperApiPath(id), { method: "DELETE" });

  if (!response.ok) {
    throw new Error(SAVE_MESSAGES.deleteFailed);
  }
}

export function duplicateWallpaper(id: string) {
  return send(wallpaperActionPath(id, "duplicate"), "POST", {});
}

export function activateWallpaper(id: string) {
  return send(wallpaperActionPath(id, "active"), "PUT", {});
}

export function regenerateWallpaperLink(id: string) {
  return send(wallpaperActionPath(id, "link"), "POST", {});
}
