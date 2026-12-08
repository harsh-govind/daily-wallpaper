import type { SaveStatus, SavedWallpaperSummary } from "@/types/wallpapers/saved";

export type SavePanelProps = {
  name: string;
  onNameChange: (name: string) => void;
  onSave: () => void;
  status: SaveStatus;
  error: string | null;
  isDirty: boolean;
  isSaved: boolean;
  disabled: boolean;
};

export type WallpaperLibraryProps = {
  wallpapers: SavedWallpaperSummary[];
};

export type WallpaperCardProps = {
  wallpaper: SavedWallpaperSummary;
  onDelete: (id: string) => void;
};

export type FetchLogProps = {
  wallpaper: SavedWallpaperSummary;
};

export type WallpaperPageProps = {
  params: Promise<{ id: string }>;
};
