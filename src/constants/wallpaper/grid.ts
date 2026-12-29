export const GRID = {
  defaultDotRatio: 0.72,
  defaultWidthRatio: 0.62,
  minPitch: 2,
  todayRingRatio: 0.14,
  todayRingMin: 2,
  monthBlockGapX: 1.6,
  monthBlockGapY: 1.1,
  monthTitleRatio: 0.95,
  monthTitleMaxPt: 11,
  monthTitleGapRatio: 0.55,
  monthWeeks: 6,
  cellLabelRatio: 0.4,
  cellLabelFit: [1, 1, 1, 0.8] as readonly number[],
  cellLabelFitMin: 0.7,
} as const;

export const FOOTER_PT = {
  gapAboveFooter: 20,
  primarySize: 15,
  lineGap: 7,
  secondarySize: 12,
} as const;

export const TEXT_AREA_PT = {
  sideMargin: 28,
} as const;

export const TEXT_BLOCK = {
  maxFontPt: 34,
  minFontPt: 13,
  lineHeight: 1.3,
  sansCharWidth: 0.52,
  serifCharWidth: 0.52,
  fillRatio: 0.82,
  eyebrowPt: 13,
  attributionPt: 14,
  stackGapPt: 16,
  landscapeMaxFontPt: 52,
  landscapeWidthPt: 700,
  sizeScale: { auto: 1, large: 0.88, medium: 0.74, small: 0.6 },
} as const;

export const HERO_PT = {
  valueSize: 120,
  labelSize: 17,
  eyebrowSize: 13,
  barHeight: 10,
  stackGap: 18,
  blockHeight: 280,
} as const;

export const HERO_LANDSCAPE_PT = {
  valueSize: 180,
  labelSize: 24,
  eyebrowSize: 18,
  barHeight: 14,
  stackGap: 22,
  blockHeight: 340,
} as const;
