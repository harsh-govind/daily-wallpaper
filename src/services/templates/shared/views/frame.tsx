import type { ReactNode } from "react";

import { GRAIN } from "@/constants/wallpaper/backdrop";
import { DEBUG_COLORS } from "@/constants/wallpaper/debug";
import { backdropLayers, grainDataUri } from "@/lib/wallpaper/backdrop";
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
      {renderBackdrop(context)}
      {content}
      {debug ? debugRects(context) : null}
    </div>
  );
}

function renderBackdrop(context: TemplateRenderContext) {
  const { area, device, backdrop, palette } = context;
  const focusY = (area.y + area.height / 2) / device.pxHeight;
  const fill = { position: "absolute", left: 0, top: 0, width: device.pxWidth, height: device.pxHeight } as const;
  const layers = backdropLayers(backdrop.style, backdrop.intensity, palette, focusY).map((layer) => (
    <div key={layer.key} style={{ ...fill, display: "flex", backgroundImage: layer.backgroundImage }} />
  ));

  if (!backdrop.grain) {
    return layers;
  }

  return [
    ...layers,
    <div
      key="grain"
      style={{
        ...fill,
        display: "flex",
        opacity: GRAIN.opacity,
        backgroundImage: `url(${grainDataUri(device.pxWidth, device.pxHeight)})`,
      }}
    />,
  ];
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
