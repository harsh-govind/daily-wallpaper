"use client";

import { LABEL_CLASS } from "@/constants/app/shell";
import { useHydrated } from "@/hooks/landing/use-hydrated";
import { todayStamp } from "@/lib/app/today-stamp";
import { cn } from "@/lib/utils";
import type { SiteHeaderProps } from "@/types/components/common";

export function TodayStampLabel({ className }: SiteHeaderProps) {
  const hydrated = useHydrated();
  const stamp = hydrated ? todayStamp() : null;

  return (
    <span className={cn(LABEL_CLASS, "text-muted-foreground tabular-nums", className)} aria-live="off">
      {stamp ? (
        <>
          {stamp.date}
          <span className="max-md:hidden"> · {stamp.day}</span>
        </>
      ) : (
        <span className="invisible">00.00.0000</span>
      )}
    </span>
  );
}
