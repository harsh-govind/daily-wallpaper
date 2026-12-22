export const BAR_CHART_PT = {
  height: 220,
  landscapeHeight: 270,
  barGapRatio: 0.25,
  labelSize: 11,
  labelGap: 8,
  thresholdWidth: 1.5,
  valueSize: 11,
} as const;

export const LIST_VIEW_PT = {
  rowHeight: 52,
  columnGap: 32,
  /** Two columns only when each still fits a full row. */
  minColumnWidth: 320,
  leadingWidth: 64,
  leadingSize: 12,
  titleSize: 17,
  detailSize: 12,
  trailingSize: 13,
  gap: 14,
} as const;
