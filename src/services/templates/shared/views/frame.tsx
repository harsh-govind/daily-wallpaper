import type { ReactNode } from "react";

import {
  BACKDROP_PATTERN,
  CONTENT_PANEL_ALPHA,
  CONTENT_PANEL_PT,
  GRAIN,
  PHOTO_BACKDROP,
} from "@/constants/wallpaper/backdrop";
import { DEBUG_COLORS } from "@/constants/wallpaper/debug";
import { patternTiles } from "@/lib/templates/pattern";
import { backdropLayers, grainDataUri, patternOpacity } from "@/lib/wallpaper/backdrop";
import { withAlpha } from "@/lib/wallpaper/colors";
import { tileShapes } from "@/services/templates/shared/views/pattern-tiles";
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
        ...(context.backdrop.style === "photo" ? {} : { backgroundColor: context.palette.background }),
        fontFamily: context.fontFamily,
      }}
    >
      {renderBackdrop(context)}
      {content}
      {debug ? debugRects(context) : null}
    </div>
  );
}

function backdropFill(context: TemplateRenderContext) {
  const { area, device, backdrop, palette } = context;

  if (backdrop.style === "photo") {
    return [
      <div
        key="photo-fade"
        style={{ ...fullScreen(context), display: "flex", backgroundColor: withAlpha(palette.background, backdrop.photoFade / 100) }}
      />,
    ];
  }

  const focusY = (area.y + area.height / 2) / device.pxHeight;
  const layers = backdropLayers(backdrop.style, backdrop.intensity, palette, focusY).map((layer) => (
    <div key={layer.key} style={{ ...fullScreen(context), display: "flex", backgroundImage: layer.backgroundImage }} />
  ));

  if (backdrop.style !== "pattern") {
    return layers;
  }

  const size = device.pxWidth / BACKDROP_PATTERN.columns;
  const rows = Math.ceil(device.pxHeight / size);

  return [
    <div
      key="pattern"
      style={{
        ...fullScreen(context),
        display: "flex",
        opacity: patternOpacity(backdrop.intensity, BACKDROP_PATTERN.minOpacity, BACKDROP_PATTERN.maxOpacity),
      }}
    >
      <svg width={device.pxWidth} height={device.pxHeight} viewBox={`0 0 ${device.pxWidth} ${device.pxHeight}`}>
        {patternTiles(`${BACKDROP_PATTERN.seed}:${backdrop.pattern}`, BACKDROP_PATTERN.columns, rows).flatMap((tile) =>
          tileShapes(backdrop.pattern, tile, size, context),
        )}
      </svg>
    </div>,
  ];
}

function fullScreen({ device }: TemplateRenderContext) {
  return { position: "absolute", left: 0, top: 0, width: device.pxWidth, height: device.pxHeight } as const;
}

function renderGrain(context: TemplateRenderContext) {
  return (
    <div
      key="grain"
      style={{
        ...fullScreen(context),
        display: "flex",
        opacity: GRAIN.opacity,
        backgroundImage: `url(${grainDataUri(GRAIN.tile)})`,
        backgroundSize: `${GRAIN.tile}px ${GRAIN.tile}px`,
        backgroundRepeat: "repeat",
      }}
    />
  );
}

function renderPanel(rect: Rect, context: TemplateRenderContext) {
  const { scale, palette, device } = context;
  const px = (pt: number) => Math.round(pt * scale);
  const border = `${px(CONTENT_PANEL_PT.border)}px solid ${withAlpha(palette.text, CONTENT_PANEL_ALPHA.border)}`;

  if (context.backdrop.style === "photo") {
    return (
      <div
        key="panel"
        style={{
          position: "absolute",
          display: "flex",
          left: rect.x,
          top: rect.y,
          width: rect.width,
          height: rect.height,
          borderRadius: px(CONTENT_PANEL_PT.radius),
          backgroundColor: withAlpha(palette.background, PHOTO_BACKDROP.panelTint),
          border,
        }}
      />
    );
  }

  return (
    <div
      key="panel"
      style={{
        position: "absolute",
        display: "flex",
        left: rect.x,
        top: rect.y,
        width: rect.width,
        height: rect.height,
        borderRadius: px(CONTENT_PANEL_PT.radius),
        overflow: "hidden",
        backgroundColor: palette.background,
        border,
      }}
    >
      <div
        style={{
          position: "absolute",
          display: "flex",
          left: -rect.x,
          top: -rect.y,
          width: device.pxWidth,
          height: device.pxHeight,
          filter: `blur(${px(CONTENT_PANEL_PT.blur)}px)`,
        }}
      >
        {backdropFill(context)}
      </div>
      <div
        style={{
          position: "absolute",
          display: "flex",
          left: 0,
          top: 0,
          width: rect.width,
          height: rect.height,
          backgroundColor: withAlpha(palette.background, CONTENT_PANEL_ALPHA.tint),
        }}
      />
    </div>
  );
}

function renderBackdrop(context: TemplateRenderContext) {
  const { backdrop, panel } = context;

  return [
    ...backdropFill(context),
    ...(backdrop.grain ? [renderGrain(context)] : []),
    ...(panel ? [renderPanel(panel, context)] : []),
  ];
}

function debugRects({ regions }: TemplateRenderContext) {
  const rects: [string, Rect | null, string][] =
    regions.kind === "desktop"
      ? [
          ["safe", regions.safeZone, DEBUG_COLORS.safeZone],
          ["menu-bar", regions.menuBar, DEBUG_COLORS.clock],
          ["dock", regions.dock, DEBUG_COLORS.controls],
        ]
      : [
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
