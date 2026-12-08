import { GRID } from "@/constants/wallpaper/grid";
import { readableTextOn } from "@/lib/wallpaper/colors";
import type { Cell, Palette, TemplateRenderContext } from "@/types/templates/render";

export function cellColor(cell: Cell, palette: Palette) {
  if (cell.color) {
    return cell.color;
  }

  switch (cell.tone) {
    case "empty":
      return palette.empty;
    case "future":
      return palette.future;
    case "accent":
      return palette.accent;
    case "level":
      return palette.levels[cell.level ?? 0];
    case "highlight":
      return palette.text;
    case "dim":
      return palette.levels[1];
  }
}

type CellPosition = {
  x: number;
  y: number;
  size: number;
  gap: number;
};

export function renderCell(cell: Cell, { x, y, size, gap }: CellPosition, context: TemplateRenderContext) {
  const color = cellColor(cell, context.palette);
  const shape = context.shape;
  const ringWidth = Math.max(2, Math.round(size * 0.18));
  const radius = shape === "circle" || shape === "ring" ? "50%" : shape === "rounded" ? "28%" : "0";
  const diamondSize = Math.round(size * 0.72);
  const body =
    cell.moonPhase !== undefined ? (
      renderMoon(cell, { x, y, size }, context)
    ) : shape === "diamond" ? (
      <div
        key={cell.key}
        style={{
          position: "absolute",
          display: "flex",
          left: x + Math.round((size - diamondSize) / 2),
          top: y + Math.round((size - diamondSize) / 2),
          width: diamondSize,
          height: diamondSize,
          backgroundColor: color,
          transform: "rotate(45deg)",
        }}
      />
    ) : (
      <div
        key={cell.key}
        style={{
          position: "absolute",
          display: "flex",
          left: x,
          top: y,
          width: size,
          height: size,
          borderRadius: radius,
          ...(shape === "ring"
            ? { border: `${ringWidth}px solid ${color}` }
            : { backgroundColor: color }),
          ...(cell.isToday && context.todayStyle === "glow"
            ? { boxShadow: `0 0 ${Math.round(size * 0.9)}px ${context.palette.accent}` }
            : {}),
        }}
      />
    );

  const label = cell.label ? renderCellLabel(cell, { x, y, size }, context) : null;

  if (!cell.isToday || context.todayStyle !== "ring") {
    return [body, label];
  }

  const ring = Math.max(GRID.todayRingMin, Math.round(size * GRID.todayRingRatio));
  const inset = Math.min(Math.floor(gap / 2), ring * 2);
  const ringSize = shape === "diamond" ? diamondSize + inset * 2 : size + inset * 2;
  const ringOffset = Math.round((size - ringSize) / 2);

  return [
    <div
      key={`today-${cell.key}`}
      style={{
        position: "absolute",
        display: "flex",
        left: x + ringOffset,
        top: y + ringOffset,
        width: ringSize,
        height: ringSize,
        borderRadius: shape === "square" || shape === "diamond" ? "18%" : radius,
        border: `${ring}px solid ${context.palette.text}`,
        ...(shape === "diamond" ? { transform: "rotate(45deg)" } : {}),
      }}
    />,
    body,
    label,
  ];
}

function renderCellLabel(
  cell: Cell,
  { x, y, size }: { x: number; y: number; size: number },
  context: TemplateRenderContext,
) {
  const filled = cell.tone === "accent" || cell.tone === "highlight" || cell.tone === "level";
  const outlined = context.shape === "ring";

  return (
    <div
      key={`label-${cell.key}`}
      style={{
        position: "absolute",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        left: x,
        top: y,
        width: size,
        height: size,
        fontSize: Math.round(
          size * GRID.cellLabelRatio * (GRID.cellLabelFit[(cell.label ?? "").length] ?? GRID.cellLabelFitMin),
        ),
        fontWeight: 600,
        color:
          filled && !outlined
            ? readableTextOn(cellColor(cell, context.palette), context.palette.text, context.palette.background)
            : context.palette.muted,
      }}
    >
      {cell.label}
    </div>
  );
}

function renderMoon(
  cell: Cell,
  { x, y, size }: { x: number; y: number; size: number },
  context: TemplateRenderContext,
) {
  const phase = cell.moonPhase ?? 0;
  const lit = cell.tone === "dim" || cell.tone === "future" ? context.palette.levels[2] : context.palette.accent;
  const dark = context.palette.empty;
  const waxing = phase < 0.5;
  const litOnRight = cell.mirrorMoon ? !waxing : waxing;
  const gibbous = phase > 0.25 && phase < 0.75;
  const terminatorWidth = Math.round(Math.abs(Math.cos(phase * 2 * Math.PI)) * size);
  const half = Math.ceil(size / 2);

  return (
    <div
      key={cell.key}
      style={{
        position: "absolute",
        display: "flex",
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: dark,
      }}
    >
      <div
        style={{
          position: "absolute",
          display: "flex",
          top: 0,
          left: litOnRight ? size - half : 0,
          width: half,
          height: size,
          backgroundColor: lit,
          ...(litOnRight
            ? { borderTopRightRadius: half, borderBottomRightRadius: half }
            : { borderTopLeftRadius: half, borderBottomLeftRadius: half }),
        }}
      />
      <div
        style={{
          position: "absolute",
          display: "flex",
          top: 0,
          left: Math.round((size - terminatorWidth) / 2),
          width: terminatorWidth,
          height: size,
          borderRadius: "50%",
          backgroundColor: gibbous ? lit : dark,
        }}
      />
    </div>
  );
}
