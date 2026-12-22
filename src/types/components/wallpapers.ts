import type { DeviceKind } from "@/types/devices/device";
import type { ShortcutSetupConfig } from "@/types/shortcuts/setup";
import type { SavedWallpaperSummary } from "@/types/wallpapers/saved";

export type WallpaperLibraryProps = {
  wallpapers: SavedWallpaperSummary[];
  setup: ShortcutSetupConfig;
};

export type WallpaperCardProps = {
  wallpaper: SavedWallpaperSummary;
  active: boolean;
  onDelete: (id: string) => void;
};

export type RenameWallpaperDialogProps = {
  wallpaper: SavedWallpaperSummary;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRenamed: () => void;
};

export type FetchLogDialogProps = {
  wallpaper: SavedWallpaperSummary;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export type WallpaperPageProps = {
  params: Promise<{ id: string }>;
};

export type DeviceCardProps = {
  kind: DeviceKind;
  wallpaper?: SavedWallpaperSummary;
  setup: ShortcutSetupConfig;
};

export type UpdateStatusProps = {
  wallpaper: SavedWallpaperSummary;
};
