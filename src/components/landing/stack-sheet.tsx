"use client";

import { useStickyTop } from "@/hooks/landing/use-sticky-top";
import { stackTimeline } from "@/lib/landing/sheet";
import { cn } from "@/lib/utils";
import type { StackSheetProps, StackStyle } from "@/types/landing/sheet";

export function StackSheet({ index, last = false, className, children }: StackSheetProps) {
  const { ref, top } = useStickyTop<HTMLDivElement>();
  const style: StackStyle = {
    zIndex: index + 1,
    "--stack-self": stackTimeline(index),
    "--stack-next": stackTimeline(index + 1),
    ...(top === null ? {} : { top }),
  };

  return (
    <div
      ref={ref}
      style={style}
      className={cn(
        "stack-sheet relative bg-background",
        top !== null && !last && "sticky",
        index > 0 && "shadow-[0_-24px_48px_-28px_rgb(0_0_0/0.35)] dark:shadow-[0_-24px_60px_-20px_rgb(0_0_0/0.9)]",
        className,
      )}
    >
      <div className={cn("relative", !last && "stack-sheet-body")}>
        {children}
        {last ? null : <div aria-hidden="true" className="stack-sheet-shade pointer-events-none absolute inset-0 bg-black" />}
      </div>
    </div>
  );
}
