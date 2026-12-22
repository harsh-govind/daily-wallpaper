export const LANDSCAPE = {
  widthBoost: 1.5,
  /** Cells never grow past this, so a week or a short countdown doesn't turn into giant dots. */
  maxPitchPt: 50,
  fewCells: 14,
  fewCellsPitchPt: 84,
  pitchTolerance: 0.95,
  monthTolerance: 0.88,
} as const;

export const FOOTER_BESIDE_PT = {
  gap: 52,
  primarySize: 30,
  primaryMin: 15,
  secondarySize: 17,
  secondaryMin: 12,
  lineGap: 12,
  charWidth: 0.56,
} as const;
