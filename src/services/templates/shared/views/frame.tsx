import type { ReactNode } from "react";

import { DEBUG_COLORS } from "@/constants/wallpaper/debug";
import type { TemplateRenderContext } from "@/types/templates/render";
import type { Rect } from "@/types/wallpaper/layout";

export function renderFrame(context: TemplateRenderContext, content: ReactNode, debug: boolean) {
  return (
    <div
      style={{
        display: "flex",
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: context.palette.background,
        fontFamily: context.fontFamily,
      }}
    >
      {content}
      {debug ? debugRects(context) : null}
    </div>
  );
}

function debugRects({ regions }: TemplateRenderContext) {
  const rects: [string, Rect | null, string][] = [
    ["safe", regions.safeZone, DEBUG_COLORS.safeZone],
    ["date", regions.date, DEBUG_COLORS.clock],
    ["clock", regions.clock, DEBUG_COLORS.clock],
    ["widgets", regions.widgets, DEBUG_COLORS.widgets],
    ["flashlight", regions.flashlight, DEBUG_COLORS.controls],
    ["camera", regions.camera, DEBUG_COLORS.controls],
  ];

  return rects.flatMap(([key, rect, color]) =>
    rect
      ? [
          <div
            key={`debug-${key}`}
            style={{
              position: "absolute",
              display: "flex",
              left: rect.x,
              top: rect.y,
              width: rect.width,
              height: rect.height,
              border: `${DEBUG_COLORS.borderWidth}px dashed ${color}`,
            }}
          />,
        ]
      : [],
  );
}
