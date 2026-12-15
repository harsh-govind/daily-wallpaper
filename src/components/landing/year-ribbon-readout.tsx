"use client";

import { useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

import { DAYS_PER_WEEK, RIBBON, RIBBON_COPY } from "@/constants/landing/sign";
import { moveRibbonIndex, ribbonCell, ribbonIndexAtPoint, ribbonReadout, ribbonValueText } from "@/lib/landing/sign";
import type { YearRibbonReadoutProps } from "@/types/landing/sign";

function percent(fraction: number) {
  return `${fraction * 100}%`;
}

export function YearRibbonReadout({ layout, children }: YearRibbonReadoutProps) {
  const [active, setActive] = useState<number | null>(null);
  const current = active ?? layout.todayIndex;
  const cell = active === null ? null : ribbonCell(layout, active);

  function pick(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();

    setActive(
      ribbonIndexAtPoint(
        layout,
        event.clientX - bounds.left,
        event.clientY - bounds.top,
        bounds.width,
        bounds.height,
      ),
    );
  }

  function leave(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") {
      setActive(null);
    }
  }

  function step(event: KeyboardEvent<HTMLDivElement>) {
    const next = moveRibbonIndex(layout, current, event.key);

    if (next === null) {
      return;
    }

    event.preventDefault();
    setActive(next);
  }

  return (
    <div>
      <div className="relative">
        {children}
        {cell ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full border border-lp-ink"
            style={{
              left: percent(cell.column / layout.columns),
              top: percent(cell.row / DAYS_PER_WEEK),
              width: percent(1 / layout.columns),
              height: percent(1 / DAYS_PER_WEEK),
            }}
          />
        ) : null}
        <div
          role="slider"
          tabIndex={0}
          aria-label={RIBBON_COPY.slider(layout.year)}
          aria-valuemin={1}
          aria-valuemax={layout.days}
          aria-valuenow={current + 1}
          aria-valuetext={ribbonValueText(layout, current)}
          onPointerDown={pick}
          onPointerMove={pick}
          onPointerLeave={leave}
          onFocus={() => setActive((previous) => previous ?? layout.todayIndex)}
          onBlur={() => setActive(null)}
          onKeyDown={step}
          className="absolute inset-0 touch-pan-y rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lp-focus"
        />
      </div>
      <p aria-hidden="true" className="relative mt-2 h-5 font-mono text-[13px] leading-5 text-lp-ink-2 tabular-nums">
        {cell && active !== null ? (
          <span
            className="absolute top-0 -translate-x-1/2 whitespace-nowrap"
            style={{
              left: `clamp(${RIBBON.readoutHalfWidthCh}ch, ${percent((cell.column + 0.5) / layout.columns)}, calc(100% - ${RIBBON.readoutHalfWidthCh}ch))`,
            }}
          >
            {ribbonReadout(layout, active)}
          </span>
        ) : null}
      </p>
    </div>
  );
}
