import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FETCH_LOG_COPY } from "@/constants/app/shell";
import { FETCH_LOG_SHOWN } from "@/constants/wallpapers/saved";
import { cn } from "@/lib/utils";
import { describeClient, formatTimestamp, isSuccessStatus } from "@/lib/wallpapers/format";
import type { FetchLogDialogProps } from "@/types/components/wallpapers";

export function FetchLogDialog({ wallpaper, open, onOpenChange }: FetchLogDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{FETCH_LOG_COPY.title}</DialogTitle>
          <DialogDescription>
            {wallpaper.name} · {FETCH_LOG_COPY.total(wallpaper.fetchCount)}
            {wallpaper.fetchCount > FETCH_LOG_SHOWN ? FETCH_LOG_COPY.showing(FETCH_LOG_SHOWN) : ""}
          </DialogDescription>
        </DialogHeader>
        {wallpaper.fetches.length ? (
          <ul className="divide-y divide-border">
            {wallpaper.fetches.map((entry) => {
              const ok = isSuccessStatus(entry.status);

              return (
                <li key={entry.id} className="py-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className={cn("font-medium", !ok && "text-destructive")}>
                      {ok ? FETCH_LOG_COPY.ok : FETCH_LOG_COPY.failed}
                    </span>
                    <span className="text-muted-foreground tabular-nums" suppressHydrationWarning>
                      {formatTimestamp(entry.fetchedAt)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-muted-foreground">{entry.error ?? describeClient(entry.userAgent)}</p>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">{FETCH_LOG_COPY.empty}</p>
        )}
      </DialogContent>
    </Dialog>
  );
}
