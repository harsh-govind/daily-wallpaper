import type { ShortcutSetupConfig } from "@/types/shortcuts/setup";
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
  setup: ShortcutSetupConfig;
};

export type WallpaperCardProps = {
  wallpaper: SavedWallpaperSummary;
  setup: ShortcutSetupConfig;
  active: boolean;
  position: number;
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
