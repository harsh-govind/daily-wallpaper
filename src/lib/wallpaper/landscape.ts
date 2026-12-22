import { FOOTER_BESIDE_PT, LANDSCAPE } from "@/constants/wallpaper/landscape";
import type {
  BesideInput,
  BesideLayout,
  GridShape,
  GridShapeInput,
  MonthsPerRowInput,
} from "@/types/wallpaper/landscape";

export function landscapeWidthRatio(widthRatio: number) {
  return Math.min(1, widthRatio * LANDSCAPE.widthBoost);
}

function wideFlow(count: number, width: number, height: number, maxPitch: number): GridShape {
  const options = Array.from({ length: Math.max(1, count) }, (_, index) => {
    const columns = index + 1;
    const rows = Math.max(1, Math.ceil(count / columns));

    return { columns, rows, pitch: Math.min(width / columns, height / rows, maxPitch), blanks: columns * rows - count };
  });
  const best = Math.max(...options.map((option) => option.pitch));
  const [{ columns, rows }] = options
    .filter((option) => option.pitch >= best * LANDSCAPE.pitchTolerance)
    .sort((a, b) => a.blanks - b.blanks || b.columns - a.columns);

  return { columns, rows, byColumn: false };
}

export function landscapeGridShape({ count, columns, arrange, width, height, maxPitch }: GridShapeInput): GridShape {
  if (arrange === "flow") {
    return wideFlow(count, width, height, maxPitch);
  }

  const rows = Math.max(1, Math.ceil(count / columns));

  return rows > columns ? { columns: rows, rows: columns, byColumn: true } : { columns, rows, byColumn: false };
}

export function landscapeMonthsPerRow({ count, width, height, blockWidth, blockHeight, gapX, gapY }: MonthsPerRowInput) {
  const options = Array.from({ length: Math.max(1, count) }, (_, index) => {
    const perRow = index + 1;
    const rows = Math.ceil(count / perRow);

    return {
      perRow,
      blanks: perRow * rows - count,
      pitch: Math.min(
        width / (perRow * blockWidth + (perRow - 1) * gapX),
        height / (rows * blockHeight + (rows - 1) * gapY),
      ),
    };
  });
  const best = Math.max(...options.map((option) => option.pitch));

  const [{ perRow }] = options
    .filter((option) => option.pitch >= best * LANDSCAPE.monthTolerance)
    .sort((a, b) => a.blanks - b.blanks || b.perRow - a.perRow);

  return perRow;
}

export function placeBeside({ area, scale, contentWidth, lines }: BesideInput): BesideLayout {
  const px = (pt: number) => Math.round(pt * scale);
  const gap = lines.length ? px(FOOTER_BESIDE_PT.gap) : 0;
  const room = Math.max(0, area.width - contentWidth - gap);
  const fit = (text: string | undefined, max: number, min: number) =>
    text ? Math.max(px(min), Math.min(px(max), Math.floor(room / (text.length * FOOTER_BESIDE_PT.charWidth)))) : 0;
  const primarySize = fit(lines[0], FOOTER_BESIDE_PT.primarySize, FOOTER_BESIDE_PT.primaryMin);
  const secondarySize = fit(lines[1], FOOTER_BESIDE_PT.secondarySize, FOOTER_BESIDE_PT.secondaryMin);
  const lineGap = lines.length > 1 ? px(FOOTER_BESIDE_PT.lineGap) : 0;
  const textWidth = Math.min(
    room,
    Math.ceil(
      Math.max(0, ...lines.map((line, index) => line.length * (index ? secondarySize : primarySize) * FOOTER_BESIDE_PT.charWidth)),
    ),
  );
  const x = area.x + Math.floor((area.width - contentWidth - gap - textWidth) / 2);
  const height = primarySize + lineGap + secondarySize;

  return {
    x,
    footer: {
      y: area.y + Math.floor((area.height - height) / 2),
      primarySize,
      secondarySize,
      lineGap,
      height,
      beside: { x: x + contentWidth + gap, width: textWidth },
    },
  };
}
