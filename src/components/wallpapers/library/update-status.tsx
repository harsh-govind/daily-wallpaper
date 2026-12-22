import { LIBRARY_COPY } from "@/constants/app/shell";
import { cn } from "@/lib/utils";
import { formatRelativeTime, isSuccessStatus } from "@/lib/wallpapers/format";
import type { UpdateStatusProps } from "@/types/components/wallpapers";

export function UpdateStatus({ wallpaper }: UpdateStatusProps) {
  const failed = Boolean(wallpaper.lastFetchedAt) && !isSuccessStatus(wallpaper.lastStatus);

  return (
    <p className={cn("text-sm text-muted-foreground", failed && "font-medium text-destructive")} suppressHydrationWarning>
      {!wallpaper.lastFetchedAt
        ? LIBRARY_COPY.neverFetched
        : failed
          ? LIBRARY_COPY.fetchFailed(formatRelativeTime(wallpaper.lastFetchedAt))
          : LIBRARY_COPY.fetched(formatRelativeTime(wallpaper.lastFetchedAt))}
    </p>
  );
}
