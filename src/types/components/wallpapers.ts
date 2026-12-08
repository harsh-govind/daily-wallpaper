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
