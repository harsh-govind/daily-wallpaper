export type SavedOptions = Record<string, string>;

export type SavedWallpaperInput = {
  name: string;
  templateSlug: string;
  options: SavedOptions;
  timeZone: string;
};

export type SavedWallpaperUpdate = Partial<Pick<SavedWallpaperInput, "name" | "options" | "timeZone">>;

export type FetchLogEntry = {
  id: string;
  fetchedAt: string;
  status: number;
  durationMs: number;
  userAgent: string | null;
  error: string | null;
};

export type SavedWallpaperRecord = {
  id: string;
  publicId: string;
  version: string;
  name: string;
  templateSlug: string;
  options: SavedOptions;
  timeZone: string;
};

export type OwnedWallpaper = {
  wallpaper: SavedWallpaperRecord;
  ownerId: string;
};

export type SavedWallpaperSummary = SavedWallpaperRecord & {
  fetchCount: number;
  lastFetchedAt: string | null;
  lastStatus: number | null;
  lastError: string | null;
  createdAt: string;
  updatedAt: string;
  fetches: FetchLogEntry[];
};

export type FetchLogInput = {
  wallpaperId: string;
  status: number;
  durationMs: number;
  userAgent: string | null;
  error: string | null;
};

export type SaveStatus = "idle" | "saving" | "error";

export type SavedWallpaperResponse = {
  wallpaper?: SavedWallpaperRecord;
  error?: string;
};

export type WallpaperRouteContext = {
  params: Promise<{ id: string }>;
};

export type DeviceRouteContext = {
  params: Promise<{ key: string }>;
};

export type UseSaveWallpaperOptions = {
  slug: string;
  saved?: SavedWallpaperRecord;
  query: string;
  timeZone: string;
  defaultName: string;
};

export type CachedRender = {
  body: ArrayBuffer;
  status: number;
  headers: [string, string][];
  expiresAt: number;
};

export type WallpaperAction = "duplicate" | "link" | "active";
