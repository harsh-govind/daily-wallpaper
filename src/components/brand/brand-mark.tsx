import { BRAND_COLORS, BRAND_MARK_GRID } from "@/constants/app/site";
import type { BrandMarkProps } from "@/types/components/brand";

export function BrandMark({ size }: BrandMarkProps) {
  const padding = size * 0.2;
  const gap = size * 0.06;
  const dot = (size - padding * 2 - gap * (BRAND_MARK_GRID.columns - 1)) / BRAND_MARK_GRID.columns;
  const cells = Array.from({ length: BRAND_MARK_GRID.columns * BRAND_MARK_GRID.rows }, (_, index) => index);

  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        flexWrap: "wrap",
        alignContent: "center",
        justifyContent: "center",
        gap,
        padding,
        borderRadius: size * 0.22,
        background: BRAND_COLORS.background,
      }}
    >
      {cells.map((cell) => (
        <div
          key={cell}
          style={{
            width: dot,
            height: dot,
            borderRadius: dot,
            background:
              cell < BRAND_MARK_GRID.filled
                ? BRAND_COLORS.foreground
                : cell === BRAND_MARK_GRID.filled
                  ? BRAND_COLORS.accent
                  : BRAND_COLORS.dim,
          }}
        />
      ))}
    </div>
  );
}
