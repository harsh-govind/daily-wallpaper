import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FETCH_LOG_SHOWN } from "@/constants/wallpapers/saved";
import { cn } from "@/lib/utils";
import { describeClient, formatDuration, formatTimestamp, isSuccessStatus } from "@/lib/wallpapers/format";
import type { FetchLogDialogProps } from "@/types/components/wallpapers";

export function FetchLogDialog({ wallpaper, open, onOpenChange }: FetchLogDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Fetch log</DialogTitle>
          <DialogDescription>
            {wallpaper.name} · {wallpaper.fetchCount.toLocaleString("en-US")} total
            {wallpaper.fetchCount > FETCH_LOG_SHOWN ? `, showing the last ${FETCH_LOG_SHOWN}` : ""}
          </DialogDescription>
        </DialogHeader>
        {wallpaper.fetches.length ? (
          <ul className="max-h-[60vh] divide-y overflow-y-auto text-sm">
            {wallpaper.fetches.map((entry) => (
              <li key={entry.id} className="flex flex-col gap-0.5 py-2">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "size-2 shrink-0 rounded-full",
                      isSuccessStatus(entry.status) ? "bg-emerald-500" : "bg-destructive",
                    )}
                  />
                  <span suppressHydrationWarning>{formatTimestamp(entry.fetchedAt)}</span>
                  <span className="text-muted-foreground tabular-nums">{entry.status}</span>
                  <span className="text-muted-foreground tabular-nums">{formatDuration(entry.durationMs)}</span>
                  <span className="ml-auto text-muted-foreground">{describeClient(entry.userAgent)}</span>
                </div>
                {entry.error ? <p className="pl-5 text-xs text-destructive">{entry.error}</p> : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No fetches yet. Paste the link into your Shortcut to start.</p>
        )}
      </DialogContent>
    </Dialog>
  );
}
