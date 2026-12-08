import { ChevronDown } from "lucide-react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { FETCH_LOG_SHOWN } from "@/constants/wallpapers/saved";
import { cn } from "@/lib/utils";
import { describeClient, formatDuration, formatTimestamp, isSuccessStatus } from "@/lib/wallpapers/format";
import type { FetchLogProps } from "@/types/components/wallpapers";

export function FetchLog({ wallpaper }: FetchLogProps) {
  return (
    <Collapsible className="rounded-lg border px-3 py-2 text-xs">
      <CollapsibleTrigger className="group flex w-full items-center justify-between text-left text-muted-foreground hover:text-foreground">
        <span>
          Fetch log
          {wallpaper.fetchCount > FETCH_LOG_SHOWN ? ` (last ${FETCH_LOG_SHOWN})` : ""}
        </span>
        <ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent>
      {wallpaper.fetches.length ? (
        <ul className="mt-2 divide-y">
          {wallpaper.fetches.map((entry) => (
            <li key={entry.id} className="flex flex-col gap-0.5 py-1.5">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "size-1.5 shrink-0 rounded-full",
                    isSuccessStatus(entry.status) ? "bg-emerald-500" : "bg-destructive",
                  )}
                />
                <span suppressHydrationWarning>{formatTimestamp(entry.fetchedAt)}</span>
                <span className="text-muted-foreground">{entry.status}</span>
                <span className="text-muted-foreground">{formatDuration(entry.durationMs)}</span>
                <span className="ml-auto text-muted-foreground">{describeClient(entry.userAgent)}</span>
              </div>
              {entry.error ? <p className="pl-3.5 text-destructive">{entry.error}</p> : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-muted-foreground">No fetches yet. Paste the link into your Shortcut to start.</p>
      )}
      </CollapsibleContent>
    </Collapsible>
  );
}
