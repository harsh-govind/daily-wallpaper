"use client";

import { COUNTDOWN_ADVANCE_EM, SIGN_OFF_COPY } from "@/constants/landing/sections";
import { useNextRefresh } from "@/hooks/landing/use-next-refresh";
import { formatCountdown } from "@/lib/landing/sections";
import { cn } from "@/lib/utils";
import type { CountdownStyle, NextRefreshProps } from "@/types/landing/sections";

export function NextRefresh({ serverMinute, timeZone, className }: NextRefreshProps) {
  const { ms, timeZone: zone } = useNextRefresh(serverMinute, timeZone);
  const value = formatCountdown(ms);
  const lines = [SIGN_OFF_COPY.countdownLead, value];
  const style: CountdownStyle = {
    "--count-em": Math.max(...lines.map((line) => line.length)) * COUNTDOWN_ADVANCE_EM,
  };

  return (
    <div className={cn("@container w-full", className)}>
      <p
        style={style}
        className="font-dot-round text-[length:min(96px,calc(100cqi/var(--count-em)))] leading-[0.92] font-semibold tracking-normal text-lp-ink"
      >
        <span className="sr-only">{SIGN_OFF_COPY.countdown(value)}</span>
        <span aria-hidden="true" className="block">
          {lines.map((line, lineIndex) => (
            <span key={lineIndex} className="block whitespace-pre">
              {Array.from(line).map((character, index) => (
                <span
                  key={`${index}:${character}`}
                  className="rond-100 motion-safe:transition-[opacity,font-variation-settings] motion-safe:duration-600 motion-safe:ease-lp-out motion-safe:starting:rond-0 motion-safe:starting:opacity-0"
                >
                  {character}
                </span>
              ))}
            </span>
          ))}
        </span>
      </p>
      <p className="mt-4 font-mono text-[13px] leading-[1.5] text-lp-ink-2 tabular-nums">
        {SIGN_OFF_COPY.zoneNote(zone)}
      </p>
    </div>
  );
}
